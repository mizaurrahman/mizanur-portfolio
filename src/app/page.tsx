import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Resume } from "@/components/sections/Resume";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Resume />
      <Projects />
      <Contact />
    </main>
  );
}
