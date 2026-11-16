import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import { profile } from "@/lib/data/profile";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/">
        {profile.brand.replace(".", "")}
        <span>.</span>
      </Link>
      <ThemeToggle />
    </header>
  );
}
