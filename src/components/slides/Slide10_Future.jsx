import React from "react";
import { motion } from "framer-motion";
import { Activity, Globe, Cpu } from "lucide-react";

const spring = { type: "spring", damping: 28, stiffness: 100 };

export default function Slide10_Future() {
  return (
    <div className="grid h-full w-full grid-cols-12 bg-[#0a0a0a] text-white">
      
      {/* LEFT: THE VISION */}
      <div className="col-span-7 flex flex-col justify-center p-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring}
        >
          <div className="flex items-center gap-3 text-white/30 mb-6">
            <Globe size={18} />
            <span className="text-[10px] font-bold uppercase tracking-[0.4em]">The Next Frontier</span>
          </div>
          
          <h2 className="text-8xl font-bold tracking-tighter leading-[0.9] mb-8">
            Targeting <br />
            <span className="text-white/10">Microsecond</span> <br />
            Latency
          </h2>
          
          <p className="text-white/30 text-xl max-w-md leading-relaxed">
            Moving beyond 5G—the era of the <span className="text-white/70">Tactile Internet</span>.
          </p>
        </motion.div>
      </div>

      {/* RIGHT: THE TECH */}
      <div className="col-span-5 flex flex-col justify-center p-12 bg-white/[0.01] border-l border-white/5 relative overflow-hidden">
        
        {/* Extremely subtle haptic visualizer */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
           {[...Array(3)].map((_, i) => (
             <motion.div
               key={i}
               className="absolute inset-0 border border-white rounded-full"
               initial={{ scale: 0.5, opacity: 0 }}
               animate={{ scale: 2, opacity: [0, 1, 0] }}
               transition={{ duration: 5, repeat: Infinity, delay: i * 1.5 }}
             />
           ))}
        </div>

        <div className="space-y-16 relative z-10">
          
          {/* Haptic Loop */}
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...spring, delay: 0.2 }}
          >
            <div className="p-2 w-fit text-white/40">
              <Activity size={22} />
            </div>
            <h3 className="text-xl font-medium text-white/90">The Haptic Loop</h3>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              Tactile feedback requires a 1ms round-trip to enable remote robotics and cross-continent surgery.
            </p>
          </motion.div>

          {/* JCAS Section */}
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...spring, delay: 0.4 }}
          >
            <div className="p-2 w-fit text-white/40">
              <Cpu size={22} />
            </div>
            <h3 className="text-xl font-medium text-white/90">Integrated Sensing</h3>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              6G introduces <span className="text-white/60">Joint Communication & Sensing</span>, allowing the network itself to track objects in real-time.
            </p>
          </motion.div>

          {/* Technical Stat */}
          <motion.div 
            className="pt-10 border-t border-white/5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <div className="text-5xl font-mono font-light text-white/80 tracking-tighter">0.1ms</div>
            <div className="text-[9px] uppercase tracking-[0.3em] text-white/20 mt-2">Target Air-Interface Latency</div>
          </motion.div>
          
        </div>
      </div>

    </div>
  );
}