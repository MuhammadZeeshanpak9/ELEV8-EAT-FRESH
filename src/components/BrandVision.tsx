"use client";

import { motion } from "framer-motion";
import { Sprout, Droplets, Apple } from "lucide-react";

export function BrandVision() {
  const cards = [
    { title: "Organic", desc: "Pure, natural ingredients sourced directly from the earth.", icon: Sprout },
    { title: "Purity", desc: "Clean processes ensuring the highest quality of freshness.", icon: Droplets },
    { title: "Vitality", desc: "Nourishing the body and soul with wholesome goodness.", icon: Apple },
  ];

  return (
    <section className="py-24 px-6 max-w-6xl mx-auto z-10 relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl font-medium tracking-tight text-black">Natural Philosophy</h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8, ease: "easeOut" }}
              whileHover={{ y: -10 }}
              className="glass-card p-10 text-center hover:shadow-2xl transition-all duration-500 group border border-white/40"
              style={{ borderRadius: '30px 100px 30px 100px' }}
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-indigo-primary/5 flex items-center justify-center group-hover:bg-indigo-primary/10 transition-colors group-hover:scale-110 duration-500">
                <Icon className="w-8 h-8 text-indigo-primary/70 group-hover:text-indigo-primary transition-colors" />
              </div>
              <h3 className="text-2xl font-medium mb-4 text-black">{card.title}</h3>
              <p className="text-gray-500 font-light leading-relaxed">{card.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
