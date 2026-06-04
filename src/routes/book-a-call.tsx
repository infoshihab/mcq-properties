import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Shield,
  Star,
  Calendar,
  Lock,
  TrendingUp,
  Users,
  AlertTriangle,
  Award,
  Sparkles,
} from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/site/Reveal";
import { submitLead } from "@/lib/lead";
import heroImg from "@/assets/call-hero.jpg";
import calendarImg from "@/assets/call-calendar.jpg";
import lobbyImg from "@/assets/call-lobby.jpg";
import dennisImg from "@/assets/dennis-portrait.jpg";
import t1 from "@/assets/testimonial-1.jpg";
import t2 from "@/assets/testimonial-2.jpg";
import t3 from "@/assets/testimonial-3.jpg";

export const Route = createFileRoute("/book-a-call")({
  head: () => ({
    meta: [
      { title: "Book Your Private Investor Strategy Call — McQ Properties" },
      { name: "description", content: "A 30-minute private call with Dennis E. McQueen to map a passive multifamily strategy for accredited investors. Limited slots monthly." },
      { property: "og:title", content: "Book Your Private Investor Strategy Call" },
      { property: "og:description", content: "Map a passive multifamily plan tailored to your portfolio." },
      { property: "og:url", content: "/book-a-call" },
      { property: "og:image", content: "/__l5e/og/book-a-call" },
    ],
    links: [{ rel: "canonical", href: "/book-a-call" }],
  }),
  component: BookCall,
});

const schema = z.object({
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(7).max(30),
  accredited: z.string().min(1),
  range: z.string().min(1),
  timeline: z.string().min(1),
  message: z.string().max(1000).optional(),
  website: z.string().max(0).optional(),
});

