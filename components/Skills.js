"use client";

import { motion } from "motion/react";
import Reveal from "@/components/Reveal";
import TextType from "@/components/TextType";

const stack = [
  { name: "React", icon: "react", brand: "#61DAFB" },
  { name: "Next.js", icon: "nextdotjs" },
  { name: "JavaScript", icon: "javascript", brand: "#F7DF1E" },
  { name: "TypeScript", icon: "typescript", brand: "#3178C6" },
  { name: "Node.js", icon: "nodedotjs", brand: "#5FA04E" },
  { name: "Express", icon: "express" },
  { name: "MongoDB", icon: "mongodb", brand: "#47A248" },
  { name: "PostgreSQL", icon: "postgresql", brand: "#4169E1" },
  { name: "Prisma", icon: "prisma", brand: "#5A67D8" },
  { name: "GraphQL", icon: "graphql", brand: "#E10098" },
  { name: "Tailwind", icon: "tailwindcss", brand: "#06B6D4" },
  { name: "Git", icon: "git", brand: "#F05032" },
  { name: "Firebase", icon: "firebase", brand: "#FFCA28" },
  { name: "Vercel", icon: "vercel" },
  { name: "Render", icon: "render" },
  { name: "Cloudinary", icon: "cloudinary", brand: "#3448C5" },
];

const services = [
  {
    no: "01",
    title: "Full-stack web development",
    body: "Client sites and web apps end to end — database design, REST and GraphQL APIs, authentication, and the React or Next.js front end that sits on top.",
    tags: ["React", "Next.js", "Node.js", "Express", "MongoDB", "PostgreSQL", "GraphQL"],
  },
  {
    no: "02",
    title: "Payments, integrations & deployment",
    body: "Paystack payments with webhook verification, transactional email, image uploads — then shipping it properly: custom domains, DNS, hosting and uptime monitoring.",
    tags: ["Paystack", "Resend", "Cloudinary", "Render", "Vercel", "Cloudflare"],
  },
  {
    no: "03",
    title: "Engineering & technical drawing",
    body: "B.Tech Mechanical Engineering (2:1), AutoCAD certified, and six months of hands-on automotive diagnostics at Rosco Autotech. It's why I think in systems and test things under load.",
    tags: ["AutoCAD", "Technical drawing", "Mechanical systems", "Diagnostics"],
  },
];

const grid = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } },
};

const tile = {
  hidden: { opacity: 0, scale: 0.6 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

function iconMask(icon) {
  const url = `url(/stack/${icon}.svg)`;
  return {
    maskImage: url,
    WebkitMaskImage: url,
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
    maskPosition: "center",
    WebkitMaskPosition: "center",
    maskSize: "contain",
    WebkitMaskSize: "contain",
  };
}

export default function Skills() {
  return (
    <section id="skills" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 md:py-32">
        <Reveal y={12}>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">Capabilities</p>
        </Reveal>
                <h2 className="mt-3 font-display text-5xl font-extrabold tracking-tight md:text-7xl">
          <TextType text="What I Can Do" loop={false} startOnVisible initialDelay={200} typingSpeed={90} cursor="|" cursorClassName="font-light text-text" />
        </h2>

        <div className="mt-16 grid gap-12 md:grid-cols-12 md:gap-10">
          {/* left: description + icon grid */}
          <div className="md:col-span-5">
            <Reveal delay={0.2}>
              <p className="max-w-md leading-relaxed text-muted">
                I work across the whole stack, from the database to the button you click, and I care about what happens after launch: payments that actually settle, emails that land, and servers that stay up.
              </p>
            </Reveal>

            <motion.ul
              variants={grid}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "0px 0px -60px 0px" }}
              className="mt-10 grid grid-cols-3 gap-px overflow-hidden rounded-box border border-line bg-line sm:grid-cols-4"
            >
                            {stack.map((s) => (
                <motion.li key={s.name} variants={tile} style={s.brand ? { "--brand": s.brand } : undefined} className="group flex aspect-square flex-col items-center justify-center gap-3 bg-bg p-3 transition-colors hover:bg-surface">
                  <span aria-hidden="true" className="h-7 w-7 bg-text transition-[background-color,transform] duration-300 group-hover:scale-110 group-hover:bg-[var(--brand,var(--text))]" style={iconMask(s.icon)} />
                  <span className="text-center font-mono text-[10px] uppercase tracking-widest text-muted">{s.name}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          {/* right: numbered service cards */}
          <div className="space-y-4 md:col-span-7">
            {services.map((s, i) => (
              <Reveal key={s.no} delay={0.2 + i * 0.12}>
                <motion.article
                  whileHover={{ scale: 1.015 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className="group rounded-box border border-line bg-surface p-6 transition-colors duration-300 hover:border-text md:p-8"
                >
                  <div className="flex items-start justify-between gap-6">
                    <h3 className="font-display text-xl font-extrabold uppercase leading-tight font-stretch-expanded md:text-2xl">{s.title}</h3>
                    <span className="text-outline font-display text-4xl font-extrabold leading-none transition-[-webkit-text-stroke-color] duration-300 group-hover:[-webkit-text-stroke-color:var(--accent)] md:text-5xl">
                      {s.no}
                    </span>
                  </div>
                  <p className="mt-4 leading-relaxed text-muted">{s.body}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <li key={t} className="cursor-default rounded-box border border-line bg-bg px-2 py-1 font-mono text-[11px] uppercase tracking-widest text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent">
                        {t}
                      </li>
                    ))}
                  </ul>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}