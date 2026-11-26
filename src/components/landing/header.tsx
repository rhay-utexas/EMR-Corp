import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Wordmark } from "./logo";

const LINKS = [
  { href: "#practice", label: "Practice" },
  { href: "#services", label: "Services" },
  { href: "#intelligence", label: "Intelligence" },
  { href: "#method", label: "Method" },
  { href: "#briefing", label: "Briefing" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled || open ? "bg-navy/95 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-[4.5rem] sm:px-8">
        <a href="#top" className="rounded-sm" aria-label="Marlow Clinical, home">
          <Wordmark />
        </a>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-mist transition-colors duration-150 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="hidden lg:block">
          <a
            href="#briefing"
            className="inline-flex h-11 items-center rounded-md bg-white px-4 text-sm font-medium text-navy transition-transform duration-150 ease-out active:scale-[0.96]"
          >
            Request a briefing
          </a>
        </div>
        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-md text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
      <div
        id="mobile-nav"
        className={`overflow-hidden border-line-dark bg-navy transition-[max-height,opacity] duration-200 lg:hidden ${
          open ? "max-h-96 border-t opacity-100" : "pointer-events-none max-h-0 border-t-0 opacity-0"
        }`}
        inert={open ? undefined : true}
      >
        <nav className="flex flex-col px-5 py-3" aria-label="Mobile">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="flex h-12 items-center text-base text-white"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#briefing"
            onClick={() => setOpen(false)}
            className="mt-2 mb-3 inline-flex h-12 items-center justify-center rounded-md bg-white text-sm font-medium text-navy"
          >
            Request a briefing
          </a>
        </nav>
      </div>
    </header>
  );
}
