import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function PageShell({
  eyebrow,
  title,
  subtitle,
  backHref = "/",
  backLabel = "Back to Home",
  hero,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  backHref?: string;
  backLabel?: string;
  hero?: string;
  children: ReactNode;
}) {
  return (
    <div className="bg-[#0A0A0F] text-[#F0F0F5] min-h-screen">
      <Navbar />
      <section className="relative pt-32 pb-20 overflow-hidden border-b border-[#1E1E2E]">
        {hero && (
          <>
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${hero})`, filter: "brightness(0.35)" }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0F]/60 via-transparent to-[#0A0A0F]" />
          </>
        )}
        <div className="relative mx-auto max-w-7xl px-6">
          <Link
            to={backHref}
            className="font-display text-[11px] font-bold uppercase tracking-[0.15em] text-white/60 hover:text-[#06B6D4]"
          >
            ← {backLabel}
          </Link>
          {eyebrow && (
            <p className="mt-6 font-display text-[11px] font-bold uppercase tracking-[0.15em] text-[#06B6D4]">
              {eyebrow}
            </p>
          )}
          <h1
            className="font-display font-black uppercase mt-3 leading-[0.9] tracking-[-0.03em]"
            style={{ fontSize: "clamp(2.5rem, 8vw, 6rem)" }}
          >
            {title}
          </h1>
          {subtitle && <p className="mt-6 max-w-2xl text-white/70 text-lg leading-relaxed">{subtitle}</p>}
        </div>
      </section>
      <main>{children}</main>
      <Footer />
    </div>
  );
}