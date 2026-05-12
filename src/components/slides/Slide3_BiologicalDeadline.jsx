import { motion } from "framer-motion";

const spring = { type: "spring", damping: 22, stiffness: 95 };

const budget = [
  { label: "Sensor sampling", pct: 18 },
  { label: "GPU render", pct: 35 },
  { label: "Network transit", pct: 32 },
  { label: "Display / scan", pct: 15 },
];

export default function Slide3_BiologicalDeadline() {
  return (
    <div className="grid h-full min-h-0 w-full grid-cols-12 gap-x-10 gap-y-12 px-8 py-12 md:px-14 md:py-16 lg:px-20">
      <motion.div
        className="col-span-12 flex flex-col justify-center lg:col-span-5"
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={spring}
      >
        <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-white/35">
          The human problem
        </p>
        <h2 className="mt-4 text-left text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
          Motion-to-photon deadline
        </h2>
        <p className="mt-8 max-w-lg text-left text-sm leading-relaxed text-white/55 sm:text-base">
          <span className="text-white">VR</span> often needs total MTP under about{" "}
          <span className="text-white">20 ms</span>.{" "}
          <span className="text-white">Passthrough AR</span> targets roughly{" "}
          <span className="text-white">7 ms</span> for comfortable fusion with the real world.
        </p>
        <p className="mt-6 max-w-lg text-left text-sm leading-relaxed text-white/50">
          Mirror test: if your reflection lagged behind you, you would trust it less. When the
          screen lags your head, the brain can read that mismatch as{" "}
          <span className="text-white/80">poisoning</span> — nausea, dizziness, disorientation.
        </p>
      </motion.div>

      <motion.div
        className="col-span-12 flex flex-col justify-center lg:col-span-7"
        initial={{ opacity: 0, x: 14 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ ...spring, delay: 0.05 }}
      >
        <p className="mb-6 text-left text-[10px] font-medium uppercase tracking-[0.25em] text-white/30">
          ~20 ms budget (illustrative split)
        </p>
        <div className="flex max-w-xl flex-col gap-4">
          {budget.map((row, i) => (
            <motion.div
              key={row.label}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...spring, delay: 0.08 + i * 0.06 }}
              className="flex items-center gap-4"
            >
              <span className="w-36 shrink-0 text-left text-xs text-white/45 sm:text-sm">
                {row.label}
              </span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/[0.07]">
                <motion.div
                  className="h-full rounded-full bg-white/25"
                  initial={{ width: 0 }}
                  animate={{ width: `${row.pct}%` }}
                  transition={{ duration: 0.8, delay: 0.15 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <span className="w-10 shrink-0 text-right text-xs tabular-nums text-white/35">
                {row.pct}%
              </span>
            </motion.div>
          ))}
        </div>
        <p className="mt-8 max-w-lg text-left text-xs text-white/35 sm:text-sm">
          Percentages are pedagogical, not a lab trace — they show how fast the budget disappears
          before bits even leave the building.
        </p>
      </motion.div>
    </div>
  );
}
