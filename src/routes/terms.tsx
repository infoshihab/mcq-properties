import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — McQ Properties" },
      { name: "description", content: "Terms governing your use of the McQ Properties website." },
      { property: "og:url", content: "/terms" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: Terms,
});

function Terms() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Terms & Conditions" />
      <section className="section-pad" style={{ backgroundColor: "var(--cream)" }}>
        <div className="container-x max-w-3xl space-y-6 text-[16px] leading-[1.8]" style={{ color: "var(--ink)" }}>
          <p>Last updated: June 2026.</p>
          <p>By accessing the McQ Properties website, you agree to these Terms & Conditions. If you do not agree, please do not use the site.</p>
          <h2 className="font-serif text-2xl">No Offer of Securities</h2>
          <p>This website is for informational purposes only and does not constitute an offer to sell or a solicitation of an offer to buy any security. Investment opportunities are available only to accredited and sophisticated investors as defined by the SEC.</p>
          <h2 className="font-serif text-2xl">No Investment Advice</h2>
          <p>Information on this site does not constitute investment, legal, or tax advice. Consult your own advisors before making any investment decision.</p>
          <h2 className="font-serif text-2xl">Forward-Looking Statements</h2>
          <p>Any projected returns are estimates only and are not guaranteed. Past performance does not guarantee future results.</p>
          <h2 className="font-serif text-2xl">Limitation of Liability</h2>
          <p>McQ Properties, LLC is not liable for any direct, indirect, or consequential damages arising from your use of this website.</p>
        </div>
      </section>
    </>
  );
}
