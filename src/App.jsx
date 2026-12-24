import { useEffect } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import Nav from "./components/Nav.jsx";
import Footer from "./components/Footer.jsx";
import ContactClose from "./components/ContactClose.jsx";
import Home from "./pages/Home.jsx";
import Projects from "./pages/Projects.jsx";
import ProjectDetail from "./pages/ProjectDetail.jsx";
import Certificates from "./pages/Certificates.jsx";
import { useApi } from "./useApi.js";
import { useReveal } from "./useReveal.js";
import { useT } from "./i18n.js";

// On navigation: jump to the hash target if there is one, else to the top.
// The hash target may render after data loads, so retry briefly.
function useScrollOnNavigate() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    let tries = 0;
    let timer;
    // Content above the target (e.g. projects) can finish loading after the
    // first scroll and push the target down, so re-align until it holds still.
    const align = (smooth) => {
      const el = document.getElementById(hash.slice(1));
      if (!el) {
        if (tries++ < 20) timer = setTimeout(() => align(smooth), 100);
        return;
      }
      const drift = Math.abs(el.getBoundingClientRect().top - offset);
      if (smooth || drift > 4) {
        el.scrollIntoView({ behavior: smooth && !reduce ? "smooth" : "auto", block: "start" });
      }
      if (tries++ < 20) timer = setTimeout(() => align(false), smooth ? 700 : 300);
    };
    align(true);
    // Stop correcting as soon as the visitor scrolls on their own.
    const stop = () => clearTimeout(timer);
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("keydown", stop);
    return () => {
      stop();
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
  }, [pathname, hash]);
}

function NotFound() {
  const t = useT();
  return (
    <div className="wrap page-pad">
      <h1 className="page-title">{t("notFound.title")}</h1>
      <p className="state">
        {t("notFound.body")}{" "}
        <Link className="text-link" to="/">{t("notFound.home")}</Link>
      </p>
    </div>
  );
}

export default function App() {
  const t = useT();
  const banner = useApi("/banner");
  const { pathname } = useLocation();
  useScrollOnNavigate();
  useReveal();

  return (
    <>
      <a className="skip-link" href="#main">
        {t("skip")}
      </a>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home banner={banner} />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/certificates" element={<Certificates />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        {pathname !== "/" && <ContactClose banner={banner} />}
      </main>
      <Footer banner={banner.data} />
    </>
  );
}
