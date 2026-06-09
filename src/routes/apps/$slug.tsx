import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { RelatedGrid } from "@/components/sections/RelatedGrid";

export const Route = createFileRoute("/apps/$slug")({
  component: AppDetail,
});

const appData: Record<string, { title: string; subtitle: string; features: { title: string; desc: string }[] }> = {
  "otherside": {
    title: "Otherside",
    subtitle: "A gamified virtual world experience built on the metaverse.",
    features: [
        { title: "World-building", desc: "Procedural assets and dynamic terrain generation." },
        { title: "Economy", desc: "On-chain tokenomics for in-game assets." },
        { title: "Multiplayer", desc: "Real-time sync for thousands of concurrent users." }
    ]
  },
  "made-by-apes": {
    title: "Made By Apes",
    subtitle: "The official certification program for BAYC/MAYC IP holders.",
    features: [
        { title: "Verification", desc: "On-chain licensing and registry management." },
        { title: "Transparency", desc: "Publicly verifiable ownership proofs." },
        { title: "Scalability", desc: "Automated issuance for community projects." }
    ]
  },
  "blever": {
    title: "Blever",
    subtitle: "A premier collectibles platform for discerning collectors.",
    features: [
        { title: "Curation", desc: "High-fidelity digital asset displays." },
        { title: "Auctioning", desc: "Seamless bidding and settlement infrastructure." },
        { title: "Provenance", desc: "Immutible record of asset history." }
    ]
  },
  "clutch-markets": {
    title: "Clutch Markets",
    subtitle: "A decentralized parlay platform for gaming enthusiasts.",
    features: [
        { title: "Prediction Markets", desc: "Peer-to-peer wagering on gaming outcomes." },
        { title: "Security", desc: "Escrow-based contracts to ensure payouts." },
        { title: "Transparency", desc: "Full history of odds and betting volume." }
    ]
  },
  // Add other mappings as needed or provide a fallback
};

function AppDetail() {
  const { slug } = Route.useParams();
  const data = appData[slug] || {
    title: slug.replace(/-/g, " "),
    subtitle: "A flagship product engineered and launched in partnership with NexChain Studio.",
    features: [
        { title: "Strategy", desc: "End-to-end ownership from concept to scaled distribution." },
        { title: "Engineering", desc: "Robust, scalable, and secure architecture." },
        { title: "Launch", desc: "Go-to-market execution and user acquisition." }
    ]
  };

  const related = [
    { slug: "otherside", title: "Otherside", tag: "Games", img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80" },
    { slug: "camelot", title: "Camelot", tag: "Finance", img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80" },
    { slug: "forge", title: "Forge", tag: "Infrastructure", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80" },
    { slug: "ape-portal", title: "Ape Portal", tag: "Infrastructure", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80" },
    { slug: "blever", title: "Blever", tag: "Collectibles", img: "https://images.unsplash.com/photo-1639322537228-f710d846310a?w=800&q=80" },
    { slug: "clutch-markets", title: "Clutch Markets", tag: "Games/Finance", img: "https://images.unsplash.com/photo-1542751110-97427bbecf20?w=800&q=80" },
  ].filter((r) => r.slug !== slug).slice(0, 3);
  return (
    <PageShell
      eyebrow="App"
      title={data.title}
      subtitle={data.subtitle}
      backHref="/apps"
      backLabel="Back to Apps"
      hero="https://images.unsplash.com/photo-1542751110-97427bbecf20?w=1920&q=80"
    >
      <div className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          {data.features.map((p) => (
            <div key={p.title} className="border border-[#1E1E2E] rounded-xl p-6 bg-[#12121A]">
              <h3 className="font-display font-black uppercase text-lg">{p.title}</h3>
              <p className="mt-2 text-sm text-white/60">{p.desc}</p>
            </div>
          ))}
        </div>
        <Link
          to="/contact"
          className="mt-12 inline-block bg-[#3B5BDB] px-7 py-4 font-display text-[12px] font-bold uppercase tracking-[0.15em]"
        >
          Launch App ▶
        </Link>
      </div>
      <RelatedGrid heading="Related Apps" items={related} basePath="/apps" />
    </PageShell>
  );
}