import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "EXPLORE", to: "/apps" },
  { label: "SERVICES", to: "/services" },
  { label: "SPOTLIGHT", to: "/spotlight" },
  { label: "PORTFOLIO", to: "/portfolio" },
  { label: "BLOG", to: "/blog" },
  { label: "ABOUT", to: "/about" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-[#0A0A0F]/90 backdrop-blur-md border-b border-[#1E1E2E]" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="w-6 h-6 rotate-45 bg-gradient-to-br from-[#3B5BDB] to-[#7C3AED]" />
          <span className="font-display font-black uppercase tracking-tight text-lg">NexChain</span>
        </Link>
        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="font-display text-[12px] font-bold uppercase tracking-[0.15em] text-[#F0F0F5]/80 hover:text-white relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-[#06B6D4] after:transition-all hover:after:w-full"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/contact"
            className="font-display text-[11px] font-bold uppercase tracking-[0.15em] border border-white/40 px-4 py-2 rounded-none hover:border-white hover:bg-white/5 transition"
          >
            Get In Touch
          </Link>
          <Link
            to="/apps"
            className="font-display text-[11px] font-bold uppercase tracking-[0.15em] bg-[#3B5BDB] text-white px-4 py-2 rounded-none hover:bg-[#4f6ee0] transition"
          >
            Launch App
          </Link>
        </div>
        <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden bg-[#0A0A0F] border-t border-[#1E1E2E] px-6 py-6 flex flex-col gap-4"
        >
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="font-display text-sm font-bold uppercase tracking-[0.15em]"
            >
              {l.label}
            </Link>
          ))}
        </motion.div>
      )}
    </motion.header>
  );
}