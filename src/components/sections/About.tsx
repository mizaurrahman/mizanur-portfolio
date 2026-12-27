import Image from "next/image";
import { Icon, type IconName } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { SocialLinks } from "@/components/SocialLinks";
import { focusAreas, profile, stats } from "@/lib/data/profile";

const details: { icon: IconName; label: string; value: string; href?: string }[] = [
  { icon: "briefcase", label: "Experience", value: "5+ Years" },
  { icon: "cap", label: "Degree", value: "B.Sc. in CSE" },
  { icon: "pin", label: "Based In", value: "Dhaka, Bangladesh" },
  { icon: "mail", label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: "call", label: "Phone", value: profile.phone, href: profile.phoneHref },
  { icon: "calendar", label: "Availability", value: profile.tagline },
];

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading title="About Me" subtitle={profile.mission} />
        <div className="about">
          <Reveal className="profile-card">
            <div className="profile-card__avatar">
              <Image src={profile.photo} alt={profile.name} width={140} height={140} />
              <span className="profile-card__status" title={profile.tagline} />
            </div>
            <h3>{profile.name}</h3>
            <p className="profile-card__role">{profile.role}</p>
            <div className="profile-card__stats">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
            <div className="profile-card__actions">
              <a className="btn btn--accent" href={profile.cv} download>
                <Icon name="download" size={18} /> Download CV
              </a>
              <a className="btn btn--soft" href="#contact">
                <Icon name="mail" size={18} /> Contact
              </a>
            </div>
            <SocialLinks className="social--center profile-card__social" />
          </Reveal>

          <div className="about__body">
            <Reveal>
              <span className="tag">About Me</span>
              <h3 className="subheading">Full-stack engineering with AI built in</h3>
              <p>{profile.summary}</p>
              <p>{profile.heroLead}</p>
            </Reveal>

            <div className="focus">
              {focusAreas.map((area) => (
                <Reveal key={area.title} className="focus__item">
                  <span className="icon-box icon-box--sm">
                    <Icon name={area.icon} />
                  </span>
                  <div>
                    <h4>{area.title}</h4>
                    <p className="muted">{area.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="details">
              {details.map((item) => (
                <Reveal key={item.label} className="detail">
                  <Icon name={item.icon} size={22} />
                  <div>
                    <span>{item.label}</span>
                    {item.href ? <a href={item.href}>{item.value}</a> : <strong>{item.value}</strong>}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
