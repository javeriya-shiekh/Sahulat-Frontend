import { useEffect, useState } from "react";
import { useInView } from "../hooks/useInView";

/** Fade-up on scroll. Stagger siblings with delay={i * 100}. */
export function Reveal({ as: Tag = "div", delay = 0, dir, className = "", style, children, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag ref={ref} data-dir={dir} className={`reveal ${inView ? "is-visible" : ""} ${className}`}
         style={{ "--d": `${delay}ms`, ...style }} {...rest}>
      {children}
    </Tag>
  );
}

/** Count-up when scrolled into view. <CountUp to={5} suffix="+" /> */
export function CountUp({ to, duration = 1400, prefix = "", suffix = "", className = "" }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(to); return; }
    let raf, t0;
    const tick = (t) => {
      t0 ??= t;
      const k = Math.min(1, (t - t0) / duration);
      setN(Math.round((1 - Math.pow(1 - k, 3)) * to));   // ease-out cubic
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  return <span ref={ref} className={className}>{prefix}{n}{suffix}</span>;
}

/** Word-by-word hero headline. <SplitWords text="Everyday services," /> */
export function SplitWords({ text, className = "", startAt = 0 }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="split-word" style={{ "--i": i + startAt }} aria-hidden="true">
          {w}&nbsp;
        </span>
      ))}
    </span>
  );
}
