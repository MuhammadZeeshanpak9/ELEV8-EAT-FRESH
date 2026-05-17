"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";

export function Teaser() {
  return (
    <section className="py-20 px-6 max-w-5xl mx-auto z-10 relative">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative aspect-video w-full overflow-hidden glass-card group cursor-pointer border border-white/40"
        style={{ borderRadius: '40px 120px 40px 120px' }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-primary/5 to-white/20" />
        
        {/* Placeholder for future video/Lottie/MP4 */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div 
            className="w-24 h-24 bg-white/60 backdrop-blur-md flex items-center justify-center shadow-xl group-hover:bg-white group-hover:scale-110 transition-all duration-500"
            style={{ borderRadius: '50% 50% 50% 50% / 60% 40% 60% 40%' }}
            animate={{ borderRadius: ['50% 50% 50% 50% / 60% 40% 60% 40%', '40% 60% 40% 60% / 50% 50% 50% 50%', '50% 50% 50% 50% / 60% 40% 60% 40%'] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Play className="w-10 h-10 text-indigo-primary ml-1" />
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-10 right-10 flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="h-2 flex-1 bg-white/40 rounded-full overflow-hidden backdrop-blur-sm">
            <div className="h-full w-1/3 bg-indigo-primary rounded-full" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
