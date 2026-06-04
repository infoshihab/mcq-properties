import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal, Stagger, StaggerItem } from "@/components/site/Reveal";
import { CTABand } from "@/components/site/CTABand";
import { posts } from "@/data/posts";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Insights — McQ Properties Blog" },
      { name: "description", content: "Multifamily real estate investing insights from McQ Properties: market positioning, value-add strategy, risk mitigation, and more." },
      { property: "og:title", content: "Insights — McQ Properties Blog" },
      { property: "og:description", content: "Multifamily investing insights." },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: Blog,
});

function Blog() {
  return (
    <>
      <PageHeader eyebrow="Insights" title="Notes from the field." sub="Real-world thinking on multifamily underwriting, operations, capital structure, and investor returns." />

      <section className="section-pad" style={{ backgroundColor: "var(--cream)" }}>
        <div className="container-x">
          <Stagger className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <StaggerItem key={p.slug}>
                <Link to="/blog/$slug" params={{ slug: p.slug }} className="group block h-full">
                  <div className="aspect-[16/10] overflow-hidden rounded-xl">
                    <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="mt-5 flex items-center gap-3 text-xs uppercase tracking-[0.15em]" style={{ color: "var(--muted)" }}>
                    <span style={{ color: "var(--gold)" }}>{p.category}</span>
                    <span>·</span>
                    <span>{p.date}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl leading-tight transition-colors group-hover:text-[color:var(--gold)]">{p.title}</h3>
                  <p className="mt-3 text-[15px]" style={{ color: "var(--muted)" }}>{p.excerpt}</p>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-16 text-center text-sm" >
            <span style={{ color: "var(--muted)" }}>More posts coming soon.</span>
          </Reveal>
        </div>
      </section>

      <CTABand />
    </>
  );
}
