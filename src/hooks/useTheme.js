import { useCallback, useEffect, useState } from "react";

const KEY = "sahulat-theme";

/** Read the theme already applied by the inline no-flash script in index.html. */
const current = () =>
  document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";

export default function useTheme() {
  const [theme, setTheme] = useState(current);

  // Follow OS changes only while the user has not chosen explicitly.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e) => {
      try { if (localStorage.getItem(KEY)) return; } catch { /* ignore */ }
      apply(e.matches ? "dark" : "light");
      setTheme(e.matches ? "dark" : "light");
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggle = useCallback(() => {
    const next = current() === "dark" ? "light" : "dark";
    const root = document.documentElement;
    root.classList.add("theme-transition");          // 0.4s smooth change (see theme.css)
    apply(next);
    try { localStorage.setItem(KEY, next); } catch { /* private mode */ }
    setTheme(next);
    window.setTimeout(() => root.classList.remove("theme-transition"), 450);
  }, []);

  return { theme, toggle };
}

function apply(t) {
  document.documentElement.setAttribute("data-theme", t);
  document.querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", t === "dark" ? "#0A1410" : "#FAFAF7");
}
