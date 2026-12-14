import { profile, type ContactChannel } from "@/content/site";
import { SocialIcon } from "@/components/ui/SocialIcon";

const channelNames: Record<ContactChannel["label"], string> = {
  PDF: "PDF",
  GitHub: "GitHub",
  LinkedIn: "LinkedIn",
  Email: "이메일",
  Phone: "연락처",
};

const channelValues: Record<ContactChannel["label"], string> = {
  PDF: "포트폴리오 다운로드",
  GitHub: "github.com/Maenghansoo1",
  LinkedIn: "LinkedIn 프로필",
  Email: "aodtn929@gmail.com",
  Phone: "010-4575-8591",
};

export function ContactExperience() {
  return (
    <ul className="contact-socials" aria-label="연락 채널">
      {profile.contactChannels.map((channel) => {
        const name = channelNames[channel.label];
        const value = channelValues[channel.label];
        const body = (
          <>
            <span className="contact-social-icon"><SocialIcon label={channel.label} /></span>
            <span className="contact-social-text">
              <small>{name}</small>
              <strong>{value}</strong>
            </span>
          </>
        );
        return (
          <li key={channel.label}>
            {channel.status === "available" && channel.href ? (
              <a
                className="contact-social"
                href={channel.href}
                aria-label={`${name} · ${value}`.replace("·", "/")}
                {...(channel.label === "GitHub" || channel.label === "LinkedIn"
                  ? { target: "_blank", rel: "noreferrer noopener" }
                  : channel.label === "PDF"
                    ? { download: "Maeng_Hansu_Cloud_Portfolio.pdf" }
                    : {})}
              >
                {body}
              </a>
            ) : (
              <span className="contact-social is-pending" aria-disabled="true" aria-label={`${name} 준비 중`}>
                {body}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
