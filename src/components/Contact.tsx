"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    guests: "2",
    date: "",
    notes: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <section id="reserve" className="py-28 lg:py-36 bg-brand-sec overflow-hidden relative">
      <div className="absolute top-1/2 left-0 -z-10 w-96 h-96 bg-brand-tert/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* Contact Details */}
          <div className="lg:col-span-5 text-left lg:sticky lg:top-28">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-xs lg:text-sm tracking-[0.45em] uppercase text-brand-gold font-sans block mb-4">
                Reservations & Details
              </span>
              <h2 className="text-3xl md:text-5xl font-serif text-brand-primary tracking-tight mb-8 leading-[1.2]">
                Visit The <br />
                <span className="italic text-brand-gold font-normal">Ember Sanctuary</span>
              </h2>

              <div className="w-12 h-px bg-brand-gold/25 mb-10" />

              <div className="space-y-8">
                <div>
                  <h4 className="text-[9px] tracking-[0.25em] uppercase text-brand-terracotta font-sans mb-2">
                    Our Location
                  </h4>
                  <p className="text-xs md:text-sm font-serif text-brand-primary tracking-wide leading-relaxed">
                    412 Ember Avenue, Suite 100 <br />
                    Coffee District, NY 10011
                  </p>
                </div>

                <div>
                  <h4 className="text-[9px] tracking-[0.25em] uppercase text-brand-terracotta font-sans mb-2">
                    Opening Hours
                  </h4>
                  <p className="text-xs md:text-sm font-sans text-brand-secondary tracking-wide leading-relaxed">
                    Monday — Friday: 07:00 – 19:00 <br />
                    Saturday — Sunday: 08:00 – 20:00
                  </p>
                </div>

                <div>
                  <h4 className="text-[9px] tracking-[0.25em] uppercase text-brand-terracotta font-sans mb-2">
                    The Concierge
                  </h4>
                  <p className="text-xs md:text-sm font-sans text-brand-secondary tracking-wide leading-relaxed">
                    Phone: +1 (800) 555-ROAST <br />
                    Email: concierge@estateandember.com
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Reservation Form - Boutique Minimalist Layout */}
          <div className="lg:col-span-7 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="p-8 md:p-12 lg:p-16 bg-brand-bg/45 backdrop-blur-sm border border-brand-gold/10 rounded-2xl shadow-xl relative"
            >
              <AnimatePresence mode="wait">
                {!formSubmitted ? (
                  <motion.form
                    key="booking-form"
                    onSubmit={handleSubmit}
                    className="space-y-8"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10">
                      <div className="flex flex-col text-left">
                        <label className="text-[9px] tracking-[0.2em] uppercase text-brand-gold font-sans mb-1" htmlFor="name">
                          Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full bg-transparent border-b border-brand-secondary/25 focus:border-brand-gold text-brand-primary rounded-none py-3 text-xs md:text-sm transition-all duration-300 outline-none"
                          placeholder="Lord/Lady Archer"
                        />
                      </div>
                      <div className="flex flex-col text-left">
                        <label className="text-[9px] tracking-[0.2em] uppercase text-brand-gold font-sans mb-1" htmlFor="email">
                          Email
                        </label>
                        <input
                          type="email"
                          id="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-transparent border-b border-brand-secondary/25 focus:border-brand-gold text-brand-primary rounded-none py-3 text-xs md:text-sm transition-all duration-300 outline-none"
                          placeholder="archer@estate.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10">
                      <div className="flex flex-col text-left">
                        <label className="text-[9px] tracking-[0.2em] uppercase text-brand-gold font-sans mb-1" htmlFor="guests">
                          Guests
                        </label>
                        <select
                          id="guests"
                          value={formData.guests}
                          onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                          className="w-full bg-transparent border-b border-brand-secondary/25 focus:border-brand-gold text-brand-primary rounded-none py-3 text-xs md:text-sm transition-all duration-300 outline-none cursor-pointer"
                        >
                          <option value="1" className="bg-brand-bg text-brand-primary">1 Guest</option>
                          <option value="2" className="bg-brand-bg text-brand-primary">2 Guests</option>
                          <option value="4" className="bg-brand-bg text-brand-primary">4 Guests</option>
                          <option value="6" className="bg-brand-bg text-brand-primary">6 Guests</option>
                        </select>
                      </div>
                      <div className="flex flex-col text-left">
                        <label className="text-[9px] tracking-[0.2em] uppercase text-brand-gold font-sans mb-1" htmlFor="date">
                          Date
                        </label>
                        <input
                          type="date"
                          id="date"
                          required
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          className="w-full bg-transparent border-b border-brand-secondary/25 focus:border-brand-gold text-brand-primary rounded-none py-3 text-xs md:text-sm transition-all duration-300 outline-none cursor-pointer"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col text-left">
                      <label className="text-[9px] tracking-[0.2em] uppercase text-brand-gold font-sans mb-1" htmlFor="notes">
                        Special Requests / Member ID
                      </label>
                      <textarea
                        id="notes"
                        rows={4}
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        className="w-full bg-transparent border-b border-brand-secondary/25 focus:border-brand-gold text-brand-primary rounded-none py-3 text-xs md:text-sm transition-all duration-300 outline-none resize-none"
                        placeholder="Detail any allergies, sensory preferences, or membership credentials..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-brand-gold text-brand-bg hover:bg-transparent hover:text-brand-gold border border-brand-gold py-4 text-xs tracking-[0.25em] uppercase font-sans font-medium transition-all duration-500 rounded-full cursor-pointer"
                    >
                      Request Reservation
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-message"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="py-12 text-center"
                  >
                    <span className="text-4xl block mb-6">✨</span>
                    <h3 className="text-2xl font-serif text-brand-gold mb-4 font-medium">
                      Reservation Requested
                    </h3>
                    <p className="text-xs md:text-sm font-sans text-brand-secondary tracking-wide max-w-md mx-auto leading-relaxed">
                      Thank you, <span className="font-semibold text-brand-primary">{formData.name}</span>. 
                      Our concierge team will review your request for <span className="text-brand-gold font-medium">{formData.guests} guests</span> on <span className="text-brand-gold font-medium">{formData.date}</span>. 
                      A confirmation email will be dispatched shortly.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
