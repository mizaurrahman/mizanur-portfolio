import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { ProjectCover } from "@/components/ProjectCover";
import { profile } from "@/lib/data/profile";
import { projects } from "@/lib/data/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return { title: `${project?.name ?? "Project"} — ${profile.name}`, description: project?.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="page">
      <div className="container">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <Link href="/#projects">Projects</Link> / <span>{project.name}</span>
        </nav>
        <div className="detail-page">
          <aside className="detail-page__side">
            <div className={`project project--${project.slug}`}>
              <ProjectCover name={project.name} category={project.category} stack={project.stack} />
            </div>
            <a className="btn btn--accent" href={project.url} target="_blank" rel="noopener noreferrer">
              Live Demo <Icon name="external" size={16} />
            </a>
            {project.playStoreUrl && (
              <a className="btn btn--soft" href={project.playStoreUrl} target="_blank" rel="noopener noreferrer">
                Google Play <Icon name="external" size={16} />
              </a>
            )}
            <ul className="side-links">
              {projects.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/works/${item.slug}/`}
                    className={item.slug === project.slug ? "is-active" : undefined}
                    aria-current={item.slug === project.slug ? "page" : undefined}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>

          <article className="detail-page__main">
            <span className="tag">{project.category}</span>
            <h1>{project.name}</h1>
            <p>{project.summary}</p>

            <h2 className="subheading">Highlights</h2>
            <ul className="star-list">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h2 className="subheading">Tech Stack</h2>
            <div className="tags">
              {project.stack.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
