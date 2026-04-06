import { Dumbbell } from "lucide-react";
import { business } from "../data";

export default function Footer() {
  return (
    <footer className="bg-night border-t border-gold-500/20 py-14">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-gradient-to-br from-gold-400 to-gold-700 flex items-center justify-center">
                <Dumbbell size={22} className="text-night" strokeWidth={2.5} />
              </div>
              <div className="display text-2xl text-bone">TRANSFORMERS</div>
            </div>
            <p className="mt-5 text-bone/55 text-sm leading-relaxed">
              Johar Town&apos;s trusted gym since 2018. Heavy iron, hands-on
              trainers, and a community that transforms lives.
            </p>
          </div>

          <div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-gold-500 font-bold">Explore</div>
            <ul className="mt-5 space-y-2 text-sm text-bone/65">
              <li><a href="#about" className="hover:text-gold-500 transition">The Gym</a></li>
              <li><a href="#zones" className="hover:text-gold-500 transition">Training Zones</a></li>
              <li><a href="#programs" className="hover:text-gold-500 transition">Programs</a></li>
              <li><a href="#reviews" className="hover:text-gold-500 transition">Members</a></li>
              <li><a href="#contact" className="hover:text-gold-500 transition">Join</a></li>
            </ul>
          </div>

          <div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-gold-500 font-bold">Visit</div>
            <div className="mt-5 text-sm text-bone/65 leading-relaxed">
              {business.address}
            </div>
            <a href={`tel:${business.phoneIntl}`} className="mt-4 inline-block display text-2xl text-gold-500 hover:text-gold-400 transition">
              {business.phone}
            </a>
            <div className="mt-2 text-xs text-bone/50">{business.hoursSummary}</div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-ash flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-bone/40">
          <div>© {new Date().getFullYear()} {business.name}. All rights reserved.</div>
          <div className="uppercase tracking-wider">Preview site · crafted by Ahmasoft</div>
        </div>
      </div>
    </footer>
  );
}
