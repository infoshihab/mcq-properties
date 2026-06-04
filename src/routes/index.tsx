import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  TrendingUp,
  Shield,
  Receipt,
  Building2,
  CircleDollarSign,
  Users,
  Layers,
  Award,
  Check,
  Quote,
} from "lucide-react";
import heroImg from "@/assets/hero-building.jpg";
import dennisImg from "@/assets/dennis-portrait.jpg";
import {
  dennisTourImage,
  dennisShariarImage,
  dennisWhosWhoImage,
} from "@/lib/lovable-images";
import { Reveal, Stagger, StaggerItem } from "@/components/site/Reveal";
import { CountUp } from "@/components/site/CountUp";
import { CTABand } from "@/components/site/CTABand";
import { deals } from "@/data/portfolio";
import { posts } from "@/data/posts";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "McQ Properties — Passive Multifamily Investing for Accredited Investors" },
      { name: "description", content: "Institutional-quality multifamily real estate investments. Secure, tax-advantaged, and built for long-term financial growth. Book a discovery call with Dennis E. McQueen." },
      { property: "og:title", content: "McQ Properties — Passive Multifamily Investing" },
      { property: "og:description", content: "Institutional-quality multifamily investments for accredited investors." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden" style={{ backgroundColor: "var(--ink)" }}>
        <img
          src={heroImg}
          alt="Modern luxury multifamily apartment building at twilight"
          width={1920}
          height={1280}
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, rgba(11,18,32,0.55) 0%, rgba(11,18,32,0.85) 60%, var(--ink) 100%)" }}
        />
        <div className="container-x relative z-10 pt-24">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="eyebrow">
            Passive Multifamily Investing
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-5 max-w-4xl font-serif"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", color: "var(--cream)", lineHeight: 1.05 }}
          >
            The stress-free way to <em style={{ color: "var(--gold)", fontStyle: "italic" }}>invest</em> in real estate.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-6 max-w-2xl text-lg"
            style={{ color: "rgba(247,244,236,0.78)" }}
          >
            Secure your financial future with institutional-quality multifamily investments —
            tailored for busy professionals.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link
              to="/book-a-call"
              className="inline-flex items-center gap-2 rounded-md px-7 py-3.5 text-sm font-semibold transition hover:brightness-110"
              style={{ backgroundColor: "var(--gold)", color: "var(--ink)" }}
            >
              Book a Call <ArrowRight size={16} />
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 rounded-md border px-7 py-3.5 text-sm font-semibold transition hover:bg-white/5"
              style={{ borderColor: "var(--gold)", color: "var(--cream)" }}
            >
              View Our Portfolio
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-20 flex flex-wrap items-center gap-x-8 gap-y-3 border-t pt-6 text-xs uppercase tracking-[0.18em]"
            style={{ borderColor: "rgba(247,244,236,0.12)", color: "rgba(247,244,236,0.55)" }}
          >
            <span>Partnered with Massive Capital</span>
            <span aria-hidden>·</span>
            <span>Featured in Marquis Who's Who®</span>
            <span aria-hidden>·</span>
            <span>20+ Years Experience</span>
          </motion.div>
        </div>
      </section>

      {/* VALUE TRIO */}
      <section className="section-pad" style={{ backgroundColor: "var(--cream)" }}>
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Why Multifamily</p>
            <h2 className="mt-3 font-serif" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              An asset class built for patient capital.
            </h2>
          </Reveal>
          <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { icon: TrendingUp, t: "Consistent Cash Flow", d: "Generate steady rental income from high-occupancy multifamily properties." },
              { icon: Receipt, t: "Tax Advantages", d: "Benefit from significant tax deductions and depreciation opportunities." },
              { icon: Shield, t: "Stability & Growth", d: "Invest in a historically stable asset class with long-term appreciation." },
            ].map(({ icon: Icon, t, d }) => (
              <StaggerItem key={t}>
                <div className="group h-full rounded-xl border bg-white p-8 transition-all hover:-translate-y-1 hover:shadow-xl" style={{ borderColor: "var(--line)" }}>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg" style={{ backgroundColor: "var(--ink)", color: "var(--gold)" }}>
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-6 font-serif text-2xl">{t}</h3>
                  <p className="mt-3 text-[15px]" style={{ color: "var(--muted)" }}>{d}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* STATS BAND */}
      <section className="section-pad" style={{ backgroundColor: "var(--navy)" }}>
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Track Record</p>
            <h2 className="mt-3 font-serif" style={{ color: "var(--cream)", fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Two decades. Real numbers.
            </h2>
          </Reveal>
          <Stagger className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: 1000, s: "+", l: "Doors of Limited Partnership (LP)" },
              { n: 600, s: "+", l: "Doors of General Partnership (GP)" },
              { n: 8, s: "", l: "Total Projects" },
              { n: 20, s: "+", l: "Years of Experience" },
            ].map((s) => (
              <StaggerItem key={s.l} className="text-center">
                <div style={{ fontSize: "clamp(3rem, 5vw, 4rem)", lineHeight: 1 }}>
                  <CountUp value={s.n} suffix={s.s} />
                </div>
                <p className="mt-4 text-sm uppercase tracking-[0.15em]" style={{ color: "rgba(247,244,236,0.6)" }}>
                  {s.l}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* CONFIDENCE 4-STEP */}
      <section className="section-pad" style={{ backgroundColor: "var(--cream)" }}>
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <img
                src={dennisTourImage}
                alt="Dennis E. McQueen on site at a Dallas multifamily property tour"
                loading="lazy"
                className="aspect-[4/5] w-full rounded-xl object-cover shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 hidden w-48 rounded-xl border-4 shadow-2xl md:block" style={{ borderColor: "var(--cream)" }}>
                <img
                  src={dennisImg}
                  alt="Dennis E. McQueen portrait"
                  loading="lazy"
                  className="aspect-square w-full rounded-lg object-cover"
                />
              </div>
              <div className="absolute -top-4 -left-4 rounded-md px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] shadow-lg" style={{ backgroundColor: "var(--gold)", color: "var(--ink)" }}>
                On-Site Due Diligence
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow">Process</p>
            <h2 className="mt-3 font-serif" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Invest in Multifamily Real Estate with Confidence
            </h2>
            <ol className="mt-8 space-y-6">
              {[
                ["Get in Touch", "Complete our contact form to schedule a call."],
                ["Learn", "Receive comprehensive investing insights and discover if we're a good fit."],
                ["Participate", "Join our investor group for exclusive access to U.S. multifamily opportunities."],
                ["Build Your Portfolio", "Receive regular reports and profit distributions, and access our private deal selection."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-5">
                  <span className="font-mono text-sm font-bold" style={{ color: "var(--gold)" }}>
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl">{t}</h3>
                    <p className="mt-1 text-[15px]" style={{ color: "var(--muted)" }}>{d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link
              to="/contact"
              className="mt-10 inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold transition hover:brightness-110"
              style={{ backgroundColor: "var(--ink)", color: "var(--gold)" }}
            >
              Connect Now <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* WHY PASSIVE - 6 cards on dark */}
      <section className="section-pad" style={{ backgroundColor: "var(--ink)" }}>
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">The Case</p>
            <h2 className="mt-3 font-serif" style={{ color: "var(--cream)", fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Why Passive Multifamily Investing.
            </h2>
          </Reveal>
          <Stagger className="mt-14 grid gap-px overflow-hidden rounded-xl sm:grid-cols-2 lg:grid-cols-3" >
            {[
              { icon: TrendingUp, t: "Predictable Cash Flow", d: "Renting more units accelerates cash accumulation and increases your earnings." },
              { icon: Layers, t: "Leverage", d: "These assets are highly valuable and can significantly enhance investment returns." },
              { icon: Shield, t: "Lesser Risk", d: "Multifamily properties reduce the risk of total vacancy versus single-family homes." },
              { icon: CircleDollarSign, t: "Passive Income", d: "Own multifamily properties without the burden of property management." },
              { icon: Users, t: "Lower Barriers to Entry", d: "Barriers in passive investing are far lower than an active approach." },
              { icon: Receipt, t: "Tax Efficiency", d: "Multifamily investing unlocks substantial tax advantages." },
            ].map(({ icon: Icon, t, d }) => (
              <StaggerItem key={t}>
                <div className="h-full p-8 transition-colors hover:bg-white/[0.02]" style={{ backgroundColor: "var(--navy)" }}>
                  <Icon size={22} style={{ color: "var(--gold)" }} />
                  <h3 className="mt-5 font-serif text-xl" style={{ color: "var(--cream)" }}>{t}</h3>
                  <p className="mt-2 text-sm" style={{ color: "rgba(247,244,236,0.65)" }}>{d}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* HOW IT WORKS - 5 step horizontal */}
      <section className="section-pad" style={{ backgroundColor: "var(--cream)" }}>
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">How It Works</p>
            <h2 className="mt-3 font-serif" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              From introduction to invested in five clear steps.
            </h2>
          </Reveal>
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {[
              ["Join", "Access exclusive multifamily investment opportunities with McQ Properties."],
              ["Learn", "Gain insights and knowledge through our multifamily investment resources."],
              ["Guidance", "Receive personalized support to navigate your investment journey."],
              ["Process", "Follow a clear, thorough investment approach for reliable outcomes."],
              ["Invest", "Make confident investments in vetted multifamily properties for strong returns."],
            ].map(([t, d], i) => (
              <StaggerItem key={t}>
                <div className="h-full rounded-xl border bg-white p-6" style={{ borderColor: "var(--line)" }}>
                  <div className="font-mono text-xs font-bold" style={{ color: "var(--gold)" }}>
                    0{i + 1}
                  </div>
                  <h3 className="mt-3 font-serif text-xl">{t}</h3>
                  <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>{d}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* WHY INVEST WITH US */}
      <section className="section-pad" style={{ backgroundColor: "var(--navy)" }}>
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Our Edge</p>
            <h2 className="mt-3 font-serif" style={{ color: "var(--cream)", fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Why Invest With Us to Secure a Better Future
            </h2>
            <ul className="mt-8 space-y-4">
              {[
                "Diversification & Stability across geographies and asset profiles.",
                "Expert Fund Management led by 20+ years of operating experience.",
                "Accessible Market Opportunities normally reserved for institutions.",
                "Robust Risk Management with conservative underwriting and reserves.",
              ].map((t) => (
                <li key={t} className="flex gap-3" style={{ color: "rgba(247,244,236,0.85)" }}>
                  <Check size={20} style={{ color: "var(--gold)" }} className="mt-0.5 shrink-0" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/book-a-call"
              className="mt-10 inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold transition hover:brightness-110"
              style={{ backgroundColor: "var(--gold)", color: "var(--ink)" }}
            >
              Book a Call <ArrowRight size={16} />
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative">
              <img
                src={dennisShariarImage}
                alt="Dennis E. McQueen with Massive Capital leadership"
                loading="lazy"
                className="aspect-square w-full rounded-xl object-cover shadow-2xl"
              />
              <figcaption className="mt-4 text-xs uppercase tracking-[0.18em]" style={{ color: "rgba(247,244,236,0.55)" }}>
                With Massive Capital leadership — strategic partnership
              </figcaption>
            </div>
          </Reveal>
        </div>
      </section>

      {/* AUTHORITY - Marquis */}
      <section className="section-pad" style={{ backgroundColor: "var(--ink)" }}>
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <img
              src={dennisWhosWhoImage}
              alt="Dennis E. McQueen featured in Marquis Who's Who"
              loading="lazy"
              className="mx-auto w-full max-w-md rounded-xl object-cover"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Award size={36} style={{ color: "var(--gold)" }} />
            <p className="eyebrow mt-6">Featured Honor</p>
            <h2 className="mt-3 font-serif" style={{ color: "var(--cream)", fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)" }}>
              Honored in Marquis Who's Who®
            </h2>
            <figure className="mt-8 border-l-2 pl-6" style={{ borderColor: "var(--gold)" }}>
              <Quote size={20} style={{ color: "var(--gold)" }} />
              <blockquote className="mt-3 font-serif text-2xl leading-snug" style={{ color: "var(--cream)" }}>
                "I approach every opportunity with faith, patience, and purpose — success follows when you focus on helping others grow."
              </blockquote>
              <figcaption className="mt-4 text-sm uppercase tracking-[0.18em]" style={{ color: "rgba(247,244,236,0.6)" }}>
                — Dennis E. McQueen
              </figcaption>
            </figure>
            <p className="mt-8 max-w-xl text-sm" style={{ color: "rgba(247,244,236,0.7)" }}>
              Recognized for over two decades of leadership at AMD and his work building durable real
              estate wealth through McQ Properties.
            </p>
            <a
              href="https://www.24-7pressrelease.com/press-release-service/527877"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
              style={{ color: "var(--gold)" }}
            >
              Read the official press release <ArrowRight size={14} />
            </a>
          </Reveal>
        </div>
      </section>

      {/* PORTFOLIO PREVIEW */}
      <section className="section-pad" style={{ backgroundColor: "var(--ink)" }}>
        <div className="container-x">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Track Record</p>
              <h2 className="mt-3 font-serif" style={{ color: "var(--cream)", fontSize: "clamp(2rem, 4vw, 3rem)" }}>
                Featured Investments
              </h2>
            </div>
            <Link to="/portfolio" className="text-sm font-semibold" style={{ color: "var(--gold)" }}>
              View Full Portfolio →
            </Link>
          </Reveal>
          <Stagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {deals.slice(0, 4).map((d) => (
              <StaggerItem key={d.slug}>
                <article
                  className="group h-full overflow-hidden rounded-xl border transition-all hover:-translate-y-1"
                  style={{ borderColor: "rgba(255,255,255,0.08)", backgroundColor: "var(--navy)" }}
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={d.image}
                      alt={d.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-xl" style={{ color: "var(--cream)" }}>{d.name}</h3>
                    <p className="mt-1 text-xs uppercase tracking-[0.15em]" style={{ color: "rgba(247,244,236,0.55)" }}>
                      {d.location} · {d.units}
                    </p>
                    <div className="mt-5 flex items-baseline justify-between border-t pt-4" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                      <span className="text-xs uppercase tracking-wide" style={{ color: "rgba(247,244,236,0.55)" }}>
                        {d.metrics[0].label}
                      </span>
                      <span className="stat-num text-xl">{d.metrics[0].value}</span>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* BENEFITS 2x2 */}
      <section className="section-pad" style={{ backgroundColor: "var(--cream)" }}>
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Why Choose McQ</p>
            <h2 className="mt-3 font-serif" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              The advantages of a partner who has done this before.
            </h2>
          </Reveal>
          <Stagger className="mt-14 grid gap-6 md:grid-cols-2">
            {[
              ["High returns with minimized volatility", "Disciplined underwriting that prioritizes capital preservation alongside growth."],
              ["Deep due-diligence & strategic contacts", "Two decades of relationships across brokers, lenders, and operators."],
              ["Direct passive cash flow", "Quarterly distributions delivered straight to your account."],
              ["Hassle-free, proactive process", "We handle acquisition, operations, and reporting — you stay informed."],
            ].map(([t, d]) => (
              <StaggerItem key={t}>
                <div className="flex h-full gap-5 rounded-xl border bg-white p-8" style={{ borderColor: "var(--line)" }}>
                  <Building2 size={26} style={{ color: "var(--gold)" }} className="mt-1 shrink-0" />
                  <div>
                    <h3 className="font-serif text-xl">{t}</h3>
                    <p className="mt-2 text-[15px]" style={{ color: "var(--muted)" }}>{d}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* BLOG PREVIEW */}
      <section className="section-pad" style={{ backgroundColor: "var(--cream)" }}>
        <div className="container-x">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Insights</p>
              <h2 className="mt-3 font-serif" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
                Read Our Latest Insights
              </h2>
            </div>
            <Link to="/blog" className="text-sm font-semibold" style={{ color: "var(--ink)" }}>
              View All →
            </Link>
          </Reveal>
          <Stagger className="mt-12 grid gap-8 md:grid-cols-3">
            {posts.slice(0, 3).map((p) => (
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
                  <h3 className="mt-3 font-serif text-2xl leading-tight transition-colors group-hover:text-[color:var(--gold)]">
                    {p.title}
                  </h3>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTABand />
    </>
  );
}
