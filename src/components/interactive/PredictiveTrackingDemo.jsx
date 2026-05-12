import { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useAnimationFrame, animate } from "framer-motion";

const RANGE_PX = 118;
const OMEGA = 1.05;
const MAX_DRIFT = 64;

/** Scale so the slider reads clearly on screen (not a literal RTT simulation). */
const PING_TIME_LAG_SCALE = 3.2;

const basePanel =
  "w-full rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md sm:p-6";

export default function PredictiveTrackingDemo({ className = "" }) {
  const [packetLoss, setPacketLoss] = useState(false);
  const [pingMs, setPingMs] = useState(120);

  const clockRef = useRef(0);
  const driftRef = useRef(0);
  const rollbackUntilRef = useRef(0);
  const prevPacketLossRef = useRef(false);

  const serverX = useMotionValue(0);
  const clientX = useMotionValue(0);
  const serverOpacity = useMotionValue(1);

  useEffect(() => {
    const prev = prevPacketLossRef.current;
    if (packetLoss && !prev) {
      rollbackUntilRef.current = 0;
      driftRef.current = 0;
    }
    if (!packetLoss && prev) {
      rollbackUntilRef.current = performance.now() + pingMs;
    }
    prevPacketLossRef.current = packetLoss;
  }, [packetLoss, pingMs]);

  useEffect(() => {
    let controls;
    if (packetLoss) {
      controls = animate(serverOpacity, [1, 0.62, 0.78, 0.55, 1], {
        duration: 1.4,
        repeat: Infinity,
        ease: "easeInOut",
      });
    } else {
      controls = animate(serverOpacity, 1, { duration: 0.35 });
    }
    return () => controls?.stop();
  }, [packetLoss, serverOpacity]);

  useAnimationFrame((_, delta) => {
    const dt = Math.min(delta, 1 / 30);
    clockRef.current += dt;
    const t = clockRef.current;

    const smoothServer = Math.sin(t * OMEGA) * RANGE_PX;

    const stutterT = Math.floor(t * 5) / 5;
    const stutterServer = Math.sin(stutterT * OMEGA) * RANGE_PX;

    const serverRender = packetLoss ? stutterServer : smoothServer;
    serverX.set(serverRender);

    const now = performance.now();
    const waitingRollback =
      !packetLoss &&
      rollbackUntilRef.current > 0 &&
      now < rollbackUntilRef.current;

    if (packetLoss) {
      driftRef.current = Math.min(driftRef.current + 24 * dt, MAX_DRIFT);
    } else if (!waitingRollback) {
      if (pingMs <= 0) {
        driftRef.current = 0;
      } else {
        driftRef.current *= Math.pow(0.001, dt / 0.11);
        if (driftRef.current < 0.35) driftRef.current = 0;
      }
      if (rollbackUntilRef.current > 0 && now >= rollbackUntilRef.current) {
        rollbackUntilRef.current = 0;
      }
    }

    const wrongCurve = Math.sin(t * OMEGA * 0.55 + 0.6) * driftRef.current;
    const clientWrong = smoothServer + wrongCurve;

    const inNormalMode = !packetLoss && !waitingRollback && driftRef.current < 0.06;

    if (inNormalMode) {
      if (pingMs <= 0) {
        clientX.set(smoothServer);
      } else {
        const lagSec = (pingMs / 1000) * PING_TIME_LAG_SCALE;
        const tClient = Math.max(0, t - lagSec);
        clientX.set(Math.sin(tClient * OMEGA) * RANGE_PX);
      }
    } else {
      clientX.set(clientWrong);
    }
  });

  return (
    <div className={`${basePanel} ${className}`.trim()}>
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-sm font-medium text-white">Prediction vs. server</h3>
          <p className="mt-1 text-xs leading-relaxed text-white/50">
            Blue: server now. Yellow: same path, delayed in time (scaled so the slider reads
            clearly). At 0 ms ping, yellow locks to blue. After loss ends, rollback still waits
            the full ping.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPacketLoss((v) => !v)}
          className={[
            "shrink-0 rounded-full border px-4 py-2 text-xs font-medium backdrop-blur-md transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-white/35 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]",
            packetLoss
              ? "border-white/20 bg-white/12 text-white hover:bg-white/16"
              : "border-white/12 bg-white/[0.07] text-white/90 hover:bg-white/10",
          ].join(" ")}
        >
          Simulate packet loss: {packetLoss ? "on" : "off"}
        </button>
      </div>

      <div className="relative flex min-h-[4.5rem] w-full items-center justify-center px-4">
        <div className="absolute left-4 right-4 top-1/2 h-px -translate-y-1/2 bg-white/12 sm:left-6 sm:right-6" aria-hidden />
        <div className="relative h-8 w-full max-w-lg">
          <motion.div
            className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7CB3D9]"
            style={{ left: "50%", x: serverX, opacity: serverOpacity }}
          />
          <motion.div
            className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[2.5px] border-[#E4C84D] bg-transparent"
            style={{ left: "50%", x: clientX }}
          />
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-[11px] text-white/45">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#7CB3D9]" />
            Server
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full border-2 border-[#E4C84D]" />
            Client
          </span>
        </div>
        <label className="flex w-full flex-col gap-2 sm:max-w-[220px]">
          <span className="flex justify-between text-[11px] font-medium text-white/50">
            <span>Ping (ms)</span>
            <span className="tabular-nums text-white/80">{pingMs}</span>
          </span>
          <input
            type="range"
            min={0}
            max={500}
            step={10}
            value={pingMs}
            onChange={(e) => setPingMs(Number(e.target.value))}
            className="h-1 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-white"
          />
          <span className="text-[10px] leading-snug text-white/40">
            0 ms: no delay. Higher values widen the gap (time-lag × {PING_TIME_LAG_SCALE} for
            visibility). Rollback wait after loss = full ping.
          </span>
        </label>
      </div>
    </div>
  );
}
