"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function GalaxyBackground() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Soft animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-indigo-50/10 to-white" />
      
      {/* Floating Organic Particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-indigo-primary/20"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%'
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, 50, 0],
            rotate: [0, 360],
            scale: [1, 1.5, 1],
            opacity: [0.2, 0.6, 0.2]
          }}
          transition={{
            duration: 10 + Math.random() * 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 5
          }}
        />
      ))}

      {/* Large Organic Glowing Blobs */}
      <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-indigo-primary/5 blur-3xl organic-blob animate-drift" style={{ animationDelay: '0s' }} />
      <div className="absolute bottom-[10%] right-[10%] w-[600px] h-[600px] bg-purple-50/40 blur-3xl organic-blob animate-drift" style={{ animationDelay: '-5s', animationDirection: 'reverse' }} />
      <div className="absolute top-[40%] right-[30%] w-96 h-96 bg-indigo-100/30 blur-3xl organic-blob animate-drift" style={{ animationDelay: '-2s' }} />

      {/* Subtle organic texture mask */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle at 2px 2px, black 1px, transparent 0)",
          backgroundSize: "40px 40px" 
        }}
      />
    </div>
  );
}
