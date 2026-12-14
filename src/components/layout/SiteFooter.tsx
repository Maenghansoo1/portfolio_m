import { profile } from "@/content/site";
import { VietnamClock, VietnamYear } from "@/components/layout/VietnamClock";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <span>© <VietnamYear /> {profile.handle}</span>
      <VietnamClock />
    </footer>
  );
}

