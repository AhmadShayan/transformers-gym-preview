"use client";
import { motion } from "framer-motion";
import { Phone, MapPin, Clock, MessageCircle, ChevronRight } from "lucide-react";
import { business } from "../data";

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 bg-carbon overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: "url(/photos/shot-2.jpg)" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-carbon via-carbon/95 to-carbon" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="text-gold-500 text-xs uppercase tracking-[0.3em] font-bold">— Join the Gym</div>
          <h2 className="mt-4 display text-5xl lg:text-7xl text-bone">
            Walk in today.<br /><span className="gold-gradient-text">Train for free.</span>
          </h2>
          <p className="mt-6 text-bone/70 text-lg leading-relaxed">
            One free trial session, no commitment. Come see the gym, meet the
            trainers, lift something heavy — then decide.
          </p>
        </motion.div>

        <div className="mt-14 grid lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="p-8 lg:p-10 bg-iron border-l-4 border-gold-500"
          >
            <div className="display text-3xl text-bone">Get in touch</div>
            <div className="mt-8 space-y-6">
              <InfoRow icon={<Phone size={18} />} label="Call us" value={business.phone} />
              <InfoRow icon={<MapPin size={18} />} label="Find us" value={business.address} />
              <InfoRow icon={<Clock size={18} />} label="Hours" value={business.hoursSummary} />
            </div>

            <div className="mt-10 grid sm:grid-cols-2 gap-3">
              <a
                href={`tel:${business.phoneIntl}`}
                className="group inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gold-400 to-gold-600 hover:from-gold-300 hover:to-gold-500 text-night px-6 py-4 font-bold uppercase tracking-[0.15em] text-xs transition"
              >
                <Phone size={16} /> Call now
                <ChevronRight size={16} className="group-hover:translate-x-1 transition" />
              </a>
              <a
                href={`https://wa.me/${business.phoneIntl}?text=${encodeURIComponent(
                  "Assalamualaikum! I'd like to book a free trial at Transformers Gym."
                )}`}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center gap-2 border-2 border-gold-500/60 hover:border-gold-500 text-bone hover:bg-gold-500/5 px-6 py-4 font-bold uppercase tracking-[0.15em] text-xs transition"
              >
                <MessageCircle size={16} /> WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative border-2 border-gold-500/30 overflow-hidden min-h-[420px]"
          >
            <iframe
              src={`https://www.google.com/maps?q=${encodeURIComponent(business.googleMapsQuery)}&output=embed`}
              className="w-full h-full min-h-[420px] grayscale contrast-125"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex-shrink-0 w-10 h-10 bg-gold-500/10 border border-gold-500/40 flex items-center justify-center text-gold-500">
        {icon}
      </div>
      <div>
        <div className="text-[10px] uppercase tracking-[0.25em] text-gold-500 font-bold">{label}</div>
        <div className="mt-1 text-bone/85">{value}</div>
      </div>
    </div>
  );
}
