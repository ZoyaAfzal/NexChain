import { Link } from "@tanstack/react-router";

const row1 = ["Intellectual Property ◆", "Collectibles ◎", "Finance ⚙", "Infrastructure ▣", "Games ✦"];
const row2 = ["Infrastructure ▲", "Games ▦", "Strategy ◇", "Collectibles ◎", "Finance ⚙"];

function Row({ items, reverse }: { items: string[]; reverse?: boolean }) {
  const arr = [...items, ...items, ...items];
  return (
    <div className="overflow-hidden whitespace-nowrap py-2 hover:[animation-play-state:paused]">
      <div className={`inline-flex gap-12 ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}>
        {arr.map((t, i) => (
          <span
            key={i}
            className="font-display font-black uppercase text-black"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", letterSpacing: "-0.02em" }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export function MarqueeTicker() {
  return (
    <section className="bg-[#EBF0FA] py-20">
      <Row items={row1} />
      <Row items={row2} reverse />
      <div className="flex justify-center mt-10">
        <Link
          to="/apps"
          className="font-display text-[12px] font-bold uppercase tracking-[0.15em] bg-black text-white px-7 py-3.5 rounded-full hover:bg-[#3B5BDB] transition"
        >
          Browse All Apps ▶
        </Link>
      </div>
    </section>
  );
}