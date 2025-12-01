"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background text-foreground px-6 md:px-20 pt-24 md:pt-0">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] opacity-50 animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[100px] opacity-50 animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center md:text-left space-y-6"
        >
          <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-2 border border-primary/20">
            Available for Freelance
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">Mahsan</span>
            <br />
            <span className="text-3xl md:text-5xl lg:text-6xl text-muted-foreground">Creative Creator</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-lg mx-auto md:mx-0 leading-relaxed">
            I craft compelling visual stories that captivate audiences. 
            Specializing in high-end video editing, photography, and digital content creation.
          </p>

          <div className="pt-8 flex items-center justify-center md:justify-start gap-8 text-muted-foreground">
            <div className="text-center md:text-left">
              <p className="text-2xl font-bold text-foreground">2+</p>
              <p className="text-sm">Years Exp.</p>
            </div>
            <div className="w-px h-10 bg-border" />
            <div className="text-center md:text-left">
              <p className="text-2xl font-bold text-foreground">50+</p>
              <p className="text-sm">Projects Done</p>
            </div>
            <div className="w-px h-10 bg-border" />
            <div className="text-center md:text-left">
              <p className="text-2xl font-bold text-foreground">100%</p>
              <p className="text-sm">Satisfaction</p>
            </div>
          </div>
        </motion.div>

        {/* Image Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative mx-auto md:ml-auto"
        >
          <div className="relative w-[280px] h-[350px] md:w-[400px] md:h-[500px]">
            {/* Decorative Frame */}
            <div className="absolute inset-0 border-2 border-primary/30 rounded-2xl transform translate-x-4 translate-y-4 z-0" />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-blue-500/20 rounded-2xl transform -translate-x-4 -translate-y-4 z-0 blur-sm" />
            
            {/* Main Image */}
            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl z-10 border border-white/10 bg-muted">
               <Image
                src="/assets/mahsan.jpg"
                alt="Mahsan - Creative Content Creator"
                fill
                className="object-cover"
                priority
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
              
              {/* Floating Badge */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute bottom-6 left-6 right-6 p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl"
              >
                <p className="text-white font-medium text-sm">"Creativity is intelligence having fun."</p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
