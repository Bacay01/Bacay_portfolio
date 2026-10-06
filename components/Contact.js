"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Reveal from "@/components/Reveal";
import TextType from "@/components/TextType";

// Fill these in. Set any to null to hide it.
const EMAIL = "bakaresamuel179@gmail.com";
const GITHUB = "https://github.com/Bacay01";
const LINKEDIN = null; // e.g. "https://www.linkedin.com/in/your-handle"
const WHATSAPP = null; // e.g. "2348165410790" (country code, no + or spaces)

const channels = [
  EMAIL && { label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  GITHUB && { label: "GitHub", value: "github.com/Bacay01", href: GITHUB },
  LINKEDIN && { label: "LinkedIn", value: LINKEDIN.replace(/^https?:\/\/(www\.)?/, ""), href: LINKEDIN },
  WHATSAPP && { label: "WhatsApp", value: `+${WHATSAPP}`, href: `https://wa.me/${WHATSAPP}` },
].filter(Boolean);

function ContactForm({ onDone }) {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const firstField = useRef(null);

  useEffect(() => {
    firstField.current?.focus();
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("sent");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="py-6 text-center">
        <p className="font-display text-2xl font-extrabold uppercase font-stretch-expanded">Message sent</p>
        <p className="mt-3 text-muted">Thanks — I&apos;ll reply to your email soon.</p>
        <button type="button" onClick={onDone} className="mt-8 rounded-box border border-line px-5 py-3 font-mono text-xs uppercase tracking-widest transition-colors hover:border-text">
          Close
        </button>
      </div>
    );
  }

  const field = "mt-2 w-full rounded-box border border-line bg-bg px-4 py-3 outline-none transition-colors focus:border-text";
  const label = "font-mono text-[11px] uppercase tracking-widest text-muted";

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <label className="block">
        <span className={label}>Full name</span>
        <input ref={firstField} name="name" required maxLength={100} autoComplete="name" className={field} />
      </label>
      <label className="block">
        <span className={label}>Email address</span>
        <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
      </label>
      <label className="block">
        <span className={label}>Message</span>
        <textarea name="message" required rows={5} maxLength={5000} className={`${field} resize-y`} />
      </label>

      {/* spam trap — humans never see this */}
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      {status === "error" && <p className="text-sm text-accent">{error}</p>}

      <button type="submit" disabled={status === "sending"} className="w-full rounded-box bg-accent px-5 py-4 font-mono text-xs uppercase tracking-widest text-accent-ink transition-opacity hover:opacity-90 disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

export default function Contact() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <section id="contact" className="border-b border-line">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-24 md:grid-cols-12 md:py-32">
        {/* left */}
        <div className="md:col-span-7">
          <Reveal y={12}>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">Get in touch</p>
          </Reveal>
          <h2 className="mt-3 min-h-[2em] font-display text-5xl font-extrabold uppercase leading-[0.95] font-stretch-expanded md:text-7xl">
            <TextType text="Let's work together" loop={false} startOnVisible initialDelay={200} typingSpeed={70} cursor="|" cursorClassName="font-light text-accent" />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-md leading-relaxed text-muted">
              Have a project, a role, or a problem that needs solving? Send a message and I&apos;ll get back to you — usually within a day.
            </p>
            <a href="/cv/samuel-bakare-cv.pdf" download className="mt-8 inline-block rounded-box border border-line px-5 py-3 font-mono text-xs uppercase tracking-widest transition-colors hover:border-text">
              Download resume ↓
            </a>
          </Reveal>
        </div>

        {/* right */}
        <div className="md:col-span-5">
          <ul className="space-y-3">
            {channels.map((c, i) => (
              <li key={c.label}>
                <Reveal delay={0.1 + i * 0.08}>
                  <a href={c.href} target={c.href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer" className="group flex items-center justify-between gap-4 rounded-box border border-line bg-surface p-5 transition-colors hover:border-text">
                    <span>
                      <span className="block font-mono text-[11px] uppercase tracking-widest text-muted">{c.label}</span>
                      <span className="mt-1 block break-all">{c.value}</span>
                    </span>
                    <span aria-hidden="true" className="text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent">↗</span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal delay={0.4}>
            <button type="button" onClick={() => setOpen(true)} className="mt-4 w-full rounded-box bg-accent px-5 py-4 font-mono text-xs uppercase tracking-widest text-accent-ink transition-opacity hover:opacity-90">
              Send me a message
            </button>
          </Reveal>
        </div>
      </div>

      {/* modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] grid place-items-center bg-black/60 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="contact-title"
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90svh] w-full max-w-lg overflow-y-auto rounded-box border border-line bg-surface p-6 md:p-8"
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <p id="contact-title" className="font-display text-2xl font-extrabold uppercase font-stretch-expanded">Send a message</p>
                <button type="button" onClick={() => setOpen(false)} className="rounded-box border border-line px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:border-text hover:text-text">
                  Close
                </button>
              </div>
              <ContactForm onDone={() => setOpen(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}