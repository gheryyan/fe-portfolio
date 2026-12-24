import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useLang, useT } from "../i18n.js";

function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "dark",
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // storage blocked (private mode): the theme still applies for this visit
    }
  }, [theme]);

  return [theme, () => setTheme((t) => (t === "dark" ? "light" : "dark"))];
}

const LINKS = [
  { to: "/projects", key: "nav.projects", page: true },
  { to: "/#skills", key: "nav.skills", section: "skills" },
  { to: "/certificates", key: "nav.certificates", page: true },
  { to: "/#contact", key: "nav.contact", section: "contact" },
];

// Every section on Home, in page order. Only some have a nav item; the rest
// are tracked so an anchor item switches off once its section is scrolled past.
const HOME_SECTIONS = ["work", "skills", "certificates", "contact"];

// Scroll-spy for Home: the section whose top has passed a line ~35% down the
// viewport is current. At the very bottom of the page the last section wins,
// because a short closing section can never reach that line.
function useActiveSection(enabled) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current = null;
      for (const id of HOME_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      if (atBottom && document.getElementById("contact")) current = "contact";
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // Sections render after their data loads, so re-measure as the page grows.
    const ro = new ResizeObserver(onScroll);
    ro.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      ro.disconnect();
    };
  }, [enabled]);

  return enabled ? active : null;
}

export default function Nav() {
  const t = useT();
  const { lang, setLang } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, toggleTheme] = useTheme();
  const toggleRef = useRef(null);
  const location = useLocation();
  const activeSection = useActiveSection(location.pathname === "/");

  // Close the menu whenever the route or hash changes.
  const [lastLocation, setLastLocation] = useState(location);
  if (lastLocation !== location) {
    setLastLocation(location);
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const nextTheme = theme === "dark" ? "light" : "dark";
  const nextLang = lang === "en" ? "id" : "en";

  return (
    <header className="site-header">
      <nav className="nav wrap" aria-label={t("nav.label")}>
        <Link to="/" className="brand">
          gheryyan<span className="brand-dot">.</span>dev
        </Link>

        <ul id="primary-navigation" className={menuOpen ? "nav-menu open" : "nav-menu"}>
          {LINKS.map((l) => (
            <li key={l.to}>
              {l.page ? (
                <NavLink to={l.to}>{t(l.key)}</NavLink>
              ) : (
                <Link
                  to={l.to}
                  aria-current={activeSection === l.section ? "location" : undefined}
                >
                  {t(l.key)}
                </Link>
              )}
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button
            type="button"
            className="nav-btn"
            onClick={() => setLang(nextLang)}
            aria-label={t("lang.switch")}
            lang={nextLang}
          >
            {nextLang.toUpperCase()}
          </button>

          <button
            type="button"
            className="nav-btn"
            onClick={toggleTheme}
            aria-label={t("theme.switchTo", { theme: t(`theme.name.${nextTheme}`) })}
          >
            <span className="theme-swatch" aria-hidden="true" />
            <span className="nav-btn-text">{t(`theme.${nextTheme}`)}</span>
          </button>

          <button
            ref={toggleRef}
            type="button"
            className="nav-btn nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? t("nav.close") : t("nav.menu")}
          </button>
        </div>
      </nav>
    </header>
  );
}
