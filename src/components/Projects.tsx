import { ArrowUpRight, FolderGit2 } from "lucide-react";
import Reveal from "./Reveal";
import { projects, profile } from "../data/profile";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <Reveal>
        <p className="eyebrow">05 — projects</p>
        <h2 className="section-title">Selected work</h2>
      </Reveal>

      <div className="projects-grid">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={Math.min(i * 70, 350)} className="project-card">
            <div className="project-card__icon">
              <FolderGit2 size={18} />
            </div>
            <h3>{project.title}</h3>
            {(project.period || project.org) && (
              <p className="project-card__meta">
                {project.period}
                {project.period && project.org && " · "}
                {project.org}
              </p>
            )}
            <p>{project.description}</p>
            <div className="project-card__tags">
              {project.tags.map((tag) => (
                <span key={tag} className="chip chip--sm">
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>
        ))}

        <Reveal delay={Math.min(projects.length * 70, 350)} className="project-card project-card--more">
          <div className="project-card__icon">
            <ArrowUpRight size={18} />
          </div>
          <h3>More on GitHub</h3>
          <p>
            This section is growing — additional projects will be added here soon. In the
            meantime, browse the full list of repositories on GitHub.
          </p>
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn--ghost btn--sm">
            @{profile.handle}
            <ArrowUpRight size={14} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
