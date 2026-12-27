"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { navItems } from "@/lib/data/nav";
import { profile } from "@/lib/data/profile";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      if (!isHome) return;
      const marker = window.scrollY + 160;
      let current = navItems[0].id;
      for (const item of navItems) {
        const section = document.getElementById(item.id);
        if (section && section.offsetTop <= marker) current = item.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = "contact";
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const current = isHome
    ? active
    : pathname.startsWith("/services")
      ? "services"
      : pathname.startsWith("/works")
        ? "portfolio"
        : "";

  return (
    <header className={`header ${scrolled || !isHome || open ? "header--solid" : ""}`}>
      <div className="container header__inner">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          {profile.brand}
        </Link>

        <nav id="site-nav" className={`nav ${open ? "nav--open" : ""}`} aria-label="Main">
          {navItems.map((item) => {
            const props = {
              className: current === item.id ? "is-active" : undefined,
              "aria-current": current === item.id ? ("location" as const) : undefined,
              onClick: () => setOpen(false),
            };
            return isHome ? (
              <a key={item.id} href={`#${item.id}`} {...props}>
                {item.label}
              </a>
            ) : (
              <Link key={item.id} href={`/#${item.id}`} {...props}>
                {item.label}
              </Link>
            );
          })}
          <a className="btn btn--accent btn--pill nav__cta" href={profile.cv} download>
            Download CV
          </a>
        </nav>

        <button
          type="button"
          className="nav-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name={open ? "close" : "menu"} size={24} />
        </button>
      </div>
    </header>
  );
}
