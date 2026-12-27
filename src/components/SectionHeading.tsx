import { Reveal } from "@/components/Reveal";

export function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <Reveal className="section-heading">
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </Reveal>
  );
}
