import { useEffect, useRef } from "react";

// Section with the site's heading motif: a hairline rule, an index number
// and the title. When the section scrolls into view the accent tick on the
// rule draws in once, marking where the reader has arrived.
export default function Section({
  id,
  index,
  title,
  aside,
  className = "",
  headingLevel = 2,
  children,
}) {
  const ref = useRef(null);
  const Heading = `h${headingLevel}`;

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      if (el) el.dataset.in = "true";
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.in = "true";
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id={id} ref={ref} className={`sec ${className}`}>
      <div className="wrap">
        <div className="sec-head">
          <div className="sec-title">
            {index && <span className="sec-index">{index}</span>}
            <Heading>{title}</Heading>
          </div>
          {aside}
        </div>
        <div className="sec-body">{children}</div>
      </div>
    </section>
  );
}
