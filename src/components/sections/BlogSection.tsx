import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";

const posts = [
  { title: "FedWatch Update: Navigating Monetary Policy", cat: "Finance", img: "https://images.pexels.com/photos/7691676/pexels-photo-7691676.jpeg?w=600&q=80", slug: "fedwatch-update" },
  { title: "When Should You Refinance?", cat: "Guide", img: "https://images.pexels.com/photos/7735780/pexels-photo-7735780.jpeg?w=600&q=80", slug: "when-to-refinance" },
  { title: "The Future of Decentralized Finance", cat: "DeFi", img: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&q=80", slug: "defi-future" },
];

export function BlogSection() {
  return (
    <section className="bg-[#0A0A0F] py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex justify-between items-end mb-12">
          <h2
            className="font-display font-black uppercase leading-[0.9]"
            style={{ fontSize: "clamp(2rem, 5vw, 3.75rem)" }}
          >
            Good Measure<br />In The News
          </h2>
          <Link to="/blog" className="font-display text-[12px] font-bold uppercase tracking-[0.15em] hover:text-[#06B6D4]">
            See More →
          </Link>
        </div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="grid md:grid-cols-3 gap-6"
        >
          {posts.map((p) => (
            <motion.div
              key={p.slug}
              variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
            >
              <Link
                to="/blog/$slug" params={{ slug: p.slug }}
                className="group flex flex-col h-full bg-[#12121A] border border-[#1E1E2E] rounded-xl overflow-hidden hover:border-[#06B6D4]/50 transition"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url(${p.img})` }}
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <span className="font-display text-[10px] font-bold uppercase tracking-[0.15em] text-[#06B6D4]">
                    {p.cat}
                  </span>
                  <h3 className="font-display font-bold text-xl mt-3 uppercase leading-tight">{p.title}</h3>
                  <p className="mt-auto pt-5 font-display text-[11px] font-bold uppercase tracking-[0.15em] text-white/60 group-hover:text-[#06B6D4] transition">
                    Read More →
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}