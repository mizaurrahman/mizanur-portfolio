"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { SocialLinks } from "@/components/SocialLinks";
import { profile } from "@/lib/data/profile";

function useTyped(words: string[]) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(words[0].length);
  const [deleting, setDeleting] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const word = words[index];
    const done = !deleting && length === word.length;
    const empty = deleting && length === 0;
    const delay = done ? 1600 : empty ? 300 : deleting ? 40 : 80;
    const timer = window.setTimeout(() => {
      if (done) setDeleting(true);
      else if (empty) {
        setDeleting(false);
        setIndex((value) => (value + 1) % words.length);
      } else setLength((value) => value + (deleting ? -1 : 1));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [words, index, length, deleting]);

  return words[index].slice(0, length);
}

export function Hero() {
  const typed = useTyped(profile.roles);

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
        <h1>Hi, I&apos;m {profile.shortName}</h1>
        <p className="hero__role">
          <span className="sr-only">I&apos;m a {profile.roles.join(", ")}</span>
          <span aria-hidden="true">
            I&apos;m {/^[AEIOU]/.test(typed) ? "an" : "a"} <span className="hero__typed">{typed}</span>
          </span>
        </p>
        <SocialLinks className="social--center" />
      </div>
    </section>
  );
}
