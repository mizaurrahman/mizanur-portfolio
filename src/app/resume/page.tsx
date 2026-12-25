import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import {
  certifications,
  education,
  experience,
  honors,
  languages,
  publications,
  skillGroups,
  workingSkills,
} from "@/lib/data/experience";
import { profile } from "@/lib/data/profile";

export const metadata: Metadata = {
  title: `Resume — ${profile.name}`,
  description: `Experience, education, and skills for ${profile.name}.`,
};

export default function ResumePage() {
  return (
    <main className="stack-page">
      <Reveal>
        <section className="card">
          <span className="card__label">01 / Expertise</span>
          <span className="pill">• {profile.tagline}</span>
          <h1 className="display">
            Curated
            <br />
            <span className="gradient-word">Technical</span>
            <br />
            Journey.
          </h1>
          <p className="lead">{profile.summary}</p>
          <div className="cta-row">
            <a className="btn btn--solid" href={profile.cv} download>
              Download CV
            </a>
            <a className="btn btn--ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </div>
        </section>
      </Reveal>

      <div className="bento-row bento-row--resume">
        <Reveal>
          <section className="stack-block">
            <h2 className="section-title">Experience</h2>
            <div className="timeline">
              {experience.map((job) => (
                <article key={job.company}>
                  <p className="timeline__meta">
                    {job.period} · {job.company}
                  </p>
                  <h3>{job.title}</h3>
                  <p className="muted">{job.place}</p>
                  <ul>
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        </Reveal>

        <div className="stack-block">
          <Reveal>
            <section className="card">
              <span className="card__label">02 / Academic</span>
              <h2 className="section-title">Education</h2>
              <div className="compact-list">
                {education.map((item) => (
                  <article key={item.title}>
                    <h3>{item.title}</h3>
                    <p className="timeline__meta">
                      {item.place} · {item.period}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="card card--soft">
              <span className="card__label">03 / Proof</span>
              <h2 className="section-title">Publication & Cert</h2>
              <div className="compact-list">
                {publications.map((item) => (
                  <article key={item.title}>
                    <h3>{item.title}</h3>
                    <p className="timeline__meta">{item.meta}</p>
                    <a className="text-link" href={item.href} target="_blank" rel="noopener noreferrer">
                      IEEE Xplore
                    </a>
                  </article>
                ))}
                {certifications.map((item) => (
                  <article key={item.title}>
                    <h3>{item.title}</h3>
                    <p className="timeline__meta">{item.meta}</p>
                  </article>
                ))}
                {honors.map((item) => (
                  <article key={item.title}>
                    <h3>{item.title}</h3>
                    <p className="timeline__meta">{item.meta}</p>
                  </article>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="card">
              <span className="card__label">04 / Languages</span>
              <h2 className="section-title">Languages</h2>
              <div className="compact-list">
                {languages.map((item) => (
                  <article key={item.name}>
                    <h3>{item.name}</h3>
                    <p className="timeline__meta">{item.level}</p>
                  </article>
                ))}
              </div>
            </section>
          </Reveal>
        </div>
      </div>

      <section className="stack-block">
        <h2 className="section-title">Technical Stack</h2>
        <div className="bento-row bento-row--2">
          {skillGroups.map((group) => (
            <Reveal key={group.title}>
              <article className="skill-card">
                <h3>{group.title}</h3>
                <p className="muted">{group.items}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="stack-block">
        <h2 className="section-title">Working Skills</h2>
        <div className="bento-row bento-row--2">
          {workingSkills.map((skill) => (
            <Reveal key={skill.label}>
              <article className="skill-card">
                <div className="skill-top">
                  <span>{skill.label}</span>
                  <strong>{skill.value}%</strong>
                </div>
                <div className="skill-bar">
                  <span style={{ width: `${skill.value}%` }} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
