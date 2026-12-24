import { useApi } from "../useApi.js";
import { useT } from "../i18n.js";
import State from "../components/State.jsx";
import CertRows from "../components/CertRows.jsx";

export default function Certificates() {
  const t = useT();
  const { status, data, retry } = useApi("/certificates");
  const certs = data || [];
  const effective = status === "success" && certs.length === 0 ? "empty" : status;

  return (
    <div className="wrap page-pad">
      <header className="page-head">
        <h1 className="page-title">{t("certs.title")}</h1>
        {status === "success" && certs.length > 0 && (
          <p className="page-count">
            {t(certs.length === 1 ? "count.certs.one" : "count.certs.other", {
              n: certs.length,
            })}
          </p>
        )}
      </header>

      <State
        status={effective}
        what={t("what.certificates")}
        onRetry={retry}
        empty={t("certs.empty")}
      />

      {certs.length > 0 && <CertRows certs={certs} />}
    </div>
  );
}
