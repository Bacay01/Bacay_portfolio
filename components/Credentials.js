"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Reveal from "@/components/Reveal";
import TextType from "@/components/TextType";

const credentials = [
  {
    title: "B.Tech Mechanical Engineering",
    issuer: "Ladoke Akintola University of Technology (LAUTECH)",
    detail: "Second Class Upper (2:1)",
    date: "Nov 2025",
  },
  {
    title: "Full-Stack JavaScript (MERN)",
    issuer: "SQI College of ICT",
    detail: "10-month structured program — final level",
    date: "In progress",
    current: true,
  },
  {
    title: "AutoCAD — Engineering Design & Drafting",
    issuer: "Certification",
    detail: "2D/3D technical drawing and drafting",
    date: "Certified",
  },
  {
    title: "Graduate Member (GMNSE)",
    issuer: "Nigerian Society of Engineers",
    detail: "Working toward COREN registration",
    date: "Member",
  },
  {
    title: "Graduate Member (GMNIMechE)",
    issuer: "Nigerian Institution of Mechanical Engineers",
    detail: "Professional body for mechanical engineers",
    date: "Member",
  },
];

const photos = [
  { src: "/images/grad-full.png", alt: "Samuel Bakare in a brown suit with hard hat, graduation sash and scroll", className: "row-span-2" },
  { src: "/images/grad-seated.png", alt: "Samuel Bakare seated, holding his degree scroll", className: "" },
  { src: "/images/grad-stole.png", alt: "Samuel Bakare holding an NSE hard hat and graduation stole", className: "" },
];

export default function Credentials() {
  return (
    <section id="credentials" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 md:py-32">
        <Reveal y={12}>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">Recognition</p>
        </Reveal>
        <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight md:text-7xl">
          <TextType text="Education & Credentials" loop={false} startOnVisible initialDelay={200} typingSpeed={70} cursor="|" cursorClassName="font-light text-text" />
        </h2>

        <div className="mt-16 grid gap-10 md:grid-cols-12">
          {/* photo collage */}
          <div className="md:col-span-5">
            <Reveal delay={0.1}>
              <div className="grid h-[26rem] grid-cols-2 grid-rows-2 gap-3 md:h-[34rem]">
                {photos.map((p) => (
                  <div key={p.src} className={`group relative overflow-hidden rounded-box border border-line bg-surface ${p.className}`}>
                    <Image src={p.src} alt={p.alt} fill sizes="(max-width: 768px) 50vw, 240px" className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105" />
                  </div>
                ))}
              </div>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-muted">Photos — Elimax Photography</p>
            </Reveal>
          </div>

          {/* credential cards */}
          <ol className="space-y-3 md:col-span-7">
            {credentials.map((c, i) => (
              <li key={c.title}>
                <Reveal delay={0.1 + i * 0.08}>
                  <motion.div
                    whileHover={{ x: 6 }}
                    transition={{ type: "spring", stiffness: 300, damping: 24 }}
                    className="grid grid-cols-[auto_1fr] gap-x-5 rounded-box border border-line bg-surface p-5 transition-colors duration-300 hover:border-text md:grid-cols-[auto_1fr_auto]"
                  >
                    <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <p className="font-display text-base font-extrabold uppercase leading-tight font-stretch-expanded md:text-lg">{c.title}</p>
                      <p className="mt-1 text-sm">{c.issuer}</p>
                      <p className="mt-1 text-sm text-muted">{c.detail}</p>
                    </div>
                    <span className={`col-start-2 mt-3 self-start justify-self-start rounded-box border px-2 py-1 font-mono text-[11px] uppercase tracking-widest md:col-start-3 md:mt-0 ${c.current ? "border-accent text-accent" : "border-line text-muted"}`}>
                      {c.date}
                    </span>
                  </motion.div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}