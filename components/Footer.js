export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 font-mono text-[11px] uppercase tracking-widest text-muted md:flex-row md:items-center md:justify-between">
        <p>© {year} Samuel &ldquo;Bacay&rdquo; Bakare</p>
        <p>Photos — Elimax Photography</p>
        <a href="#top" className="transition-colors hover:text-text">Back to top ↑</a>
      </div>
    </footer>
  );
}