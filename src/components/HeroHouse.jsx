import { useEffect, useRef } from "react";

/** Floating house illustration with pointer parallax (pure SVG, no assets). */
export default function HeroHouse({ className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover)").matches) return;   // skip on touch
    const move = (e) => {
      el.style.setProperty("--px", ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
      el.style.setProperty("--py", ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div ref={ref} className={`relative mx-auto aspect-square w-full max-w-md ${className}`} aria-hidden="true">
      <div className="blob blob-amber parallax-layer h-48 w-48 -left-4 top-6 animate-drift" style={{ "--depth": 18 }} />
      <div className="blob blob-teal parallax-layer h-56 w-56 right-0 bottom-0 animate-drift" style={{ "--depth": -14 }} />
      <div className="parallax-layer absolute inset-0" style={{ "--depth": 8 }}>
        <svg viewBox="0 0 400 400" className="animate-float h-full w-full drop-shadow-[0_30px_40px_rgba(0,0,0,.35)]">
          <defs>
            <linearGradient id="hh-wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#D7F0E5" /></linearGradient>
            <linearGradient id="hh-roof" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F5A623" /><stop offset="1" stopColor="#D9820F" /></linearGradient>
          </defs>
          <ellipse cx="200" cy="350" rx="130" ry="16" fill="rgba(0,0,0,.25)" />
          <rect x="95" y="170" width="210" height="170" rx="16" fill="url(#hh-wall)" />
          <path d="M70 180 L200 70 L330 180 Z" fill="url(#hh-roof)" stroke="#fff" strokeOpacity=".4" strokeWidth="3" strokeLinejoin="round" />
          <rect x="175" y="250" width="50" height="90" rx="10" fill="#0B5C3F" />
          <circle cx="215" cy="296" r="4" fill="#F5A623" />
          <rect x="120" y="205" width="42" height="42" rx="8" fill="#0F766E" opacity=".9" />
          <rect x="238" y="205" width="42" height="42" rx="8" fill="#0F766E" opacity=".9" />
          <path d="M141 205v42M120 226h42M259 205v42M238 226h42" stroke="#fff" strokeOpacity=".7" strokeWidth="2" />
        </svg>
      </div>
      {/* floating badge card */}
      <div className="parallax-layer absolute -right-2 top-10 animate-float-slow rounded-2xl border border-white/30 bg-white/15 px-4 py-3 text-sm font-semibold text-white backdrop-blur-md" style={{ "--depth": 26 }}>
        ✓ Booked
      </div>
    </div>
  );
}
