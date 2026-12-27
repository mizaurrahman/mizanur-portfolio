import { Icon, type IconName } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { education, experience, honors, skillGroups } from "@/lib/data/experience";

const timeline: { icon: IconName; kind: string; period?: string; title: string; meta: string }[] = [
  ...education.map((item) => ({
    icon: "cap" as const,
    kind: "Education",
    period: item.period,
    title: item.title,
    meta: item.place,
  })),
  ...honors.map((item) => ({
    icon: "award" as const,
    kind: "Award",
    title: item.title,
    meta: item.meta,
  })),
];

export function Resume() {
  return (
    <section id="resume" className="section">
      <div className="container">
        <SectionHeading
          title="Resume"
          subtitle="My professional experience, education, and the tools I use to build and ship products."
        />
        <Reveal className="resume__head">
          <span className="badge">Skills</span>
          <h3 className="subheading">Technical Skills</h3>
        </Reveal>
        <div className="skill-groups">
          {skillGroups.map((group) => (
            <Reveal key={group.title} className="skill-group">
              <h4>{group.title}</h4>
              <p className="muted">{group.items}</p>
            </Reveal>
          ))}
        </div>

        <div className="resume">
          <div>
            <Reveal className="resume__head">
              <span className="badge">Experience</span>
              <h3 className="subheading">Professional Journey</h3>
            </Reveal>
            <div className="jobs">
              {experience.map((job) => {
                const current = job.period.includes("Present");
                return (
                  <Reveal key={job.company} className={`job ${current ? "job--current" : ""}`}>
                    <div className="job__top">
                      <span className="job__icon">
                        <Icon name="briefcase" />
                      </span>
                      {current && <span className="tag">Current</span>}
                    </div>
                    <h4>{job.title}</h4>
                    <p className="job__company">{job.company}</p>
                    <p className="muted">{job.place}</p>
                    <span className="tag">{job.period}</span>
                    <ul className="star-list">
                      {job.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <div>
            <Reveal className="resume__head">
              <span className="badge">Education</span>
              <h3 className="subheading">Academic Background</h3>
            </Reveal>
            <div className="timeline">
              {timeline.map((item) => (
                <Reveal key={item.title} className="timeline__item">
                  <span className="timeline__marker">
                    <Icon name={item.icon} size={18} />
                  </span>
                  <div className="timeline__card">
                    <div className="timeline__meta">
                      {item.period ? <span className="tag">{item.period}</span> : <span />}
                      <span className="timeline__kind">{item.kind}</span>
                    </div>
                    <h4>{item.title}</h4>
                    <p className="muted">{item.meta}</p>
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
