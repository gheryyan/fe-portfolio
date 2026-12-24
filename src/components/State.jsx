import { useT } from "../i18n.js";

// Loading, error and empty states. Each one says what it is about and,
// where there is something to do, offers the action.
export default function State({ status, what, onRetry, empty }) {
  const t = useT();
  if (status === "loading") {
    return (
      <p className="state" role="status">
        <span className="state-bar" aria-hidden="true" />
        {t("state.loading", { what })}
      </p>
    );
  }

  if (status === "error") {
    return (
      <div className="state state-error" role="alert">
        <p>{t("state.error", { what })}</p>
        {onRetry && (
          <button type="button" className="btn btn-ghost" onClick={onRetry}>
            {t("state.retry")}
          </button>
        )}
      </div>
    );
  }

  if (status === "empty") {
    return <p className="state">{empty}</p>;
  }

  return null;
}
