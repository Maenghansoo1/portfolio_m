// GitHub Pages(프로젝트 페이지)에서는 /저장소이름/ 하위에서 서빙되므로
// public 폴더 경로 앞에 basePath를 붙여준다. 로컬/루트 도메인에서는 빈 문자열.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  return `${basePath}${path}`;
}

// 배포된 사이트의 전체 주소 (메타데이터, OG 이미지, sitemap 등에 사용)
export const siteUrl = "https://maenghansoo1.github.io/portfolio_m";
