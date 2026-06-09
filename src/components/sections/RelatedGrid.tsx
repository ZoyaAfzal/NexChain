import { Link } from "@tanstack/react-router";

export type RelatedItem = {
  slug: string;
  title: string;
  tag: string;
  img: string;
};

export function RelatedGrid({
  heading,
  items,
  basePath,
}: {
  heading: string;
  items: RelatedItem[];
  basePath: "/apps" | "/blog" | "/portfolio" | "/services";
}) {
  return (
    <section className="bg-[#12121A] border-t border-[#1E1E2E] py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between mb-10">
          <h2
            className="font-display font-black uppercase leading-[0.9]"
            style={{ fontSize: "clamp(1.75rem, 4vw, 3rem)" }}
          >
            {heading}
          </h2>
          <Link
            to={basePath}
            className="font-display text-[12px] font-bold uppercase tracking-[0.15em] text-white/70 hover:text-[#06B6D4]"
          >
            See All →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((it) => {
            const linkProps =
              basePath === "/apps"
                ? ({ to: "/apps/$slug", params: { slug: it.slug } } as const)
                : basePath === "/blog"
                  ? ({ to: "/blog/$slug", params: { slug: it.slug } } as const)
                  : basePath === "/portfolio"
                    ? ({ to: "/portfolio/$slug", params: { slug: it.slug } } as const)
                    : ({ to: "/services/$slug", params: { slug: it.slug } } as const);
            return (
              <Link
                key={it.slug}
                {...linkProps}
                className="group relative block aspect-[4/3] overflow-hidden rounded-xl border border-[#1E1E2E] hover:border-[#06B6D4]/60 transition"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url(${it.img})`, filter: "brightness(0.55)" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="font-display text-[10px] font-bold uppercase tracking-[0.15em] text-[#06B6D4]">
                    {it.tag}
                  </p>
                  <h3 className="font-display font-black uppercase text-xl mt-1 text-white">{it.title}</h3>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}