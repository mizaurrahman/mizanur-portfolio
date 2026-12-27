"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { SocialLinks } from "@/components/SocialLinks";
import { profile } from "@/lib/data/profile";

function useTyped(text: string) {
  const [length, setLength] = useState(text.length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const done = !deleting && length === text.length;
    const empty = deleting && length === 0;
    const delay = done ? 2400 : empty ? 400 : deleting ? 45 : 110;
    const timer = window.setTimeout(() => {
      if (done) setDeleting(true);
      else if (empty) setDeleting(false);
      else setLength((value) => value + (deleting ? -1 : 1));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [text, length, deleting]);

  return text.slice(0, length);
}

export function Hero() {
  const typed = useTyped(profile.shortName);

  return (
    <section id="hero" className="hero">
      <Image
        className="hero__bg"
        src={profile.heroImage}
        alt=""
        fill
        preload
        sizes="100vw"
      />
      <div className="container hero__content">
        <h1>
          <span className="sr-only">Hi, I&apos;m {profile.shortName}</span>
          <span aria-hidden="true">
            Hi, I&apos;m{" "}
            <span className="hero__name">
              <span className="hero__name-ghost">{profile.shortName}</span>
              <span className="hero__typed">{typed}</span>
            </span>
          </span>
        </h1>
        <ul className="hero__roles">
          {profile.roles.map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>
        <SocialLinks className="social--center" />
      </div>
    </section>
  );
}
