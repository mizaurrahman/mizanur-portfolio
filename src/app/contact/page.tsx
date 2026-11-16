import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { profile } from "@/lib/data/profile";

export const metadata: Metadata = {
  title: `Contact — ${profile.name}`,
  description: `Get in touch with ${profile.name} for production web and mobile collaboration.`,
};

export default function ContactPage() {
  return (
    <main className="stack-page">
      <Reveal>
        <section className="card">
          <span className="card__label">01 / Contact</span>
          <span className="pill">• Let&apos;s collaborate</span>
          <h1 className="display">
            Get In
            <br />
            <span className="gradient-word">Touch</span>
            <br />
            Now.
          </h1>
          <p className="lead">
            Whether it&apos;s a product build, collaboration, or a quick technical chat — send a note and let&apos;s
            start a conversation.
          </p>
        </section>
      </Reveal>

      <div className="bento-row bento-row--2">
        <Reveal>
          <section className="card card--panel">
            <span className="card__label">02 / Details</span>
            <h2 className="section-title">Direct Channels</h2>
            <ul className="contact-list">
              <li>
                <strong>Phone</strong>
                <a href={profile.phoneHref}>{profile.phone}</a>
              </li>
              <li>
                <strong>Email</strong>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <strong>Location</strong>
                <span>{profile.address}</span>
              </li>
              <li>
                <strong>Social</strong>
                <div className="network-links network-links--flush">
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                  <a href={profile.github} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                  <a href={profile.website} target="_blank" rel="noopener noreferrer">
                    mizanur.info
                  </a>
                </div>
              </li>
            </ul>
            <div className="panel-footer">
              <a className="btn btn--solid" href={profile.cv} download>
                Download CV
              </a>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="card card--soft card--panel">
            <span className="card__label">03 / Message</span>
            <h2 className="section-title">Send a Note</h2>
            <form
              className="contact-form"
              action={`mailto:${profile.email}`}
              method="get"
              encType="text/plain"
            >
              <label>
                <span>Name</span>
                <input type="text" name="subject" placeholder="Your name" required />
              </label>
              <label>
                <span>Email</span>
                <input type="email" name="email" placeholder="you@example.com" required />
              </label>
              <label className="contact-form__message">
                <span>Message</span>
                <textarea name="body" placeholder="Tell me about your project" required />
              </label>
              <div className="panel-footer">
                <button className="btn btn--solid" type="submit">
                  Send Message
                </button>
              </div>
            </form>
          </section>
        </Reveal>
      </div>
    </main>
  );
}
