import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { RelatedGrid } from "@/components/sections/RelatedGrid";

export const Route = createFileRoute("/portfolio/$slug")({
  component: CaseStudy,
});

function CaseStudy() {
  const { slug } = Route.useParams();
  const name = slug.replace(/-/g, " ");
  const related = [
    { slug: "vaultline", title: "Vaultline", tag: "+312% activation", img: "https://images.unsplash.com/photo-1554475901-4538ddfbccc2?w=800&q=80" },
    { slug: "orbit-labs", title: "Orbit Labs", tag: "$8M seed", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80" },
    { slug: "camelot", title: "Camelot", tag: "6 week launch", img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80" },
    { slug: "forge", title: "Forge", tag: "100k MAU in 90d", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80" },
  ].filter((r) => r.slug !== slug).slice(0, 3);
  return (
    <PageShell
      eyebrow="Case Study"
      title={name}
      subtitle="Challenge, solution, results, the full story behind the launch."
      backHref="/portfolio"
      backLabel="Back to Portfolio"
      hero="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1920&q=80"
    >
      <div className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { k: "+312%", v: "Activation lift" },
            { k: "6 wks", v: "Concept to launch" },
            { k: "$8M", v: "Capital raised" },
          ].map((s) => (
            <div key={s.k} className="border border-[#1E1E2E] rounded-xl p-8 bg-[#12121A]">
              <p className="font-display font-black text-5xl text-white">{s.k}</p>
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.15em] text-[#6B7280] mt-2">{s.v}</p>
            </div>
          ))}
        </div>
        <Link to="/contact" className="mt-12 inline-block bg-[#3B5BDB] px-7 py-4 font-display text-[12px] font-bold uppercase tracking-[0.15em]">
          Start A Project ▶
        </Link>
      </div>
      <RelatedGrid heading="More Work" items={related} basePath="/portfolio" />
    </PageShell>
  );
}