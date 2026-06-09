import { Link } from "@tanstack/react-router";
import { FadeInView } from "../animations/FadeInView";
import { GlowCard } from "../animations/GlowCard";

export function SpotlightSection() {
  return (
    <section className="bg-[#EBF0FA] text-[#0A0A0F] py-28">
      <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-16 items-center">
        <FadeInView direction="right">
          <div className="flex gap-2 mb-8">
            <span className="font-display text-[11px] font-bold uppercase tracking-[0.15em] border border-black/30 px-3 py-1.5 rounded-full">
              [NexChain]
            </span>
            <span className="font-display text-[11px] font-bold uppercase tracking-[0.15em] border border-black/30 px-3 py-1.5 rounded-full">
              [Spotlight]
            </span>
          </div>
          <h2
            className="font-display font-black uppercase leading-[0.9] tracking-[-0.03em]"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            Where dApps Shine &<br />You Win
          </h2>
          <p className="mt-8 max-w-md text-[15px] leading-[1.7] text-black/70">
            Spotlight rounds reward the most active builders and engaged communities.
            Every quarter, the studio elevates a launching product with{" "}
            <span className="font-bold text-[#3B5BDB]">APE</span>-grade distribution,
            engineering support, and a stage in front of millions.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link
              to="/contact"
              className="font-display text-[12px] font-bold uppercase tracking-[0.15em] border border-black px-6 py-3 hover:bg-black hover:text-white transition"
            >
              Get Started
            </Link>
            <Link
              to="/spotlight"
              className="font-display text-[12px] font-bold uppercase tracking-[0.15em] bg-[#3B5BDB] text-white px-6 py-3 hover:bg-[#4f6ee0] transition"
            >
              Go Spotlight ▶
            </Link>
          </div>
        </FadeInView>

        <FadeInView direction="left" delay={0.15}>
          <GlowCard className="bg-[#1A1A28] border border-[#1E1E2E] rounded-xl overflow-hidden text-white">
            <div
              className="h-64 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80)",
              }}
            />
            <div className="p-8">
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.15em] text-[#06B6D4]">
                Featured This Round
              </p>
              <h3
                className="font-display font-black uppercase mt-2 text-3xl"
                style={{ color: "#73ffb8", textShadow: "0 0 24px rgba(115,255,184,0.45)" }}
              >
                Clutch Markets
              </h3>
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.15em] text-white/60 mt-2">
                Decentralized Parlay Platform
              </p>
              <Link
                to="/services/$slug" params={{ slug: "clutch-markets" }}
                className="mt-6 inline-block font-display text-[12px] font-bold uppercase tracking-[0.15em] border border-white/40 px-5 py-2.5 hover:border-[#06B6D4] hover:text-[#06B6D4] transition"
              >
                What's This →
              </Link>
            </div>
          </GlowCard>
        </FadeInView>
      </div>
    </section>
  );
}