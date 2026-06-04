import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { submitLead } from "@/lib/lead";
import { Phone, Mail, MapPin, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Book a Call with McQ Properties" },
      { name: "description", content: "Schedule a discovery call with Dennis E. McQueen. We'll review your goals and share fitting multifamily investment opportunities." },
      { property: "og:title", content: "Contact — McQ Properties" },
      { property: "og:description", content: "Book a discovery call." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

const schema = z.object({
  fullName: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Valid email required").max(255),
  phone: z.string().trim().min(7, "Phone required").max(30),
  accredited: z.string().min(1, "Required"),
  range: z.string().min(1, "Required"),
  message: z.string().max(1000).optional(),
  // honeypot
  website: z.string().max(0, "Spam detected").optional(),
});

function Contact() {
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
      <PageHeader eyebrow="Get in Touch" title="Let's talk about your investment goals." sub="Tell us a little about yourself and we'll be in touch within one business day." />

      <section className="section-pad" style={{ backgroundColor: "var(--cream)" }}>
        <div className="container-x grid gap-12 lg:grid-cols-[3fr_2fr]">
          <Reveal>
            {status === "success" ? (
              <div className="rounded-xl border bg-white p-12 text-center" style={{ borderColor: "var(--line)" }}>
                <CheckCircle2 size={48} className="mx-auto" style={{ color: "var(--gold)" }} />
                <h2 className="mt-6 font-serif text-3xl">Thanks — we'll be in touch.</h2>
                <p className="mt-3" style={{ color: "var(--muted)" }}>
                  We'll review your message and reach out within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="rounded-xl border bg-white p-8 md:p-10" style={{ borderColor: "var(--line)" }}>
                <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Full Name" name="fullName" error={errors.fullName} />
                  <Field label="Email" name="email" type="email" error={errors.email} />
                  <Field label="Phone" name="phone" type="tel" error={errors.phone} />
                  <SelectField label="Accredited Investor?" name="accredited" options={["Yes", "No", "Not sure"]} error={errors.accredited} />
                  <div className="md:col-span-2">
                    <SelectField label="Investment Range" name="range" options={["<$50k", "$50k–$100k", "$100k–$250k", "$250k+"]} error={errors.range} />
                  </div>
                  <div className="md:col-span-2">
                    <label className="mb-2 block text-sm font-medium">Message (optional)</label>
                    <textarea name="message" rows={4} className="w-full rounded-md border px-3 py-2.5 outline-none focus:border-[color:var(--gold)]" style={{ borderColor: "var(--line)" }} />
                  </div>
                </div>
                {status === "error" && <p className="mt-4 text-sm text-red-600">Something went wrong. Please try again.</p>}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-8 w-full rounded-md py-4 text-sm font-semibold transition-all hover:brightness-110 disabled:opacity-60 sm:w-auto sm:px-10"
                  style={{ backgroundColor: "var(--gold)", color: "var(--ink)" }}
                >
                  {status === "sending" ? "Sending…" : "Schedule My Call"}
                </button>
              </form>
            )}
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-xl p-8" style={{ backgroundColor: "var(--ink)", color: "var(--cream)" }}>
              <h3 className="font-serif text-2xl">Contact</h3>
              <ul className="mt-6 space-y-4 text-sm" style={{ color: "rgba(247,244,236,0.8)" }}>
                <li className="flex gap-3"><MapPin size={16} style={{ color: "var(--gold)" }} className="mt-0.5 shrink-0" />2600 Lost Mine Trail<br />Leander, TX 78641</li>
                <li className="flex gap-3"><Phone size={16} style={{ color: "var(--gold)" }} className="mt-0.5 shrink-0" /><a href="tel:+15122897167">(512) 289-7167</a></li>
                <li className="flex gap-3"><Mail size={16} style={{ color: "var(--gold)" }} className="mt-0.5 shrink-0" /><a href="mailto:dennis@mcqproperties.net">dennis@mcqproperties.net</a></li>
              </ul>
            </div>
            <div className="mt-6 rounded-xl border bg-white p-8" style={{ borderColor: "var(--line)" }}>
              <h3 className="font-serif text-2xl">What happens next</h3>
              <ol className="mt-6 space-y-5">
                {[
                  ["We review your goals", "We read your message carefully and match it to current opportunities."],
                  ["We schedule a call", "A 30-minute discovery call with Dennis at a time that works for you."],
                  ["We share opportunities", "Curated deals that fit your investment range and timeline."],
                ].map(([t, d], i) => (
                  <li key={t} className="flex gap-4">
                    <span className="font-mono font-bold" style={{ color: "var(--gold)" }}>0{i + 1}</span>
                    <div>
                      <p className="font-serif text-lg">{t}</p>
                      <p className="text-sm" style={{ color: "var(--muted)" }}>{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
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

function SelectField({ label, name, options, error }: { label: string; name: string; options: string[]; error?: string }) {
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
