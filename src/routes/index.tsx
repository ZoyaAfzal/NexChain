import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { SpotlightSection } from "@/components/sections/SpotlightSection";
import { AppsGrid } from "@/components/sections/AppsGrid";
import { MarqueeTicker } from "@/components/sections/MarqueeTicker";
import { StatsBar } from "@/components/sections/StatsBar";
import { BlogSection } from "@/components/sections/BlogSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NexChain Studio — Build what's next. Ship what matters." },
      { name: "description", content: "A bold, editorial product & engineering studio shipping premium digital products." },
      { property: "og:title", content: "NexChain Studio" },
      { property: "og:description", content: "Build what's next. Ship what matters." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="bg-[#0A0A0F] text-[#F0F0F5] min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <SpotlightSection />
        <AppsGrid />
        <MarqueeTicker />
        <StatsBar />
        <BlogSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  );
}
