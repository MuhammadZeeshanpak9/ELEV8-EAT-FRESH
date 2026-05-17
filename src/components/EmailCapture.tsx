"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

export function EmailCapture() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    // Formspree logic goes here in the future
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 1000);
  };

  return (
    <section className="py-20 px-6 z-10 relative">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-md mx-auto"
      >
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold mb-2 text-black">Stay Updated</h3>
          <p className="text-gray-500">Get notified when we launch.</p>
        </div>

        <form onSubmit={handleSubmit} className="relative flex items-center">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full bg-white/50 border border-gray-200 rounded-full py-4 pl-6 pr-16 text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-primary/50 focus:border-transparent backdrop-blur-sm shadow-sm transition-all"
            required
          />
          <button
            type="submit"
            disabled={status === "loading" || status === "success"}
            className="absolute right-2 p-2 rounded-full bg-black text-white hover:bg-gray-800 transition-colors disabled:opacity-50"
          >
            {status === "success" ? (
              <div className="w-6 h-6 flex items-center justify-center">✓</div>
            ) : (
              <Send className="w-5 h-5" />
            )}
          </button>
        </form>
        
        {status === "success" && (
          <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="text-center text-sm text-green-600 mt-4"
          >
            Thank you! We'll be in touch.
          </motion.p>
        )}
      </motion.div>
    </section>
  );
}
