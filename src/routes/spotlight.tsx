import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { SpotlightSection } from "@/components/sections/SpotlightSection";

export const Route = createFileRoute("/spotlight")({
  head: () => ({ meta: [{ title: "Spotlight — NexChain Studio" }] }),
  component: () => (
    <PageShell
      eyebrow="Program"
      title="Spotlight"
      subtitle="Quarterly rounds elevating standout builders with engineering, capital, and distribution."
      hero="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1920&q=80"
    >
      <SpotlightSection />
    </PageShell>
  ),
});