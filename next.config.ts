import type { NextConfig } from "next";

// GitHub Pages 배포용 정적 export 설정.
// 프로젝트 페이지(https://아이디.github.io/저장소이름/)는 NEXT_PUBLIC_BASE_PATH=/저장소이름 으로 빌드한다.
// (GitHub Actions 워크플로에서 자동으로 넣어준다. 로컬 빌드는 빈 값)
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  // headers(), cacheComponents, partialPrefetching 은 정적 export에서 지원되지 않아 제거함
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
