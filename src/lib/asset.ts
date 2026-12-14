// GitHub Pages(프로젝트 페이지)에서는 /저장소이름/ 하위에서 서빙되므로
// public 폴더 경로 앞에 basePath를 붙여준다. 로컬/루트 도메인에서는 빈 문자열.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  return `${basePath}${path}`;
}
