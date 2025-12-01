"use client";

import { motion } from "framer-motion";
import { Camera, Video, Edit, Layers } from "lucide-react";

const skills = [
  { icon: Video, label: "Video Editing" },
  { icon: Camera, label: "Photography" },
  { icon: Edit, label: "Content Writing" },
  { icon: Layers, label: "Social Media" },
];

export function About() {
  return (
    <section className="py-24 bg-muted/30" id="about">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-lg text-muted-foreground leading-relaxed">
            I am Mahsan, a passionate creative content creator dedicated to bringing ideas to life through visual storytelling. 
            With a keen eye for detail and a love for innovation, I help brands and individuals connect with their audience in meaningful ways.
            I recently completed my HSC and am fully focused on expanding my creative horizons.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="bg-background border border-border p-6 rounded-xl flex flex-col items-center justify-center gap-4 hover:border-primary/50 transition-colors group"
            >
              <div className="p-3 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <skill.icon size={24} />
              </div>
              <span className="font-medium text-sm md:text-base">{skill.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
