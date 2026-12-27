"use client";

import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { profile } from "@/lib/data/profile";

export function Contact() {
  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = String(data.get("subject"));
    const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading
          title="Contact"
          subtitle="Whether it's a product build, collaboration, or a quick technical chat, send a note and let's start a conversation."
        />
        <div className="contact">
          <div className="contact__info">
            <Reveal className="info">
              <span className="icon-box icon-box--sm">
                <Icon name="pin" />
              </span>
              <div>
                <h3>Address</h3>
                <p className="muted">{profile.address}</p>
              </div>
            </Reveal>
            <Reveal className="info">
              <span className="icon-box icon-box--sm">
                <Icon name="call" />
              </span>
              <div>
                <h3>Call Me</h3>
                <a className="muted" href={profile.phoneHref}>
                  {profile.phone}
                </a>
              </div>
            </Reveal>
            <Reveal className="info">
              <span className="icon-box icon-box--sm">
                <Icon name="mail" />
              </span>
              <div>
                <h3>Email Me</h3>
                <a className="muted" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <form className="form" onSubmit={onSubmit}>
              <input name="name" placeholder="Your Name" aria-label="Your Name" required />
              <input name="email" type="email" placeholder="Your Email" aria-label="Your Email" required />
              <input className="form__full" name="subject" placeholder="Subject" aria-label="Subject" required />
              <textarea
                className="form__full"
                name="message"
                rows={6}
                placeholder="Message"
                aria-label="Message"
                required
              />
              <div className="form__full form__actions">
                <button className="btn btn--accent" type="submit">
                  Send Message
                </button>
                <p className="muted">This opens your email app with the message ready to send.</p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
