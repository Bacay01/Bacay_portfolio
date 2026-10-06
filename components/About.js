"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { projects } from "@/data/projects";
import Reveal from "@/components/Reveal";
import TextType from "@/components/TextType";
import Counter from "@/components/Counter";

const stats = [
  { label: "Projects built", value: projects.length, suffix: "" },
  { label: "Paying clients", value: projects.filter((p) => p.type === "Client").length, suffix: "" },
  { label: "GitHub repos", value: 40, suffix: "+" },
  { label: "B.Tech grad", value: 2025, suffix: "" },
];

const traits = [
  { title: "Systems thinker", body: "Engineering taught me to see how parts affect each other before I touch any of them." },
  { title: "Ships to production", body: "Real payments, real emails, real domains — not just localhost demos." },
  { title: "Client-facing", body: "I scope the work, explain trade-offs in plain language and hand over documentation." },
  { title: "Curious", body: "If something breaks, I want to know why — not just make the error go away." },
];

const currently = [
  { label: "Building", value: "Khoovo v3 — a multi-vendor marketplace for local sellers in Nigeria." },
  { label: "Exploring", value: "Next.js with PostgreSQL and Prisma for type-safe, relational backends." },
  { label: "Learning", value: "Finishing the final level of SQI College's full-stack JavaScript program." },
];

export default function About() {
  return (
    <section id="about" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 md:py-32">
        {/* header */}
        <Reveal y={12}>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">About me</p>
        </Reveal>
        <h2 className="mt-3 min-h-[2.2em] font-display text-4xl font-extrabold tracking-tight sm:min-h-[1.2em] md:text-7xl">
          <TextType
            text={["Full-stack developer.", "Mechanical engineer.", "Problem solver."]}
            startOnVisible
            initialDelay={200}
            typingSpeed={80}
            pauseDuration={1800}
            cursor="|"
            cursorClassName="font-light text-text"
          />
        </h2>

        {/* stats */}
        <Reveal delay={0.15}>
          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-box border border-line bg-line md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-bg p-6">
                <dt className="font-mono text-[11px] uppercase tracking-widest text-muted">{s.label}</dt>
                <dd className="mt-3 font-display text-4xl font-extrabold font-stretch-expanded md:text-5xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* bio + traits */}
        <div className="mt-16 grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-6">
            <div className="grid gap-8 sm:grid-cols-[13rem_1fr]">
              <Reveal delay={0.1}>
                <div className="relative aspect-4/5 w-full max-w-52 overflow-hidden rounded-box border border-line bg-surface">
                  <Image src="/images/bacay-about.png" alt="Samuel Bakare in a brown suit with his graduation sash" fill sizes="208px" className="object-contain object-bottom" />
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="font-display text-lg font-extrabold uppercase font-stretch-expanded">Samuel &ldquo;Bacay&rdquo; Bakare</p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-muted">Ibadan, Nigeria</p>
                <p className="mt-5 leading-relaxed text-muted">
                  I studied Mechanical Engineering at LAUTECH and graduated with a 2:1, then trained as a full-stack JavaScript developer at SQI College. Since then I&apos;ve built websites for paying clients, my own products, and a marketplace I&apos;m growing with a small team.
                </p>
                <p className="mt-4 leading-relaxed text-muted">
                  I like the unglamorous parts too: payment webhooks, DNS records, email deliverability, and making sure a server doesn&apos;t fall asleep on a client.
                </p>
                <a href="/cv/samuel-bakare-cv.pdf" download className="mt-6 inline-block border-b border-text pb-1 font-mono text-xs uppercase tracking-widest transition-colors hover:border-accent hover:text-accent">
                  Download my resume ↗
                </a>
              </Reveal>
            </div>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 md:col-span-6">
            {traits.map((t, i) => (
              <li key={t.title}>
                <Reveal delay={0.15 + i * 0.1} className="h-full">
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                    className="h-full rounded-box border border-line bg-surface p-5 transition-colors duration-300 hover:border-accent"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">Trait</p>
                    <p className="mt-3 font-display text-lg font-extrabold uppercase leading-tight font-stretch-expanded">{t.title}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{t.body}</p>
                  </motion.div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        {/* currently */}
        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {currently.map((c, i) => (
            <Reveal key={c.label} delay={0.1 + i * 0.1}>
              <div className="h-full rounded-box border border-line p-5">
                <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  Currently: {c.label}
                </p>
                <p className="mt-3 leading-relaxed">{c.value}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}