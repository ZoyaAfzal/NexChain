import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";

const services = [
  { slug: "strategy", title: "Strategy", desc: "Positioning, narrative, and go-to-market clarity." },
  { slug: "product-design", title: "Product Design", desc: "Editorial product surfaces and interaction systems." },
  { slug: "engineering", title: "Engineering", desc: "Type-safe, scalable web and platform engineering." },
  { slug: "brand", title: "Brand Identity", desc: "Distinctive visual systems with point of view." },
  { slug: "growth", title: "Growth", desc: "Acquisition and lifecycle engines tuned for compounding." },
  { slug: "clutch-markets", title: "Clutch Markets", desc: "Featured spotlight build decentralized parlay platform." },
];

export const Route = createFileRoute("/services/")({
  head: () => ({ meta: [{ title: "Services — NexChain Studio" }] }),
  component: () => (
    <PageShell
      eyebrow="Capabilities"
      title="Services"
      subtitle="One studio, end-to-end. From the first whiteboard to the day your traffic spikes."
      hero="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((s) => (
          <Link
            key={s.slug}
            to="/services/$slug" params={{ slug: s.slug }}
            className="group block bg-[#12121A] border border-[#1E1E2E] rounded-xl p-8 hover:border-[#06B6D4]/50 hover:-translate-y-1 transition"
          >
            <h3 className="font-display font-black uppercase text-2xl">{s.title}</h3>
            <p className="mt-3 text-white/60">{s.desc}</p>
            <div
              className="mt-6 inline-block font-display text-[11px] font-bold uppercase tracking-[0.15em] text-[#06B6D4] group-hover:text-[#06B6D4]/80 transition"
            >
              Learn More →
            </div>
          </Link>
        ))}
      </div>
    </PageShell>
  ),
});