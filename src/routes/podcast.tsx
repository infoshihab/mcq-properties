import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal, Stagger, StaggerItem } from "@/components/site/Reveal";
import { CTABand } from "@/components/site/CTABand";
import { Play, Headphones, Mic, Radio, Apple, ArrowRight } from "lucide-react";
import heroImg from "@/assets/podcast-hero.jpg";
import ep1 from "@/assets/podcast-ep1.jpg";
import ep2 from "@/assets/podcast-ep2.jpg";
import ep3 from "@/assets/podcast-ep3.jpg";
import dennisImg from "@/assets/dennis-portrait.jpg";

export const Route = createFileRoute("/podcast")({
  head: () => ({
    meta: [
      { title: "The McQ Podcast — Conversations on Patient Capital" },
      { name: "description", content: "Monthly conversations on multifamily investing, capital strategy, and building lasting wealth — hosted by Dennis E. McQueen." },
      { property: "og:title", content: "The McQ Podcast" },
      { property: "og:description", content: "Conversations on multifamily investing and patient capital." },
      { property: "og:url", content: "/podcast" },
    ],
    links: [{ rel: "canonical", href: "/podcast" }],
  }),
  component: Podcast,
});

const episodes = [
  { n: "03", img: ep3, title: "Reading the Cycle: How to Time Your Multifamily Entry", duration: "42 min", desc: "Why we lean into volatility, and how rate cycles create the best buying windows of a decade.", topic: "Market Cycles" },
  { n: "02", img: ep2, title: "From Engineer to Investor: A 20-Year Journey", duration: "38 min", desc: "Dennis on building a real estate career alongside a 20-year run at AMD.", topic: "Founder Story" },
  { n: "01", img: ep1, title: "What Every New LP Should Know Before Their First Deal", duration: "46 min", desc: "Questions to ask, red flags to spot, and how to evaluate a sponsor's track record.", topic: "LP Education" },
];

