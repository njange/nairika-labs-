import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SiteFooter, SiteHeader } from "../components/site-chrome";
import { ProjectCard, WorkCta } from "../components/work";
import { projects } from "../lib/projects";

const title = "Our Work | Nairika Labs Services";
const description =
  "Online stores, websites and billing software Nairika Labs has built for businesses in Kenya, including Prime Watches, Thedi Advisors, Mtaani Wi-Fi and Githuo & Company Advocates.";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <main className="work-page">
      <SiteHeader />
      <section className="work-hero">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li aria-current="page">Our work</li>
          </ol>
        </nav>
        <h1>
          Websites, stores and systems <em>we’ve delivered</em>
        </h1>
        <p>
          Online shops, a law firm, a financial advisor and Wi-Fi billing software. Every project
          here is live, so you can open it and see for yourself.
        </p>
      </section>

      <section className="work-list" aria-labelledby="case-studies">
        <h2 id="case-studies" className="sr-only">
          Case studies
        </h2>
        <div className="work-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} eager={index < 2} />
          ))}
        </div>
      </section>

      <section className="work-offer section-pad">
        <h2>What we can build for you</h2>
        <ul>
          <li>
            <Link to="/services/$serviceId" params={{ serviceId: "web-development" }}>
              Online stores and business websites <ArrowUpRight size={20} />
            </Link>
            <p>Catalogues, WhatsApp ordering, blogs and sites in more than one language.</p>
          </li>
          <li>
            <Link to="/services/$serviceId" params={{ serviceId: "system-development" }}>
              Custom business systems <ArrowUpRight size={20} />
            </Link>
            <p>Internal tools and customer platforms shaped around how your team works.</p>
          </li>
          <li>
            <Link to="/services/$serviceId" params={{ serviceId: "cloud-devops" }}>
              Hosting and operations <ArrowUpRight size={20} />
            </Link>
            <p>Deployment, monitoring and support that keep your product running after launch.</p>
          </li>
        </ul>
      </section>

      <WorkCta />
      <SiteFooter />
    </main>
  );
}
