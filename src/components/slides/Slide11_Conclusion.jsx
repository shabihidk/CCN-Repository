import React from "react";
import { motion } from "framer-motion";
import { Github, MessageCircle } from "lucide-react";

const spring = { type: "spring", damping: 30, stiffness: 100 };

export default function Slide11_Conclusion() {
  return (
    <div className="grid h-full w-full grid-cols-12 bg-[#0a0a0a] text-white">
      
      {/* LEFT: THE FINAL SYNTHESIS */}
      <div className="col-span-7 flex flex-col justify-center p-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring}
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.4em] text-blue-500 mb-6">
            Final Synthesis
          </p>
          
          <h2 className="text-6xl font-bold tracking-tighter leading-[1.1] mb-12">
            Physics vs. <br />
            <span className="text-white/30 italic">Perception</span>
          </h2>

          <div className="space-y-6 max-w-xl">
            <p className="text-xl text-white/60 leading-relaxed">
              We cannot beat the speed of light—so we cheat. We solve the latency problem through a 
              <span className="text-white"> triple-layered defense:</span>
            </p>

            {/* RECAP VISUAL */}
            <div className="space-y-3 pt-4">
               {[
                 { label: "Infrastructure", tech: "Edge Computing & 5G Slicing", icon: "01" },
                 { label: "Transport", tech: "QUIC & Multiplexed UDP", icon: "02" },
                 { label: "Perception", tech: "Timewarp & Foveated Rendering", icon: "03" }
               ].map((item, i) => (
                 <motion.div 
                    key={i}
                    className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/5"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + (i * 0.1) }}
                 >
                    <span className="text-[10px] font-mono text-blue-500 font-bold">{item.icon}</span>
                    <div className="flex flex-col">
                       <span className="text-[10px] uppercase tracking-widest text-white/30">{item.label}</span>
                       <span className="text-sm font-medium text-white/80">{item.tech}</span>
                    </div>
                 </motion.div>
               ))}
            </div>
            
            <p className="pt-8 text-sm text-white/30 italic font-light">
              "The network supplies the constraints; the engineering stack supplies the alibis."
            </p>
          </div>
        </motion.div>
      </div>

      {/* RIGHT: Q&A + FOOTER */}
      <div className="col-span-5 flex flex-col justify-center p-16 bg-white/[0.01] border-l border-white/5">
        <motion.div
          className="space-y-12"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...spring, delay: 0.4 }}
        >
          <div>
            <h1 className="text-9xl font-bold tracking-tighter text-white">Q&A</h1>
          </div>

          <div className="space-y-6 pt-12 border-t border-white/5">
             <div className="flex items-start gap-4 group cursor-pointer">
                <div className="p-2 rounded-lg bg-white/5 group-hover:bg-blue-500/20 transition-colors text-white/40 group-hover:text-blue-400">
                   <Github size={20} />
                </div>
                <div>
                   
                </div>
             </div>
             
             <p className="text-[11px] leading-relaxed text-white/20 max-w-xs">
      
             </p>
          </div>
        </motion.div>
      </div>

    </div>
  );
}