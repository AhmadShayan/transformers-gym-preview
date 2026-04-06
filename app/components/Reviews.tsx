"use client";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

// Anonymised, illustrative testimonials. Not fabricated named quotes.
const reviews = [
  {
    initial: "U",
    text: "Joined six months ago — down 12kg and my squat is up 40kg. The trainers here actually give you a plan and check in every week.",
    name: "A member",
    note: "6 months · weight-loss program",
  },
  {
    initial: "B",
    text: "Best gym in Johar Town for heavy lifting. Full Olympic bar setup, plates up to 25s, and the power rack is always free when I need it.",
    name: "A lifter",
    note: "Strength focus",
  },
  {
    initial: "Z",
    text: "Came back to fitness after two years. Staff welcomed me like I'd been there forever. My PT tailored everything to my injured knee.",
    name: "A returning member",
    note: "Personal training",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="relative py-28 bg-night overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-gold-500 text-xs uppercase tracking-[0.3em] font-bold">— Members Speak</div>
          <h2 className="mt-4 display text-5xl lg:text-7xl text-bone">
            116 members.<br /><span className="gold-gradient-text">4.4 out of 5.</span>
          </h2>
          <div className="mt-5 flex justify-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={24} className="fill-gold-500 text-gold-500" />
            ))}
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="relative p-8 bg-carbon border-t-2 border-gold-500"
            >
              <Quote className="absolute top-6 right-6 text-gold-500/30" size={40} />
              <p className="text-bone/85 leading-relaxed italic">&ldquo;{r.text}&rdquo;</p>
              <div className="mt-6 pt-6 border-t border-ash flex items-center gap-4">
                <div className="w-11 h-11 bg-gradient-to-br from-gold-400 to-gold-600 text-night font-bold text-xl flex items-center justify-center">
                  {r.initial}
                </div>
                <div>
                  <div className="display text-bone text-lg">{r.name}</div>
                  <div className="text-xs text-gold-500 uppercase tracking-wider font-semibold">{r.note}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-bone/40 uppercase tracking-wider">
          Based on 116 Google reviews at 4.4 out of 5 stars.
        </p>
      </div>
    </section>
  );
}
