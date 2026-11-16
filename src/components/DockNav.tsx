"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  {
    href: "/",
    label: "Home",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    href: "/resume/",
    label: "Resume",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M7 3.8h7.2L19 8.6V20.2a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.8a1 1 0 0 1 1-1Z"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path d="M14 3.8V8.6h4.8M8.5 12h7M8.5 15.5h7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    href: "/works/",
    label: "Works",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 8.5h16v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-10Z"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path d="M9 8.5V6.8a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.7" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    href: "/contact/",
    label: "Contact",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v9A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5v-9Z"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path d="m5 8 7 5 7-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

function normalize(path: string) {
  if (path.length > 1 && path.endsWith("/")) return path;
  if (path === "/") return path;
  return `${path}/`;
}

export function DockNav() {
  const pathname = usePathname();
  const current = normalize(pathname || "/");

  return (
    <nav className="dock" aria-label="Primary">
      {items.map((item) => {
        const active = current === item.href;
        return (
          <Link key={item.href} href={item.href} aria-label={item.label} aria-current={active ? "page" : undefined}>
            {item.icon}
          </Link>
        );
      })}
    </nav>
  );
}
