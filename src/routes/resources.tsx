import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal, Stagger, StaggerItem } from "@/components/site/Reveal";
import { CTABand } from "@/components/site/CTABand";
import { submitLead } from "@/lib/lead";
import { FileText, BookOpen, Calculator, CheckCircle2, Download, Star, Library, ArrowRight, Lock } from "lucide-react";
import guideImg from "@/assets/resources-guide.jpg";
import readingImg from "@/assets/resources-reading.jpg";
import blog1 from "@/assets/blog-1.jpg";
import blog2 from "@/assets/blog-2.jpg";
import blog3 from "@/assets/blog-3.jpg";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Investor Resources — McQ Properties" },
      { name: "description", content: "Free guides, calculators, and reading for accredited investors exploring passive multifamily real estate." },
      { property: "og:title", content: "Investor Resources — McQ Properties" },
      { property: "og:description", content: "Free guides for accredited investors." },
      { property: "og:url", content: "/resources" },
    ],
    links: [{ rel: "canonical", href: "/resources" }],
  }),
  component: Resources,
});

function Resources() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitLead({ source: "lead-magnet", email });
    setSent(true);
  };

  return (
    <>
      <PageHeader eyebrow="Investor Resources" title="Learn before you invest." sub="Tools, guides, and reading to help you understand passive multifamily before your first deal." />

      {/* FEATURED LEAD MAGNET */}
      <section className="section-pad" style={{ backgroundColor: "var(--cream)" }}>
        <div className="container-x grid items-center gap-14 lg:grid-cols-[5fr_4fr]">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs uppercase tracking-[0.18em]" style={{ borderColor: "rgba(201,162,39,0.4)", color: "var(--gold)" }}>
              <Star size={12} fill="currentColor" /> Most Downloaded · Free
            </div>
            <h2 className="mt-6 font-serif" style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}>
              The Passive Investor's Guide to Multifamily
            </h2>
            <p className="mt-5 text-[17px]" style={{ color: "var(--muted)" }}>
              A 28-page primer covering deal structures, how to read an offering memorandum, what
              metrics actually matter, and the questions every LP should ask before wiring funds.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                "Decode IRR, equity multiple, cash-on-cash, and the waterfall",
                "Spot 7 red flags in any sponsor pitch deck",
                "The 12-question checklist every LP should run",
                "Tax mechanics: depreciation, cost seg, 1031s in plain English",
              ].map((t) => (
                <li key={t} className="flex gap-3"><CheckCircle2 size={18} style={{ color: "var(--gold)" }} className="mt-0.5 shrink-0" /><span>{t}</span></li>
              ))}
            </ul>
            <form onSubmit={onSubmit} className="mt-10 flex flex-col gap-3 sm:flex-row">
              {sent ? (
                <div className="flex items-center gap-3 rounded-md border bg-white px-5 py-4" style={{ borderColor: "var(--line)" }}>
                  <CheckCircle2 size={20} style={{ color: "var(--gold)" }} />
                  <span className="text-sm font-medium">Check your inbox — your guide is on its way.</span>
                </div>
              ) : (
                <>
                  <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" className="flex-1 rounded-md border bg-white px-4 py-3.5 outline-none focus:border-[color:var(--gold)]" style={{ borderColor: "var(--line)" }} />
                  <button className="inline-flex items-center justify-center gap-2 rounded-md px-6 py-3.5 text-sm font-semibold hover:brightness-110" style={{ backgroundColor: "var(--gold)", color: "var(--ink)" }}>
                    <Download size={16} /> Send the Guide
                  </button>
                </>
              )}
            </form>
            <p className="mt-3 flex items-center gap-2 text-xs" style={{ color: "var(--muted)" }}>
              <Lock size={12} /> Zero spam · Unsubscribe anytime
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <motion.div initial={{ rotate: -2 }} whileInView={{ rotate: 0 }} transition={{ duration: 0.8 }}>
              <img src={guideImg} alt="The Passive Investor's Guide to Multifamily — hardcover mockup" width={1280} height={1280} loading="lazy" className="w-full rounded-xl object-cover shadow-2xl" />
            </motion.div>
          </Reveal>
        </div>
      </section>

      {/* LIBRARY */}
      <section className="section-pad" style={{ backgroundColor: "var(--ink)" }}>
        <div className="container-x">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Library</p>
              <h2 className="mt-3 font-serif" style={{ color: "var(--cream)", fontSize: "clamp(2rem, 4vw, 3rem)" }}>
                Educational resources.
              </h2>
            </div>
            <Library size={28} style={{ color: "var(--gold)" }} />
          </Reveal>
          <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { icon: FileText, t: "Glossary of Terms", d: "IRR, equity multiple, cap rate, pref — the language of multifamily syndication, defined." },
              { icon: BookOpen, t: "Recommended Reading", d: "Books, white papers, and reports we hand to every new investor." },
              { icon: Calculator, t: "Return Calculator", d: "Model preferred returns, distributions, and waterfall structures." },
            ].map(({ icon: Icon, t, d }) => (
              <StaggerItem key={t}>
                <div className="group h-full rounded-xl p-8 transition hover:-translate-y-1" style={{ backgroundColor: "var(--navy)" }}>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg" style={{ backgroundColor: "rgba(201,162,39,0.12)" }}>
                    <Icon size={22} style={{ color: "var(--gold)" }} />
                  </div>
                  <h3 className="mt-6 font-serif text-xl" style={{ color: "var(--cream)" }}>{t}</h3>
                  <p className="mt-3 text-sm" style={{ color: "rgba(247,244,236,0.65)" }}>{d}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em]" style={{ color: "var(--gold)" }}>
                    Coming Soon <ArrowRight size={12} />
                  </span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* WHY EDUCATE FIRST - editorial split */}
      <section className="section-pad" style={{ backgroundColor: "var(--cream)" }}>
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <img src={readingImg} alt="Investor reviewing financial documents" width={1280} height={960} loading="lazy" className="w-full rounded-xl object-cover shadow-2xl" />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow">Why we educate first</p>
            <h2 className="mt-4 font-serif" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              The best LPs we work with read everything <em className="italic" style={{ color: "var(--gold)" }}>before</em> they wire a dollar.
            </h2>
            <p className="mt-6 text-[17px]" style={{ color: "var(--muted)" }}>
              Passive multifamily is a 5–10 year commitment. A weekend of reading saves a decade of regret. Everything we publish is the same material we'd send to our own friends and family before their first LP position.
            </p>
            <ul className="mt-8 space-y-3">
              {["No upsells, no hidden offers", "Same material we send our own family", "Built for accredited investor-grade decisions"].map((t) => (
                <li key={t} className="flex gap-3"><CheckCircle2 size={18} style={{ color: "var(--gold)" }} className="mt-0.5 shrink-0" /><span>{t}</span></li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* RECENT READS */}
      <section className="section-pad" style={{ backgroundColor: "var(--ink)" }}>
        <div className="container-x">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Recent Reads</p>
              <h2 className="mt-3 font-serif" style={{ color: "var(--cream)", fontSize: "clamp(2rem, 4vw, 3rem)" }}>
                From the journal.
              </h2>
            </div>
            <a href="/blog" className="text-sm font-semibold" style={{ color: "var(--gold)" }}>All articles →</a>
          </Reveal>
          <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { img: blog1, t: "Reading the Multifamily Cycle in 2026", c: "Market Outlook" },
              { img: blog2, t: "The 12 Questions Every LP Should Ask a Sponsor", c: "LP Playbook" },
              { img: blog3, t: "Tax Tactics: Depreciation, Cost Seg, and 1031s", c: "Tax Strategy" },
            ].map((p) => (
              <StaggerItem key={p.t}>
                <article className="group overflow-hidden rounded-xl" style={{ backgroundColor: "var(--navy)" }}>
                  <div className="aspect-[16/10] overflow-hidden">
                    <img src={p.img} alt={p.t} width={800} height={500} loading="lazy" className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <p className="text-xs uppercase tracking-[0.18em]" style={{ color: "var(--gold)" }}>{p.c}</p>
                    <h3 className="mt-3 font-serif text-xl" style={{ color: "var(--cream)" }}>{p.t}</h3>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTABand title="Ready to talk through your portfolio?" sub="When you've read enough, the next step is a 30-minute private strategy call with Dennis." />
    </>
  );
}
