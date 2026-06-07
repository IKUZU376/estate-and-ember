"use client";

import { useState, FormEvent } from "react";
import { Camera, Globe, Compass } from "lucide-react";

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <footer className="bg-brand-bg border-t border-brand-gold/10 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        {/* Upper Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-20">
          
          {/* Brand & Newsletter */}
          <div className="lg:col-span-5 text-left">
            <a href="/" className="flex flex-col mb-6 group focus:outline-none">
              <span className="text-xl font-serif text-brand-primary tracking-[0.18em] uppercase transition-colors duration-300 group-hover:text-brand-gold">
                Estate
              </span>
              <span className="text-[10px] font-sans text-brand-gold tracking-[0.45em] uppercase transition-colors duration-300 -mt-1 group-hover:text-brand-primary">
                &amp; Ember
              </span>
            </a>
            
            <p className="text-xs md:text-sm font-sans text-brand-secondary tracking-wide mb-8 leading-relaxed max-w-sm">
              Receive exclusive invitations to rare lot releases, private roastery dinners, and seasonal brewing workshops.
            </p>

            {/* Newsletter Subscription */}
            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="flex gap-2 max-w-md">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="bg-brand-sec/20 border border-brand-secondary/20 focus:border-brand-gold text-brand-primary text-xs px-5 py-3 rounded-full flex-grow outline-none transition-all duration-300"
                />
                <button
                  type="submit"
                  className="bg-brand-gold text-brand-bg hover:bg-transparent hover:text-brand-gold border border-brand-gold px-6 text-[10px] tracking-[0.2em] uppercase font-sans font-medium transition-all duration-500 rounded-full cursor-pointer"
                >
                  Join
                </button>
              </form>
            ) : (
              <p className="text-xs font-sans text-brand-gold tracking-wider">
                ✓ You have joined the Roastery Guild. Welcome.
              </p>
            )}
          </div>

          {/* Quick Links Column 1 */}
          <div className="lg:col-span-2 text-left md:pt-4">
            <h4 className="text-[10px] tracking-[0.25em] uppercase text-brand-gold font-sans mb-5">
              Explore
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#heritage" className="text-xs text-brand-secondary hover:text-brand-gold transition-colors duration-300 font-sans tracking-wide">
                  Our Heritage
                </a>
              </li>
              <li>
                <a href="#brewing" className="text-xs text-brand-secondary hover:text-brand-gold transition-colors duration-300 font-sans tracking-wide">
                  Signature Drinks
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-xs text-brand-secondary hover:text-brand-gold transition-colors duration-300 font-sans tracking-wide">
                  The Gallery
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links Column 2 */}
          <div className="lg:col-span-2 text-left md:pt-4">
            <h4 className="text-[10px] tracking-[0.25em] uppercase text-brand-gold font-sans mb-5">
              The Club
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#club" className="text-xs text-brand-secondary hover:text-brand-gold transition-colors duration-300 font-sans tracking-wide">
                  Estate Club
                </a>
              </li>
              <li>
                <a href="#reserve" className="text-xs text-brand-secondary hover:text-brand-gold transition-colors duration-300 font-sans tracking-wide">
                  Table Booking
                </a>
              </li>
              <li>
                <a href="#" className="text-xs text-brand-secondary hover:text-brand-gold transition-colors duration-300 font-sans tracking-wide">
                  Private Cuppings
                </a>
              </li>
            </ul>
          </div>

          {/* Concierge Office */}
          <div className="lg:col-span-3 text-left md:pt-4">
            <h4 className="text-[10px] tracking-[0.25em] uppercase text-brand-gold font-sans mb-5">
              Ember Concierge
            </h4>
            <p className="text-xs font-sans text-brand-secondary tracking-wide leading-relaxed mb-4">
              412 Ember Avenue, Suite 100 <br />
              New York, NY 10011
            </p>
            <p className="text-xs font-sans text-brand-secondary tracking-wide">
              +1 (800) 555-ROAST
            </p>
          </div>

        </div>

        {/* Lower Footer (Copyright & Socials) */}
        <div className="border-t border-brand-gold/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <p className="text-[10px] tracking-[0.2em] uppercase text-brand-secondary/40 font-sans">
              Estate &amp; Ember &copy; {new Date().getFullYear()}. All Rights Reserved.
            </p>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-6">
            <a
              href="#"
              aria-label="Estate & Ember on Instagram"
              className="text-brand-secondary/50 hover:text-brand-gold transition-colors duration-300"
            >
              <Camera size={16} />
            </a>
            <a
              href="#"
              aria-label="Estate & Ember on Facebook"
              className="text-brand-secondary/50 hover:text-brand-gold transition-colors duration-300"
            >
              <Globe size={16} />
            </a>
            <a
              href="#"
              aria-label="Estate & Ember on Twitter"
              className="text-brand-secondary/50 hover:text-brand-gold transition-colors duration-300"
            >
              <Compass size={16} />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
