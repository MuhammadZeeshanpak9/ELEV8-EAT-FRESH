"use client";

import { motion } from "framer-motion";
import { Globe, MessageCircle, Mail, Video } from "lucide-react";

export function SocialLinks() {
  const socials = [
    { icon: Globe, href: "#" },
    { icon: MessageCircle, href: "#" },
    { icon: Mail, href: "#" },
    { icon: Video, href: "#" },
  ];

  return (
    <section className="py-12 z-10 relative">
      <div className="flex justify-center gap-6">
        {socials.map((social, index) => {
          const Icon = social.icon;
          return (
            <motion.a
              key={index}
              href={social.href}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5, scale: 1.1 }}
              className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-gray-500 hover:text-black hover:border-black/20 transition-all"
            >
              <Icon className="w-5 h-5" />
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}
