import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Flame } from "lucide-react";

const slides = [
  {
    tag: "GAMES",
    title: "OTHERSIDE",
    subtitle: "WEB3-ENABLED VIRTUAL WORLDS, CRAFTED AT NEXCHAIN STUDIO",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1920&q=85",
    href: "/apps/otherside",
  },
  {
    tag: "FINANCE",
    title: "CAMELOT",
    subtitle: "NEXT-GEN DECENTRALIZED EXCHANGE INFRASTRUCTURE",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1920&q=85",
    href: "/apps/camelot",
  },
  {
    tag: "INFRASTRUCTURE",
    title: "FORGE",
    subtitle: "BUILD, DEPLOY, AND SCALE WITHOUT FRICTION",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1920&q=85",
    href: "/apps/forge",
  },
];

export function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % slides.length), 6000);
    return () => clearInterval(id);
  }, []);
  const s = slides[i];
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#0A0A0F]">
      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${s.image})`, filter: "brightness(0.45)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0F]/80 via-[#3B5BDB]/20 to-[#7C3AED]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-32 pb-24 min-h-screen flex flex-col justify-between">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1 bg-[#F59E0B] text-black font-display font-black text-[11px] uppercase tracking-[0.15em] px-3 py-1.5 rounded-full">
            <Flame size={12} /> Hot
          </span>
          <span className="font-display font-bold text-[11px] uppercase tracking-[0.15em] border border-[#06B6D4] text-[#06B6D4] px-3 py-1.5 rounded-full">
            {s.tag}
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl"
          >
            <motion.h1
              initial={{ scale: 1.08, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7 }}
              className="font-display font-black uppercase text-white leading-[0.85] tracking-[-0.04em]"
              style={{ fontSize: "clamp(3.5rem, 11vw, 9rem)" }}
            >
              {s.title}
            </motion.h1>
            <p className="mt-6 font-display font-bold text-[12px] md:text-[13px] uppercase tracking-[0.2em] text-[#F0F0F5]/70 max-w-xl">
              {s.subtitle}
            </p>
            <Link
              to={s.href}
              className="mt-8 inline-block bg-white text-black font-display font-black text-sm uppercase tracking-[0.15em] px-7 py-4 rounded-none hover:bg-[#06B6D4] hover:text-black transition"
            >
              Launch ▶
            </Link>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-end justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setI((i - 1 + slides.length) % slides.length)}
              aria-label="Previous"
              className="w-11 h-11 rounded-full border border-white/30 grid place-items-center hover:border-white hover:bg-white/10 transition"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => setI((i + 1) % slides.length)}
              aria-label="Next"
              className="w-11 h-11 rounded-full border border-white/30 grid place-items-center hover:border-white hover:bg-white/10 transition"
            >
              <ChevronRight size={18} />
            </button>
            <div className="flex gap-1 ml-3">
              {slides.map((_, k) => (
                <div
                  key={k}
                  className={`h-1 transition-all ${k === i ? "w-8 bg-white" : "w-4 bg-white/30"}`}
                />
              ))}
            </div>
          </div>
          <Link
            to="/apps"
            className="font-display font-bold text-[12px] uppercase tracking-[0.15em] text-white/80 hover:text-white"
          >
            See All Apps ▶
          </Link>
        </div>
      </div>
    </section>
  );
}