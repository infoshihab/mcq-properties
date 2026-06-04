import { Link } from "@tanstack/react-router";
import { Reveal } from "./Reveal";
import { ArrowRight } from "lucide-react";

export function CTABand({
  eyebrow = "Get Started",
  title = "Ready to Invest with McQ Properties?",
  sub = "Book a discovery call with Dennis. We'll review your goals and share opportunities that fit your portfolio.",
}: {
  eyebrow?: string;
  title?: string;
  sub?: string;
}) {
  return (
    <section className="section-pad relative overflow-hidden" style={{ backgroundColor: "var(--ink)" }}>
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, var(--gold) 0%, transparent 40%), radial-gradient(circle at 80% 30%, var(--gold) 0%, transparent 40%)",
        }}
      />
      <div className="container-x relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">{eyebrow}</p>
          <h2
            className="mt-4 font-serif"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--cream)" }}
          >
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl" style={{ color: "rgba(247,244,236,0.7)" }}>
            {sub}
          </p>
          <Link
            to="/book-a-call"
            className="mt-8 inline-flex items-center gap-2 rounded-md px-7 py-3.5 text-sm font-semibold transition-all hover:brightness-110"
            style={{ backgroundColor: "var(--gold)", color: "var(--ink)" }}
          >
            Book a Call <ArrowRight size={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
