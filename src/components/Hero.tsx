"use client";

import { motion } from "framer-motion";
import { Leaf } from "lucide-react";

export function Hero({ brandName, subtitle }: { brandName: string, subtitle: string }) {
  return (
    <section className="relative pt-32 pb-20 px-6 flex flex-col items-center text-center z-10 overflow-hidden">
      
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="mb-8 relative z-10 w-full max-w-4xl"
      >
        <motion.div 
          className="w-28 h-28 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] bg-indigo-primary/10 border border-indigo-primary/20 flex items-center justify-center mb-8 mx-auto relative overflow-hidden group shadow-lg shadow-indigo-primary/5"
          animate={{ 
            borderRadius: ["40% 60% 70% 30% / 40% 50% 60% 50%", "70% 30% 50% 50% / 30% 30% 70% 70%", "40% 60% 70% 30% / 40% 50% 60% 50%"],
            y: [-5, 5, -5],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-indigo-primary/20 to-transparent transform translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-in-out rounded-full" />
          <motion.div
             animate={{ rotate: [-10, 10, -10] }}
             transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Leaf className="w-12 h-12 text-indigo-primary" />
          </motion.div>
        </motion.div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight mb-8 text-black drop-shadow-sm">
          {brandName}
        </h1>
        
        {/* Highly Prominent Coming Soon - Organic Style */}
        <div className="relative inline-block mb-12">
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4, duration: 1, type: "spring", bounce: 0.5 }}
            className="relative bg-black text-white px-12 py-5 md:px-20 md:py-8 rounded-[50px] shadow-2xl shadow-indigo-primary/30 overflow-hidden group border border-white/10"
          >
            {/* Flowing water/sheen effect */}
            <motion.div 
              className="absolute inset-0 w-[200%] h-[200%] bg-gradient-to-b from-white/10 via-white/30 to-white/10 rounded-full"
              animate={{ y: ["-100%", "50%"], x: ["-20%", "20%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              style={{ filter: 'blur(8px)' }}
            />
            
            <motion.span 
              className="relative z-10 inline-block text-3xl md:text-5xl font-black tracking-[0.15em] uppercase text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-50 to-white"
              animate={{ opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              Coming Soon
            </motion.span>
          </motion.div>
          
          {/* Subtle breathing glow */}
          <motion.div 
            className="absolute inset-0 bg-indigo-primary/20 blur-3xl -z-10 rounded-full"
            animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        
        <motion.h2 
          className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto font-light leading-relaxed tracking-wide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          {subtitle}
        </motion.h2>
      </motion.div>
    </section>
  );
}
