"use client";

import { useEffect, useRef, useState } from "react";

export default function TextType({
  text,
  typingSpeed = 70,
  deletingSpeed = 40,
  pauseDuration = 1600,
  initialDelay = 0,
  loop = true,
  startOnVisible = false,
  cursor = "_",
  cursorClassName = "text-accent",
  className = "",
}) {
  const words = Array.isArray(text) ? text : [text];
  const count = words.length;
  const ref = useRef(null);
  const [visible, setVisible] = useState(!startOnVisible);
  const [started, setStarted] = useState(false);
  const [i, setI] = useState(0);
  const [len, setLen] = useState(0);
  const [del, setDel] = useState(false);
  const fullLen = words[i].length;

  useEffect(() => {
    if (!startOnVisible || !ref.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [startOnVisible]);

  useEffect(() => {
    if (!visible || started) return;
    const t = setTimeout(() => setStarted(true), initialDelay);
    return () => clearTimeout(t);
  }, [visible, started, initialDelay]);

  useEffect(() => {
    if (!started) return;
    let t;
    if (!del && len < fullLen) t = setTimeout(() => setLen((l) => l + 1), typingSpeed);
    else if (!del) {
      if (!loop && i === count - 1) return;
      t = setTimeout(() => setDel(true), pauseDuration);
    } else if (len > 0) t = setTimeout(() => setLen((l) => l - 1), deletingSpeed);
    else t = setTimeout(() => { setDel(false); setI((n) => (n + 1) % count); }, 250);
    return () => clearTimeout(t);
  }, [started, len, del, i, fullLen, count, loop, typingSpeed, deletingSpeed, pauseDuration]);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true">{words[i].slice(0, len)}</span>
      <span aria-hidden="true" className={`animate-blink ${cursorClassName}`}>{cursor}</span>
    </span>
  );
}