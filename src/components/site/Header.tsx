import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/resources", label: "Resources" },
  { to: "/podcast", label: "Podcast" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { location } = useRouterState();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  const solid = scrolled || !isHome;

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: solid ? "rgba(11,18,32,0.92)" : "transparent",
          backdropFilter: solid ? "saturate(140%) blur(12px)" : "none",
          borderBottom: solid ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
        }}
      >
        <div className="container-x flex h-[72px] items-center justify-between">
          <Logo light />
          <nav className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => {
              const active =
                item.to === "/" ? location.pathname === "/" : location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="relative text-sm font-medium tracking-wide transition-colors"
                  style={{ color: active ? "var(--gold)" : "rgba(247,244,236,0.78)" }}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="navUnderline"
                      className="absolute -bottom-1.5 left-0 right-0 h-px"
                      style={{ backgroundColor: "var(--gold)" }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-3">
            <Link
              to="/book-a-call"
              className="hidden rounded-md px-5 py-2.5 text-sm font-semibold transition-all hover:brightness-110 md:inline-flex"
              style={{ backgroundColor: "var(--gold)", color: "var(--ink)" }}
            >
              Book a Call
            </Link>
            <button
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="lg:hidden"
              style={{ color: "var(--cream)" }}
            >
              <Menu size={26} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex flex-col"
            style={{ backgroundColor: "var(--ink)" }}
          >
            <div className="container-x flex h-[72px] items-center justify-between">
              <Logo light />
              <button aria-label="Close menu" onClick={() => setOpen(false)} style={{ color: "var(--cream)" }}>
                <X size={26} />
              </button>
            </div>
            <nav className="container-x flex flex-1 flex-col justify-center gap-6">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="font-serif text-3xl"
                  style={{ color: "var(--cream)" }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="container-x pb-10">
              <Link
                to="/book-a-call"
                className="block w-full rounded-md py-4 text-center font-semibold"
                style={{ backgroundColor: "var(--gold)", color: "var(--ink)" }}
              >
                Book a Call
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
