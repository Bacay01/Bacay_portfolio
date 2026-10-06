import Image from "next/image";

const hasPhoto = true;

const facts = [
  { label: "Stack", value: "MERN · Next.js · PostgreSQL" },
  { label: "Based", value: "Ibadan, Nigeria" },
  { label: "Also", value: "B.Tech Mechanical Eng." },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      <div className="relative flex min-h-[calc(100svh-4rem)] flex-col">
        {/* scrolling outlined name, full width behind photo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[36%] -translate-y-1/2 select-none overflow-hidden md:top-[44%]"
        >
          <div className="flex w-max animate-marquee motion-reduce:animate-none">
            {[0, 1].map((i) => (
              <span
                key={i}
                className="text-outline shrink-0 whitespace-nowrap pr-[0.4em] font-display text-[clamp(6rem,22vw,18rem)] font-extrabold uppercase leading-none font-stretch-expanded"
              >
                Bakare Samuel
              </span>
            ))}
          </div>
        </div>

        <h1 className="sr-only">
          Samuel &ldquo;Bacay&rdquo; Bakare — Full-stack developer
        </h1>

        {/* top meta row */}
        <div className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between px-5 pt-6 font-mono text-xs uppercase tracking-widest text-muted">
          <span>Portfolio — 2026</span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" />
            Available for work
          </span>
        </div>

        {/* photo, sits flush on the bottom edge */}
        <div className="relative z-10 mx-auto mt-auto h-[56svh] w-full max-w-[32rem] md:absolute md:bottom-0 md:left-1/2 md:h-[80svh] md:max-w-[34rem] md:-translate-x-1/2">
          {hasPhoto ? (
            <Image
              src="/images/bacay.png"
              alt="Samuel Bakare"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 544px"
              className="object-contain object-bottom"
            />
          ) : (
            <div className="grid h-full w-full place-items-center border border-dashed border-line font-mono text-xs uppercase tracking-widest text-muted">
              Photo goes here
            </div>
          )}
        </div>

        {/* bottom row: copy left, facts right */}
        <div className="relative z-20 mx-auto grid w-full max-w-6xl gap-8 border-t border-line bg-bg px-5 py-8 md:mt-auto md:grid-cols-[1fr_auto] md:items-end md:border-0 md:bg-transparent">
                    <div className="max-w-sm">
            <p className="text-base leading-relaxed text-muted">
              I build full-stack web apps with React, Next.js and Node — from
              client sites to marketplaces. Trained as a mechanical engineer, so
              I like things that work under load.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
                <a
                href="#work"
                className="rounded-box bg-accent px-5 py-3 font-mono text-xs uppercase tracking-widest text-accent-ink transition-opacity hover:opacity-90"
              >
                See my work
              </a>
                <a
                href="/cv/samuel-bakare-cv.pdf"
                download
                className="rounded-box border border-line bg-bg px-5 py-3 font-mono text-xs uppercase tracking-widest transition-colors hover:border-text"
              >
                Download CV
              </a>
            </div>
          </div>

          <dl className="grid gap-3 md:text-right">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="font-mono text-[11px] uppercase tracking-widest text-muted">
                  {f.label}
                </dt>
                <dd className="text-sm">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* vertical scroll cue */}
        <span className="absolute right-5 top-1/2 z-20 hidden -translate-y-1/2 font-mono text-[11px] uppercase tracking-[0.3em] text-muted [writing-mode:vertical-rl] lg:block">
          Scroll down
        </span>
      </div>
    </section>
  );
}