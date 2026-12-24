import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { Project } from "../lib/projects";

export function BrowserFrame({
  project,
  showAddress = false,
  eager = false,
}: {
  project: Project;
  showAddress?: boolean;
  eager?: boolean;
}) {
  return (
    <div className="browser-frame">
      <div className="browser-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        {showAddress ? <span>{project.domain}</span> : null}
      </div>
      <img
        src={project.image}
        alt={`Home page of the ${project.name} website`}
        width={1200}
        height={750}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </div>
  );
}

export function ProjectCard({ project, eager = false }: { project: Project; eager?: boolean }) {
  return (
    <article className="work-card">
      <BrowserFrame project={project} eager={eager} />
      <div className="work-card-body">
        <p className="work-category">{project.category}</p>
        <h3>
          <Link to="/work/$projectId" params={{ projectId: project.slug }}>
            {project.name}
          </Link>
        </h3>
        <p>{project.summary}</p>
        <ul className="work-tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <span className="work-card-more" aria-hidden="true">
          Read the case study <ArrowRight size={17} />
        </span>
      </div>
    </article>
  );
}

export function WorkCta() {
  return (
    <section className="work-cta section-pad">
      <h2>
        Have something like this <em>in mind?</em>
      </h2>
      <div>
        <p>Tell us what your business needs its website to do, and we’ll suggest a next step.</p>
        <Link className="service-cta-button" to="/" hash="contact">
          Start a project <ArrowRight />
        </Link>
      </div>
    </section>
  );
}
