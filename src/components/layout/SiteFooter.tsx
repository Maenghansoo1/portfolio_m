import { profile } from "@/content/site";
import { KoreaClock, KoreaYear } from "@/components/layout/KoreaClock";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <span>© <KoreaYear /> {profile.handle}</span>
      <KoreaClock />
    </footer>
  );
}

