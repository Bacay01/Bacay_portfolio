"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { projects } from "@/data/projects";
import Reveal from "@/components/Reveal";
import TextType from "@/components/TextType";

const featured = projects.filter((p) => p.featured);

// "alerted-sable.vercel.app" — shown in each card's address bar
function siteLabel(p) {
  const url = p.live || p.code;
  if (!url) return p.title;
  try {
    const u = new URL(url);
    return u.hostname.replace(/^www\./, "") + (p.live ? "" : u.pathname);
  } catch {
    return p.title;
  }
}

// Every project sits in the same browser-window frame so the gallery reads as one set.
// The front card plays a short silent clip of the real app when there is one.
function CardMedia({ proj, isActive, reduceMotion }) {
  const playClip = isActive && proj.video && !reduceMotion;
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-7 shrink-0 items-center gap-1.5 border-b border-line bg-surface px-3">
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="mx-auto max-w-[70%] truncate rounded-full bg-bg px-3 py-0.5 font-mono text-[10px] text-muted">{siteLabel(proj)}</span>
        <span className="w-10" />
      </div>
      <div className="relative flex-1 overflow-hidden bg-bg">
        {playClip ? (
          <video
            key={proj.video}
            src={proj.video}
            poster={proj.image}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={`${proj.title} in use`}
            className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-top"
          />
        ) : proj.image ? (
          <Image src={proj.image} alt={`${proj.title} homepage`} fill draggable={false} sizes="(max-width: 768px) 70vw, 540px" className="pointer-events-none select-none object-cover object-top" />
        ) : (
          <div className="grid h-full place-items-center px-4 text-center font-display text-2xl font-extrabold tracking-tight">{proj.title}</div>
        )}
      </div>
    </div>
  );
}

function circularOffset(i, active, count) {
  let off = i - active;
  if (off > count / 2) off -= count;
  if (off < -count / 2) off += count;
  return off;
}

function cardPose(off) {
  const abs = Math.abs(off);
  const dir = Math.sign(off);
  if (abs === 0) return { x: "0%", scale: 1, rotateY: 0, opacity: 1, filter: "brightness(1)" };
  if (abs === 1) return { x: `${dir * 62}%`, scale: 0.76, rotateY: dir * -6, opacity: 1, filter: "brightness(0.7)" };
  if (abs === 2) return { x: `${dir * 100}%`, scale: 0.56, rotateY: dir * -8, opacity: 1, filter: "brightness(0.5)" };
  return { x: `${dir * 125}%`, scale: 0.45, rotateY: dir * -10, opacity: 0, filter: "brightness(0.4)" };
}

export default function Work() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const count = featured.length;
  const go = useCallback((d) => setActive((a) => (a + d + count) % count), [count]);
  const p = featured[active];
  const primaryLink = p.live || p.code;

  function onKeyDown(e) {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  }

  return (
    <section id="work" className="overflow-x-clip border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 md:py-32">
        {/* header */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal y={12}>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">Selected work</p>
            </Reveal>
                        <h2 className="mt-3 font-display text-5xl font-extrabold tracking-tight md:text-7xl">
              <TextType text="Work Gallery" loop={false} startOnVisible initialDelay={200} typingSpeed={90} cursor="|" cursorClassName="font-light text-text" />
            </h2>
            <Reveal delay={0.3} y={12}>
              <p className="mt-4 max-w-md text-muted">
                Client work and personal builds — from payment systems to marketplaces.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.35} y={12}>
            <Link href="/work" className="inline-block rounded-box border border-line bg-surface px-5 py-3 font-mono text-xs uppercase tracking-widest transition-colors hover:border-text">
              View more projects ↗
            </Link>
          </Reveal>
        </div>

        {/* card stack */}
        <Reveal delay={0.15}>
          <div
            tabIndex={0}
            onKeyDown={onKeyDown}
            aria-roledescription="carousel"
            aria-label="Selected projects. Use left and right arrow keys, click a side card, or swipe to switch."
            className="relative mx-auto mt-16 aspect-video w-[70%] rounded-box outline-none focus-visible:ring-2 focus-visible:ring-accent md:w-[46%]"
          >
            {featured.map((proj, i) => {
              const off = circularOffset(i, active, count);
              const isActive = off === 0;
              const hidden = Math.abs(off) > 2;
              return (
                <motion.button
                  key={proj.slug}
                  type="button"
                  tabIndex={-1}
                  aria-label={isActive ? `${proj.title}, current project` : `Show ${proj.title}`}
                  onClick={() => !isActive && setActive(i)}
                  initial={false}
                  animate={cardPose(off)}
                  transition={{ type: "spring", stiffness: 220, damping: 30 }}
                  drag={isActive ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.35}
                  onDragEnd={(e, info) => {
                    if (info.offset.x < -60) go(1);
                    else if (info.offset.x > 60) go(-1);
                  }}
                  style={{
                    zIndex: 50 - Math.abs(off) * 10,
                    transformPerspective: 1200,
                    pointerEvents: hidden ? "none" : "auto",
                  }}
                  className={`absolute inset-0 overflow-hidden rounded-box border border-line bg-surface text-left shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)] ${isActive ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"}`}
                >
                  <CardMedia proj={proj} isActive={isActive} reduceMotion={reduceMotion} />
                </motion.button>
              );
            })}
          </div>
        </Reveal>

        {/* project details */}
        <div aria-live="polite" className="mx-auto mt-16min-h-68  max-w-3xl text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            >
              <h3 className="font-display text-2xl font-extrabold tracking-tight md:text-4xl">{p.title}</h3>

              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <span className={`rounded-box border px-2 py-1 font-mono text-[11px] uppercase tracking-widest ${p.type === "Client" ? "border-accent text-accent" : "border-line text-muted"}`}>
                  {p.type}
                </span>
                {p.stack.map((s) => (
                  <span key={s} className="rounded-box border border-line px-2 py-1 font-mono text-[11px] uppercase tracking-widest text-muted">
                    {s}
                  </span>
                ))}
              </div>

              <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-muted">{p.summary}</p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-6 font-mono text-xs uppercase tracking-widest">
                {primaryLink && (
                  <a href={primaryLink} target="_blank" rel="noopener noreferrer" className="border-b border-text pb-1 transition-colors hover:border-accent hover:text-accent">
                    View project →
                  </a>
                )}
                {p.live && p.code && (
                  <a href={p.code} target="_blank" rel="noopener noreferrer" className="border-b border-line pb-1 text-muted transition-colors hover:border-text hover:text-text">
                    Source ↗
                  </a>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}