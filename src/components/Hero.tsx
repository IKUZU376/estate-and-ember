"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-start bg-brand-bg overflow-hidden">
      {/* Background Image with Cinematic Overlay */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.05, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.35 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          className="w-full h-full bg-[url('https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center"
        />
        {/* Subtle radial and linear dark overlays for contrast */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#181311_85%)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-bg via-brand-bg/80 to-transparent lg:to-brand-bg/25" />
      </div>

      {/* Hero Content - Editorial Left Alignment */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full pt-16">
        <div className="max-w-3xl text-left">
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-xs lg:text-sm tracking-[0.45em] uppercase text-brand-terracotta font-sans block mb-6"
          >
            A Sensory Pilgrimage
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-brand-primary tracking-tight mb-8 leading-[1.1]"
          >
            Where Heritage Meets <br />
            <span className="italic text-brand-gold font-normal">Symphonic Roast</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="text-sm md:text-base lg:text-lg font-sans text-brand-secondary tracking-wide max-w-xl mb-12 leading-relaxed"
          >
            Estate & Ember curates rare, single-origin beans slowly roasted over seasoned cherrywood. 
            Every cup is an editorial on coffee craft.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-6"
          >
            <a
              href="#reserve"
              className="w-full sm:w-auto px-8 py-3.5 bg-brand-gold text-brand-bg hover:bg-transparent hover:text-brand-gold border border-brand-gold text-xs tracking-[0.25em] uppercase font-sans font-medium transition-all duration-500 rounded-full text-center"
            >
              Reserve a Table
            </a>
            <a
              href="#heritage"
              className="w-full sm:w-auto px-8 py-3.5 border border-brand-primary/10 hover:border-brand-gold text-brand-primary hover:text-brand-gold text-xs tracking-[0.25em] uppercase font-sans transition-all duration-500 rounded-full text-center"
            >
              Our Story
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 1.8, duration: 1.2 }}
        className="absolute bottom-10 right-6 lg:right-10 z-10 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] tracking-[0.4em] uppercase text-brand-secondary font-sans writing-mode-vertical rotate-180">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          className="text-brand-gold"
        >
          <ArrowDown size={14} className="opacity-80" />
        </motion.div>
      </motion.div>
    </section>
  );
}
