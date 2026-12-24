import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fullUrl } from "/api.js";
import { useApi } from "../useApi.js";
import { useLang, useT } from "../i18n.js";
import Section from "../components/Section.jsx";
import State from "../components/State.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import CertRows from "../components/CertRows.jsx";

const FALLBACK_NAME = "Gheryyan Washesya Syagara";

// The one piece of content defined in the frontend, so it carries both languages.
const SKILL_GROUPS = [
  {
    label: { en: "Development", id: "Pengembangan" },
    items: ["Laravel", "React", "MySQL", "Python", "Kotlin"],
    description: {
      en: "Building web and application projects using technologies such as Laravel, React, and Kotlin.",
      id: "Membangun proyek web dan aplikasi dengan teknologi seperti Laravel, React, dan Kotlin.",
    },
  },
  {
    label: { en: "Cybersecurity", id: "Keamanan Siber" },
    items: ["Wazuh", { en: "Vulnerability assessment (VAPT)", id: "Penilaian kerentanan (VAPT)" }],
    description: {
      en: "Exploring security monitoring, vulnerability assessment, and hands-on security labs.",
      id: "Mendalami pemantauan keamanan, penilaian kerentanan, dan praktik langsung di lab keamanan.",
    },
  },
  {
    label: { en: "Design", id: "Desain" },
    items: ["Figma", "Canva"],
    description: {
      en: "Creating interface layouts and visual assets using Figma and Canva.",
      id: "Membuat tata letak antarmuka dan aset visual dengan Figma dan Canva.",
    },
  },
];

function Hero({ banner }) {
  const t = useT();
  const name = banner.data?.name || FALLBACK_NAME;
  const photo = banner.data?.photo;
  const cv = banner.data?.cv;
  const showFrame = banner.status === "loading" || photo;

  return (
    <section className="hero" aria-labelledby="hero-name">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <p className="hero-status">
            <span className="status-dot" aria-hidden="true" />
            {t("hero.status")}
          </p>
          <h1 id="hero-name" className="hero-name">
            {name.split(" ").map((word, i) => (
              <span className="hero-word" style={{ "--i": i }} key={`${word}-${i}`}>
                <span>{word}</span>
              </span>
            ))}
          </h1>
          <p className="hero-tagline">
            <span className="prompt" aria-hidden="true">$ </span>
            {t("hero.tagline")}
            <span className="caret" aria-hidden="true" />
          </p>
          <p className="hero-intro">{t("hero.intro")}</p>
          <div className="cta-row">
            <Link className="btn btn-primary" to="/projects">
              {t("cta.viewProjects")}
            </Link>
            <Link className="btn btn-ghost" to="/#contact">
              {t("cta.contact")}
            </Link>
            {cv && (
              <a className="btn btn-ghost" href={fullUrl(cv)} target="_blank" rel="noopener noreferrer">
                {t("cta.cv")} <span aria-hidden="true">↓</span>
                <span className="sr-only"> {t("newTab")}</span>
              </a>
            )}
          </div>
        </div>

        {showFrame && (
          <figure className="hero-photo">
            {photo && (
              <img
                src={fullUrl(photo)}
                alt={t("hero.portraitAlt", { name })}
                width="640"
                height="800"
                fetchPriority="high"
              />
            )}
          </figure>
        )}
      </div>
    </section>
  );
}

function Featured() {
  const t = useT();
  const { status, data, retry } = useApi("/projects");
  const projects = data || [];
  const [lead, ...rest] = projects.slice(0, 3);
  const effective = status === "success" && projects.length === 0 ? "empty" : status;

  return (
    <Section
      id="work"
      index="01"
      title={t("featured.title")}
      className="sec-featured"
      aside={
        projects.length > 0 && (
          <Link className="text-link" to="/projects">
            {t("featured.all", { n: projects.length })}
          </Link>
        )
      }
    >
      <State
        status={effective}
        what={t("what.projects")}
        onRetry={retry}
        empty={t("featured.empty")}
      />
      {lead && (
        <div className="featured">
          <ProjectCard project={lead} variant="lead" />
          {rest.length > 0 && (
            <div className="featured-rest">
              {rest.map((p) => (
                <ProjectCard project={p} key={p.slug} />
              ))}
            </div>
          )}
        </div>
      )}
    </Section>
  );
}

