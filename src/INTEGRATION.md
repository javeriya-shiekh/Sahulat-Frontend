# Sahulat UI upgrade: integration (no logic changes)

## 1. index.html: add inside <head>, BEFORE the CSS loads (prevents theme flash)
```html
<meta name="theme-color" content="#FAFAF7" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Sora:wght@500;600;700;800&display=swap" rel="stylesheet" />
<script>
  (function () {
    try {
      var s = localStorage.getItem("sahulat-theme");
      var t = s || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      document.documentElement.setAttribute("data-theme", t);
    } catch (e) {}
  })();
</script>
```

## 2. tailwind.config.js: MERGE into theme.extend (keeps every existing class name working)
```js
darkMode: ["class", '[data-theme="dark"]'],
theme: { extend: {
  colors: {
    paper:        "rgb(var(--bg) / <alpha-value>)",
    surface:      "rgb(var(--surface) / <alpha-value>)",
    ink:          "rgb(var(--text) / <alpha-value>)",
    muted:        "rgb(var(--muted) / <alpha-value>)",
    line:         "rgb(var(--border) / <alpha-value>)",
    brand:        { DEFAULT: "rgb(var(--primary) / <alpha-value>)", deep: "rgb(var(--primary-deep) / <alpha-value>)" },
    gold:         "rgb(var(--accent) / <alpha-value>)",
  },
  fontFamily: { display: ["Sora", "Outfit", "sans-serif"], body: ["Plus Jakarta Sans", "Inter", "sans-serif"] },
  boxShadow:  { glow: "var(--glow)", gold: "var(--glow-gold)" },
}}
```
(If your config already defines paper/ink/brand/gold, REPLACE those values.)

## 3. Files: copy into src/
styles/theme.css, styles/animations.css, index.css (replaces yours), hooks/useTheme.js,
hooks/useInView.js, components/ThemeToggle.jsx, components/motion.jsx, components/HeroHouse.jsx

## 4. className-only edits in your JSX (no logic touched)
- Navbar:  const scrolled = useScrolled();  // at top of component
  <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>; links -> className="nav-link"; add <ThemeToggle />
- Mobile menu: wrap panel in className="drawer" + <div className="drawer-backdrop" onClick={close}/>
- Hero section: className="hero"; add <HeroHouse/>; <h1><SplitWords text="Everyday services," /> ...</h1>
- Stats: className="card stat"; number -> <CountUp to={4} />
- Service cards: className="card card-service"; icon wrapper "svc-icon"; link row "svc-cta"
- Card grids: wrap each card in <Reveal delay={i * 100}>
- Steps: container className="timeline" style={{ "--progress": p }} + <div className="timeline-fill"/>
  where const [ref, p] = useScrollProgress(); each step: className={`step ${i < done ? "is-done" : i === done ? "is-active" : ""}`}, done = Math.floor(p * steps.length)
- CTA: className="cta-banner"; button className="btn-gold shine"
- Forms: wrap input+label in .field, input className="field-input" placeholder=" ", label className="field-label"
- Role toggle: <div className="seg" style={{ "--i": role === "provider" ? 1 : 0 }}><span className="seg-pill"/> ...buttons keep their onClick
- Card wrappers on Login/Signup: add "auth-card"
