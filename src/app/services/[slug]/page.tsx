import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { profile } from "@/lib/data/profile";
import { projects } from "@/lib/data/projects";
import { services } from "@/lib/data/services";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return { title: `${service?.title ?? "Service"} — ${profile.name}`, description: service?.summary };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const related = projects.filter((project) => service.projects.includes(project.slug));

  return (
    <main className="page">
      <div className="container">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <Link href="/#services">Services</Link> / <span>{service.title}</span>
        </nav>
        <div className="detail-page">
          <aside className="detail-page__side">
            <span className="icon-box">
              <Icon name={service.icon} size={26} />
            </span>
            <h2>{service.title}</h2>
            <p className="muted">{service.summary}</p>
            <ul className="side-links">
              {services.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/services/${item.slug}/`}
                    className={item.slug === service.slug ? "is-active" : undefined}
                    aria-current={item.slug === service.slug ? "page" : undefined}
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Link className="btn btn--accent" href="/#contact">
              <Icon name="mail" size={18} /> Get in Touch
            </Link>
          </aside>

          <article className="detail-page__main">
            <span className="tag">Service</span>
            <h1>{service.title}</h1>
            <p>{service.description}</p>

            <h2 className="subheading">What I Deliver</h2>
            <ul className="star-list">
              {service.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h2 className="subheading">Technologies</h2>
            <div className="tags">
              {service.technologies.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>

            <h2 className="subheading">Related Projects</h2>
            <div className="related">
              {related.map((project) => (
                <Link key={project.slug} href={`/works/${project.slug}/`} className="related__item">
                  <strong>{project.name}</strong>
                  <span className="muted">{project.category}</span>
                </Link>
              ))}
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
