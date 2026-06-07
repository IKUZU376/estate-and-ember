"use client";

import { motion } from "framer-motion";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=1200",
    alt: "Handcrafted coffee extraction process",
    title: "The Extraction",
    subtitle: "Precision pressure profiles",
    gridClass: "lg:col-span-8 lg:row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&q=80&w=800",
    alt: "Artisan coffee beans cooling",
    title: "The Hearth",
    subtitle: "Seasoned wood cooling bed",
    gridClass: "lg:col-span-4 lg:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&q=80&w=800",
    alt: "Premium editorial coffee bar design",
    title: "The Sanctuary",
    subtitle: "Luxury editorial environment",
    gridClass: "lg:col-span-5 lg:row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=800",
    alt: "Manual brewing with Chemex",
    title: "The Pour-Over",
    subtitle: "Pure paper filter extraction",
    gridClass: "lg:col-span-3 lg:row-span-1",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-28 lg:py-36 bg-brand-sec overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        {/* Section Header */}
        <div className="text-left max-w-xl mb-24">
          <span className="text-xs lg:text-sm tracking-[0.45em] uppercase text-brand-gold font-sans block mb-4">
            Visual Journal
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-brand-primary tracking-tight mb-6">
            The Gallery
          </h2>
          <div className="w-12 h-px bg-brand-gold/25 mb-6" />
          <p className="text-xs md:text-sm font-sans text-brand-secondary tracking-wide leading-relaxed">
            A glimpse into the daily rituals, the fire of roasting, and the elegant architecture of our estates.
          </p>
        </div>

        {/* Gallery Grid - Editorial Collage */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 auto-rows-[300px] lg:auto-rows-[350px]">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`group relative rounded-2xl overflow-hidden shadow-lg border border-brand-gold/5 ${image.gridClass}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-1000"
              />
              {/* Overlay on Hover */}
              <div className="absolute inset-0 bg-brand-bg/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 text-left">
                <span className="text-[9px] tracking-[0.3em] uppercase text-brand-gold font-sans block mb-2">
                  {image.subtitle}
                </span>
                <h4 className="text-xl font-serif text-brand-primary">
                  {image.title}
                </h4>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/50 via-transparent to-transparent group-hover:opacity-0 transition-opacity duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
