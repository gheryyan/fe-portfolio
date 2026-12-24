import { useT } from "../i18n.js";

export default function Footer({ banner }) {
  const t = useT();
  const name = banner?.name || "Gheryyan Washesya Syagara";
  const instagram = banner?.instagram?.replace("@", "");

  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <span>
          © {new Date().getFullYear()} {name}
        </span>
        {instagram && (
          <a
            className="text-link"
            href={`https://instagram.com/${instagram}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram <span aria-hidden="true">↗</span>
            <span className="sr-only"> {t("newTab")}</span>
          </a>
        )}
      </div>
    </footer>
  );
}
