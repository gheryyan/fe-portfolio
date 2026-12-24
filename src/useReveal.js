import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Content blocks fade up once as they enter the viewport. Blocks render after
// their data loads, so new ones are picked up with a MutationObserver. Nothing
// is hidden until this runs (no JS = everything visible) and nothing moves
// under prefers-reduced-motion.
const SELECTOR =
  ".pcard, .skill-row, .cert-row, .csr-block, .role-points li, .prose, .contact-email, .contact-list, .prevnext-link";

export function useReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    const root = document.getElementById("main");
    if (!root) return;
    document.documentElement.classList.add("reveal-ready");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const seen = new WeakSet();
    const scan = () => {
      root.querySelectorAll(SELECTOR).forEach((el) => {
        if (seen.has(el) || el.classList.contains("is-in")) return;
        seen.add(el);
        el.classList.add("reveal");
        // Stagger siblings a little, capped so long lists don't drag.
        const i = Array.prototype.indexOf.call(el.parentElement?.children || [], el);
        el.style.setProperty("--d", `${Math.min(Math.max(i, 0), 5) * 60}ms`);
        io.observe(el);
      });
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(root, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, [pathname]);
}
