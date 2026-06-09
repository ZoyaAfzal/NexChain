import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

const stats = [
  { value: 500, suffix: "+", label: "Projects Delivered" },
  { value: 2.4, suffix: "M", prefix: "$", label: "Client Revenue Generated" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 120, suffix: "+", label: "Global Partners" },
];

function Counter({ to, decimals = 0 }: { to: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const v = useMotionValue(0);
  const r = useTransform(v, (n) => n.toFixed(decimals));
  useEffect(() => {
    if (inView) animate(v, to, { duration: 2, ease: [0.22, 1, 0.36, 1] });
  }, [inView, to, v]);
  return <motion.span ref={ref}>{r}</motion.span>;
}

export function StatsBar() {
  return (
    <section className="bg-[#0A0A0F] border-y border-[#1E1E2E]">
      <div className="mx-auto max-w-7xl px-6 py-16 grid grid-cols-2 md:grid-cols-4 divide-x divide-[#1E1E2E]">
        {stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="px-6 first:pl-0"
          >
            <div className="font-display font-black text-4xl md:text-6xl text-white tracking-tight">
              {s.prefix}
              <Counter to={s.value} decimals={s.value % 1 === 0 ? 0 : 1} />
              {s.suffix}
            </div>
            <p className="font-display text-[11px] font-bold uppercase tracking-[0.15em] text-[#6B7280] mt-2">
              {s.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}