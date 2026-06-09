import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { BlogSection } from "@/components/sections/BlogSection";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog — NexChain Studio" },
      { name: "description", content: "Field notes, deep dives, and engineering perspectives from the studio." },
    ],
  }),
  component: () => (
    <PageShell
      eyebrow="Journal"
      title="The Blueprint"
      subtitle="Field notes from the studio - strategy, design, and engineering."
      hero="https://images.unsplash.com/photo-1554475901-4538ddfbccc2?w=1920&q=80"
    >
      <BlogSection />
    </PageShell>
  ),
});