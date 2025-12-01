"use client";

import { motion } from "framer-motion";
import { Instagram, Linkedin, Facebook, Youtube } from "lucide-react";

const socials = [
  { 
    icon: Facebook, 
    href: "https://www.facebook.com/share/1Yz4A8wjok/", 
    label: "Facebook",
    color: "text-blue-600 bg-blue-600 text-white border-blue-600/20"
  },
  { 
    icon: Linkedin, 
    href: "https://www.linkedin.com/in/mahsan-ahsan-531565283/", 
    label: "LinkedIn",
    color: "text-blue-700 bg-blue-700 text-white border-blue-700/20"
  },
  { 
    icon: Instagram, 
    href: "https://www.instagram.com/oasis_.raiyann._7?igsh=MW8wZGQzNW8yZXpxbQ==", 
    label: "Instagram",
    color: "text-pink-600 bg-pink-600 text-white border-pink-600/20"
  },
  { 
    icon: Youtube, 
    href: "https://www.youtube.com/@MahsanAhshan", 
    label: "Youtube",
    color: "text-red-600 bg-red-600 text-white border-red-600/20"
  },
];

export function SocialSidebar() {
  return (
    <div className="fixed left-0 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4 p-4">
      {socials.map((social, index) => (
        <motion.a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 1.5 + index * 0.1, duration: 0.5 }}
          whileHover={{ x: 5, scale: 1.1 }}
          className={`bg-background/80 backdrop-blur-sm border p-2 rounded-full transition-all shadow-lg ${social.color}`}
          aria-label={social.label}
        >
          <social.icon size={16} />
        </motion.a>
      ))}
      <motion.div
        initial={{ height: 0 }}
        animate={{ height: 100 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="w-px bg-border mx-auto mt-4"
      />
    </div>
  );
}
