import { DockNav } from "@/components/DockNav";
import { SiteHeader } from "@/components/SiteHeader";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-shell">
      <div className="page-frame">
        <SiteHeader />
        {children}
      </div>
      <DockNav />
    </div>
  );
}
