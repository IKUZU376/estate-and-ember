"use client";

import { motion } from "framer-motion";

interface Drink {
  title: string;
  category: string;
  description: string;
  price: string;
  image: string;
  featured?: boolean;
}

const signatureDrinks: Drink[] = [
  {
    title: "The Ember Latte",
    category: "Signature Wood-Roast",
    description: "Espresso extracted from slow-roast Bourbon beans, infused with toasted pecan reduction and maple wood smoke.",
    price: "$12",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Estate Reserve Pour-Over",
    category: "Single-Origin Geisha",
    description: "Sourced from the Panama Highlands. Exquisite floral profile featuring notes of star jasmine, bergamot, and white honey.",
    price: "$16",
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=800",
    featured: true,
  },
  {
    title: "Golden Cold Brew Elixir",
    category: "Cold Drip extraction",
    description: "24-hour Kyoto-style slow extraction infused with orange blossom essence and garnished with edible gold leaf flake.",
    price: "$14",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=800",
  },
];

export default function SignatureDrinks() {
  return (
    <section id="brewing" className="py-28 lg:pt-36 lg:pb-48 bg-brand-bg border-t border-brand-gold/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        {/* Section Header */}
        <div className="text-left max-w-xl mb-24">
          <span className="text-xs lg:text-sm tracking-[0.45em] uppercase text-brand-gold font-sans block mb-4">
            Curated Alchemy
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-brand-primary tracking-tight mb-6">
            Signature Extracts
          </h2>
          <div className="w-12 h-px bg-brand-gold/25 mb-6" />
          <p className="text-xs md:text-sm font-sans text-brand-secondary tracking-wide leading-relaxed">
            A selection of our roastery's finest expressions, prepared using artisanal methods and served in fine crystal.
          </p>
        </div>

        {/* Drinks Grid - Asymmetrical vertical offset on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {signatureDrinks.map((drink, index) => {
            const isFeatured = drink.featured;
            return (
              <motion.div
                key={drink.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                className={`group flex flex-col bg-brand-sec rounded-2xl overflow-hidden shadow-xl transition-all duration-500 border ${
                  isFeatured 
                    ? "border-brand-terracotta/40 lg:translate-y-12 shadow-brand-terracotta/5" 
                    : "border-brand-gold/5 hover:border-brand-gold/20"
                }`}
              >
                {/* Card Image */}
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={drink.image}
                    alt={drink.title}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-sec/80 via-transparent to-transparent" />
                  <span className="absolute top-4 right-4 bg-brand-bg/90 backdrop-blur-md border border-brand-gold/20 text-brand-gold px-3 py-1.5 text-xs font-serif rounded-full">
                    {drink.price}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-8 flex flex-col flex-grow text-left">
                  <span className={`text-[9px] tracking-[0.3em] uppercase font-sans block mb-2 ${
                    isFeatured ? "text-brand-terracotta" : "text-brand-gold"
                  }`}>
                    {drink.category}
                  </span>
                  <h3 className="text-lg md:text-xl font-serif text-brand-primary mb-4 group-hover:text-brand-gold transition-colors duration-300">
                    {drink.title}
                  </h3>
                  <p className="text-xs md:text-sm font-sans text-brand-secondary tracking-wide leading-relaxed flex-grow">
                    {drink.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
