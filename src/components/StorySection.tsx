"use client";

import { motion } from "framer-motion";

export default function StorySection() {
  return (
    <section id="heritage" className="py-28 lg:py-36 bg-brand-sec overflow-hidden relative">
      {/* Background visual element */}
      <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-brand-tert/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 items-center">
          
          {/* Story Visuals - Asymmetrical framing */}
          <div className="lg:col-span-5 relative z-0">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative aspect-[4/5] w-full max-w-md mx-auto lg:max-w-none rounded-2xl overflow-hidden shadow-2xl border border-brand-gold/10"
            >
              <img
                src="https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=80&w=1000"
                alt="Handpicked single-origin coffee beans"
                className="w-full h-full object-cover hover:scale-102 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/85 via-transparent to-transparent" />
            </motion.div>
            
            {/* Decentered Gold Outline Accent */}
            <div className="absolute -bottom-6 -right-6 -z-10 w-full h-full border border-brand-gold/15 rounded-2xl pointer-events-none hidden lg:block" />
          </div>

          {/* Story Copy - Overlapping Editorial Card */}
          <div className="lg:col-span-7 relative z-10 lg:-ml-12 text-left">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="bg-brand-tert/85 backdrop-blur-md p-8 md:p-12 lg:p-16 rounded-2xl border border-brand-gold/10 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs lg:text-sm tracking-[0.45em] uppercase text-brand-gold font-sans block">
                  Our Heritage
                </span>
                <span className="text-xs font-serif italic text-brand-terracotta tracking-widest font-semibold">
                  01 // ORIGIN
                </span>
              </div>
              
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-brand-primary tracking-tight mb-8 leading-[1.15]">
                Roasted Over Seasoned <br />
                <span className="italic text-brand-gold font-normal">Cherrywood Embers</span>
              </h2>

              <div className="w-12 h-px bg-brand-gold/25 mb-8" />

              <p className="text-xs md:text-sm font-sans text-brand-secondary tracking-wide mb-6 leading-relaxed">
                Estate & Ember was founded on the philosophy that coffee roasting is a dialog between elements. 
                We travel to micro-lot estates in the high-altitude volcanic ranges of East Africa and Central America, 
                partnering with multi-generational growers who cultivate rare varietals.
              </p>

              <p className="text-xs md:text-sm font-sans text-brand-secondary tracking-wide mb-10 leading-relaxed">
                By roasting our beans slowly over open cherrywood embers, we impart a signature, delicate smokiness 
                that complements—rather than masks—the bright acidity and natural fruit profiles of the bean. 
                It is a method of patience, precision, and profound character.
              </p>

              <div className="flex items-center gap-10 border-t border-brand-gold/10 pt-8">
                <div>
                  <h4 className="text-2xl font-serif text-brand-gold">100%</h4>
                  <p className="text-[9px] tracking-[0.25em] uppercase text-brand-secondary font-sans mt-1">
                    Traceable Lots
                  </p>
                </div>
                <div className="w-px h-8 bg-brand-gold/15" />
                <div>
                  <h4 className="text-2xl font-serif text-brand-gold">Slow-Batch</h4>
                  <p className="text-[9px] tracking-[0.25em] uppercase text-brand-secondary font-sans mt-1">
                    Ember Roasting
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
