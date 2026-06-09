import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { Mail, MapPin, MessageSquare } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact — NexChain Studio" }] }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <PageShell
      eyebrow="Say Hello"
      title="Get In Touch"
      subtitle="Tell us about your project. We'll come back inside one business day."
    >
      <div className="mx-auto max-w-7xl px-6 py-20 grid md:grid-cols-2 gap-12">
        <div className="space-y-8">
          {[
            { Icon: Mail, label: "Email", value: "hello@nexchain.studio" },
            { Icon: MapPin, label: "Office", value: "Brooklyn, New York" },
            { Icon: MessageSquare, label: "Response", value: "Within 24 hours" },
          ].map(({ Icon, label, value }) => (
            <div key={label} className="flex items-start gap-4 border border-[#1E1E2E] rounded-xl p-6 bg-[#12121A]">
              <Icon className="text-[#06B6D4]" size={22} />
              <div>
                <p className="font-display text-[11px] font-bold uppercase tracking-[0.15em] text-[#6B7280]">{label}</p>
                <p className="mt-1 text-lg">{value}</p>
              </div>
            </div>
          ))}
        </div>
        <form className="bg-[#12121A] border border-[#1E1E2E] rounded-xl p-8 space-y-4">
          {[
            { name: "name", placeholder: "Your name" },
            { name: "email", placeholder: "you@company.com", type: "email" },
            { name: "company", placeholder: "Company" },
          ].map((f) => (
            <input
              key={f.name}
              type={f.type ?? "text"}
              placeholder={f.placeholder}
              className="w-full bg-[#0A0A0F] border border-[#1E1E2E] px-4 py-3 text-sm focus:outline-none focus:border-[#06B6D4]"
            />
          ))}
          <select className="w-full bg-[#0A0A0F] border border-[#1E1E2E] px-4 py-3 text-sm focus:outline-none focus:border-[#06B6D4]">
            <option>What can we help with?</option>
            <option>Strategy</option>
            <option>Product Design</option>
            <option>Engineering</option>
            <option>Brand Identity</option>
          </select>
          <textarea
            placeholder="Tell us about your project…"
            rows={5}
            className="w-full bg-[#0A0A0F] border border-[#1E1E2E] px-4 py-3 text-sm focus:outline-none focus:border-[#06B6D4]"
          />
          <button
            type="button"
            className="w-full bg-[#3B5BDB] py-4 font-display text-[12px] font-bold uppercase tracking-[0.15em] hover:bg-[#4f6ee0] transition"
          >
            Send Message ▶
          </button>
        </form>
      </div>
    </PageShell>
  );
}