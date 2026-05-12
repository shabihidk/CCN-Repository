import { motion } from "framer-motion";
import PredictiveTrackingDemo from "../interactive/PredictiveTrackingDemo.jsx";

const spring = { type: "spring", damping: 22, stiffness: 95 };

export default function Slide7_SoftwareWorkarounds() {
  return (
    <div className="grid h-full min-h-0 w-full grid-cols-12 gap-x-10 gap-y-8 overflow-y-auto px-8 py-12 md:px-14 md:py-16 lg:px-20">
      <motion.div
        className="col-span-12 lg:col-span-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={spring}
      >
        <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-white/35">
          Application layer
        </p>
        <h2 className="mt-4 text-left text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Gaming netcode
        </h2>
        <p className="mt-6 max-w-md text-left text-sm leading-relaxed text-white/55">
          Client-side prediction shows motion immediately, then{" "}
          <span className="text-white/85">rolls back</span> when the server disagrees. Toggle
          packet loss and ping to see the snap back to truth.
        </p>
      </motion.div>

      <motion.div
        className="col-span-12 lg:col-span-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...spring, delay: 0.05 }}
      >
        <PredictiveTrackingDemo className="max-w-none" />
      </motion.div>
    </div>
  );
}
