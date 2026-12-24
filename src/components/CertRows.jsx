import { useLocalized, useT } from "../i18n.js";
import { pad2 } from "../utils.js";

// Ruled certificate rows, shared by the Certificates page and the Home strip.
// The left column shows the issue year when the API sends one (`year`),
// otherwise a running index. When any row has a year, rows without one stay
// blank rather than mixing years with index numbers.
export default function CertRows({ certs, headingLevel = 2 }) {
  const t = useT();
  const loc = useLocalized();
  const Heading = `h${headingLevel}`;
  const hasYears = certs.some((c) => c.year);

  return (
    <ol className="cert-list">
      {certs.map((c, i) => {
        const title = loc(c, "title");
        const description = loc(c, "description");
        return (
          <li className="cert-row" key={`${c.title}-${i}`}>
            {c.year ? (
              <span className="cert-index">{c.year}</span>
            ) : (
              <span className="cert-index" aria-hidden="true">
                {hasYears ? "" : pad2(i + 1)}
              </span>
            )}
            <div className="cert-main">
              <Heading className="cert-title">{title}</Heading>
              {c.issuer && <p className="cert-issuer">{c.issuer}</p>}
            </div>
            {description && <p className="cert-desc">{description}</p>}
            {c.link && (
              <a className="cert-link" href={c.link} target="_blank" rel="noopener noreferrer">
                {t("certs.view")} <span aria-hidden="true">↗</span>
                <span className="sr-only">
                  {" "}
                  {t("certs.viewFor", { title })} {t("newTab")}
                </span>
              </a>
            )}
          </li>
        );
      })}
    </ol>
  );
}
