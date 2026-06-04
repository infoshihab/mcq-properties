export function PageHeader({ eyebrow, title, sub }: { eyebrow?: string; title: string; sub?: string }) {
  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-24" style={{ backgroundColor: "var(--ink)" }}>
      <div className="container-x">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="mt-4 font-serif" style={{ color: "var(--cream)", fontSize: "clamp(2.25rem, 5vw, 3.75rem)" }}>
          {title}
        </h1>
        {sub && (
          <p className="mt-5 max-w-2xl text-lg" style={{ color: "rgba(247,244,236,0.7)" }}>
            {sub}
          </p>
        )}
      </div>
    </section>
  );
}
