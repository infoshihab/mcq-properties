import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal, Stagger, StaggerItem } from "@/components/site/Reveal";
import { CTABand } from "@/components/site/CTABand";
import dennisImg from "@/assets/dennis-portrait.jpg";
import {
  dennisTourImage,
  dennisShariarImage,
  dennisWhosWhoImage,
} from "@/lib/lovable-images";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Award, Target, Eye, HeartHandshake, Building2, Users, ShieldCheck, Sparkles } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — McQ Properties" },
      { name: "description", content: "McQ Properties, LLC is a multifamily real estate investment firm led by Dennis E. McQueen. Learn about our mission, philosophy, and team." },
      { property: "og:title", content: "About — McQ Properties" },
      { property: "og:description", content: "Multifamily real estate investment firm led by Dennis E. McQueen." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const faqs = [
  ["What types of properties does McQ Properties invest in?", "U.S. multifamily apartments — high-quality properties with strong potential for consistent returns and long-term appreciation."],
  ["How do you select investment properties?", "Rigorous due diligence: market analysis, property condition assessments, and financial evaluations to identify prime opportunities."],
  ["What is the minimum investment amount?", "Varies by project. Contact us for details on current opportunities."],
  ["What are the risks of real estate investment?", "Like any investment, real estate carries risk (market fluctuations, management challenges, economic factors), though multifamily generally offers stability versus other asset classes."],
  ["How do you ensure the security of my investment?", "Comprehensive due diligence, professional property management, and strategic planning, with transparency and effective risk management."],
];

function About() {
  return (
    <>
      <PageHeader eyebrow="About Us" title="A boutique multifamily firm, built on trust." sub="McQ Properties partners with accredited investors to acquire, operate, and grow institutional-quality multifamily assets across the United States." />

      {/* WHO WE ARE */}
      <section className="section-pad" style={{ backgroundColor: "var(--cream)" }}>
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <img src={dennisTourImage} alt="Dennis E. McQueen on a Dallas property tour" loading="lazy" className="aspect-[4/5] w-full rounded-xl object-cover shadow-xl" />
              <div className="absolute -bottom-8 -right-8 hidden w-56 overflow-hidden rounded-xl border-4 shadow-2xl md:block" style={{ borderColor: "var(--cream)" }}>
                <img src={dennisImg} alt="Dennis E. McQueen" loading="lazy" className="aspect-[4/5] w-full object-cover" />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow">Who We Are</p>
            <h2 className="mt-3 font-serif" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Premier real estate, personally led.
            </h2>
            <p className="mt-6 text-[17px] leading-relaxed" style={{ color: "var(--muted)" }}>
              McQ Properties, LLC is a real estate investment and property management company focused on
              U.S. multifamily apartments. We help clients achieve financial growth through secure,
              tax-advantaged investments that provide consistent rental income and long-term
              appreciation. Our experienced team ensures a seamless and transparent process, building
              trust and delivering value every step of the way.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="section-pad" style={{ backgroundColor: "var(--ink)" }}>
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.5fr]">
          <Reveal>
            <img
              src={dennisWhosWhoImage}
              alt="Dennis E. McQueen featured in Marquis Who's Who"
              loading="lazy"
              className="w-full rounded-xl object-cover shadow-2xl"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Award size={40} style={{ color: "var(--gold)" }} />
            <p className="eyebrow mt-5">Founder</p>
            <h2 className="mt-3 font-serif" style={{ color: "var(--cream)", fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Dennis E. McQueen
            </h2>
            <p className="mt-6 max-w-3xl" style={{ color: "rgba(247,244,236,0.8)" }}>
              Dennis brings over 20 years of leadership from Advanced Micro Devices (AMD) and a parallel
              two-decade career in real estate. As Founder of McQ Properties, he leads acquisitions and
              investor relations with a steady, principled approach. His work has been recognized by
              Marquis Who's Who®, where he is featured for his contributions to industry and community.
            </p>
          </Reveal>
        </div>
      </section>

      {/* MISSION / VISION / PHILOSOPHY */}
      <section className="section-pad" style={{ backgroundColor: "var(--cream)" }}>
        <div className="container-x">
          <Stagger className="grid gap-6 md:grid-cols-3">
            {[
              [Target, "Mission", "To empower clients to achieve financial growth and stability through strategic real estate investments and exceptional property management — delivering secure, profitable multifamily opportunities that maximize returns and build long-term wealth."],
              [Eye, "Vision", "To be a leader in multifamily real estate investment, recognized for integrity, expertise, and dedication to client success — creating lasting value by identifying high-quality properties and optimizing their performance."],
              [HeartHandshake, "Philosophy", "Rooted in trust, transparency, and excellence. We build lasting client relationships through clear communication, diligent management, and a client-centric approach."],
            ].map(([Icon, t, d]) => {
              const I = Icon as typeof Target;
              return (
                <StaggerItem key={t as string}>
                  <div className="h-full rounded-xl border bg-white p-8" style={{ borderColor: "var(--line)" }}>
                    <I size={26} style={{ color: "var(--gold)" }} />
                    <h3 className="mt-5 font-serif text-2xl">{t as string}</h3>
                    <p className="mt-3 text-[15px]" style={{ color: "var(--muted)" }}>{d as string}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* PARTNERSHIP */}
      <section className="section-pad" style={{ backgroundColor: "var(--navy)" }}>
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <img
              src={dennisShariarImage}
              alt="Dennis E. McQueen with Massive Capital leadership"
              loading="lazy"
              className="aspect-square w-full rounded-xl object-cover shadow-2xl"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow">Strategic Partnership</p>
            <h2 className="mt-3 font-serif" style={{ color: "var(--cream)", fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)" }}>
              Partnering with Massive Capital
            </h2>
            <p className="mt-5" style={{ color: "rgba(247,244,236,0.75)" }}>
              We co-invest alongside Massive Capital — an experienced syndication group — to access
              larger, institutional-grade deals while preserving our boutique, investor-first approach.
              This alliance unlocks deal flow normally reserved for institutions, while preserving the
              hands-on, principal-led relationships our investors expect.
            </p>
          </Reveal>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="section-pad" style={{ backgroundColor: "var(--cream)" }}>
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">What We Do</p>
            <h2 className="mt-3 font-serif" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Transforming Investments, Maximizing Returns
            </h2>
          </Reveal>
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              [Building2, "Exceptional Investments", "Curated deals with disciplined underwriting and clear upside."],
              [Sparkles, "Accessible Opportunities", "Open the institutional asset class to qualified individual investors."],
              [HeartHandshake, "Lasting Relationships", "We build careers of trust, not transactions."],
              [Eye, "Transparent Processes", "Plain-language reporting and proactive investor communications."],
              [Users, "Expert Guidance", "Two decades of operating expertise on your side."],
            ].map(([Icon, t, d]) => {
              const I = Icon as typeof Building2;
              return (
                <StaggerItem key={t as string}>
                  <div className="h-full rounded-xl border bg-white p-7" style={{ borderColor: "var(--line)" }}>
                    <I size={22} style={{ color: "var(--gold)" }} />
                    <h3 className="mt-4 font-serif text-xl">{t as string}</h3>
                    <p className="mt-2 text-[15px]" style={{ color: "var(--muted)" }}>{d as string}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="section-pad" style={{ backgroundColor: "var(--ink)" }}>
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Core Values</p>
            <h2 className="mt-3 font-serif" style={{ color: "var(--cream)", fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              What we hold ourselves to.
            </h2>
          </Reveal>
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Integrity", "We do what we say."],
              ["Excellence", "Disciplined, consistent execution."],
              ["Trust", "Earned over years, not promised."],
              ["Transparency", "Clear reporting in plain language."],
            ].map(([t, d]) => (
              <StaggerItem key={t}>
                <div className="h-full rounded-xl border p-7" style={{ borderColor: "rgba(255,255,255,0.1)", backgroundColor: "var(--navy)" }}>
                  <ShieldCheck size={22} style={{ color: "var(--gold)" }} />
                  <h3 className="mt-4 font-serif text-xl" style={{ color: "var(--cream)" }}>{t}</h3>
                  <p className="mt-2 text-sm" style={{ color: "rgba(247,244,236,0.65)" }}>{d}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad" style={{ backgroundColor: "var(--cream)" }}>
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_2fr]">
          <Reveal>
            <p className="eyebrow">FAQ</p>
            <h2 className="mt-3 font-serif" style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)" }}>
              Common questions from new investors.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Accordion type="single" collapsible className="rounded-xl border bg-white" style={{ borderColor: "var(--line)" }}>
              {faqs.map(([q, a], i) => (
                <AccordionItem key={q} value={`f${i}`} className="px-6">
                  <AccordionTrigger className="text-left font-serif text-lg">{q}</AccordionTrigger>
                  <AccordionContent className="text-[15px]" style={{ color: "var(--muted)" }}>{a}</AccordionContent>
                </AccordionItem>
              ))}
              <AccordionItem value="acc" className="px-6">
                <AccordionTrigger className="text-left font-serif text-lg">What is an accredited investor?</AccordionTrigger>
                <AccordionContent className="text-[15px]" style={{ color: "var(--muted)" }}>
                  Someone with $1M+ net worth (excluding primary residence) or income of $200k/yr ($300k if married).{" "}
                  <a href="https://www.sec.gov/education/capitalraising/building-blocks/accredited-investor" target="_blank" rel="noreferrer" className="underline" style={{ color: "var(--ink)" }}>
                    Learn more at the SEC.
                  </a>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Reveal>
        </div>
      </section>

      <CTABand />
    </>
  );
}
