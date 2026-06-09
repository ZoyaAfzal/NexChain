import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Rocket } from "lucide-react";

const apps = [
  { name: "Otherside", category: "Games", color: "#7C3AED", img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&q=80", slug: "otherside" },
  { name: "Made By Apes", category: "IP", color: "#F59E0B", img: "https://images.unsplash.com/photo-1643101809754-43a91784ebec?w=600&q=80", slug: "made-by-apes" },
  { name: "Blever", category: "Collectibles", color: "#06B6D4", img: "https://images.unsplash.com/photo-1639322537228-f710d846310a?w=600&q=80", slug: "blever" },
  { name: "Camelot", category: "Finance", color: "#3B5BDB", img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&q=80", slug: "camelot" },
  { name: "Ape Portal", category: "Infrastructure", color: "#06B6D4", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80", slug: "ape-portal" },
  { name: "Clutch Markets", category: "Games/Finance", color: "#7C3AED", img: "https://images.unsplash.com/photo-1542751110-97427bbecf20?w=600&q=80", slug: "clutch-markets" },
  { name: "Ape Express", category: "Finance", color: "#3B5BDB", img: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=600&q=80", slug: "ape-express" },
  { name: "Forge", category: "Infrastructure", color: "#06B6D4", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&q=80", slug: "forge" },
];

export function AppsGrid() {
  return (
    <section className="bg-[#0A0A0F] py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-12">
          <div>
            <span className="inline-flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.15em] text-[#06B6D4]">
              <Rocket size={14} /> NexChain Apps
            </span>
            <h2
              className="font-display font-black uppercase mt-4 leading-[0.9]"
              style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
            >
              Built. Shipped.<br />Trusted.
            </h2>
          </div>
          <Link
            to="/apps"
            className="font-display text-[12px] font-bold uppercase tracking-[0.15em] hover:text-[#06B6D4] transition"
          >
            See All Apps ▶
          </Link>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {apps.map((a) => (
            <motion.div
              key={a.slug}
              variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                to="/apps/$slug" params={{ slug: a.slug }}
                className="group relative block aspect-[4/5] overflow-hidden rounded-xl border border-[#1E1E2E] hover:border-[#06B6D4]/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-all duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url(${a.img})`, filter: "brightness(0.55)" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <span
                  className="absolute top-4 left-4 font-display text-[10px] font-bold uppercase tracking-[0.15em] px-2.5 py-1 rounded-full"
                  style={{ backgroundColor: a.color + "33", color: a.color, border: `1px solid ${a.color}66` }}
                >
                  {a.category}
                </span>
                <div className="absolute bottom-5 left-5 right-5">
                  <h3 className="font-display font-black uppercase text-xl text-white tracking-tight transition-transform duration-300 group-hover:-translate-y-1">
                    {a.name}
                  </h3>
                  <div
                    className="text-[11px] text-white/60 mt-1 font-display uppercase tracking-[0.15em] group-hover:text-[#06B6D4] transition"
                  >
                    Explore →
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}