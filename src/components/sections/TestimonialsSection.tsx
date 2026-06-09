import { motion } from "framer-motion";
import { Star } from "lucide-react";

const items = [
  { quote: "NexChain shipped our platform in six weeks. Their engineering bar is unreal.", name: "Maya Chen", title: "CEO, Vaultline", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&q=80", company: "Vaultline" },
  { quote: "From brand to product to launch one team, zero handoffs. We hit our raise on day three.", name: "Daniel Okafor", title: "Founder, Orbit Labs", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80", company: "Orbit" },
  { quote: "The most opinionated, most reliable studio I've worked with in a decade.", name: "Hana Park", title: "CPO, Forgehaus", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&q=80", company: "Forgehaus" },
];

export function TestimonialsSection() {
  return (
    <section className="bg-[#12121A] py-28">
      <div className="mx-auto max-w-7xl px-6">
        <h2
          className="text-center font-display font-black uppercase mb-16"
          style={{ fontSize: "clamp(2.25rem, 5vw, 4rem)" }}
        >
          What People Say
        </h2>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          className="grid md:grid-cols-3 gap-6"
        >
          {items.map((t, i) => (
            <motion.div
              key={i}
              variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
              className="bg-[#1A1A28] border border-[#1E1E2E] rounded-xl p-8 hover:border-[#06B6D4]/50 hover:shadow-[0_0_25px_rgba(6,182,212,0.15)] transition"
            >
              <div className="flex gap-1 mb-5">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} size={14} fill="#F59E0B" className="text-[#F59E0B]" />
                ))}
              </div>
              <p className="italic text-[15px] leading-[1.7] text-white/85">"{t.quote}"</p>
              <div className="flex items-center gap-3 mt-6 pt-6 border-t border-[#1E1E2E]">
                <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="font-bold text-sm">{t.name}</p>
                  <p className="text-[11px] text-white/50 font-display uppercase tracking-[0.1em]">{t.title}</p>
                </div>
                <span className="ml-auto font-display text-[10px] font-bold uppercase tracking-[0.15em] border border-[#1E1E2E] px-2 py-1 rounded-full">
                  {t.company}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}