import { useEffect, useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fullUrl } from "/api.js";
import { useApi } from "../useApi.js";
import Section from "../components/Section.jsx";
import State from "../components/State.jsx";
import { pad2 } from "../utils.js";
import { useLocalized, useT } from "../i18n.js";

// Text pasted from PDFs carries hard line breaks mid-sentence. Blank lines
// separate paragraphs; single line breaks inside a paragraph become spaces.
const toParagraphs = (text) =>
  String(text)
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s*\n\s*/g, " ").trim())
    .filter(Boolean);

const wrapIndex = (i, n) => ((i % n) + n) % n;

function Lightbox({ images, index, title, onIndex, onClose }) {
  const t = useT();
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  // Focus the dialog on open, lock page scroll, give focus back on close.
  useEffect(() => {
    const opener = document.activeElement;
    closeRef.current?.focus();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      opener?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onIndex(index + 1);
      else if (e.key === "ArrowLeft") onIndex(index - 1);
      else if (e.key === "Tab") {
        const items = dialogRef.current.querySelectorAll("button");
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [index, onIndex, onClose]);

  const many = images.length > 1;

  return (
    <div
      ref={dialogRef}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={t("lightbox.label", { title, i: index + 1, n: images.length })}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="lightbox-bar">
        <span className="mono">
          {pad2(index + 1)} / {pad2(images.length)}
        </span>
        <button ref={closeRef} type="button" className="btn btn-ghost" onClick={onClose}>
          {t("lightbox.close")}
        </button>
      </div>
      <img
        className="lightbox-img"
        src={fullUrl(images[index])}
        alt={t("gallery.alt", { title, i: index + 1 })}
      />
      {many && (
        <div className="lightbox-nav">
          <button type="button" className="icon-btn" onClick={() => onIndex(index - 1)} aria-label={t("gallery.prev")}>
            <span aria-hidden="true">←</span>
          </button>
          <button type="button" className="icon-btn" onClick={() => onIndex(index + 1)} aria-label={t("gallery.next")}>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
    </div>
  );
}

function Gallery({ images, title }) {
  const t = useT();
  const [slide, setSlide] = useState(0);
  const [open, setOpen] = useState(false);
  const many = images.length > 1;
  const goTo = (i) => setSlide(wrapIndex(i, images.length));

  return (
    <div className="gallery">
      <div className="gallery-frame">
        <button
          type="button"
          className="gallery-open"
          onClick={() => setOpen(true)}
          aria-label={t("gallery.open", { i: slide + 1, n: images.length })}
        >
          <img
            src={fullUrl(images[slide])}
            alt={t("gallery.alt", { title, i: slide + 1 })}
            width="1200"
            height="750"
            fetchPriority="high"
          />
        </button>
        {many && (
          <div className="gallery-controls">
            <button type="button" className="icon-btn" onClick={() => goTo(slide - 1)} aria-label={t("gallery.prev")}>
              <span aria-hidden="true">←</span>
            </button>
            <span className="mono" aria-live="polite">
              {pad2(slide + 1)} / {pad2(images.length)}
            </span>
            <button type="button" className="icon-btn" onClick={() => goTo(slide + 1)} aria-label={t("gallery.next")}>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        )}
      </div>

      {many && (
        <ul className="thumbs" aria-label={t("gallery.all")}>
          {images.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                className="thumb"
                aria-current={i === slide ? "true" : undefined}
                onClick={() => goTo(i)}
                aria-label={t("gallery.show", { i: i + 1 })}
              >
                <img src={fullUrl(src)} alt="" width="160" height="160" loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {open && (
        <Lightbox
          images={images}
          index={slide}
          title={title}
          onIndex={goTo}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  );
}

function PrevNext({ slug }) {
  const t = useT();
  const loc = useLocalized();
  const { data } = useApi("/projects");
  const all = data || [];
  const i = all.findIndex((p) => p.slug === slug);
  if (i < 0) return null;
  const prev = all[i - 1];
  const next = all[i + 1];
  if (!prev && !next) return null;

  return (
    <nav className="prevnext" aria-label={t("detail.more")}>
      {prev ? (
        <Link to={`/projects/${prev.slug}`} className="prevnext-link">
          <span className="mono">
            <span aria-hidden="true">← </span>
            {t("detail.prev")}
          </span>
          <span className="prevnext-title">{loc(prev, "title")}</span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link to={`/projects/${next.slug}`} className="prevnext-link prevnext-next">
          <span className="mono">
            {t("detail.next")}
            <span aria-hidden="true"> →</span>
          </span>
          <span className="prevnext-title">{loc(next, "title")}</span>
        </Link>
      )}
    </nav>
  );
}

export default function ProjectDetail() {
  const t = useT();
  const loc = useLocalized();
  const { slug } = useParams();
  const { status, data: project, retry } = useApi(`/projects/${slug}`);

  if (status !== "success") {
    return (
      <div className="wrap page-pad">
        <Link className="back" to="/projects">
          <span aria-hidden="true">←</span>
          {t("detail.back")}
        </Link>
        {status === "notfound" ? (
          <>
            <h1 className="page-title">{t("detail.notFound")}</h1>
            <p className="state">
              {t("detail.notFoundBody")}
            </p>
          </>
        ) : (
          <State status={status} what={t("what.project")} onRetry={retry} />
        )}
      </div>
    );
  }

  const gallery = project.gallery || [];
  const title = loc(project, "title");
  const summary = loc(project, "summary");
  const description = loc(project, "description");
  const roleTitle = loc(project, "role_title");
  const rolePoints = loc(project, "role_points") || [];
  const csr = [
    ["detail.challenge", loc(project, "challenge")],
    ["detail.solution", loc(project, "solution")],
    ["detail.result", loc(project, "result")],
  ].filter(([, text]) => text);

  // Number the sections in the order they actually appear.
  let n = 0;
  const next = () => pad2(++n);

  return (
    <article className="detail">
      <div className="wrap page-pad">
        <Link className="back" to="/projects">
          <span aria-hidden="true">←</span>
          {t("detail.back")}
        </Link>

        <div className={gallery.length ? "detail-top" : "detail-top no-gallery"}>
          <header className="detail-head">
            <h1 className="page-title">{title}</h1>
            <p className="detail-meta">
              {project.year && <span>{project.year}</span>}
              {roleTitle && <span>{roleTitle}</span>}
            </p>
            {summary && <p className="detail-summary">{summary}</p>}
            {project.tech_stack?.length > 0 && (
              <ul className="tags" aria-label={t("detail.stack")}>
                {project.tech_stack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
            {project.link && (
              <a
                className="btn btn-primary detail-visit"
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("detail.open")} <span aria-hidden="true">↗</span>
                <span className="sr-only"> {t("newTab")}</span>
              </a>
            )}
          </header>

          {gallery.length > 0 && <Gallery key={slug} images={gallery} title={title} />}
        </div>
      </div>

      {description && (
        <Section index={next()} title={t("detail.about")} className="sec-doc">
          <div className="prose">
            {toParagraphs(description).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </Section>
      )}

      {rolePoints.length > 0 && (
        <Section index={next()} title={t("detail.role")} className="sec-doc">
          <ul className="role-points">
            {rolePoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </Section>
      )}

      {csr.length > 0 && (
        <Section index={next()} title={t("detail.csr")} className="sec-csr">
          <div className="csr">
            {csr.map(([key, text]) => (
              <div className="csr-block" key={key}>
                <h3>
                  <span className="csr-label" aria-hidden="true">{pad2(csr.findIndex(([k]) => k === key) + 1)}</span>
                  {t(key)}
                </h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      <div className="wrap">
        <PrevNext slug={project.slug} />
      </div>
    </article>
  );
}