function Skills() {
  const t = useT();
  const { lang } = useLang();

  return (
    <Section id="skills" index="02" title={t("skills.title")} className="sec-skills">
      <div className="skill-list">
        {SKILL_GROUPS.map((g) => (
          <div className="skill-row" key={g.label.en}>
            <h3>{g.label[lang]}</h3>
            <ul className="skill-items" aria-label={t("skills.tools", { label: g.label[lang] })}>
              {g.items.map((item) => {
                const text = typeof item === "string" ? item : item[lang];
                return <li key={text}>{text}</li>;
              })}
            </ul>
            <p>{g.description[lang]}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

// Recent certificates as proof on Home. Hidden until there is something to show.
function CertStrip() {
  const t = useT();
  const { status, data } = useApi("/certificates");
  const certs = data || [];
  if (status !== "success" || certs.length === 0) return null;

  return (
    <Section
      id="certificates"
      index="03"
      title={t("certs.title")}
      className="sec-certs"
      aside={
        <Link className="text-link" to="/certificates">
          {t("certs.all", { n: certs.length })}
        </Link>
      }
    >
      <CertRows certs={certs.slice(0, 3)} headingLevel={3} />
    </Section>
  );
}

function stripProtocol(url) {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

function EmailBlock({ email }) {
  const t = useT();
  const [copied, setCopied] = useState(false);
  const [user, domain] = email.split("@");

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="contact-email">
      <a className="contact-email-link" href={`mailto:${email}`}>
        {user}
        {domain && (
          <>
            @<wbr />
            {domain}
          </>
        )}
      </a>
      <button type="button" className="btn btn-ghost contact-copy" onClick={copy}>
        {copied ? t("contact.copied") : t("contact.copy")}
      </button>
      <span className="sr-only" role="status">
        {copied ? t("contact.copiedLong") : ""}
      </span>
    </div>
  );
}

function Contact({ banner }) {
  const t = useT();
  const b = banner.data;
  const links = [];
  if (b?.linkedin) {
    links.push({ kind: "LinkedIn", value: stripProtocol(b.linkedin), href: b.linkedin });
  }
  if (b?.whatsapp) {
    links.push({ kind: "WhatsApp", value: t("contact.whatsapp"), href: `https://wa.me/${b.whatsapp}` });
  }
  const hasAny = Boolean(b?.email) || links.length > 0;
  const effective = banner.status === "success" && !hasAny ? "empty" : banner.status;

  return (
    <section id="contact" className="sec sec-contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="contact-panel">
          <p className="contact-kicker">
            <span className="status-dot" aria-hidden="true" />
            {t("hero.status")}
          </p>
          <h2 id="contact-title" className="contact-heading">
            {t("contact.title")}
          </h2>
          <p className="contact-lede">{t("contact.lede")}</p>
          <State
            status={effective}
            what={t("what.contact")}
            onRetry={banner.retry}
            empty={t("contact.empty")}
          />
          {b?.email && <EmailBlock email={b.email} />}
          {links.length > 0 && (
            <ul className="contact-list">
              {links.map((l) => (
                <li key={l.kind}>
                  <a className="contact-row" href={l.href} target="_blank" rel="noopener noreferrer">
                    <span className="contact-kind">{l.kind}</span>
                    <span className="contact-value">{l.value}</span>
                    <span className="contact-go" aria-hidden="true">↗</span>
                    <span className="sr-only"> {t("newTab")}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

export default function Home({ banner }) {
  return (
    <>
      <Hero banner={banner} />
      <Featured />
      <Skills />
      <CertStrip />
      <Contact banner={banner} />
    </>
  );
}
