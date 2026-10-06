"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#skills", label: "Skills" },
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  function toggleTheme(e) {
    const next = resolvedTheme === "dark" ? "light" : "dark";

    const apply = () => {
      const root = document.documentElement;
      root.classList.toggle("dark", next === "dark");
      root.style.colorScheme = next;
      setTheme(next);
    };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduceMotion) {
      apply();
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transition = document.startViewTransition(apply);
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 550, easing: "cubic-bezier(0.4, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    });
  }

  const themeLabel = !mounted ? "Theme" : resolvedTheme === "dark" ? "Light" : "Dark";

  return (
    <header className="sticky top-0 z-50 px-3 pt-3">
      <div className="mx-auto max-w-6xl rounded-box border border-line bg-surface">
        <div className="flex h-14 items-center justify-between px-3 md:px-4">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-box bg-text font-display text-sm font-extrabold text-bg">
              B
            </span>
            <span className="font-display text-sm font-extrabold uppercase tracking-wide font-stretch-expanded">
              Bacay
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-text">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button onClick={toggleTheme} aria-label="Toggle colour theme" className="rounded-box border border-line px-3 py-2 font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:border-text hover:text-text">
              {themeLabel}
            </button>
            <a href="/#contact" className="hidden rounded-box bg-accent px-4 py-2 font-mono text-xs uppercase tracking-widest text-accent-ink transition-opacity hover:opacity-90 md:inline-block">
              Hire me
            </a>
            <button onClick={() => setOpen(!open)} aria-expanded={open} className="rounded-box border border-line px-3 py-2 font-mono text-xs uppercase tracking-widest md:hidden">
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {open && (
          <nav className="border-t border-line px-3 pb-3 md:hidden">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block border-b border-line py-4 font-display text-2xl font-extrabold uppercase font-stretch-expanded">
                {l.label}
              </a>
            ))}
            <a href="/#contact" onClick={() => setOpen(false)} className="mt-4 block rounded-box bg-accent px-4 py-3 text-center font-mono text-xs uppercase tracking-widest text-accent-ink">
              Hire me
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}