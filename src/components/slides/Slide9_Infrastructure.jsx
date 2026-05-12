import React from "react";
import { motion } from "framer-motion";
import { Server, Zap, MapPin } from "lucide-react";

const spring = { type: "spring", damping: 25, stiffness: 120 };

export default function Slide9_Infrastructure() {
  return (
    <div className="grid h-full w-full grid-cols-12 gap-0 bg-[#0a0a0a] text-white">
      
      {/* LEFT: PHYSICAL DISTANCE (MEC) */}
      <motion.div 
        className="col-span-6 flex flex-col justify-center p-16 border-r border-white/5"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={spring}
      >
        <div className="flex items-center gap-3 text-white/30 mb-8">
          <MapPin size={18} />
          <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Physical Layer</span>
        </div>

        <h2 className="text-6xl font-bold tracking-tighter mb-10 leading-[1.1]">
          Shortening <br /> the Path
        </h2>

        <div className="space-y-10 max-w-lg">
          <div className="group">
            <h3 className="text-xl font-medium mb-3 text-white/90">Mobile Edge Computing</h3>
            <p className="text-white/40 text-sm leading-relaxed">
              We are bound by the speed of light. To lower <span className="font-mono text-white/60">d_prop</span>, we must physically move the compute from remote data centers to the local metro exchange.
            </p>
          </div>

          {/* DISTANCE VISUALIZER (CLEAN) */}
          <div className="relative h-20 w-full bg-white/[0.02] rounded-xl border border-white/5 flex items-center px-8 overflow-hidden">
             <div className="flex justify-between w-full items-center z-10">
                <div className="flex flex-col items-center">
                   <Server size={16} className="text-white/20 mb-1" />
                   <span className="text-[9px] text-white/20 uppercase tracking-tighter">Remote Cloud</span>
                </div>
                
                <div className="h-[1px] flex-1 bg-white/5 mx-6 relative">
                   <motion.div 
                    animate={{ x: [0, 160, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-[1.5px] h-1 w-4 rounded-full bg-white/40 shadow-[0_0_8px_rgba(255,255,255,0.2)]"
                   />
                </div>

                <div className="flex flex-col items-center">
                   <Zap size={16} className="text-white/60 mb-1" />
                   <span className="text-[9px] text-white/60 font-bold uppercase tracking-tighter">Edge Node</span>
                </div>
             </div>
          </div>
          <p className="text-[11px] text-white/20 italic">"Physics first, marketing second." — Reducing distance is the only true fix for propagation delay.</p>
        </div>
      </motion.div>

      {/* RIGHT: LOGICAL PRIORITY (5G URLLC) */}
      <motion.div 
        className="col-span-6 flex flex-col justify-center p-16"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ ...spring, delay: 0.2 }}
      >
        <div className="flex items-center gap-3 text-white/30 mb-8">
          <Zap size={18} />
          <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Network Policy</span>
        </div>

        <h2 className="text-6xl font-bold tracking-tighter mb-10 leading-[1.1]">
          The Express <br /> Lane
        </h2>

        <div className="space-y-10 max-w-lg">
          <div className="group">
            <h3 className="text-xl font-medium mb-3 text-white/90">5G URLLC & Slicing</h3>
            <p className="text-white/40 text-sm leading-relaxed">
              Standard networks are "Best Effort." 5G <span className="text-white/70">Network Slicing</span> carves out a logical partition that prioritizes VR packets over background traffic.
            </p>
          </div>

          {/* NETWORK SLICE VISUALIZER (CLEAN) */}
          <div className="space-y-2 opacity-80">
             {/* Common Slice */}
             <div className="h-7 w-full bg-white/[0.03] rounded border border-white/5 flex items-center px-4 justify-between">
                <span className="text-[9px] text-white/20 uppercase">Best-Effort Traffic</span>
                <div className="flex gap-1">
                   {[...Array(5)].map((_, i) => <div key={i} className="w-3 h-[2px] bg-white/5 rounded-full" />)}
                </div>
             </div>
             
             {/* Priority Slice */}
             <div className="h-10 w-full bg-white/[0.07] rounded border border-white/10 flex items-center px-4 justify-between relative overflow-hidden">
                <span className="text-[9px] text-white/80 font-bold uppercase z-10 tracking-widest">VR / AR Slice</span>
                <div className="flex gap-2 z-10">
                   <motion.div 
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-6 h-1 bg-white/60 rounded-full" 
                   />
                   <motion.div 
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
                    className="w-6 h-1 bg-white/60 rounded-full" 
                   />
                </div>
             </div>

             {/* Background Slice */}
             <div className="h-7 w-full bg-white/[0.03] rounded border border-white/5 flex items-center px-4 justify-between">
                <span className="text-[9px] text-white/20 uppercase">IoT / Static</span>
                <div className="flex gap-1">
                   {[...Array(3)].map((_, i) => <div key={i} className="w-2 h-[2px] bg-white/5 rounded-full" />)}
                </div>
             </div>
          </div>

          <p className="text-[12px] text-white/30 leading-relaxed">
            Isolation is policy. By reserving resources, we ensure the <span className="text-white/60">20ms budget</span> isn't ruined by a background smartphone update.
          </p>
        </div>
      </motion.div>

    </div>
  );
}