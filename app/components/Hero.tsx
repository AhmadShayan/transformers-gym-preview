"use client";
import { motion } from "framer-motion";
import { Star, TrendingUp, ChevronRight, MapPin } from "lucide-react";
import { business } from "../data";

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden bg-night">
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/photos/hero.jpg)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-night via-night/85 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-transparent to-transparent" />
      </div>

      {/* Gold diagonal accent line */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-gold-700 via-gold-400 to-gold-700" />

      {/* Gold corner brackets */}
      <div className="absolute top-24 left-6 lg:left-10 flex items-center gap-3">
        <div className="h-px w-12 bg-gold-500" />
        <span className="text-gold-500 text-[10px] uppercase tracking-[0.35em] font-bold">
          Johar Town · Lahore
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 min-h-screen flex flex-col justify-center pt-32 pb-20">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="display text-[4rem] sm:text-[6rem] lg:text-[9rem] text-bone max-w-5xl"
        >
          Transform<br />
          <span className="gold-gradient-text">your body.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-8 text-bone/85 text-lg sm:text-xl max-w-xl leading-relaxed"
        >
          Johar Town&apos;s most trusted fitness centre. Heavy iron, full
          cardio floor, personal trainers who actually pay attention, and a
          members&apos; community that pushes you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 bg-gradient-to-r from-gold-400 to-gold-600 hover:from-gold-300 hover:to-gold-500 text-night px-8 py-5 font-bold uppercase tracking-[0.15em] text-sm transition animate-pulse-gold"
          >
            <TrendingUp size={18} />
            Start Your Transformation
            <ChevronRight size={18} className="group-hover:translate-x-1 transition" />
          </a>
          <a
            href="#zones"
            className="inline-flex items-center gap-2 border-2 border-gold-500/40 hover:border-gold-500 text-bone px-8 py-5 font-bold uppercase tracking-[0.15em] text-sm transition"
          >
            Tour the Gym
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 grid grid-cols-3 gap-6 max-w-2xl border-t border-gold-500/20 pt-8"
        >
          <Stat icon={<Star className="fill-gold-500 text-gold-500" size={18} />} value={`${business.rating}★`} label={`${business.reviewCount} members`} />
          <Stat icon={<TrendingUp className="text-gold-500" size={18} />} value="100+" label="Transformations" />
          <Stat icon={<MapPin className="text-gold-500" size={18} />} value="Johar Town" label="R1 Block · Phase 2" />
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-2">{icon}</div>
      <div className="display text-4xl text-bone">{value}</div>
      <div className="text-xs text-bone/60 mt-1 uppercase tracking-wider">{label}</div>
    </div>
  );
}
