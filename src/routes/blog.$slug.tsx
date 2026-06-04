import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { posts } from "@/data/posts";
import { CTABand } from "@/components/site/CTABand";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.post;
    return {
      meta: [
        { title: `${p?.title ?? "Post"} — McQ Properties` },
        { name: "description", content: p?.excerpt ?? "" },
        { property: "og:title", content: p?.title ?? "" },
        { property: "og:description", content: p?.excerpt ?? "" },
        { property: "og:type", content: "article" },
        { property: "og:image", content: p?.image ?? "" },
        { property: "og:url", content: `/blog/${p?.slug}` },
      ],
      links: [{ rel: "canonical", href: `/blog/${p?.slug}` }],
      scripts: p
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Article",
                headline: p.title,
                datePublished: p.date,
                author: { "@type": "Organization", name: "McQ Properties" },
              }),
            },
          ]
        : [],
    };
  },
  component: Post,
  notFoundComponent: () => (
    <div className="pt-40 pb-20 text-center">
      <p>Post not found.</p>
      <Link to="/blog" className="mt-4 inline-block underline">Back to blog</Link>
    </div>
  ),
});

function Post() {
  const { post } = Route.useLoaderData();
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <article>
        <header className="pt-32 pb-12 md:pt-40 md:pb-16" style={{ backgroundColor: "var(--ink)" }}>
          <div className="container-x max-w-3xl">
            <Link to="/blog" className="inline-flex items-center gap-2 text-sm" style={{ color: "var(--gold)" }}>
              <ArrowLeft size={14} /> All Insights
            </Link>
            <div className="mt-6 flex items-center gap-3 text-xs uppercase tracking-[0.18em]" style={{ color: "rgba(247,244,236,0.6)" }}>
              <span style={{ color: "var(--gold)" }}>{post.category}</span>
              <span>·</span>
              <span>{post.date}</span>
              <span>·</span>
              <span>McQ Properties</span>
            </div>
            <h1 className="mt-5 font-serif" style={{ color: "var(--cream)", fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}>
              {post.title}
            </h1>
          </div>
        </header>

        <div className="container-x max-w-4xl -mt-8">
          <img src={post.image} alt={post.title} className="aspect-[16/9] w-full rounded-xl object-cover shadow-2xl" />
        </div>

        <div className="container-x max-w-3xl py-16 md:py-24">
          <Reveal>
            <p className="font-serif text-xl leading-relaxed" style={{ color: "var(--ink)" }}>
              {post.excerpt}
            </p>
            <div className="mt-10 space-y-6 text-[17px] leading-[1.8]" style={{ color: "var(--ink)" }}>
              {post.body.map((para: string, i: number) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </article>

      <section className="section-pad" style={{ backgroundColor: "var(--cream)" }}>
        <div className="container-x">
          <h2 className="font-serif text-3xl">Related Insights</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {related.map((p) => (
              <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="group block">
                <div className="aspect-[16/10] overflow-hidden rounded-xl">
                  <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <h3 className="mt-4 font-serif text-xl group-hover:text-[color:var(--gold)]">{p.title}</h3>
              </Link>
            ))}
          </div>
          <div className="mt-12">
            <Link to="/contact" className="inline-flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--ink)" }}>
              Discuss this with our team <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
