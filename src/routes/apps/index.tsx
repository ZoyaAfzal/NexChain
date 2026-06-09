import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { AppsGrid } from "@/components/sections/AppsGrid";

export const Route = createFileRoute("/apps/")({
  head: () => ({
    meta: [
      { title: "All Apps — NexChain Studio" },
      { name: "description", content: "Browse every product shipped from the NexChain Studio." },
    ],
  }),
  component: () => (
    <PageShell
      eyebrow="Apps"
      title="All Apps"
      subtitle="Every product the studio has shipped or accelerated across games, finance, infrastructure, and collectibles."
      hero="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1920&q=80"
    >
      <AppsGrid />
    </PageShell>
  ),
});