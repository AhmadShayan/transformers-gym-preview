"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, Dumbbell } from "lucide-react";
import { business } from "../data";

const links = [
  { href: "#about",    label: "The Gym" },
  { href: "#zones",    label: "Training Zones" },
  { href: "#programs", label: "Programs" },
  { href: "#reviews",  label: "Members" },
  { href: "#contact",  label: "Join" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-night/95 backdrop-blur-xl border-b border-gold-500/30" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between py-4">
        <a href="#top" className="flex items-center gap-3">
          <div className="w-11 h-11 bg-gradient-to-br from-gold-400 to-gold-700 flex items-center justify-center">
            <Dumbbell size={22} className="text-night" strokeWidth={2.5} />
          </div>
          <div className="leading-none">
            <div className="display text-2xl text-bone tracking-tight">TRANSFORMERS</div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-gold-500 mt-1 font-semibold">
              Gym & Fitness · Johar Town
            </div>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs uppercase tracking-[0.2em] font-semibold text-bone/75 hover:text-gold-500 transition"
            >
              {l.label}
            </a>
          ))}
          <a
            href={`tel:${business.phoneIntl}`}
            className="bg-gradient-to-r from-gold-400 to-gold-600 hover:from-gold-300 hover:to-gold-500 text-night px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] transition"
          >
            Free Trial
          </a>
        </nav>

        <button className="md:hidden text-bone p-2" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="md:hidden bg-carbon border-t border-gold-500/30 overflow-hidden"
        >
          <div className="flex flex-col px-6 py-6 gap-1">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}
                className="py-3 text-bone font-semibold uppercase tracking-[0.15em] text-sm border-b border-ash">
                {l.label}
              </a>
            ))}
            <a href={`tel:${business.phoneIntl}`}
              className="bg-gold-500 text-night text-center py-4 font-bold uppercase tracking-[0.15em] mt-3">
              Call {business.phone}
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
