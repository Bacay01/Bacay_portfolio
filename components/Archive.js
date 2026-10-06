"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { projects } from "@/data/projects";
import Reveal from "@/components/Reveal";
import TextType from "@/components/TextType";

const tabs = ["All", ...Array.from(new Set(projects.map((p) => p.type)))];
const pad = (n) => String(n).padStart(2, "0");

export default function Archive() {
  const [tab, setTab] = useState("All");
  const list = tab === "All" ? projects : projects.filter((p) => p.type === tab);

  return (
    <>
      <section id="top" className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-20 md:pt-28">
          <Reveal y={12}>
            <Link href="/#work" className="font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-text">
              ← Back home
            </Link>
          </Reveal>
          <Reveal y={12} delay={0.05}>
            <p className="mt-10 font-mono text-xs uppercase tracking-[0.3em] text-muted">Archive</p>
          </Reveal>
          <h1 className="mt-3 font-display text-5xl font-extrabold tracking-tight md:text-7xl">
            <TextType text="All Projects" loop={false} initialDelay={300} typingSpeed={90} cursor="|" cursorClassName="font-light text-text" />
          </h1>
          <Reveal delay={0.2}>
            <p className="mt-4 max-w-md text-muted">
              Everything I&apos;ve built — client work, personal projects and training builds. {projects.length} projects so far.
            </p>
          </Reveal>

          {/* tabs */}
          <Reveal delay={0.3}>
            <div role="tablist" aria-label="Filter projects" className="mt-10 inline-flex flex-wrap gap-1 rounded-box border border-line bg-surface p-1">
              {tabs.map((t) => {
                const active = t === tab;
                const count = t === "All" ? projects.length : projects.filter((p) => p.type === t).length;
                return (
                  <button key={t} role="tab" aria-selected={active} onClick={() => setTab(t)} className={`relative rounded-box px-4 py-2 font-mono text-xs uppercase tracking-widest transition-colors ${active ? "text-bg" : "text-muted hover:text-text"}`}>
                    {active && <motion.span layoutId="archive-tab" className="absolute inset-0 rounded-box bg-text" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                    <span className="relative z-10">
                      {t} <span className="opacity-60">{count}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* list */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-10">
          <ul>
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((p, i) => (
                <motion.li
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="group grid gap-4 border-b border-line py-8 last:border-b-0 md:grid-cols-[3rem_1fr_13rem] md:gap-8"
                >
                  <span className="font-mono text-xs text-muted">{pad(i + 1)}</span>

                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="font-display text-xl font-extrabold uppercase leading-tight font-stretch-expanded transition-colors group-hover:text-accent md:text-2xl">
                        {p.title}
                      </h2>
                      <span className={`rounded-box border px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest ${p.type === "Client" ? "border-accent text-accent" : "border-line text-muted"}`}>
                        {p.type}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-muted">{p.role}</p>
                    <p className="mt-4 max-w-2xl leading-relaxed text-muted">{p.summary}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {p.stack.map((s) => (
                        <li key={s} className="rounded-box border border-line px-2 py-1 font-mono text-[11px] uppercase tracking-widest text-muted">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-start gap-x-6 gap-y-3 md:flex-col md:items-end md:text-right">
                    <span className="font-mono text-xs uppercase tracking-widest text-muted">{p.year}</span>
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="border-b border-text pb-0.5 font-mono text-xs uppercase tracking-widest transition-colors hover:border-accent hover:text-accent">
                        Live site ↗
                      </a>
                    )}
                    {p.code && (
                      <a href={p.code} target="_blank" rel="noopener noreferrer" className="border-b border-line pb-0.5 font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:border-text hover:text-text">
                        Source ↗
                      </a>
                    )}
                    {!p.live && !p.code && <span className="font-mono text-[11px] uppercase tracking-widest text-muted">Private</span>}
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="border-b border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-20 md:flex-row md:items-end md:py-28">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">Have a project in mind?</p>
            <p className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.95] font-stretch-expanded md:text-6xl">
              Let&apos;s build
              <br />
              something useful.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <Link href="/#contact" className="inline-block rounded-box bg-accent px-6 py-4 font-mono text-xs uppercase tracking-widest text-accent-ink transition-opacity hover:opacity-90">
              Hire me
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}