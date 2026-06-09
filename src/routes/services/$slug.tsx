import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { RelatedGrid } from "@/components/sections/RelatedGrid";

export const Route = createFileRoute("/services/$slug")({
  component: ServiceDetail,
});

const serviceData: Record<string, { title: string; subtitle: string; steps: { title: string; desc: string }[] }> = {
  "strategy": {
    title: "Strategy",
    subtitle: "Defining your narrative and go-to-market plan.",
    steps: [
        { title: "Market Research", desc: "Deep analysis of competitors and trends." },
        { title: "Positioning", desc: "Defining your unique value proposition." },
        { title: "Roadmap", desc: "Actionable timeline for growth." }
    ]
  },
  "product-design": {
    title: "Product Design",
    subtitle: "Crafting beautiful and functional user experiences.",
    steps: [
        { title: "User Journey", desc: "Mapping the optimal path for users." },
        { title: "UI Design", desc: "Editorial-grade visual design." },
        { title: "Prototyping", desc: "Interactive feedback loops." }
    ]
  },
  "engineering": {
    title: "Engineering",
    subtitle: "High-performance, type-safe development.",
    steps: [
        { title: "Architecture", desc: "Scalable backend and frontend design." },
        { title: "Development", desc: "Rigorous, test-driven coding." },
        { title: "Deployment", desc: "Automated CI/CD pipelines." }
    ]
  }
  // Add other mappings
};

function ServiceDetail() {
  const { slug } = Route.useParams();
  const data = serviceData[slug] || {
    title: slug.replace(/-/g, " "),
    subtitle: "A clear process, senior operators, and a bias toward shipping.",
    steps: [
        { title: "Discover", desc: "Rigorous, time-boxed, opinionated." },
        { title: "Design", desc: "Rigorous, time-boxed, opinionated." },
        { title: "Build", desc: "Rigorous, time-boxed, opinionated." },
        { title: "Launch", desc: "Rigorous, time-boxed, opinionated." }
    ]
  };

  const related = [
    { slug: "strategy", title: "Strategy", tag: "Capability", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80" },
    { slug: "product-design", title: "Product Design", tag: "Capability", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80" },
    { slug: "engineering", title: "Engineering", tag: "Capability", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80" },
    { slug: "brand", title: "Brand Identity", tag: "Capability", img: "https://images.unsplash.com/photo-1542751110-97427bbecf20?w=800&q=80" },
    { slug: "growth", title: "Growth", tag: "Capability", img: "https://images.unsplash.com/photo-1554475901-4538ddfbccc2?w=800&q=80" },
  ].filter((r) => r.slug !== slug).slice(0, 3);
  return (
    <PageShell
      eyebrow="Service"
      title={data.title}
      subtitle={data.subtitle}
      backHref="/services"
      backLabel="Back to Services"
      hero="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1920&q=80"
    >
      <div className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid md:grid-cols-4 gap-6">
          {data.steps.map((step, i) => (
            <div key={step.title} className="border border-[#1E1E2E] rounded-xl p-6 bg-[#12121A]">
              <p className="font-display font-black text-3xl text-[#06B6D4]">0{i + 1}</p>
              <h3 className="font-display font-black uppercase mt-3">{step.title}</h3>
              <p className="mt-2 text-sm text-white/60">{step.desc}</p>
            </div>
          ))}
        </div>
        <Link
          to="/contact"
          className="mt-12 inline-block bg-[#3B5BDB] px-7 py-4 font-display text-[12px] font-bold uppercase tracking-[0.15em] hover:bg-[#4f6ee0]"
        >
          Get Started ▶
        </Link>
      </div>
      <RelatedGrid heading="Related Services" items={related} basePath="/services" />
    </PageShell>
  );
}