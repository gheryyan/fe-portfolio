import { Link } from "react-router-dom";
import { fullUrl } from "/api.js";
import { splitRoles } from "../utils.js";
import { useLocalized, useT } from "../i18n.js";

// Optional API field `category`: "development" or "security". Hidden when absent.
const DOMAINS = { development: "card.dev", dev: "card.dev", security: "card.sec", cybersecurity: "card.sec" };

export default function ProjectCard({ project, variant = "default", eager = false, headingLevel = 3 }) {
  const t = useT();
  const loc = useLocalized();
  const Heading = `h${headingLevel}`;
  const roles = splitRoles(loc(project, "role"));
  const summary = loc(project, "summary") || loc(project, "description");
  const cover = project.gallery?.[0];
  const domain = DOMAINS[String(project.category || "").toLowerCase()];

  return (
    <Link to={`/projects/${project.slug}`} className={`pcard pcard-${variant}`}>
      <div className="pcard-media">
        {cover ? (
          <img
            src={fullUrl(cover)}
            alt=""
            width="800"
            height="500"
            loading={eager ? "eager" : "lazy"}
            decoding="async"
          />
        ) : (
          <span className="pcard-noimg">{t("card.noImage")}</span>
        )}
      </div>
      <div className="pcard-body">
        <div className="meta">
          {domain && <span className="meta-domain">{t(domain)}</span>}
          {project.year && <span>{project.year}</span>}
          {roles.length > 0 && <span>{roles.join(" / ")}</span>}
        </div>
        <Heading className="pcard-title">{loc(project, "title")}</Heading>
        {summary && <p>{summary}</p>}
        <span className="pcard-more" aria-hidden="true">
          {t("card.view")} <span className="pcard-go">→</span>
        </span>
      </div>
    </Link>
  );
}
