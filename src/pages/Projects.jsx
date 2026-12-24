import { useApi } from "../useApi.js";
import { useT } from "../i18n.js";
import State from "../components/State.jsx";
import ProjectCard from "../components/ProjectCard.jsx";

export default function Projects() {
  const t = useT();
  const { status, data, retry } = useApi("/projects");
  const projects = data || [];
  const effective = status === "success" && projects.length === 0 ? "empty" : status;

  return (
    <div className="wrap page-pad">
      <header className="page-head">
        <h1 className="page-title">{t("projects.title")}</h1>
        {status === "success" && projects.length > 0 && (
          <p className="page-count">
            {t(projects.length === 1 ? "count.projects.one" : "count.projects.other", {
              n: projects.length,
            })}
          </p>
        )}
      </header>

      <State
        status={effective}
        what={t("what.projects")}
        onRetry={retry}
        empty={t("projects.empty")}
      />

      {projects.length > 0 && (
        <div className="pgrid">
          {projects.map((p, i) => (
            <ProjectCard project={p} key={p.slug} eager={i < 3} headingLevel={2} />
          ))}
        </div>
      )}
    </div>
  );
}
