"use client";
import { motion } from "framer-motion";

const zones = [
  { img: "/photos/zone-1.jpg", name: "Free Weights", desc: "Olympic bars, dumbbells to 50kg, power racks." },
  { img: "/photos/zone-2.jpg", name: "Strength Machines", desc: "Hammer strength, cable stacks, smith machine." },
  { img: "/photos/zone-3.jpg", name: "Cardio Floor", desc: "Treadmills, bikes, rowers — plenty to go round." },
  { img: "/photos/zone-4.jpg", name: "Functional Zone", desc: "Kettlebells, battle ropes, turf, mobility area." },
];

const programs = [
  { num: "01", name: "Personal Training",    desc: "1-on-1 with a certified trainer. Custom plan, custom nutrition." },
  { num: "02", name: "Group Classes",        desc: "HIIT, circuit, functional — energetic sessions with a coach." },
  { num: "03", name: "Weight-Loss Program",  desc: "8-week structured fat-loss plan with weekly check-ins." },
  { num: "04", name: "Strength & Mass",      desc: "Hypertrophy blocks for members who want to build size." },
];

export default function Services() {
  return (
    <>
      <section id="zones" className="relative py-28 bg-night overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-wrap items-end justify-between gap-6"
          >
            <div>
              <div className="text-gold-500 text-xs uppercase tracking-[0.3em] font-bold">— Training Zones</div>
              <h2 className="mt-4 display text-5xl lg:text-7xl text-bone">
                Four floors<br /><span className="gold-gradient-text">of iron.</span>
              </h2>
            </div>
            <p className="max-w-md text-bone/70 text-lg leading-relaxed">
              Everything you need to build, shred, or maintain — laid out
              properly so you&apos;re not waiting for equipment at peak hours.
            </p>
          </motion.div>

          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {zones.map((z, i) => (
              <motion.div
                key={z.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative h-[320px] overflow-hidden bg-cover bg-center border border-gold-500/20"
                style={{ backgroundImage: `url(${z.img})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-transparent" />
                <div className="absolute inset-0 bg-gold-500/0 group-hover:bg-gold-500/10 transition-colors duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="display text-3xl text-bone">{z.name}</div>
                  <div className="mt-2 text-sm text-bone/75 leading-relaxed">{z.desc}</div>
                </div>
                <div className="absolute top-0 left-0 w-12 h-1 bg-gold-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="programs" className="relative py-28 bg-carbon overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="text-gold-500 text-xs uppercase tracking-[0.3em] font-bold">— Programs</div>
            <h2 className="mt-4 display text-5xl lg:text-7xl text-bone max-w-3xl">
              Tell us your goal.<br />We&apos;ll get you there.
            </h2>
          </motion.div>

          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-ash">
            {programs.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative p-10 border-r border-b border-ash hover:bg-iron transition-all duration-500"
              >
                <div className="display text-6xl text-ash group-hover:text-gold-500 transition-colors">{p.num}</div>
                <h3 className="mt-6 display text-3xl text-bone">{p.name}</h3>
                <p className="mt-3 text-bone/65 leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
