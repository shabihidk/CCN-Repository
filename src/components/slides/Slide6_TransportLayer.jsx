import { motion } from "framer-motion";

const spring = { type: "spring", damping: 22, stiffness: 95 };

const cols = [
  {
    tag: "TCP",
    title: "Head-of-line blocking",
    body: "In-order, reliable delivery: one lost segment can freeze the whole byte stream until a retransmit lands. A single gap becomes a full hitch for VR ticks.",
  },
  {
    tag: "UDP",
    title: "Fast but blind",
    body: "Fire-and-forget. Fine when codecs conceal loss. Brutal when the dropped datagram was pose data — the next frame is already wrong.",
  },
  {
    tag: "QUIC",
    title: "Multiplexed streams",
    body: "Runs over UDP with parallel streams. Loss on one stream does not block the others — tracking and bulk traffic share a connection more safely.",
  },
];

export default function Slide6_TransportLayer() {
  return (
    <div className="flex h-full min-h-0 w-full flex-col px-8 py-12 md:px-14 md:py-16 lg:px-20">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={spring}>
        <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-white/35">
          Transport layer
        </p>
        <h2 className="mt-3 max-w-3xl text-left text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          The protocol struggle
        </h2>
      </motion.div>

      <div className="mt-10 grid min-h-0 flex-1 grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
        {cols.map((c, i) => (
          <motion.article
            key={c.tag}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.06 + i * 0.07 }}
            className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md sm:p-8"
          >
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/40">
              {c.tag}
            </span>
            <h3 className="mt-4 text-lg font-semibold tracking-tight text-white sm:text-xl">{c.title}</h3>
            <p className="mt-5 flex-1 text-left text-sm leading-relaxed text-white/60 sm:text-[15px]">
              {c.body}
            </p>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
