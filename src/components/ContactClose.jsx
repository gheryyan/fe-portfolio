import { Link } from "react-router-dom";
import { useT } from "../i18n.js";

// A one-line close for inner pages, so every page ends with a way to get in touch.
export default function ContactClose({ banner }) {
  const t = useT();
  const email = banner.data?.email;
  const [user, domain] = (email || "").split("@");

  return (
    <aside className="contact-close" aria-labelledby="contact-close-title">
      <div className="wrap">
        <div className="contact-close-row">
        <div>
          <p className="contact-close-kicker">
            <span className="status-dot" aria-hidden="true" />
            {t("hero.status")}
          </p>
          <p id="contact-close-title" className="contact-close-title">
            {t("contact.title")}
          </p>
        </div>
        <div className="contact-close-actions">
          {email && (
            <a className="contact-close-email" href={`mailto:${email}`}>
              {user}
              {domain && (
                <>
                  @<wbr />
                  {domain}
                </>
              )}
            </a>
          )}
          <Link className="text-link" to="/#contact">
            {t("contact.allOptions")} <span aria-hidden="true">→</span>
          </Link>
        </div>
        </div>
      </div>
    </aside>
  );
}
