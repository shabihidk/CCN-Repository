import { motion } from "framer-motion";

const spring = { type: "spring", damping: 22, stiffness: 95 };

const cards = [
  {
    k: "Bandwidth",
    t: "The 10-lane highway",
    b: "Width of the pipe. Ten lanes do not help if the speed limit is ten miles per hour — more throughput does not create lower delay by itself.",
  },
  {
    k: "Latency",
    t: "The speed limit",
    b: "Transit delay per bit, bounded by light in fiber and by serialization and switching time. Physics sets a floor.",
  },
  {
    k: "Jitter",
    t: "Stop-and-go traffic",
    b: "Variance in delay. A steady high path is often easier to model than one that spikes and stalls — engines and predictors hate random gaps.",
  },
];

export default function Slide4_NetworkFundamentals() {
  return (
    <div className="flex h-full min-h-0 w-full flex-col px-8 py-12 md:px-14 md:py-16 lg:px-20">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={spring}>
        <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-white/35">
          The highway analogy
        </p>
        <h2 className="mt-3 max-w-3xl text-left text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Three different bottlenecks
        </h2>
      </motion.div>

      <div className="mt-10 grid min-h-0 flex-1 grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6">
        {cards.map((c, i) => (
          <motion.article
            key={c.k}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.06 + i * 0.07 }}
            whileHover={{
              scale: 1.01,
              borderColor: "rgba(255,255,255,0.18)",
              transition: { type: "spring", stiffness: 400, damping: 28 },
            }}
            className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md sm:p-8"
          >
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/40">
              {c.k}
            </span>
            <h3 className="mt-4 text-xl font-semibold tracking-tight text-white sm:text-2xl">{c.t}</h3>
            <p className="mt-5 flex-1 text-left text-sm leading-relaxed text-white/60 sm:text-[15px]">
              {c.b}
            </p>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
