import Link from "next/link";
import { SocialLinks } from "@/components/SocialLinks";
import { navItems } from "@/lib/data/nav";
import { profile } from "@/lib/data/profile";
import { projects } from "@/lib/data/projects";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Link href="/" className="brand">
            {profile.brand}
          </Link>
          <p>{profile.summary}</p>
          <SocialLinks />
        </div>
        <div>
          <h3>Useful Links</h3>
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`/#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Featured Work</h3>
          <ul>
            {projects.map((project) => (
              <li key={project.slug}>
                <Link href={`/works/${project.slug}/`}>{project.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Contact</h3>
          <p>{profile.location}</p>
          <p>
            <a href={profile.phoneHref}>{profile.phone}</a>
          </p>
          <p>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>
      </div>
      <div className="footer__bottom">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </div>
    </footer>
  );
}
