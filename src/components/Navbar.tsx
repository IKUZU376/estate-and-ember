"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

interface NavLink {
  label: string;
  href: string;
}

const navLinks: NavLink[] = [
  { label: "Heritage", href: "#heritage" },
  { label: "Brewing", href: "#brewing" },
  { label: "The Gallery", href: "#gallery" },
  { label: "Estate Club", href: "#club" },
];

const delayClasses = [
  "delay-75",
  "delay-150",
  "delay-200",
  "delay-300",
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [menuOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out backdrop-blur-md border-b ${
          scrolled
            ? "bg-[#2B1810]/95 border-[#C9A66B]/15 py-4"
            : "bg-[#2B1810]/80 border-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between">
            {/* Brand Logo / Wordmark */}
            <a
              href="/"
              className="flex flex-col flex-shrink-0 group focus:outline-none"
              aria-label="Estate & Ember — Home"
            >
              <span className="block text-xl lg:text-2xl font-serif text-[#F5E6D3] tracking-[0.18em] uppercase transition-colors duration-300 group-hover:text-[#C9A66B]">
                Estate
              </span>
              <span className="block text-[10px] lg:text-xs font-sans text-[#C9A66B] tracking-[0.45em] uppercase transition-colors duration-300 -mt-1 group-hover:text-[#F5E6D3]">
                &amp; Ember
              </span>
            </a>

            {/* Desktop Navigation Links */}
            <ul className="hidden lg:flex items-center gap-10">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group relative text-sm tracking-[0.2em] uppercase font-sans text-[#F5E6D3] hover:text-[#C9A66B] transition-colors duration-300 focus:outline-none"
                  >
                    {link.label}
                    <span className="absolute -bottom-1 left-0 w-0 group-hover:w-full h-px bg-[#C9A66B] transition-all duration-300" />
                  </a>
                </li>
              ))}
            </ul>

            {/* Desktop CTA Button */}
            <div className="hidden lg:flex items-center">
              <a
                href="#reserve"
                className="border border-[#C9A66B] text-[#F5E6D3] hover:text-[#2B1810] hover:bg-[#C9A66B] px-6 py-2.5 text-xs tracking-[0.2em] uppercase font-sans transition-all duration-300 rounded-full focus:outline-none"
              >
                Reserve
              </a>
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden text-[#F5E6D3] hover:text-[#C9A66B] transition-colors duration-300 focus:outline-none p-1"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Panel / Drawer */}
      <div
        className={`fixed inset-0 z-40 bg-[#2B1810] flex flex-col justify-between pt-28 pb-10 px-6 transition-all duration-500 ease-in-out lg:hidden ${
          menuOpen
            ? "translate-x-0 opacity-100"
            : "translate-x-full opacity-0 pointer-events-none"
        }`}
      >
        {/* Background Accent Gradients */}
        <div className="absolute top-0 right-0 -z-10 w-72 h-72 bg-[#4A2C1A]/35 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 -z-10 w-72 h-72 bg-[#C9A66B]/5 rounded-full blur-[120px] pointer-events-none" />

        {/* Mobile Navigation Links */}
        <ul className="flex flex-col gap-6">
          {navLinks.map((link, index) => (
            <li
              key={link.label}
              className={`transition-all duration-500 ${delayClasses[index] || ""} ${
                menuOpen ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"
              }`}
            >
              <a
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="group flex items-center justify-between text-2xl tracking-[0.15em] uppercase font-serif text-[#F5E6D3] hover:text-[#C9A66B] transition-colors duration-300 py-2 border-b border-[#F5E6D3]/10 focus:outline-none"
              >
                <span>{link.label}</span>
                <span className="w-2 h-2 rounded-full bg-[#C9A66B] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile CTA & Footer */}
        <div
          className={`flex flex-col gap-8 transition-all duration-500 delay-300 ${
            menuOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <a
            href="#reserve"
            onClick={() => setMenuOpen(false)}
            className="w-full text-center border border-[#C9A66B] text-[#F5E6D3] hover:text-[#2B1810] hover:bg-[#C9A66B] py-4 text-sm tracking-[0.2em] uppercase font-sans transition-all duration-300 rounded-full focus:outline-none"
          >
            Reserve a Table
          </a>
          <div className="text-center">
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#F5E6D3]/40 font-sans">
              Estate &amp; Ember &copy; {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}