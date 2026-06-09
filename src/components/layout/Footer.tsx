import { Link } from "@tanstack/react-router";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Twitter, Linkedin, Github, Send } from "lucide-react";

export function Footer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <footer>
      <div className="bg-[#0A0A0F] border-t border-[#1E1E2E]">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-12 border-b border-[#1E1E2E]">
            <div>
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.15em] text-[#6B7280]">Newsletter</p>
              <h3 className="font-display text-3xl md:text-4xl font-black uppercase mt-2">Stay Connected</h3>
            </div>
            <form className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="you@company.com"
                className="bg-[#12121A] border border-[#1E1E2E] px-4 py-3 w-full md:w-80 text-sm focus:outline-none focus:border-[#06B6D4]"
              />
              <button className="bg-[#3B5BDB] px-5 font-display text-[11px] font-bold uppercase tracking-[0.15em] hover:bg-[#4f6ee0] transition flex items-center gap-1">
                Submit <Send size={14} />
              </button>
            </form>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mt-12">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rotate-45 bg-gradient-to-br from-[#3B5BDB] to-[#7C3AED]" />
                <span className="font-display font-black uppercase">NexChain</span>
              </div>
              <p className="text-sm text-[#6B7280] mt-4 leading-relaxed">Build what's next. Ship what matters.</p>
              <div className="flex gap-3 mt-5">
                {[Twitter, Linkedin, Github].map((Icon, i) => (
                  <a key={i} href="#" className="w-9 h-9 grid place-items-center border border-[#1E1E2E] hover:border-[#06B6D4] hover:text-[#06B6D4] transition">
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>
            {[
              { title: "Build", links: [["Docs", "/services"], ["Apps", "/apps"], ["Portfolio", "/portfolio"], ["Spotlight", "/spotlight"]] },
              { title: "Company", links: [["About", "/about"], ["Blog", "/blog"], ["Contact", "/contact"], ["Careers", "/about"]] },
              { title: "Resources", links: [["Blog", "/blog"], ["Brand Kit", "/about"], ["Guidelines", "/about"], ["Support", "/contact"]] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="font-display text-[11px] font-bold uppercase tracking-[0.15em] text-[#6B7280] mb-4">{col.title}</h4>
                <ul className="space-y-3">
                  {col.links.map(([label, to]) => (
                    <li key={label}>
                      <Link to={to} className="text-sm hover:text-[#06B6D4] transition">{label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div ref={ref} className="relative overflow-hidden bg-gradient-to-br from-[#1A2EDB] to-[#7C3AED]">
        <div
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1920&q=70)" }}
        />
        <motion.h2
          initial={{ scale: 0.9, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative font-display font-black uppercase text-white text-center leading-none py-12"
          style={{ fontSize: "clamp(4rem, 22vw, 22rem)", letterSpacing: "-0.05em" }}
        >
          NEXCHAIN
        </motion.h2>
        <div className="relative border-t border-white/10 px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-white/70">
          <p></p>
          <div className="flex gap-5">
            <a href="https://axistechgroup.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              Powered by AxisTechGroup
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}