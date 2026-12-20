import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/lib/data/projects";
import { profile } from "@/lib/data/profile";

export const metadata: Metadata = {
  title: `Works — ${profile.name}`,
  description: "Featured production products and platforms by Md. Mizanur Rahman.",
};

export default function WorksPage() {
  return (
    <main className="stack-page">
      <Reveal>
        <section className="card">
          <span className="card__label">01 / Portfolio</span>
          <span className="pill">• Selected Product Work</span>
          <h1 className="display">
            Engineering
            <br />
            <span className="gradient-word">Technical</span>
            <br />
            Mastery.
          </h1>
          <p className="lead">
            A curated selection of SaaS platforms, bookkeeping, support, and marketplace products shipped with Vue,
            React, Quasar, and Laravel.
          </p>
        </section>
      </Reveal>

      <div className="bento-row bento-row--2">
        {projects.map((project, index) => (
          <Reveal key={project.slug}>
            <article className="project-card card--panel">
              <p className="project-card__cat">
                0{index + 2} / {project.category}
              </p>
              <h3>{project.name}</h3>
              <p className="muted">{project.summary}</p>
              {project.highlights.length > 0 && (
                <ul className="muted project-card__list">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              <div className="stack">
                {project.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <div className="panel-footer">
                <a className="text-link" href={project.url} target="_blank" rel="noopener noreferrer">
                  Live Demo →
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </main>
  );
}
