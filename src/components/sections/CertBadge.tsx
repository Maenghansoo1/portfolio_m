import type { CertTile } from "@/content/site";

// 자격증 배지. AWS는 육각형 안에 시험 코드, 국가공인 자격증은 분야 아이콘을 그린다.
// 공식 배지 이미지가 아니라 사이트 색에 맞춘 자체 그림이다.
const HEX = "M32 2.5 58 17.5v29L32 61.5 6 46.5v-29z";

function AwsBadge({ code, tone }: { code: string; tone: CertTile["tone"] }) {
  const associate = tone === "associate";
  return (
    <svg className={`cert-badge cert-badge--${tone}`} viewBox="0 0 64 64" role="img" aria-label={`AWS ${code}`}>
      <path d={HEX} className="cert-badge-shape" />
      <path d="M32 7.5 53.5 20v24L32 56.5 10.5 44V20z" className="cert-badge-inner" />
      <text x="32" y="25.5" textAnchor="middle" className="cert-badge-brand">aws</text>
      <path d="M22.5 28.2q9.5 3.6 19 0" className="cert-badge-smile" />
      <text x="32" y="43" textAnchor="middle" className="cert-badge-code">{code}</text>
      {associate ? <path d="M26 48.5h12" className="cert-badge-rule" /> : null}
    </svg>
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

export function CertBadge({ tile }: { tile: CertTile }) {
  if (tile.code) return <AwsBadge code={tile.code} tone={tile.tone} />;
  if (tile.icon) return <IconBadge icon={tile.icon} label={tile.name} />;
  return null;
}
