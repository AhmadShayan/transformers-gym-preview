"use client";
import { motion } from "framer-motion";
import { Trophy, Users, Clock, Shield } from "lucide-react";

const values = [
  { icon: Trophy, title: "Proven Results",    desc: "116 members who keep showing up. That's the only review that matters." },
  { icon: Users,  title: "Hands-On Trainers", desc: "Personal coaching at group-class prices. We notice when your form slips." },
  { icon: Clock,  title: "Open 19 Hours",     desc: "5 AM to midnight, seven days a week. Fit your workout to your life." },
  { icon: Shield, title: "Hygienic & Safe",   desc: "Sanitised equipment, good ventilation, and a members-only floor." },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 bg-carbon overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold-500/5 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9 }}
          className="relative"
        >
          <div className="absolute -inset-3 bg-gold-500/20 blur-3xl" />
          <div
            className="relative h-[540px] bg-cover bg-center"
            style={{ backgroundImage: "url(/photos/about.jpg)" }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-transparent" />
            {/* Gold frame */}
            <div className="absolute inset-0 border-2 border-gold-500/40" />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-gold-400 to-gold-600 text-night px-8 py-5 shadow-2xl">
            <div className="text-[10px] uppercase tracking-[0.2em] font-bold">Since 2018</div>
            <div className="display text-5xl mt-1">116+</div>
            <div className="text-xs font-bold uppercase">Lives Changed</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9 }}
        >
          <div className="text-gold-500 text-xs uppercase tracking-[0.3em] font-bold">— About Transformers</div>
          <h2 className="mt-4 display text-5xl lg:text-7xl text-bone">
            Not just a gym.<br /><span className="gold-gradient-text">A transformation.</span>
          </h2>
          <p className="mt-6 text-bone/75 text-lg leading-relaxed">
            We started Transformers with a simple idea: a neighbourhood gym
            where every member feels seen. Not a faceless chain where you
            swipe a card and disappear — a place where the trainers know your
            goals and push you towards them.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 gap-4">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 p-5 bg-iron border-l-4 border-gold-500 hover:bg-ash transition"
              >
                <div className="flex-shrink-0 w-11 h-11 bg-gold-500/10 border border-gold-500/40 flex items-center justify-center text-gold-500">
                  <v.icon size={20} />
                </div>
                <div>
                  <div className="display text-xl text-bone">{v.title}</div>
                  <div className="text-sm text-bone/60 mt-1">{v.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
