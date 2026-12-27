"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/Icon";
import { ProjectCover } from "@/components/ProjectCover";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { projectFilters, projects } from "@/lib/data/projects";

export function Projects() {
  const [filter, setFilter] = useState("All");
  const visible = filter === "All" ? projects : projects.filter((project) => project.filters.includes(filter));

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading
          title="Projects"
          subtitle="Production SaaS platforms and marketplace products I have worked on."
        />
        <Reveal className="filters">
          <div role="group" aria-label="Filter projects">
            {projectFilters.map((item) => (
              <button
                key={item}
                type="button"
                className={filter === item ? "is-active" : undefined}
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
              >
                {item === "All" ? "All Work" : item}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="projects">
          {visible.map((project) => (
            <article key={project.slug} className={`project project--${project.slug}`}>
              <Link href={`/works/${project.slug}/`} className="project__link" aria-label={`View ${project.name}`}>
                <ProjectCover name={project.name} category={project.category} stack={project.stack} />
                <span className="project__overlay">
                  View details <Icon name="arrow" size={16} />
                </span>
              </Link>
              <div className="project__meta">
                <div className="tags">
                  {project.filters.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="project__links">
                  <a
                    className="project__live"
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name} live demo`}
                  >
                    Live <Icon name="external" size={14} />
                  </a>
                  {project.playStoreUrl && (
                    <a
                      className="project__live"
                      href={project.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name} on Google Play`}
                    >
                      Google Play <Icon name="external" size={14} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <Reveal className="cta cta--dark">
          <div>
            <h3>Like what you see?</h3>
            <p>I&apos;m available for production builds and collaboration.</p>
          </div>
          <a className="btn btn--accent btn--pill" href="#contact">
            Let&apos;s Work Together
          </a>
        </Reveal>
      </div>
    </section>
  );
}
