import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { services } from "@/lib/data/services";

export function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <SectionHeading
          title="Services"
          subtitle="What I can help build, from the interface through the API and the production release."
        />
        <div className="services">
          {services.map((service) => (
            <Reveal key={service.slug} className={`service ${service.featured ? "service--featured" : ""}`}>
              {service.featured && <span className="service__ribbon">Featured</span>}
              <span className="icon-box">
                <Icon name={service.icon} size={26} />
              </span>
              <h3>{service.title}</h3>
              <p className="muted">{service.summary}</p>
              <Link className="more" href={`/services/${service.slug}/`} aria-label={`Explore ${service.title}`}>
                Explore <Icon name="arrow" size={16} />
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal className="cta">
          <div>
            <h3>Have a product to build?</h3>
            <p>Let&apos;s talk about your web, mobile, or AI integration work.</p>
          </div>
          <a className="btn btn--light btn--pill" href="#contact">
            Start Your Project
          </a>
        </Reveal>
      </div>
    </section>
  );
}
