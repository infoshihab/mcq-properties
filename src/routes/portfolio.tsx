import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal, Stagger, StaggerItem } from "@/components/site/Reveal";
import { CTABand } from "@/components/site/CTABand";
import { deals } from "@/data/portfolio";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — McQ Properties Track Record" },
      { name: "description", content: "Current and closed multifamily investments by McQ Properties: deal-level metrics including IRR, equity multiple, and preferred returns." },
      { property: "og:title", content: "Portfolio — McQ Properties" },
      { property: "og:description", content: "Multifamily deal track record." },
      { property: "og:url", content: "/portfolio" },
    ],
    links: [{ rel: "canonical", href: "/portfolio" }],
  }),
  component: Portfolio,
});

function Portfolio() {
  const [filter, setFilter] = useState<"all" | "current" | "closed">("all");
  const filtered = deals.filter((d) => filter === "all" || d.statusType === filter);

  return (
    <>
      <PageHeader eyebrow="Our Portfolio" title="Previous & Current Investments." sub="A selection of multifamily and commercial deals — closed, purchased, and under contract." />

      <section className="section-pad" style={{ backgroundColor: "var(--cream)" }}>
        <div className="container-x">
          <div className="mb-10 flex flex-wrap gap-2">
            {(["all", "current", "closed"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className="rounded-full border px-5 py-2 text-sm font-medium capitalize transition-all"
                style={{
                  backgroundColor: filter === f ? "var(--ink)" : "transparent",
                  color: filter === f ? "var(--gold)" : "var(--ink)",
                  borderColor: filter === f ? "var(--ink)" : "var(--line)",
                }}
              >
                {f}
              </button>
            ))}
          </div>

          <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((d) => (
              <StaggerItem key={d.slug}>
                <article className="group h-full overflow-hidden rounded-xl border bg-white transition-all hover:-translate-y-1 hover:shadow-xl" style={{ borderColor: "var(--line)" }}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img src={d.image} alt={d.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span
                      className="absolute left-4 top-4 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-widest"
                      style={{
                        backgroundColor: d.statusType === "current" ? "var(--gold)" : "var(--ink)",
                        color: d.statusType === "current" ? "var(--ink)" : "var(--gold)",
                      }}
                    >
                      {d.statusType}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-2xl">{d.name}</h3>
                    <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
                      {d.location} · {d.units}
                    </p>
                    <p className="mt-2 text-xs uppercase tracking-[0.15em]" style={{ color: "var(--gold)" }}>
                      {d.status}
                    </p>
                    <dl className="mt-5 grid grid-cols-3 gap-3 border-t pt-5" style={{ borderColor: "var(--line)" }}>
                      {d.metrics.map((m) => (
                        <div key={m.label}>
                          <dt className="text-[10px] uppercase tracking-wide" style={{ color: "var(--muted)" }}>{m.label}</dt>
                          <dd className="stat-num mt-1 text-base">{m.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-16">
            <p className="mx-auto max-w-3xl text-center text-sm italic" style={{ color: "var(--muted)" }}>
              All returns are projected until the property is stabilized and sold. Past performance does not guarantee future results.
            </p>
          </Reveal>
        </div>
      </section>

      <CTABand title="Want access to our next deal?" sub="Investors in our network see opportunities first. Schedule a call to discuss current openings." />
    </>
  );
}
