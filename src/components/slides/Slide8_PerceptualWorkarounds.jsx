import React, { useState } from "react";
import { motion } from "framer-motion";
import { Eye, RotateCcw } from "lucide-react";

const spring = { type: "spring", damping: 25, stiffness: 120 };

export default function Slide8_PerceptualWorkarounds() {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <div className="grid h-full w-full grid-cols-12 gap-0 bg-[#0a0a0a] text-white">
      
      {/* LEFT: ASYNCHRONOUS TIMEWARP */}
      <motion.div 
        className="col-span-5 flex flex-col justify-center p-16 border-r border-white/5"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={spring}
      >
        <div className="flex items-center gap-3 text-white/30 mb-8">
          <RotateCcw size={18} />
          <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Defense Layer: Perception</span>
        </div>
        
        <h2 className="text-6xl font-bold tracking-tighter mb-10 leading-[1.1]">
          Asynchronous <br /> Timewarp
        </h2>

        <div className="space-y-8 max-w-lg">
          <p className="text-white/40 text-sm leading-relaxed">
            When the network drops a packet, the frame is late. Instead of a freeze, the headset 
            <span className="text-white/70"> warps the previous frame </span> 
            locally to match your new head orientation.
          </p>
          
          <div className="bg-white/[0.02] p-6 rounded-xl border border-white/5">
            <h4 className="text-white/80 text-[10px] font-bold uppercase tracking-widest mb-3">The Mechanism</h4>
            <p className="text-xs text-white/40 leading-relaxed italic">
              "A 2D mathematical rotation that buys the network an extra 11ms—the duration of one frame at 90Hz—without requiring a server re-render."
            </p>
          </div>
        </div>
      </motion.div>

      {/* RIGHT: FOVEATED RENDERING */}
      <motion.div 
        className="col-span-7 flex flex-col justify-center p-16"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ ...spring, delay: 0.2 }}
      >
        <div className="flex items-center gap-3 text-white/30 mb-8">
          <Eye size={18} />
          <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Strategy: Payload Reduction</span>
        </div>

        <h2 className="text-6xl font-bold tracking-tighter mb-10 leading-[1.1]">
          Foveated <br /> Rendering
        </h2>

        <p className="text-white/40 text-sm mb-12 max-w-md leading-relaxed">
          The human eye only sees clearly in a 5° central zone. We track the gaze and 
          <span className="text-white/70"> concentrate the network budget </span> 
          exclusively on what the user is actually looking at.
        </p>

        {/* INTERACTIVE SIMULATOR (MONOCHROMATIC) */}
        <div 
          className="relative h-64 w-full rounded-2xl border border-white/5 bg-white/[0.01] overflow-hidden cursor-none"
          onMouseMove={handleMouseMove}
        >
          {/* Blurred Background */}
          <div className="absolute inset-0 flex items-center justify-center blur-sm opacity-10">
            <div className="grid grid-cols-10 gap-6">
              {[...Array(40)].map((_, i) => (
                <div key={i} className="h-6 w-6 rounded bg-white" />
              ))}
            </div>
          </div>

          {/* Sharp Lens (The Fovea) */}
          <div 
            className="absolute h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20 shadow-[0_0_40px_rgba(255,255,255,0.05)] pointer-events-none overflow-hidden bg-[#0a0a0a]"
            style={{ left: `${mousePos.x}%`, top: `${mousePos.y}%` }}
          >
            <div 
              className="absolute h-[400px] w-[600px] flex items-center justify-center opacity-80"
              style={{ 
                left: `-${mousePos.x * 4.5}px`, 
                top: `-${mousePos.y * 2.5}px` 
              }}
            >
              <div className="grid grid-cols-10 gap-6">
                {[...Array(40)].map((_, i) => (
                  <div key={i} className="h-6 w-6 rounded bg-white shadow-[0_0_10px_rgba(255,255,255,0.2)]" />
                ))}
              </div>
            </div>
          </div>

          <div className="absolute bottom-4 right-6 text-[9px] text-white/20 font-mono tracking-tighter">
            GAZE_COORDINATES: {mousePos.x.toFixed(0)}, {mousePos.y.toFixed(0)}
          </div>
        </div>
        
        <p className="mt-6 text-[11px] text-white/20 italic">
          Gaze tracking reduces streaming payload by up to 60% with zero perceived loss in quality.
        </p>
      </motion.div>

    </div>
  );
}