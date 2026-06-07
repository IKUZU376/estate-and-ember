"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

const testimonials: Testimonial[] = [
  {
    quote: "The roasted cherrywood depth is unlike anything I have ever experienced. Estate & Ember is truly the Champagne of coffee brands.",
    author: "Vogue Living",
    role: "Editorial Review",
  },
  {
    quote: "They do not compromise. Every single origin pour-over is a masterclass in origin terroir. An absolute requirement for the purist.",
    author: "The Coffee Critic",
    role: "Culinary Journal",
  },
  {
    quote: "Being an Estate Club member has elevated my daily morning. The monthly single-lot roasts are absolute sensory treasures.",
    author: "Elizabeth H.",
    role: "Founding Member",
  },
];

export default function Testimonials() {
  const primaryReview = testimonials[0];
  const secondaryReviews = testimonials.slice(1);

  return (
    <section id="club" className="py-28 lg:py-36 bg-brand-bg border-t border-b border-brand-gold/10 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,transparent_40%,#241A17_95%)] pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="text-left mb-20">
          <span className="text-xs lg:text-sm tracking-[0.45em] uppercase text-brand-gold font-sans block mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-brand-primary tracking-tight">
            Shared Expressions
          </h2>
          <div className="w-12 h-px bg-brand-gold/25 mt-6" />
        </div>

        {/* Testimonials Magazine Spread Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left Panel - Large Pull-Quote */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 text-left relative"
          >
            <span className="text-brand-terracotta/20 absolute -top-8 -left-6 z-0 pointer-events-none">
              <Quote size={80} />
            </span>
            
            <div className="relative z-10 pt-4">
              <p className="text-xl md:text-3xl font-serif italic text-brand-primary tracking-wide leading-relaxed mb-8">
                "{primaryReview.quote}"
              </p>
              
              <div className="flex items-center gap-4 border-t border-brand-gold/15 pt-6 max-w-sm">
                <div>
                  <h4 className="text-xs font-sans font-semibold text-brand-gold tracking-widest uppercase">
                    {primaryReview.author}
                  </h4>
                  <p className="text-[10px] font-sans text-brand-secondary tracking-widest uppercase mt-0.5">
                    {primaryReview.role}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Panel - Stacked Reviews */}
          <div className="lg:col-span-5 space-y-12 text-left relative lg:border-l lg:border-brand-gold/15 lg:pl-16">
            {secondaryReviews.map((t, index) => (
              <motion.div
                key={t.author}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="group flex flex-col justify-between"
              >
                <p className="text-sm md:text-base font-serif italic text-brand-primary tracking-wide leading-relaxed mb-6">
                  "{t.quote}"
                </p>

                <div>
                  <h4 className="text-xs font-sans font-semibold text-brand-gold tracking-widest uppercase">
                    {t.author}
                  </h4>
                  <p className="text-[9px] font-sans text-brand-secondary tracking-widest uppercase mt-0.5">
                    {t.role}
                  </p>
                </div>
                {index < secondaryReviews.length - 1 && (
                  <div className="w-12 h-px bg-brand-gold/15 mt-10" />
                )}
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
