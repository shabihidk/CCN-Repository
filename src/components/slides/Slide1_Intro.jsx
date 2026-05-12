import { motion } from "framer-motion";

const spring = { type: "spring", damping: 22, stiffness: 95 };

const NODES = [
  { x: 14, y: 28, d: 0 },
  { x: 38, y: 16, d: 0.2 },
  { x: 62, y: 22, d: 0.4 },
  { x: 86, y: 40, d: 0.15 },
  { x: 48, y: 52, d: 0.3 },
  { x: 22, y: 68, d: 0.45 },
  { x: 72, y: 74, d: 0.25 },
];

const EDGES = [
  [0, 1],
  [1, 2],
  [2, 3],
  [1, 4],
  [4, 5],
  [4, 6],
  [2, 6],
];

export default function Slide1_Intro() {
  return (
    <div className="grid h-full min-h-0 w-full grid-cols-12 gap-y-12 px-8 py-12 md:gap-y-0 md:px-14 md:py-16 lg:px-20">
      <motion.div
        className="col-span-12 flex flex-col justify-end md:col-span-6 md:justify-center md:pr-8"
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={spring}
      >
        <p className="mb-6 text-[10px] font-medium uppercase tracking-[0.45em] text-white/35">
          Computer communication networks
        </p>
        <h1 className="max-w-[12ch] text-left text-6xl font-bold leading-[0.95] tracking-wide text-white sm:text-7xl lg:text-8xl">
          Low Latency Networking
        </h1>
        <p className="mt-8 text-left text-2xl font-medium tracking-[0.2em] text-white/50 sm:text-3xl">
          AR/VR & Gaming
        </p>
      </motion.div>

      <motion.div
        className="relative col-span-12 min-h-[280px] md:col-span-6 md:min-h-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ ...spring, delay: 0.08 }}
        aria-hidden
      >
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="ln" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(255,255,255,0)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0.12)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>
          </defs>
          {EDGES.map(([a, b], i) => (
            <motion.line
              key={`${a}-${b}`}
              x1={NODES[a].x}
              y1={NODES[a].y}
              x2={NODES[b].x}
              y2={NODES[b].y}
              stroke="url(#ln)"
              strokeWidth={0.35}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.05, 0.22, 0.08] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut",
              }}
            />
          ))}
        </svg>
        {NODES.map((n, i) => (
          <div
            key={i}
            className="absolute"
            style={{ left: `${n.x}%`, top: `${n.y}%`, transform: "translate(-50%, -50%)" }}
          >
            <motion.div
              className="h-1.5 w-1.5 rounded-full bg-white/40 ring-1 ring-white/20"
              animate={{ opacity: [0.35, 0.85, 0.4], y: [0, -6, 0] }}
              transition={{
                duration: 5.5 + i * 0.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: n.d,
              }}
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
