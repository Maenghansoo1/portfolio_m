import type { CertTile } from "@/content/site";
import { asset } from "@/lib/asset";

// 자격증 배지. AWS는 공식 배지 이미지(aws.amazon.com/certification), 국가공인 자격증은 주관 기관 공식 로고(각 기관 홈페이지). 모두 public/certs.
function AwsBadge({ code, name, tone }: { code: string; name: string; tone: CertTile["tone"] }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={`cert-badge cert-badge--img cert-badge--${tone}`} src={asset(`/certs/aws-${code.toLowerCase()}.png`)} alt={`AWS Certified ${name} 배지`} width={167} height={192} loading="lazy" />
  );
}

function IconBadge({ icon, label }: { icon: NonNullable<CertTile["icon"]>; label: string }) {
  return (
    <svg className="cert-badge cert-badge--national" viewBox="0 0 64 64" role="img" aria-label={label}>
      <rect x="4" y="4" width="56" height="56" rx="14" className="cert-badge-shape" />
      <g className="cert-badge-icon">
        {icon === "network" ? (
          <>
            <circle cx="32" cy="19" r="5" />
            <circle cx="18" cy="43" r="5" />
            <circle cx="46" cy="43" r="5" />
            <path d="M29.5 23.4 20.5 38.6M34.5 23.4l9 15.2M23 43h18" />
          </>
        ) : icon === "linux" ? (
          <>
            <rect x="14" y="16" width="36" height="32" rx="4" />
            <path d="m21 27 6 5-6 5M31 38h11" />
          </>
        ) : (
          <>
            <rect x="15" y="15" width="34" height="34" rx="3" />
            <path d="M15 26h34M15 37h34M27 15v34M38 15v34" />
          </>
        )}
      </g>
    </svg>
  );
}

const ISSUER_LOGO = {
  icqa: { w: 94, h: 33, alt: "한국정보통신자격협회(ICQA) 로고" },
  kait: { w: 140, h: 138, alt: "한국정보통신진흥협회(KAIT) 로고" },
  kcci: { w: 48, h: 35, alt: "대한상공회의소 로고" },
} as const;

function IssuerBadge({ logo }: { logo: NonNullable<CertTile["logo"]> }) {
  const meta = ISSUER_LOGO[logo];
  return (
    <span className="cert-badge cert-badge--issuer">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(`/certs/issuer-${logo}.png`)} alt={meta.alt} width={meta.w} height={meta.h} loading="lazy" />
    </span>
  );
}

export function CertBadge({ tile }: { tile: CertTile }) {
  if (tile.code) return <AwsBadge code={tile.code} name={tile.name} tone={tile.tone} />;
  if (tile.logo) return <IssuerBadge logo={tile.logo} />;
  if (tile.icon) return <IconBadge icon={tile.icon} label={tile.name} />;
  return null;
}
