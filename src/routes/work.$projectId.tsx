import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { SiteFooter, SiteHeader } from "../components/site-chrome";
import { BrowserFrame, ProjectCard, WorkCta } from "../components/work";
import { getProject, projects } from "../lib/projects";

export const Route = createFileRoute("/work/$projectId")({
  loader: ({ params }) => {
    const project = getProject(params.projectId);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData: project }) => {
    if (!project) return {};
    const title = `${project.name} | Case Study | Nairika Labs Services`;
    return {
      meta: [
        { title },
        { name: "description", content: project.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: project.summary },
        { property: "og:type", content: "article" },
        { property: "og:image", content: `https://nairika.co.ke${project.image}` },
      ],
    };
  },
  component: CaseStudyPage,
});

function CaseStudyPage() {
  const project = Route.useLoaderData();
  const others = projects.filter((item) => item.slug !== project.slug);

  return (
    <main className="work-page">
      <SiteHeader />
      <section className="case-hero">
        <div>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/work" activeOptions={{ exact: true }}>
                  Our work
                </Link>
              </li>
              <li aria-current="page">{project.name}</li>
            </ol>
          </nav>
          <h1>{project.headline}</h1>
          <p>{project.lead}</p>
          <a className="case-visit" href={project.url} target="_blank" rel="noopener noreferrer">
            Visit {project.domain} <ArrowUpRight size={18} />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
        <BrowserFrame project={project} showAddress eager />
      </section>

      <section className="case-body section-pad">
        <dl className="case-facts">
          <div>
            <dt>Client</dt>
            <dd>{project.name}</dd>
          </div>
          <div>
            <dt>Industry</dt>
            <dd>{project.category}</dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>{project.location}</dd>
          </div>
          <div>
            <dt>Languages</dt>
            <dd>{project.languages}</dd>
          </div>
        </dl>
        <div className="case-copy">
          <h2>The brief</h2>
          <p>{project.brief}</p>
          <h2>What we built</h2>
          <ul>
            {project.built.map((item) => (
              <li key={item}>
                <Check size={20} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <h2>Live today</h2>
          <p>{project.live}</p>
        </div>
      </section>

      <section className="case-others section-pad">
        <div className="case-others-head">
          <h2>Other projects</h2>
          <Link className="text-link" to="/work">
            All case studies <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="work-grid work-grid-3">
          {others.map((item) => (
            <ProjectCard key={item.slug} project={item} />
          ))}
        </div>
      </section>

      <WorkCta />
      <SiteFooter />
    </main>
  );
}
