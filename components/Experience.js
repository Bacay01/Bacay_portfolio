"use client";

import { useRef } from "react";
import { motion, useScroll } from "motion/react";
import Reveal from "@/components/Reveal";
import TextType from "@/components/TextType";

const items = [
  {
    date: "2025 — Present",
    title: "Co-founder & Full-Stack Developer",
    org: "Khoovo (formerly OjaHub)",
    type: "Startup",
    points: [
      "Co-building the v3 rebuild of a live multi-vendor marketplace with a small founding team",
      "Own core full-stack development across the MERN stack",
      "Helped shape the vendor commission, escrow protection and verified-vendor model",
    ],
    tags: ["React", "Node.js", "Express", "MongoDB"],
  },
  {
    date: "Jul — Aug 2026",
    title: "Full-Stack Developer (Freelance)",
    org: "Primeroute Delivery",
    type: "Client",
    points: [
      "Built a delivery-logistics app from scratch with live Leaflet maps and multi-language support",
      "Deployed on Render, set up Cloudflare DNS, the custom domain and business email",
    ],
    tags: ["MERN", "Leaflet", "Cloudinary", "Render"],
  },
  {
    date: "Apr — Jul 2026",
    title: "Backend Developer (Freelance)",
    org: "Melmel Integrated Services",
    type: "Client",
    points: [
      "Built the full backend for a multi-business site: shipments, fleet, menu and orders",
      "Integrated live Paystack payments with webhook signature verification",
      "Built a 9-section admin dashboard and handled deployment and client handover",
    ],
    tags: ["Node.js", "Express", "MongoDB", "Paystack"],
  },
  {
    date: "Feb — Mar 2026",
    title: "Full-Stack Developer (Freelance)",
    org: "Crestview Microfinance Bank",
    type: "Client",
    points: [
      "Delivered self-registration, loan applications, support tickets, currency swap and an admin panel",
      "Fixed a recurring DNS / MongoDB Atlas connectivity issue blocking production access",
    ],
    tags: ["React", "Vite", "Express", "JWT"],
  },
  {
    date: "Jan 2026 — Present",
    title: "Full-Stack JavaScript Training",
    org: "SQI College of ICT",
    type: "Training",
    points: [
      "10-month structured MERN program — now in the final level",
      "Hands-on projects including a macOS-style portfolio with the GitHub API",
    ],
    tags: ["JavaScript", "React", "Node.js", "MongoDB"],
  },
  {
    date: "Jun — Dec 2024",
    title: "Mechanical Engineering Intern",
    org: "Rosco Autotech",
    type: "Internship",
    points: [
      "Six months of hands-on automotive diagnostics and vehicle servicing",
      "Worked to workshop safety standards alongside experienced technicians",
    ],
    tags: ["Diagnostics", "Servicing", "Workshop safety"],
  },
];

export default function Experience() {
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });

  return (
    <section id="experience" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 md:py-32">
        <Reveal y={12}>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">Growth & experience</p>
        </Reveal>
        <h2 className="mt-3 font-display text-5xl font-extrabold tracking-tight md:text-7xl">
          <TextType text="Experience" loop={false} startOnVisible initialDelay={200} typingSpeed={90} cursor="|" cursorClassName="font-light text-text" />
        </h2>

        <ol ref={listRef} className="relative mt-16">
          {/* track + animated progress line */}
          <div aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-px bg-line md:left-[11.5rem]" />
          <motion.div aria-hidden="true" style={{ scaleY: scrollYProgress }} className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-accent md:left-[11.5rem]" />

          {items.map((it, i) => (
            <li key={it.org} className="relative grid gap-3 pb-12 pl-8 last:pb-0 md:grid-cols-[10rem_1fr] md:gap-12 md:pl-0">
              <span aria-hidden="true" className="absolute left-0 top-1 h-[15px] w-[15px] rounded-full border-2 border-accent bg-bg md:left-[calc(11.5rem-7px)]" />

              <Reveal y={8} delay={0.05}>
                <p className="font-mono text-xs uppercase tracking-widest text-muted md:pt-0.5 md:text-right">{it.date}</p>
              </Reveal>

              <Reveal delay={0.1 + (i % 2) * 0.05}>
                <article className="rounded-box border border-line bg-surface p-6 transition-colors duration-300 hover:border-text md:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-extrabold uppercase leading-tight font-stretch-expanded md:text-xl">{it.title}</h3>
                      <p className="mt-1 text-muted">{it.org}</p>
                    </div>
                    <span className={`rounded-box border px-2 py-1 font-mono text-[11px] uppercase tracking-widest ${it.type === "Client" ? "border-accent text-accent" : "border-line text-muted"}`}>
                      {it.type}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2">
                    {it.points.map((pt) => (
                      <li key={pt} className="grid grid-cols-[1rem_1fr] text-sm leading-relaxed text-muted">
                        <span aria-hidden="true">—</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 font-mono text-xs text-muted">{it.tags.join(" / ")}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}