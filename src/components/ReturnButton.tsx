"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export function ReturnButton() {
  return (
    <div className="fixed top-6 left-6 z-50">
      <motion.a
        href="#"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        whileHover={{ x: -5 }}
        className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-black transition-colors glass-card px-4 py-2 rounded-full"
      >
        <ArrowLeft className="w-4 h-4" />
        Return to Hub
      </motion.a>
    </div>
  );
}
