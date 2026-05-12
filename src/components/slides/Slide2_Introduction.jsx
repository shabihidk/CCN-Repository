import { motion } from "framer-motion";

const spring = { type: "spring", damping: 22, stiffness: 95 };

const steps = ["User input", "Network transit", "Cloud rendering", "Display refresh"];

export default function Slide2_Introduction() {
  return (
    <div className="grid h-full min-h-0 w-full grid-cols-12 gap-x-8 gap-y-10 px-8 py-12 md:px-14 md:py-16 lg:px-20">
      <motion.div
        className="col-span-12 flex flex-col justify-center md:col-span-5 lg:col-span-4"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={spring}
      >
        <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-white/35">
          Defining the domain
        </p>
        <h2 className="mt-4 text-left text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
          The shift to determinism
        </h2>
        <p className="mt-8 max-w-md text-left text-sm leading-relaxed text-white/55 sm:text-base">
          This topic is{" "}
          <span className="text-white/85">real-time, interactive streaming</span>: when each
          packet should arrive matters more than headline throughput.
        </p>
        <p className="mt-5 max-w-md text-left text-sm leading-relaxed text-white/45">
          Bits per second still help — but the hard problem is timing across the whole pipeline.
        </p>
      </motion.div>

      <motion.div
        className="col-span-12 flex flex-col justify-center md:col-span-7 lg:col-span-8"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...spring, delay: 0.06 }}
      >
        <p className="mb-6 text-left text-[10px] font-medium uppercase tracking-[0.25em] text-white/30">
          One frame&apos;s journey
        </p>
        <div className="flex flex-wrap items-center gap-y-4">
          {steps.map((label, i) => (
            <div key={label} className="flex items-center">
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm font-medium text-white/80 backdrop-blur-md sm:min-w-[9rem] sm:px-5 sm:text-center">
                {label}
              </div>
              {i < steps.length - 1 && (
                <div className="mx-2 h-px w-8 shrink-0 bg-white/15 sm:w-12" aria-hidden />
              )}
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-2xl text-left text-xs leading-relaxed text-white/40 sm:text-sm">
          Each arrow adds delay and variance. AR/VR budgets every stage together — not only the
          network leg.
        </p>
      </motion.div>
    </div>
  );
}
