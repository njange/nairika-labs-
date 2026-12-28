import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, type Project } from "../lib/projects";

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
        alt={`Screenshot of the ${project.name} website`}
        width={1200}
        height={750}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </div>
  );
}

/** "feature" sets the screenshot beside the text; "compact" drops the tags and the link line. */
export function ProjectCard({
  project,
  eager = false,
  variant = "default",
}: {
  project: Project;
  eager?: boolean;
  variant?: "default" | "feature" | "compact";
}) {
  return (
    <article className={variant === "feature" ? "work-card work-card-feature" : "work-card"}>
      <BrowserFrame project={project} eager={eager} />
      <div className="work-card-body">
        <p className="work-category">{project.category}</p>
        <h3>
          <Link to="/work/$projectId" params={{ projectId: project.slug }}>
            {project.name}
          </Link>
        </h3>
        <p>{variant === "feature" ? project.lead : project.summary}</p>
        {variant === "compact" ? null : (
          <>
            <ul className="work-tags">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <span className="work-card-more" aria-hidden="true">
              Read the case study <ArrowRight size={17} />
            </span>
          </>
        )}
      </div>
    </article>
  );
}

/** Home-page preview: one featured project, then the rest. */
export function WorkPreview() {
  const featured = projects.find((project) => project.featured) ?? projects[0];
  if (!featured) return null;
  const others = projects.filter((project) => project !== featured).slice(0, 3);

  return (
    <section id="work" className="work-preview section-pad">
      <div className="work-preview-head">
        <div>
          <p className="section-label">Recent work</p>
          <h2>
            Projects we’ve <em>delivered.</em>
          </h2>
        </div>
        <Link className="text-link" to="/work">
          All case studies <ArrowUpRight size={18} />
        </Link>
      </div>
      <ProjectCard project={featured} variant="feature" />
      <div className="work-grid work-grid-3">
        {others.map((project) => (
          <ProjectCard key={project.slug} project={project} variant="compact" />
        ))}
      </div>
    </section>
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
