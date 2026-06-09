import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { RelatedGrid } from "@/components/sections/RelatedGrid";

export const Route = createFileRoute("/blog/$slug")({
  component: Post,
});

function Post() {
  const { slug } = Route.useParams();
  const title = slug.replace(/-/g, " ");
  const related = [
    { slug: "fedwatch-update", title: "FedWatch Update", tag: "Finance", img: "https://images.unsplash.com/photo-1554475901-4538ddfbccc2?w=800&q=80" },
    { slug: "when-to-refinance", title: "When To Refinance", tag: "Guide", img: "https://images.unsplash.com/photo-1560520031-3a4dc4e9de0c?w=800&q=80" },
    { slug: "defi-future", title: "The Future Of DeFi", tag: "DeFi", img: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80" },
    { slug: "mortgage-types", title: "Mortgage Types", tag: "Guide", img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80" },
  ].filter((r) => r.slug !== slug).slice(0, 3);
  return (
    <PageShell
      eyebrow="Article"
      title={title}
      subtitle="A deeper look at the systems, decisions, and craft behind the work."
      backHref="/blog"
      backLabel="Back to Blog"
      hero="https://images.unsplash.com/photo-1560520031-3a4dc4e9de0c?w=1920&q=80"
    >
      <article className="mx-auto max-w-3xl px-6 py-20 prose prose-invert">
        <p className="text-white/70 leading-[1.85] text-lg">
          This is a placeholder article body. Replace with editorial CMS content - headlines, pull quotes, code samples, and inline imagery.
        </p>
        <blockquote className="border-l-2 border-[#06B6D4] pl-6 my-10 text-2xl font-display uppercase">
          "The best craft happens when constraints get sharper, not looser."
        </blockquote>
        <p className="text-white/70 leading-[1.85] text-lg">
          More body copy. Wire this page up to your content source for real publishing.
        </p>
      </article>
      <RelatedGrid heading="Related Reading" items={related} basePath="/blog" />
    </PageShell>
  );
}