import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — McQ Properties" },
      { name: "description", content: "How McQ Properties collects, uses, and protects your information." },
      { property: "og:url", content: "/privacy" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy Policy" />
      <section className="section-pad" style={{ backgroundColor: "var(--cream)" }}>
        <div className="container-x max-w-3xl space-y-6 text-[16px] leading-[1.8]" style={{ color: "var(--ink)" }}>
          <p>Last updated: June 2026.</p>
          <p>McQ Properties, LLC ("we," "us," or "our") respects your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website or engage with our investment services.</p>
          <h2 className="font-serif text-2xl">Information we collect</h2>
          <p>We collect information you voluntarily provide through our contact forms, newsletter signups, and lead-magnet downloads — including your name, email, phone, and accreditation status.</p>
          <h2 className="font-serif text-2xl">How we use information</h2>
          <p>To respond to your inquiries, share investment opportunities, and provide periodic updates. We do not sell or rent your personal information.</p>
          <h2 className="font-serif text-2xl">Security</h2>
          <p>We implement reasonable safeguards designed to protect your information from unauthorized access. No system is completely secure.</p>
          <h2 className="font-serif text-2xl">Contact</h2>
          <p>Questions about this policy? Email dennis@mcqproperties.net.</p>
        </div>
      </section>
    </>
  );
}
