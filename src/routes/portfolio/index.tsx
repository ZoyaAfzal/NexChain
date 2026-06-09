import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";

const cases = [
  { slug: "vaultline", client: "Vaultline", metric: "+312% activation", img: "https://images.unsplash.com/photo-1554475901-4538ddfbccc2?w=800&q=80" },
  { slug: "orbit-labs", client: "Orbit Labs", metric: "$8M seed raised", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80" },
  { slug: "camelot", client: "Camelot", metric: "6 week launch", img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80" },
  { slug: "forge", client: "Forge", metric: "100k MAU in 90d", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80" },
];

export const Route = createFileRoute("/portfolio/")({
  head: () => ({ meta: [{ title: "Portfolio — NexChain Studio" }] }),
  component: () => (
    <PageShell
      eyebrow="Selected Work"
      title="Portfolio"
      subtitle="A small selection of recent launches and long-running platform partnerships."
      hero="https://images.unsplash.com/photo-1542751110-97427bbecf20?w=1920&q=80"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 grid md:grid-cols-2 gap-6">
        {cases.map((c) => (
          <Link
            key={c.slug}
            to="/portfolio/$slug" params={{ slug: c.slug }}
            className="group relative aspect-[16/10] rounded-xl overflow-hidden border border-[#1E1E2E] hover:border-[#06B6D4]/50"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
              style={{ backgroundImage: `url(${c.img})`, filter: "brightness(0.55)" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.15em] text-[#06B6D4]">{c.metric}</p>
              <h3 className="font-display font-black uppercase text-3xl mt-2">{c.client}</h3>
            </div>
          </Link>
        ))}
      </div>
    </PageShell>
  ),
});