import { Link } from "@tanstack/react-router";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="group inline-flex items-baseline gap-1.5">
      <span
        className="font-serif text-2xl tracking-tight"
        style={{ color: light ? "var(--cream)" : "var(--ink)" }}
      >
        McQ <span style={{ color: "var(--gold)" }}>Properties</span>
      </span>
      <span
        className="text-[10px] font-medium uppercase tracking-[0.2em]"
        style={{ color: light ? "rgba(247,244,236,0.55)" : "var(--muted)" }}
      >
        LLC
      </span>
    </Link>
  );
}
