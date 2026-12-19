import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import {
  mastery,
  missionPoints,
  philosophy,
  profile,
  stats,
} from "@/lib/data/profile";

export default function HomePage() {
  return (
    <main className="stack-page">
      <div className="bento-row bento-row--8-4">
        <Reveal>
          <section className="card">
            <span className="card__label">01 / Concept</span>
            <span className="pill">• {profile.tagline}</span>
            <h1 className="display">
              Engineering
              <br />
              <span className="gradient-word">Production</span>
              <br />
              Products.
            </h1>
            <p className="lead">{profile.heroLead}</p>
            <div className="cta-row">
              <a className="btn btn--solid" href={profile.cv} download>
                Download CV
              </a>
              <Link className="btn btn--ghost" href="/contact/">
                Hire Me
              </Link>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="card card--soft card--identity">
            <span className="card__label">02 / Identity</span>
            <div className="identity">
              <Image
                className="avatar"
                src={profile.photo}
                alt={profile.name}
                width={140}
                height={160}
                priority
              />
              <div>
                <h2>{profile.name}</h2>
                <p className="muted identity__meta">{profile.role}</p>
                <p className="muted identity__meta">{profile.location}</p>
              </div>
            </div>
          </section>
        </Reveal>
      </div>

      <div className="bento-row bento-row--8-4">
        <Reveal>
          <section className="card">
            <span className="card__label">03 / Logic</span>
            <h2 className="section-title">Delivery Philosophy.</h2>
            <p className="lead">{profile.summary}</p>
            <div className="logic-grid">
              {philosophy.map((item) => (
                <article className="logic-item" key={item.title}>
                  <strong>{item.title}</strong>
                  <span className="muted">{item.body}</span>
                </article>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="card card--accent">
            <span className="card__label">04 / Stats</span>
            <div className="stat-value">{stats[0].value}</div>
            <h3 className="stat-label">{stats[0].label}</h3>
            <p className="lead">
              Building web and mobile products in Scrum teams with Cypress coverage, AI model API integrations, and automations.
            </p>
          </section>
        </Reveal>
      </div>

      <div className="bento-row bento-row--3">
        {stats.slice(1).map((stat, index) => (
          <Reveal key={stat.label}>
            <section className={`card ${index === 1 ? "card--dark" : "card--soft"}`}>
              <span className="card__label">0{index + 5} / Stats</span>
              <div className="stat-value">{stat.value}</div>
              <h3 className="stat-label">{stat.label}</h3>
            </section>
          </Reveal>
        ))}
      </div>

      <div className="bento-row bento-row--2">
        <Reveal>
          <section className="card">
            <span className="card__label">08 / Journey</span>
            <h2 className="section-title">Technical Resume.</h2>
            <p className="lead">
              Explore experience at Proficient Information Systems, Pretty Group, and EastNetic, plus education and publications.
            </p>
            <div className="cta-row">
              <Link className="btn btn--solid" href="/resume/">
                View Resume
              </Link>
              <a className="btn btn--ghost" href={profile.cv} download>
                Download CV
              </a>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="card card--soft">
            <span className="card__label">09 / Mission</span>
            <h2 className="section-title">Engineering Mission.</h2>
            <p className="lead">{profile.mission}</p>
            <div className="mission-list">
              {missionPoints.map((item) => (
                <article key={item.title}>
                  <h4>{item.title}</h4>
                  <p className="muted">{item.body}</p>
                </article>
              ))}
            </div>
          </section>
        </Reveal>
      </div>

      <div className="bento-row bento-row--8-4">
        <Reveal>
          <section className="card">
            <span className="card__label">10 / Mastery</span>
            <h2 className="section-title">Core Mastery.</h2>
            <div className="tag-cloud">
              {mastery.map((item) => (
                <span className="tag" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="card card--dark">
            <span className="card__label">11 / Network</span>
            <h2 className="section-title">Connect.</h2>
            <p className="lead">LinkedIn, GitHub, and direct contact for production collaboration.</p>
            <div className="network-links">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <Link href="/works/">Works</Link>
              <Link href="/contact/">Contact</Link>
            </div>
          </section>
        </Reveal>
      </div>
    </main>
  );
}