function BookCall() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries());
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => (errs[i.path[0] as string] = i.message));
      setErrors(errs);
      document.getElementById("apply")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    setErrors({});
    setStatus("sending");
    const res = await submitLead({ source: "contact", ...parsed.data });
    setStatus(res.ok ? "success" : "error");
    if (res.ok) (e.target as HTMLFormElement).reset();
  };

  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden" style={{ backgroundColor: "var(--ink)" }}>
        <img src={heroImg} alt="Private investor strategy meeting at golden hour" width={1920} height={1280} className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(11,18,32,0.55) 0%, rgba(11,18,32,0.88) 65%, var(--ink) 100%)" }} />
        <div className="container-x relative z-10 pt-28 pb-16">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs uppercase tracking-[0.18em]" style={{ borderColor: "rgba(201,162,39,0.4)", color: "var(--gold)" }}>
            <Sparkles size={12} /> By Application · Accredited Investors Only
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }} className="mt-6 max-w-4xl font-serif" style={{ fontSize: "clamp(2.5rem, 6vw, 4.75rem)", color: "var(--cream)", lineHeight: 1.04 }}>
            Build a <em style={{ color: "var(--gold)", fontStyle: "italic" }}>passive multifamily portfolio</em> without ever managing a tenant, toilet, or termite.
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }} className="mt-7 max-w-2xl text-lg" style={{ color: "rgba(247,244,236,0.8)" }}>
            On this private 30-minute call, Dennis E. McQueen will walk you through the exact playbook he's used to place 1,000+ doors of LP capital — and show you whether the next McQ deal is a fit for your portfolio.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="mt-10 flex flex-wrap items-center gap-5">
            <a href="#apply" className="inline-flex items-center gap-2 rounded-md px-8 py-4 text-sm font-semibold transition hover:brightness-110" style={{ backgroundColor: "var(--gold)", color: "var(--ink)" }}>
              Apply for Your Strategy Call <ArrowRight size={16} />
            </a>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em]" style={{ color: "rgba(247,244,236,0.6)" }}>
              <Clock size={14} /> 30 min · Zoom · Zero pressure
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.6 }} className="mt-16 grid max-w-3xl grid-cols-2 gap-6 border-t pt-6 sm:grid-cols-4" style={{ borderColor: "rgba(247,244,236,0.12)" }}>
            {[
              ["1,000+", "LP Doors Placed"],
              ["20+", "Years Experience"],
              ["8", "Total Projects"],
              ["100%", "Capital Returned"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="font-serif text-3xl" style={{ color: "var(--gold)" }}>{n}</div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.18em]" style={{ color: "rgba(247,244,236,0.55)" }}>{l}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PROBLEM AGITATION */}
      <section className="section-pad" style={{ backgroundColor: "var(--cream)" }}>
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">If you're honest with yourself…</p>
            <h2 className="mt-4 font-serif" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              You already <em className="italic" style={{ color: "var(--gold)" }}>know</em> the stock market alone won't build the wealth your family deserves.
            </h2>
            <div className="mt-8 space-y-4">
              {[
                "You've maxed your 401(k) — but it still feels exposed to every Fed announcement.",
                "You'd love rental income, but you don't have the time (or the desire) to be a landlord.",
                "You've heard about syndications — but most sponsors feel like a black box.",
                "You're tired of paying capital gains and ordinary income tax at full freight.",
              ].map((t) => (
                <div key={t} className="flex gap-4">
                  <AlertTriangle size={20} style={{ color: "var(--gold)" }} className="mt-1 shrink-0" />
                  <p className="text-[16px]" style={{ color: "var(--ink)" }}>{t}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-[17px]" style={{ color: "var(--muted)" }}>
              You don't need another podcast, another newsletter, or another spreadsheet. You need a <strong style={{ color: "var(--ink)" }}>real conversation</strong> with an operator who has done this for two decades.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <img src={calendarImg} alt="Calendar and planner ready for a strategy call" width={1280} height={960} loading="lazy" className="w-full rounded-xl object-cover shadow-2xl" />
          </Reveal>
        </div>
      </section>

      {/* INTRODUCING THE CALL */}
      <section className="section-pad" style={{ backgroundColor: "var(--ink)" }}>
        <div className="container-x">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">Introducing</p>
            <h2 className="mt-4 font-serif" style={{ color: "var(--cream)", fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}>
              The McQ Private Investor Strategy Call
            </h2>
            <p className="mt-6 text-lg" style={{ color: "rgba(247,244,236,0.75)" }}>
              30 minutes. One-on-one with Dennis. No pitch deck, no high-pressure close — just a clear, custom plan for turning the capital you've already earned into the income you actually want.
            </p>
          </Reveal>

          <div className="mt-14 grid items-center gap-12 lg:grid-cols-[5fr_4fr]">
            <Reveal>
              <div className="rounded-xl p-8 md:p-10" style={{ backgroundColor: "var(--navy)" }}>
                <p className="eyebrow">Here's exactly what you'll get</p>
                <ul className="mt-6 space-y-5">
                  {[
                    ["A Portfolio Allocation Map", "We'll plot where multifamily fits inside your existing stocks, bonds, real estate, and retirement accounts."],
                    ["The Tax Advantage Walkthrough", "How depreciation, cost segregation, and 1031s legally compress what you owe the IRS."],
                    ["A Live Deal Review", "You'll see the metrics on at least one current or upcoming McQ opportunity — the same numbers our LPs see."],
                    ["Your 12-Month Action Plan", "A clear, written next step — whether that's investing with us, with someone else, or sitting tight."],
                  ].map(([t, d]) => (
                    <li key={t} className="flex gap-4">
                      <CheckCircle2 size={22} style={{ color: "var(--gold)" }} className="mt-0.5 shrink-0" />
                      <div>
                        <div className="font-serif text-lg" style={{ color: "var(--cream)" }}>{t}</div>
                        <p className="mt-1 text-sm" style={{ color: "rgba(247,244,236,0.7)" }}>{d}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex items-center gap-3 border-t pt-6 text-xs uppercase tracking-[0.18em]" style={{ borderColor: "rgba(247,244,236,0.1)", color: "rgba(247,244,236,0.6)" }}>
                  <Lock size={14} style={{ color: "var(--gold)" }} /> Conversation stays strictly confidential
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <img src={lobbyImg} alt="Luxury multifamily lobby" width={1600} height={1024} loading="lazy" className="w-full rounded-xl object-cover shadow-2xl" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* VALUE STACK */}
      <section className="section-pad" style={{ backgroundColor: "var(--cream)" }}>
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Here's the full value of this call</p>
            <h2 className="mt-4 font-serif" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              What it would cost to assemble this anywhere else.
            </h2>
          </Reveal>
          <div className="mx-auto mt-12 max-w-2xl rounded-xl border bg-white p-8 md:p-10" style={{ borderColor: "var(--line)" }}>
            <ul className="divide-y" style={{ borderColor: "var(--line)" }}>
              {[
                ["30-Min Strategy Call with a 20-Year Operator", "$1,500"],
                ["Custom Portfolio Allocation Map", "$750"],
                ["Tax Optimization Walkthrough", "$500"],
                ["Live Deal Review (real numbers, real assets)", "$1,000"],
                ["12-Month Investor Action Plan (written follow-up)", "$500"],
                ["Access to Our Private Deal Pipeline", "Priceless"],
              ].map(([t, v]) => (
                <li key={t} className="flex items-center justify-between py-4">
                  <span className="flex items-center gap-3"><CheckCircle2 size={18} style={{ color: "var(--gold)" }} /><span className="text-[15px]">{t}</span></span>
                  <span className="font-mono text-sm font-semibold" style={{ color: "var(--muted)" }}>{v}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-center justify-between border-t pt-6" style={{ borderColor: "var(--line)" }}>
              <span className="font-serif text-xl">Total Value</span>
              <span className="font-mono text-2xl line-through" style={{ color: "var(--muted)" }}>$4,250+</span>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="font-serif text-2xl">Your Investment Today</span>
              <span className="font-serif text-4xl" style={{ color: "var(--gold)" }}>$0</span>
            </div>
            <p className="mt-3 text-sm" style={{ color: "var(--muted)" }}>
              Yes — completely complimentary. We make our money when our LPs make theirs, not when you book a call.
            </p>
            <a href="#apply" className="mt-8 flex w-full items-center justify-center gap-2 rounded-md px-7 py-4 text-sm font-semibold transition hover:brightness-110" style={{ backgroundColor: "var(--ink)", color: "var(--gold)" }}>
              Claim My Strategy Call <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* MEET DENNIS */}
      <section className="section-pad" style={{ backgroundColor: "var(--navy)" }}>
        <div className="container-x grid items-center gap-14 lg:grid-cols-[2fr_3fr]">
          <Reveal>
            <img src={dennisImg} alt="Dennis E. McQueen" width={1024} height={1280} loading="lazy" className="aspect-[4/5] w-full rounded-xl object-cover shadow-2xl" />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow">Who you'll be talking to</p>
            <h2 className="mt-4 font-serif" style={{ color: "var(--cream)", fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Dennis E. McQueen — operator, engineer, capital steward.
            </h2>
            <p className="mt-6 text-[17px]" style={{ color: "rgba(247,244,236,0.8)" }}>
              Two decades inside AMD as a senior engineer taught Dennis exactly two things: how to read complex systems under pressure, and how to <em className="italic" style={{ color: "var(--gold)" }}>never gamble with capital that took a lifetime to earn.</em>
            </p>
            <p className="mt-4 text-[17px]" style={{ color: "rgba(247,244,236,0.8)" }}>
              He carried that same engineer's discipline into multifamily — and has spent the years since placing over 1,000 doors of LP capital alongside his own.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                [Award, "Marquis Who's Who® Honoree"],
                [Users, "Partnered with Massive Capital"],
                [Shield, "20+ Years Operating Experience"],
                [TrendingUp, "1,000+ LP Doors Placed"],
              ].map(([Icon, t]) => {
                const I = Icon as typeof Award;
                return (
                  <div key={t as string} className="flex items-center gap-3 rounded-lg p-4" style={{ backgroundColor: "rgba(247,244,236,0.04)" }}>
                    <I size={18} style={{ color: "var(--gold)" }} />
                    <span className="text-sm" style={{ color: "var(--cream)" }}>{t as string}</span>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-pad" style={{ backgroundColor: "var(--cream)" }}>
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">What investors say</p>
            <h2 className="mt-4 font-serif" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              The same call. Three very different investors.
            </h2>
          </Reveal>
          <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { img: t1, name: "Marcus R.", role: "Software Executive · Austin, TX", quote: "I walked in skeptical of every syndication pitch I'd ever heard. I walked out with a 12-month plan and a deal I actually understood." },
              { img: t2, name: "Priya S.", role: "Founder · Bay Area", quote: "Dennis explained the tax mechanics in 10 minutes better than my CPA had in two years. That alone was worth the call." },
              { img: t3, name: "Dr. Edward L.", role: "Cardiologist · Houston, TX", quote: "No pressure, no hype. Just real numbers on a real deal. I've reinvested in three projects since." },
            ].map((t) => (
              <StaggerItem key={t.name}>
                <article className="flex h-full flex-col rounded-xl border bg-white p-8" style={{ borderColor: "var(--line)" }}>
                  <div className="flex gap-1" style={{ color: "var(--gold)" }}>
                    {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <blockquote className="mt-5 flex-1 font-serif text-lg leading-snug">"{t.quote}"</blockquote>
                  <div className="mt-6 flex items-center gap-4 border-t pt-5" style={{ borderColor: "var(--line)" }}>
                    <img src={t.img} alt={t.name} width={56} height={56} loading="lazy" className="h-14 w-14 rounded-full object-cover" />
                    <div>
                      <div className="font-semibold">{t.name}</div>
                      <div className="text-xs uppercase tracking-[0.14em]" style={{ color: "var(--muted)" }}>{t.role}</div>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* WHO IT'S FOR */}
      <section className="section-pad" style={{ backgroundColor: "var(--ink)" }}>
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">This call is for you if…</p>
            <ul className="mt-6 space-y-4">
              {[
                "You're an accredited investor (or close to it) and ready to deploy real capital.",
                "You're a busy professional — physician, founder, executive, engineer.",
                "You want passive income without becoming a landlord on weekends.",
                "You're patient. You think in 5–10 year arcs, not 5–10 week trades.",
              ].map((t) => (
                <li key={t} className="flex gap-3"><CheckCircle2 size={20} style={{ color: "var(--gold)" }} className="mt-0.5 shrink-0" /><span style={{ color: "rgba(247,244,236,0.85)" }}>{t}</span></li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow">This call is NOT for you if…</p>
            <ul className="mt-6 space-y-4">
              {[
                "You're looking for a get-rich-quick fix or 30-day flip.",
                "You want to actively manage units yourself.",
                "You're not comfortable holding capital for 5+ years.",
                "You're tire-kicking with no intention to ever invest.",
              ].map((t) => (
                <li key={t} className="flex gap-3"><AlertTriangle size={20} style={{ color: "var(--gold)" }} className="mt-0.5 shrink-0" /><span style={{ color: "rgba(247,244,236,0.75)" }}>{t}</span></li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad" style={{ backgroundColor: "var(--cream)" }}>
        <div className="container-x mx-auto max-w-3xl">
          <Reveal>
            <p className="eyebrow text-center">Common Questions</p>
            <h2 className="mt-4 text-center font-serif" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>Honest answers, before you book.</h2>
          </Reveal>
          <Stagger className="mt-12 divide-y" >
            {[
              ["Is the call really free?", "Yes. We don't make money from calls — we make money when our LPs make theirs. The call is our way of making sure we're a fit before you ever wire a dollar."],
              ["Will you pitch me a deal?", "Only if it actually fits your goals. If a current opportunity matches your portfolio, we'll show you the numbers. If it doesn't, we'll tell you that too."],
              ["Do I need to be accredited?", "Most of our offerings are 506(c) — accredited only. If you're close but not yet, we'll show you exactly what changes."],
              ["What's the minimum investment?", "It varies by deal. Most of our LPs start in the $50k–$100k range, with many scaling into $250k+ across multiple projects."],
              ["What if I'm not ready to invest yet?", "Perfect. The call is designed for serious investors who want to be educated first. You'll walk away with a real plan, even if you never invest with us."],
            ].map(([q, a]) => (
              <StaggerItem key={q}>
                <details className="group py-6">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-serif text-xl">
                    {q}
                    <span className="font-mono text-2xl transition-transform group-open:rotate-45" style={{ color: "var(--gold)" }}>+</span>
                  </summary>
                  <p className="mt-4 text-[16px]" style={{ color: "var(--muted)" }}>{a}</p>
                </details>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* APPLY FORM */}
      <section id="apply" className="section-pad relative overflow-hidden" style={{ backgroundColor: "var(--navy)" }}>
        <div aria-hidden className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "radial-gradient(circle at 20% 30%, var(--gold) 0%, transparent 40%), radial-gradient(circle at 80% 70%, var(--gold) 0%, transparent 40%)" }} />
        <div className="container-x relative grid gap-12 lg:grid-cols-[3fr_2fr]">
          <Reveal>
            <p className="eyebrow">Step One</p>
            <h2 className="mt-4 font-serif" style={{ color: "var(--cream)", fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Apply for your private strategy call.
            </h2>
            <p className="mt-5 text-[17px]" style={{ color: "rgba(247,244,236,0.75)" }}>
              We only accept a limited number of strategy calls each month so Dennis can give every investor his full attention. Tell us a little about you and we'll be in touch within one business day.
            </p>

            {status === "success" ? (
              <div className="mt-10 rounded-xl border bg-white p-10 text-center" style={{ borderColor: "var(--line)" }}>
                <CheckCircle2 size={48} className="mx-auto" style={{ color: "var(--gold)" }} />
                <h3 className="mt-6 font-serif text-2xl">Application received.</h3>
                <p className="mt-3" style={{ color: "var(--muted)" }}>Dennis will personally review and reach out within one business day.</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-10 rounded-xl border bg-white p-8 md:p-10" style={{ borderColor: "var(--line)" }}>
                <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Full Name" name="fullName" error={errors.fullName} />
                  <Field label="Email" name="email" type="email" error={errors.email} />
                  <Field label="Phone" name="phone" type="tel" error={errors.phone} />
                  <Select label="Accredited Investor?" name="accredited" options={["Yes", "No", "Not sure"]} error={errors.accredited} />
                  <Select label="Investment Range" name="range" options={["<$50k", "$50k–$100k", "$100k–$250k", "$250k+"]} error={errors.range} />
                  <Select label="Investment Timeline" name="timeline" options={["Within 30 days", "1–3 months", "3–6 months", "Just exploring"]} error={errors.timeline} />
                  <div className="md:col-span-2">
                    <label className="mb-2 block text-sm font-medium">What would make this call a 10/10? (optional)</label>
                    <textarea name="message" rows={3} className="w-full rounded-md border px-3 py-2.5 outline-none focus:border-[color:var(--gold)]" style={{ borderColor: "var(--line)" }} />
                  </div>
                </div>
                {status === "error" && <p className="mt-4 text-sm text-red-600">Something went wrong. Please try again.</p>}
                <button type="submit" disabled={status === "sending"} className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-md py-4 text-sm font-semibold transition hover:brightness-110 disabled:opacity-60" style={{ backgroundColor: "var(--gold)", color: "var(--ink)" }}>
                  {status === "sending" ? "Submitting…" : "Apply for My Strategy Call"} <ArrowRight size={16} />
                </button>
                <p className="mt-4 flex items-center justify-center gap-2 text-xs" style={{ color: "var(--muted)" }}>
                  <Lock size={12} /> 100% confidential · No spam, ever
                </p>
              </form>
            )}
          </Reveal>

          <Reveal delay={0.1}>
            <div className="sticky top-28 space-y-5">
              <div className="rounded-xl p-7" style={{ backgroundColor: "var(--ink)", color: "var(--cream)" }}>
                <Calendar size={22} style={{ color: "var(--gold)" }} />
                <h3 className="mt-5 font-serif text-2xl">Limited monthly capacity</h3>
                <p className="mt-3 text-sm" style={{ color: "rgba(247,244,236,0.7)" }}>
                  Dennis personally hosts every strategy call. We cap inbound to keep the conversation high-signal — currently <strong style={{ color: "var(--gold)" }}>fewer than 8 slots</strong> remaining this month.
                </p>
              </div>
              <div className="rounded-xl p-7" style={{ backgroundColor: "var(--ink)", color: "var(--cream)" }}>
                <Shield size={22} style={{ color: "var(--gold)" }} />
                <h3 className="mt-5 font-serif text-2xl">Our zero-pressure promise</h3>
                <p className="mt-3 text-sm" style={{ color: "rgba(247,244,236,0.7)" }}>
                  If at any point this isn't the right fit, we'll say so first. We've been doing this for 20 years — we know the worst LP is one who shouldn't have invested.
                </p>
              </div>
              <Link to="/portfolio" className="block rounded-xl border p-7 transition hover:bg-white/5" style={{ borderColor: "rgba(247,244,236,0.15)", color: "var(--cream)" }}>
                <p className="eyebrow">Prefer to read first?</p>
                <h3 className="mt-3 font-serif text-xl">Browse our portfolio →</h3>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", error }: { label: string; name: string; type?: string; error?: string }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium">{label}</label>
      <input name={name} type={type} className="w-full rounded-md border px-3 py-2.5 outline-none focus:border-[color:var(--gold)]" style={{ borderColor: error ? "#dc2626" : "var(--line)" }} />
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

function Select({ label, name, options, error }: { label: string; name: string; options: string[]; error?: string }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium">{label}</label>
      <select name={name} defaultValue="" className="w-full rounded-md border bg-white px-3 py-2.5 outline-none focus:border-[color:var(--gold)]" style={{ borderColor: error ? "#dc2626" : "var(--line)" }}>
        <option value="" disabled>Select…</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
