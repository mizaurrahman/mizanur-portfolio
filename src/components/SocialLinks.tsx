import { Icon } from "@/components/Icon";
import { profile } from "@/lib/data/profile";

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`social ${className}`.trim()}>
      <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <Icon name="github" size={18} />
      </a>
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
        <Icon name="linkedin" size={18} />
      </a>
    </div>
  );
}
