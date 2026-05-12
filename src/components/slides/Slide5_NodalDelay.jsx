import { motion } from "framer-motion";

const spring = { type: "spring", damping: 22, stiffness: 95 };

const terms = [
  {
    sym: "d_proc",
    title: "Processing",
    body: "Router CPU time: lookups, ACLs, encapsulation. Small per packet, but it stacks on every hop.",
  },
  {
    sym: "d_queue",
    title: "Bufferbloat",
    body: "Packets sit in RAM behind bulk flows. This is where real-time UDP for VR often dies — not at the advertised line rate.",
  },
  {
    sym: "d_trans",
    title: "Transmission",
    body: "Clocking bits onto the wire at line rate. A large frame on a modest uplink burns time before photons even leave.",
  },
  {
    sym: "d_prop",
    title: "Propagation",
    body: "Signals travel at a fraction of c in glass. Cross-continent RTT has a physical floor no protocol removes.",
  },
];

export default function Slide5_NodalDelay() {
  return (
    <div className="grid h-full min-h-0 w-full grid-cols-12 gap-x-10 gap-y-10 px-8 py-12 md:px-14 md:py-16 lg:px-20">
      <motion.div
        className="col-span-12 flex flex-col justify-center lg:col-span-5"
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={spring}
      >
        <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-white/35">
          CCN core theory
        </p>
        <h2 className="mt-4 text-left text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Nodal delay
        </h2>
        <p className="mt-8 font-mono text-base leading-relaxed text-white/85 sm:text-lg md:text-xl">
          d<sub className="text-white/45">nodal</sub> = d<sub className="text-white/45">proc</sub>{" "}
          + d<sub className="text-white/45">queue</sub> + d<sub className="text-white/45">trans</sub>{" "}
          + d<sub className="text-white/45">prop</sub>
        </p>
        <p className="mt-8 max-w-md text-left text-sm leading-relaxed text-white/50">
          Every hop sums four terms. For interactive frames,{" "}
          <span className="text-white/80">d_queue</span> and{" "}
          <span className="text-white/80">d_prop</span> usually dominate the story: queues add
          variance; distance adds an uncheatable floor.
        </p>
      </motion.div>

      <div className="col-span-12 grid min-h-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
        {terms.map((t, i) => (
          <motion.article
            key={t.sym}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.05 + i * 0.05 }}
            className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md sm:p-6"
          >
            <span className="font-mono text-xs text-white/45">{t.sym}</span>
            <h3 className="mt-2 text-base font-semibold text-white">{t.title}</h3>
            <p className="mt-3 flex-1 text-left text-sm leading-relaxed text-white/55">{t.body}</p>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
