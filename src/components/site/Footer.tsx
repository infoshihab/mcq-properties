import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Facebook, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "./Logo";
import { submitLead } from "@/lib/lead";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  const onSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("sending");
    await submitLead({ source: "newsletter", email });
    setStatus("done");
    setEmail("");
  };

  return (
    <footer style={{ backgroundColor: "var(--ink)", color: "rgba(247,244,236,0.75)" }}>
      <div className="container-x py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              McQ Properties, LLC delivers institutional-quality multifamily real estate investments —
              secure, tax-advantaged, and built for long-term financial growth.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="https://www.facebook.com/profile.php?id=61565435202613"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="rounded-full border p-2.5 transition-colors hover:text-[color:var(--gold)]"
                style={{ borderColor: "rgba(255,255,255,0.12)" }}
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://linkedin.com/in/dennis-e-mcqueen-215312328"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="rounded-full border p-2.5 transition-colors hover:text-[color:var(--gold)]"
                style={{ borderColor: "rgba(255,255,255,0.12)" }}
              >
                <Linkedin size={16} />
              </a>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-5">
            <FooterCol title="Company">
              <FLink to="/">Home</FLink>
              <FLink to="/about">About</FLink>
              <FLink to="/portfolio">Portfolio</FLink>
              <FLink to="/blog">Blog</FLink>
              <FLink to="/contact">Contact</FLink>
            </FooterCol>
            <FooterCol title="Resources">
              <FLink to="/resources">Resources</FLink>
              <FLink to="/podcast">Podcast</FLink>
              <FLink to="/privacy">Privacy</FLink>
              <FLink to="/terms">Terms</FLink>
            </FooterCol>
            <FooterCol title="Contact">
              <li className="flex gap-2 text-sm"><MapPin size={14} className="mt-1 shrink-0" />2600 Lost Mine Trail, Leander, TX 78641</li>
              <li className="flex gap-2 text-sm"><Phone size={14} className="mt-1 shrink-0" /><a href="tel:+15122897167">(512) 289-7167</a></li>
              <li className="flex gap-2 text-sm"><Mail size={14} className="mt-1 shrink-0" /><a href="mailto:dennis@mcqproperties.net">dennis@mcqproperties.net</a></li>
            </FooterCol>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-serif text-lg" style={{ color: "var(--cream)" }}>Investor Newsletter</h4>
            <p className="mt-2 text-sm">Quarterly insights on multifamily investing.</p>
            <form onSubmit={onSubscribe} className="mt-4 flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="min-w-0 flex-1 rounded-md border bg-transparent px-3 py-2 text-sm outline-none transition-colors focus:border-[color:var(--gold)]"
                style={{ borderColor: "rgba(255,255,255,0.14)", color: "var(--cream)" }}
              />
              <button
                disabled={status === "sending"}
                className="rounded-md px-4 py-2 text-sm font-semibold disabled:opacity-60"
                style={{ backgroundColor: "var(--gold)", color: "var(--ink)" }}
              >
                {status === "done" ? "✓" : "Subscribe"}
              </button>
            </form>
          </div>
        </div>

        <p className="mt-16 text-xs leading-relaxed" style={{ color: "rgba(247,244,236,0.45)" }}>
          This website is for informational purposes only and does not constitute an offer to sell or a
          solicitation of an offer to buy any security. Investment opportunities are available only to
          accredited and sophisticated investors as defined by the SEC. All projected returns are
          estimates and not guaranteed.
        </p>

        <div
          className="mt-10 flex flex-col items-start justify-between gap-3 border-t pt-6 text-xs sm:flex-row"
          style={{ borderColor: "rgba(255,255,255,0.08)" }}
        >
          <span>© 2026 McQ Properties, LLC. All Rights Reserved.</span>
          <a href="https://solvetech.site/" target="_blank" rel="noreferrer" className="hover:text-[color:var(--gold)]">
            Site by Solvetech
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: "var(--gold)" }}>
        {title}
      </h4>
      <ul className="space-y-2.5">{children}</ul>
    </div>
  );
}

function FLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <li>
      <Link to={to} className="text-sm transition-colors hover:text-[color:var(--gold)]">
        {children}
      </Link>
    </li>
  );
}