function Podcast() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[80svh] items-center overflow-hidden pt-24" style={{ backgroundColor: "var(--ink)" }}>
        <img src={heroImg} alt="Studio microphone in moody light" width={1600} height={1024} className="absolute inset-0 h-full w-full object-cover opacity-50" />
        <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(11,18,32,0.6) 0%, rgba(11,18,32,0.85) 70%, var(--ink) 100%)" }} />
        <div className="container-x relative z-10 py-16">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs uppercase tracking-[0.18em]" style={{ borderColor: "rgba(201,162,39,0.4)", color: "var(--gold)" }}>
              <Radio size={12} /> The McQ Podcast
            </div>
            <h1 className="mt-6 max-w-3xl font-serif" style={{ fontSize: "clamp(2.5rem, 5.5vw, 4.25rem)", color: "var(--cream)", lineHeight: 1.05 }}>
              Conversations on <em style={{ color: "var(--gold)", fontStyle: "italic" }}>patient capital.</em>
            </h1>
            <p className="mt-6 max-w-2xl text-lg" style={{ color: "rgba(247,244,236,0.78)" }}>
              Honest, long-form conversations about multifamily investing, capital markets, and building wealth on a 10-year horizon. Hosted monthly by Dennis E. McQueen.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href="#episodes" className="inline-flex items-center gap-2 rounded-md px-7 py-3.5 text-sm font-semibold transition hover:brightness-110" style={{ backgroundColor: "var(--gold)", color: "var(--ink)" }}>
                <Play size={14} fill="currentColor" /> Latest Episode
              </a>
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em]" style={{ color: "rgba(247,244,236,0.55)" }}>
                <span className="flex items-center gap-2"><Apple size={14} /> Apple Podcasts</span>
                <span aria-hidden>·</span>
                <span className="flex items-center gap-2"><Mic size={14} /> Spotify</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* HOST STRIP */}
      <section className="section-pad" style={{ backgroundColor: "var(--cream)" }}>
        <div className="container-x grid items-center gap-12 lg:grid-cols-[2fr_3fr]">
          <Reveal>
            <img src={dennisImg} alt="Dennis E. McQueen, host" width={1024} height={1280} loading="lazy" className="aspect-[4/5] w-full rounded-xl object-cover shadow-xl" />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow">Your Host</p>
            <h2 className="mt-4 font-serif" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Dennis E. McQueen — 20 years inside the deal.
            </h2>
            <p className="mt-6 text-[17px]" style={{ color: "var(--muted)" }}>
              From senior engineer at AMD to multifamily operator with 1,000+ doors of LP capital placed, Dennis brings the same disciplined, systems-first lens to every conversation. No hype, no clickbait — just the hard-won lessons of two decades.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                ["3", "Episodes"],
                ["Monthly", "Cadence"],
                ["40 min", "Avg Length"],
              ].map(([n, l]) => (
                <div key={l} className="rounded-lg border bg-white p-5" style={{ borderColor: "var(--line)" }}>
                  <div className="font-serif text-3xl" style={{ color: "var(--ink)" }}>{n}</div>
                  <div className="mt-1 text-xs uppercase tracking-[0.18em]" style={{ color: "var(--muted)" }}>{l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* EPISODES */}
      <section id="episodes" className="section-pad" style={{ backgroundColor: "var(--ink)" }}>
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">All Episodes</p>
            <h2 className="mt-4 font-serif" style={{ color: "var(--cream)", fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Listen in.
            </h2>
          </Reveal>
          <Stagger className="mt-14 space-y-6">
            {episodes.map((e) => (
              <StaggerItem key={e.n}>
                <article className="group grid items-center gap-6 overflow-hidden rounded-xl md:grid-cols-[auto_1fr_auto]" style={{ backgroundColor: "var(--navy)" }}>
                  <div className="relative h-48 w-full md:h-44 md:w-44">
                    <img src={e.img} alt={`${e.title} cover art`} width={400} height={400} loading="lazy" className="h-full w-full object-cover" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity group-hover:opacity-100">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full" style={{ backgroundColor: "var(--gold)" }}>
                        <Play size={18} fill="currentColor" style={{ color: "var(--ink)" }} />
                      </div>
                    </div>
                  </div>
                  <div className="px-6 py-4 md:py-6">
                    <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.18em]" style={{ color: "var(--gold)" }}>
                      <span>Episode {e.n}</span>
                      <span aria-hidden style={{ color: "rgba(247,244,236,0.3)" }}>·</span>
                      <span style={{ color: "rgba(247,244,236,0.5)" }}>{e.duration}</span>
                      <span aria-hidden style={{ color: "rgba(247,244,236,0.3)" }}>·</span>
                      <span style={{ color: "rgba(247,244,236,0.5)" }}>{e.topic}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-2xl" style={{ color: "var(--cream)" }}>{e.title}</h3>
                    <p className="mt-3 max-w-2xl text-[15px]" style={{ color: "rgba(247,244,236,0.65)" }}>{e.desc}</p>
                  </div>
                  <div className="flex items-center gap-3 px-6 pb-6 md:pb-0 md:pr-8">
                    <button className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition hover:brightness-110" style={{ backgroundColor: "var(--gold)", color: "var(--ink)" }}>
                      <Play size={14} fill="currentColor" /> Listen
                    </button>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* TOPICS */}
      <section className="section-pad" style={{ backgroundColor: "var(--cream)" }}>
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">What we cover</p>
            <h2 className="mt-4 font-serif" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Topics that compound.
            </h2>
          </Reveal>
          <Stagger className="mt-14 grid gap-6 md:grid-cols-4">
            {[
              [Headphones, "LP Education", "Becoming a sharper passive investor"],
              [Radio, "Market Cycles", "Reading rates, cap rates, and demand"],
              [Mic, "Operator Stories", "Lessons from the deals that worked — and didn't"],
              [Play, "Tax & Structure", "How real wealth gets compounded quietly"],
            ].map(([Icon, t, d]) => {
              const I = Icon as typeof Headphones;
              return (
                <StaggerItem key={t as string}>
                  <div className="h-full rounded-xl border bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl" style={{ borderColor: "var(--line)" }}>
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg" style={{ backgroundColor: "var(--ink)", color: "var(--gold)" }}>
                      <I size={20} />
                    </div>
                    <h3 className="mt-5 font-serif text-xl">{t as string}</h3>
                    <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>{d as string}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* SUBSCRIBE */}
      <section className="section-pad" style={{ backgroundColor: "var(--navy)" }}>
        <div className="container-x">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">Never miss an episode</p>
            <h2 className="mt-4 font-serif" style={{ color: "var(--cream)", fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Subscribe wherever you listen.
            </h2>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              {[
                [Apple, "Apple Podcasts"],
                [Mic, "Spotify"],
                [Radio, "Overcast"],
                [Headphones, "Google Podcasts"],
              ].map(([Icon, t]) => {
                const I = Icon as typeof Apple;
                return (
                  <button key={t as string} className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition hover:bg-white/5" style={{ borderColor: "rgba(247,244,236,0.2)", color: "var(--cream)" }}>
                    <I size={16} style={{ color: "var(--gold)" }} /> {t as string}
                  </button>
                );
              })}
            </div>
            <p className="mt-8 text-sm" style={{ color: "rgba(247,244,236,0.5)" }}>
              New episodes monthly · Available on all major platforms soon.
            </p>
            <Link to="/book-a-call" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--gold)" }}>
              Want to talk directly with Dennis? Book a strategy call <ArrowRight size={14} />
            </Link>
          </Reveal>
        </div>
      </section>

      <CTABand />
    </>
  );
}
