import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { StatsBar } from "@/components/sections/StatsBar";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About — NexChain Studio" }] }),
  component: () => (
    <PageShell
      eyebrow="The Studio"
      title="About NexChain"
      subtitle="A senior team of designers and engineers, building what's next for ambitious operators."
      hero="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1920&q=80"
    >
      <StatsBar />
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h2 className="font-display font-black uppercase text-4xl md:text-6xl leading-[0.9]">
          One studio.<br />End to end.
        </h2>
        <p className="mt-8 text-white/70 text-lg leading-relaxed">
          We're a small, opinionated team that owns the work from positioning through engineering and launch. No handoffs, no junior staffing, no decks-for-the-sake-of-decks.
        </p>
      </div>
    </PageShell>
  ),
});