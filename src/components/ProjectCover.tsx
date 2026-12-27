import { Icon } from "@/components/Icon";

export function ProjectCover({ name, category, stack }: { name: string; category: string; stack: string[] }) {
  return (
    <div className="cover">
      <div className="cover__bar" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <span className="cover__mark" aria-hidden="true">
        {name
          .split(" ")
          .slice(0, 2)
          .map((word) => word[0])
          .join("")}
      </span>
      <div className="cover__body">
        <span className="cover__category">
          <Icon name="code" size={16} /> {category}
        </span>
        <strong>{name}</strong>
        <span className="cover__stack">{stack.slice(0, 4).join(" · ")}</span>
      </div>
    </div>
  );
}
