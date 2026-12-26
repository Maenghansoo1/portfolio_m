import { asset } from "@/lib/asset";

export type Availability = "available" | "unavailable" | "empty" | "error";

export type ContactChannel = {
  label: "PDF" | "Email" | "GitHub" | "LinkedIn" | "Phone";
  href?: string;
  status: "available" | "pending";
};

export type Portrait = {
  src: string;
  alt: string;
  objectPosition: string;
  mobileObjectPosition: string;
};

export type SourceRepository = {
  label: string;
  mobileLabel: string;
  href: string;
};

export type Profile = {
  fullName: string;
  displayName: string;
  role: string;
  handle: string;
  availabilityStatus?: string;
  eyebrow: string;
  statement: readonly string[];
  heroIntro: string;
  shortBio: string;
  principle: string;
  facts: readonly { label: string; value: string }[];
  portrait: Portrait;
  contactChannels: readonly ContactChannel[];
};

export type CaseFigure = { src: string; alt: string; caption?: string; width: number; height: number };

export type CaseItem = { head?: string; body: string; points?: readonly string[]; figure?: CaseFigure };

export type CaseSection = {
  title: string;
  intro?: string;
  items?: readonly CaseItem[];
  note?: string;
  figure?: CaseFigure;
};

export type Project = {
  id: string;
  title: string;
  summary: string;
  role: string;
  stack: readonly string[];
  status: "In progress" | "Completed";
  period: string;
  team: string;
  caseStudy?: readonly CaseSection[];
  image?: string;
  // 앱 화면 2장: 기울어진 폰 목업으로 보여 준다. 있으면 image보다 우선한다.
  screens?: readonly [string, string];
  // 웹 화면 1장: 브라우저 창 목업으로 보여 준다.
  webScreen?: string;
  brandColor?: string;
  links: readonly { label: string; href: string }[];
};

export type Skill = {
  id: string;
  name: string;
  group: "software" | "engineering" | "devops" | "cloud";
  icon: string;
  context: string;
  position: { x: number; y: number };
  accent: "gold" | "cyan" | "violet" | "orange";
};

export type CertTile = { name: string; meta: string; note?: string; tone: "associate" | "foundational" | "national"; code?: string; icon?: "network" | "linux" | "sheet"; logo?: "icqa" | "kait" | "kcci" };

export type Credential = {
  logo?: string;
  tile?: CertTile;
  id: string;
  kind: "certificate" | "language" | "academic" | "education" | "activity";
  bullets?: readonly string[];
  title: string;
  issuer?: string;
  period: string;
  detail?: string;
  href?: string;
  image?: { src: string; alt: string };
  docs?: readonly { label: string; href: string }[];
};

export type Resume = {
  label: string;
  href: string;
  fileName: string;
  updated: string;
  sourceHref: string;
  preview: { src: string; alt: string; width: number; height: number };
};

export type NavigationItem = {
  label: string;
  href: `#${string}`;
  matchSectionIds: readonly string[];
  parentMenu?: "more";
};

export type IntegrationState<T> =
  | { status: "available"; data: T }
  | { status: Exclude<Availability, "available">; message: string };

export const profile: Profile = {
  fullName: "맹한수",
  displayName: "맹한수",
  role: "AWS Cloud Engineer",
  handle: "dev_maeng",
  eyebrow: "$ whoami — 맹한수",
  statement: ["HANSOO", "MAENG"],
  heroIntro: "AWS Cloud Engineer\nInfra & Backend",
  shortBio:
    "HA'WE의 배포와 인프라를 맡아, 로컬 서비스를 AWS와 Docker로 옮겨 운영합니다.\nDB와 저장소는 밖에 열지 않고, 장애는 수치로 확인합니다.",
  principle: "열지 않고 연결하는 인프라를 만듭니다.",
  facts: [
    { label: "관심 분야", value: "보안과 비용을 함께 고려하는 클라우드 인프라 구성" },
    { label: "핵심 기술", value: "AWS (EC2, RDS, S3, IAM), Docker, Spring Boot, MySQL" },
    { label: "성장 기록", value: "AWS 자격증 7개 취득, 네트워크관리사 2급 취득, 리눅스마스터 2급 1차 합격" },
    { label: "활동", value: "글로벌 챌린지 (미국), NXT Cloud AWS AI Practitioner 교육 수료" },
  ],
  portrait: {
    src: asset("/images/profile-placeholder.svg"),
    alt: "맹한수 프로필 사진 (추후 교체 예정)",
    objectPosition: "50% 50%",
    mobileObjectPosition: "50% 50%",
  },
  contactChannels: [
    { label: "GitHub", href: "https://github.com/Maenghansoo1", status: "available" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/%ED%95%9C%EC%88%98-%EB%A7%B9-928b93443/", status: "available" },
    { label: "Email", href: "mailto:aodtn929@gmail.com", status: "available" },
    { label: "Phone", href: "tel:010-4575-8591", status: "available" },
  ],
};

export const resume: Resume = {
  label: "PDF 다운로드",
  href: asset("/cv/Maeng_Hansu_Cloud_Portfolio.pdf"),
  fileName: "Maeng_Hansu_Cloud_Portfolio.pdf",
  updated: "2026년 12월",
  sourceHref: "https://github.com/Maenghansoo1",
  preview: {
    src: asset("/images/cv-preview.png"),
    alt: "맹한수 Cloud 포트폴리오 PDF",
    width: 1272,
    height: 1800,
  },
};

export const sourceRepository: SourceRepository = {
  label: "View source",
  mobileLabel: "Source on GitHub",
  href: "https://github.com/Maenghansoo1",
};

// 자격증: AWS 7개(Associate 5개 전 종목 + Foundational 2개), 국가공인 자격증
export const certificateGroups: readonly { id: string; title: string; items: readonly Credential[] }[] = [
  {
    id: "aws",
    title: "AWS 자격증 7개",
    items: [
      { id: "aws-saa", kind: "certificate", tile: { name: "Solutions Architect", code: "SAA", meta: "SAA 2026.08", tone: "associate" }, title: "Solutions Architect (SAA)", issuer: "AWS Associate", period: "2026.08" },
      { id: "aws-soa", kind: "certificate", tile: { name: "CloudOps Engineer", code: "SOA", meta: "SOA 2026.09", note: "구 SysOps Administrator", tone: "associate" }, title: "CloudOps Engineer (SOA)", issuer: "AWS Associate", period: "2026.09", detail: "구 SysOps Administrator" },
      { id: "aws-dva", kind: "certificate", tile: { name: "Developer", code: "DVA", meta: "DVA 2026.09", tone: "associate" }, title: "Developer (DVA)", issuer: "AWS Associate", period: "2026.09" },
      { id: "aws-dea", kind: "certificate", tile: { name: "Data Engineer", code: "DEA", meta: "DEA 2026.09", tone: "associate" }, title: "Data Engineer (DEA)", issuer: "AWS Associate", period: "2026.09" },
      { id: "aws-mla", kind: "certificate", tile: { name: "Machine Learning Engineer", code: "MLA", meta: "MLA 2026.10", tone: "associate" }, title: "Machine Learning Engineer (MLA)", issuer: "AWS Associate", period: "2026.10" },
      { id: "aws-clf", kind: "certificate", tile: { name: "Cloud Practitioner", code: "CLF", meta: "CLF 2026.11", tone: "foundational" }, title: "Cloud Practitioner (CLF)", issuer: "AWS Foundational", period: "2026.11" },
      { id: "aws-aif", kind: "certificate", tile: { name: "AI Practitioner", code: "AIF", meta: "AIF 2026.06", tone: "foundational" }, title: "AI Practitioner (AIF)", issuer: "AWS Foundational", period: "2026.06" },
    ],
  },
  {
    id: "national",
    title: "국가공인 자격증",
    items: [
      { id: "network-2", kind: "certificate", tile: { icon: "network", logo: "icqa", name: "네트워크관리사 2급", meta: "2026.12", note: "국가공인 민간자격", tone: "national" }, title: "네트워크관리사 2급", issuer: "한국정보통신자격협회", period: "2026.12", detail: "국가공인 민간자격" },
      { id: "linux-master-2", kind: "certificate", tile: { icon: "linux", logo: "kait", name: "리눅스마스터 2급", meta: "1차 합격 2026.11", note: "국가공인 민간자격", tone: "national" }, title: "리눅스마스터 2급 (1차 합격)", issuer: "한국정보통신진흥협회", period: "2026.11", detail: "국가공인 민간자격" },
      { id: "comp-2", kind: "certificate", tile: { icon: "sheet", logo: "kcci", name: "컴퓨터활용능력 2급", meta: "2026.12", note: "국가기술자격", tone: "national" }, title: "컴퓨터활용능력 2급", issuer: "대한상공회의소", period: "2026.12", detail: "국가기술자격" },
    ],
  },
];

// 교육: 학력과 수료 과정
export const educations: readonly Credential[] = [
  {
    id: "nxt-aif",
    kind: "education",
    title: "NXT Cloud AWS AI Practitioner 교육 수료",
    period: "2026.06",
    bullets: [
      "AWS AI, 머신러닝 서비스 기초 과정(AIF-C01)을 수료했습니다.",
      "같은 달 AIF(2026.06), 이후 MLA(2026.10) 자격증 취득으로 이어졌습니다.",
    ],
    docs: [
      { label: "수료증 보기", href: asset("/docs/nxt-aif.jpg") },
    ],
  },
  {
    id: "aws-genai",
    kind: "education",
    title: "AWS 생성형 AI 과정 3종 수료",
    period: "2026.06",
    bullets: [
      "Essentials of Prompt Engineering",
      "Exploring Amazon Nova models using Amazon Bedrock",
      "AWS 기반의 생성형 AI 서비스 이해와 Amazon Bedrock 활용",
    ],
    docs: [
      { label: "수료증 보기", href: asset("/docs/aws-genai.pdf") },
    ],
  },
];

// 활동: 동아리, 대외/교내 활동, 학술 활동
export const activities: readonly Credential[] = [
  {
    id: "club",
    kind: "activity",
    title: "신구대학교 컴퓨터소프트웨어학과 전공동아리",
    period: "2026.03 ~ 2026.12",
    bullets: [
      "동기들과 리눅스, 네트워크, AWS 스터디를 꾸려 학습 내용과 자료를 정리하고 공유했습니다.",
      "스터디에서 다진 기초가 AWS 자격증 7개와 네트워크관리사 2급 취득, 리눅스마스터 2급 1차 합격으로 이어졌습니다.",
    ],
  },
  {
    id: "global-challenge",
    kind: "activity",
    title: "글로벌 챌린지 (미국)",
    period: "2025.12.27 ~ 2026.01.10",
    bullets: [
      "여행 SNS 지도, 동선 앱 Tripic을 현지에서 점검하고 고도화했습니다.",
      "핵심 기능인 동선 공유가 해외 네트워크에서도 정상 동작하는지, 서버가 안정적으로 운영되는지 확인했습니다.",
      "Apple, Google, Intel 등 실리콘밸리 기업을 탐방했습니다.",
    ],
    docs: [
      { label: "점검 화면 보기", href: asset("/docs/global-challenge-tripic-map.jpg") },
    ],
  },
  {
    id: "expo-youth",
    kind: "activity",
    title: "2025 신구대학교 EXPO, YOUTH",
    period: "2025",
    bullets: [
      "신구대학교 EXPO에서 인생네컷 사진 프로그램 YOUTH를 개발했습니다.",
      "AWS Lambda 기반 서버리스 구조로 구현해 별도 서버 없이 운영했습니다.",
      "촬영 데이터는 Amazon S3에 저장했습니다.",
    ],
  },
  {
    id: "paper",
    kind: "academic",
    title: "2026 한국인공지능융합기술학회 추계학술대회 논문",
    period: "2026.11.20 ~ 11.21",
    bullets: [
      "세션 S6 「AI 기술혁신 챌린지」에서 「관계 맞춤형 AI 미션으로 소규모 그룹의 일상 공유와 관계 유지를 돕는 모바일 앱 개발」 논문을 작성했습니다.",
      "프로젝트 HA'WE(하위)의 설계와 구현을 다룬 논문입니다.",
      "저자: 김찬희, 이경환, 맹한수, 강우준, 안해리 (신구대학교)",
    ],
    docs: [
      { label: "논문 보기", href: asset("/docs/paper.pdf") },
    ],
  },
];

// 교육, 활동: 분류 없이 연도별로 묶어 최신순으로 보여 준다.
const byId = (id: string) => [...educations, ...activities].find((item) => item.id === id)!;

export const timelineGroups: readonly { id: string; title: string; items: readonly Credential[] }[] = [
  { id: "y2026", title: "2026 교육 / 활동", items: [byId("paper"), byId("nxt-aif"), byId("aws-genai"), byId("club")] },
  { id: "y2025", title: "2025 교육 / 활동", items: [byId("global-challenge"), byId("expo-youth")] },
];

const haweCase: readonly CaseSection[] = [
  {
    title: "개요",
    intro:
      "소규모 그룹(연인, 가족, 친구, 최대 6명)에 매일 정해진 시각마다 AI가 만든 사진, 글, 그림 미션이 열리고, 내가 먼저 답해야 그룹원의 답을 볼 수 있는 일상 공유 앱입니다. 사진 미션은 이미지 AI가 주제에 맞는지 판단해 마스코트 '별이'가 칭찬 댓글을 남깁니다.",
    figure: {
      src: asset("/images/hawe-flow.webp"),
      alt: "사진 미션 한 번이 지나가는 길: 미션 발행, 제출, 저장과 즉시 응답, Lambda 비동기 적합도 판정, 별이 댓글",
      caption: "사진 미션 한 번이 지나가는 길",
      width: 1374,
      height: 126,
    },
    items: [
      { head: "AI 미션 발행", body: "그룹마다 정한 시각에 서버 스케줄러가 미션을 엽니다. 문장은 LLM이 생성합니다." },
      { head: "상호 공개", body: "내 답을 올려야 그룹원의 답이 열립니다." },
      { head: "AI 판정", body: "사진 주제 적합도(CLIP), 기기 안 그림 맞히기(CNN)" },
      { head: "소통", body: "댓글, 스티커, 콕 찌르기, 알림" },
      { head: "구성", body: "Spring Boot 서버, Android / iOS 네이티브 앱, Python 이미지 판정 서비스" },
      { head: "클라우드 (내 담당)", body: "EC2, RDS, S3, IAM, Lambda, ECR" },
      { head: "배포 (내 담당)", body: "Docker, Docker Compose, GHCR, GitHub Actions" },
      { head: "백엔드", body: "Spring Boot, MyBatis, JWT, Flyway, MySQL" },
      { head: "AI, 앱", body: "FastAPI, ONNX, Bedrock, Kotlin, SwiftUI" },
    ],
    note: "설계와 구현은 2026 한국인공지능융합기술학회 추계학술대회 논문으로도 정리했습니다.",
  },
  {
    title: "내 역할",
    intro:
      "기능 개발은 팀원들이 맡았고, 저는 그 결과물이 실제 서버에서 안전하고 가볍게 돌아가도록 만드는 일을 맡았습니다. 커밋과 운영 기록으로 확인되는 작업만 적었습니다.",
    items: [
      {
        head: "AWS 인프라 구축 (2026.10)",
        body: "EC2 t3.small과 탄력적 IP, RDS MySQL(외부 접근 차단), 비공개 S3를 구성하고, EC2 IAM 역할로 서버에 AWS 키 없이 운영합니다.",
        points: [
          "백엔드에 S3 저장소 기능 추가: 설정 하나(STORAGE_TYPE)로 로컬 디스크 ↔ S3 전환, 사진은 1시간 presigned URL로 조회",
          "DB_URL 분리로 로컬 MariaDB ↔ 운영 MySQL을 코드 수정 없이 전환, LLM 게이트웨이(Bedrock) 연결",
        ],
      },
      {
        head: "컨테이너화, CI (2026.11, 첫 실행 12.23)",
        body: "api를 멀티 스테이지, 비루트 실행, 허용 목록 .dockerignore로 Docker 이미지화했습니다.",
        points: [
          "Compose를 로컬용(DB 포함)과 운영용(RDS 사용)으로 분리, 메모리 한도, 헬스체크, 자동 재시작, 로그 순환",
          "비공개 GHCR과 GitHub Actions: PR은 빌드 검사, main 머지 때 커밋 SHA 태그로 push. 쓰기, 읽기 토큰 분리",
        ],
      },
      {
        head: "사진 판정 Lambda 전환 (2026.11 ~ 12.23)",
        body: "상시 약 900MB를 차지하던 판정 컨테이너를 컨테이너 이미지 Lambda(VPC 밖)로 옮겼습니다.",
        points: [
          "ECR, Lambda Web Adapter 구성. 백엔드가 공개 URL 없이 AWS SDK로 직접 호출하고 사진 대신 S3 키만 넘기도록 호출 코드 작성",
          "함수 생성, 제한 시간 실측 조정(3초 → 60초), 운영 전환, vision 컨테이너 제거 → EC2 여유 메모리 355MB → 1,303MB",
        ],
      },
      {
        head: "보안, 운영 (2026.10 ~ 12)",
        body: "비밀번호 없이 로그인되는 개발용 API를 환경 변수로 켤 때만 동작하게 바꿨고(Spring Security), 유출된 LLM 키를 재발급했습니다.",
        points: ["배포 런북(구축, 배포, 롤백, 문제 해결) 작성: 저 말고 다른 팀원도 배포할 수 있게"],
      },
      { head: "초기 화면 (2026.10)", body: "Figma 시안 31개 화면을 Cordova 웹 화면으로 구현했습니다. (이후 팀이 네이티브 앱으로 대체)" },
      {
        head: "팀이 만든 부분 (제 성과로 적지 않은 것)",
        body: "API, 도메인 기능과 DB 스키마, Flyway 마이그레이션 작성, 커밋 후 비동기로 판정하는 구조, CLIP 모델과 ONNX 경량화, 기기 안 그림 인식, 얼굴 가림, Android, iOS 앱. 저는 이것들을 운영 환경에 올리고 연결하는 일을 했습니다.",
      },
    ],
  },
  {
    title: "아키텍처",
    intro:
      "메모리 2GB 서버 한 대라는 제약 안에서, 데이터는 관리형 서비스(RDS, S3)에 맡기고, 서버는 Docker로 실행하고, 가끔만 쓰이는 무거운 판정은 Lambda로 떼어 냈습니다.",
    figure: {
      src: asset("/images/hawe-architecture.webp"),
      alt: "HA'WE 인프라 아키텍처: Android, iOS 앱 → EC2 t3.small의 api 컨테이너 → RDS MySQL, S3 비공개 버킷, Lambda hawe-vision, LLM 게이트웨이, 배포 경로",
      caption: "운영 구성, 2026.12.23 기준",
      width: 1374,
      height: 908,
    },
    items: [
      { head: "입구는 하나", body: "앱은 EC2(탄력적 IP)의 HTTP 8080으로만 들어옵니다. DB, Lambda, S3는 인터넷에서 바로 닿지 않습니다." },
      { head: "EC2 t3.small (2GB)", body: "Docker Compose의 api 컨테이너(Spring Boot, 800MB 한도, 헬스체크, 재시작)가 미션 스케줄러와 판정 비동기 호출을 맡습니다. 이미지는 GHCR에서 받기만 하고 빌드하지 않습니다." },
      { head: "RDS MySQL 8.4", body: "외부 접근 차단(Public = No), 3306은 같은 보안 그룹만 허용. Flyway v10, 테이블 21개. 로컬은 MariaDB(DB_URL로 전환)." },
      { head: "Lambda hawe-vision", body: "VPC 밖 컨테이너 이미지로 CLIP(ONNX) 사진 주제 적합도를 판정합니다. 3,008MB, 제한 60초. 이미지는 ECR, 로그는 CloudWatch." },
      { head: "S3 비공개 버킷", body: "사진, 그림 원본. 앱은 1시간 presigned URL로 S3에서 직접 받아 EC2를 거치지 않습니다. EC2와 Lambda는 IAM 역할로 접근합니다." },
      { head: "LLM 게이트웨이", body: "api → 주최 측 LiteLLM → Bedrock(Claude Haiku)로 미션 문장을 만들고, 실패하면 고정 문장으로 대체합니다." },
      { head: "데이터는 서버 밖", body: "DB는 RDS, 파일은 S3에 둬서 EC2를 교체하거나 재시작해도 데이터가 남습니다." },
      { head: "판정은 기다리지 않게", body: "제출은 저장 즉시 응답하고, 판정은 커밋 뒤 따로 돌아 콜드 스타트(24~35초)가 사용자에게 보이지 않습니다." },
    ],
  },
  {
    title: "핵심 결정과 트레이드오프",
    intro: "권한이 제한된 주최 측 계정에서, 새로 여는 입구와 서버에 두는 비밀값을 최소로 하고, 2GB 서버의 메모리는 실행에만 쓰는 것을 기준으로 삼았습니다.",
    figure: {
      src: asset("/images/hawe-security.webp"),
      alt: "외부 노출 지도: 8080 전체 허용, 22 내 IP만, 3306 같은 보안 그룹만, 그 외 차단. S3와 Lambda는 공개 주소 없음, 서버에 AWS 키 없음",
      caption: "인터넷에서 닿는 문은 8080, 22 두 개",
      width: 1374,
      height: 534,
    },
    items: [
      { head: "1) 인터넷에 여는 문은 두 개만", body: "8080(API)만 전체에 열고, 22는 내 IP만, 3306은 같은 보안 그룹끼리만 허용했습니다.", points: ["이유: 새 보안 그룹에 규칙을 추가하는 권한이 거부되어, 주최 측 그룹을 EC2와 RDS가 함께 쓰고 자기 자신을 소스로 하는 3306 규칙으로 연결했습니다. IP가 바뀌어도 유지됩니다.", "대가: 8080이 HTTP로 직접 열려 있습니다. 도메인이 없어 HTTPS는 적용하지 못했습니다."] },
      { head: "2) 사진은 S3에서 직접 받기", body: "서버는 1시간짜리 presigned URL만 내려 주고, 앱이 S3에서 사진을 직접 받습니다.", points: ["이유: 버킷을 공개하지 않으면서, 사진 트래픽이 2GB 서버를 거치지 않게 하려고.", "대가: URL은 만료 뒤 다시 발급받아야 하고, 업로드 코드를 저장소 방식별로 나눴습니다."] },
      { head: "3) 환경 변수 하나로 동작 전환", body: "DB_URL(MariaDB ↔ MySQL), STORAGE_TYPE(로컬 ↔ S3), HAWE_VISION_LAMBDA_FUNCTION(컨테이너 ↔ Lambda)로 같은 이미지를 환경별로 다르게 실행합니다.", points: ["이유: 계정 정책상 RDS에서 MariaDB를 쓸 수 없었고, 로컬 개발은 그대로 두고 싶었습니다. Lambda 전환도 코드 배포 없이 설정만 바꿔 했고, 되돌릴 때도 한 줄입니다."] },
      { head: "4) 개발용 API는 기본으로 꺼 두기", body: "비밀번호 없이 로그인되는 테스트 기능(/api/dev/**)을 HAWE_DEV_ENABLED=true일 때만 등록되게 바꿨습니다.", points: ["이유: 설정을 빠뜨려도 안전한 쪽(꺼짐)이 기본값이 되도록. 컨트롤러 등록과 Spring Security 허용을 함께 막았습니다."] },
      { head: "5) EC2에서는 빌드하지 않고 받기만", body: "이미지는 GitHub Actions에서 빌드해 비공개 GHCR에 올리고, EC2는 받아서 실행만 합니다.", points: ["이유: 2GB 서버에서 Maven 빌드를 돌리면 메모리가 부족합니다.", "보안: 이미지를 올리는 권한은 Actions와 PC에만 두고, EC2에는 읽기 전용 토큰만 둬서 서버가 뚫려도 이미지를 바꿀 수 없습니다."] },
      { head: "6) 이미지 품질 기준", body: "멀티 스테이지(JDK로 빌드 → JRE로 실행), 비루트 실행, 허용 목록 .dockerignore(넣을 파일만 적기).", points: ["이유: 최종 이미지에서 빌드 도구와 소스를 빼고, .env 같은 비밀 파일이 실수로 들어가는 길을 막기 위해서."] },
      { head: "7) 미션 발행은 EC2에 남기기", body: "AI 미션 발행은 api 안의 스케줄러가 계속 맡습니다.", points: ["이유: 발행은 RDS가 필요해 Lambda로 빼려면 VPC 안에 넣어야 하고, 그러면 LLM으로 나가는 NAT 비용이 생깁니다. 그룹마다 발행 시각이 달라 고정 시각 스케줄 하나로 대체하기도 어렵습니다."] },
      { head: "8) 사진 판정은 VPC 밖 Lambda로", body: "판정은 사진이 올라올 때만 필요한데, 컨테이너는 상시 약 900MB를 차지했습니다. 한도대로 나누면(api 800MB + vision 1GB) OS, Docker 몫은 약 85MB였습니다.", points: ["결정: 모델이 커서 zip 방식(250MB 제한) 대신 ECR 컨테이너 이미지(최대 10GB)를 쓰고, 기존 FastAPI 코드는 Lambda Web Adapter로 그대로 재사용했습니다.", "대가: VPC 밖이라 RDS에 닿지 않습니다 → S3 키만 받아 점수만 돌려주는 구조로 제한. 대신 NAT 게이트웨이가 필요 없습니다."] },
      { head: "9) 공개 URL 없이 SDK로만 호출", body: "Function URL을 만들지 않고, 백엔드가 EC2 IAM 역할로 Invoke합니다.", points: ["이유: URL을 만들면 주소만 알면 누구나 부를 수 있는 입구가 하나 더 생깁니다.", "대가: 호출 요청은 6MB 제한이 있어 사진 대신 S3 위치를 보내고 Lambda가 직접 읽습니다. SDK 이벤트가 HTTP가 아니라서 어댑터 설정이 필요했습니다(트러블슈팅 ④)."] },
    ],
  },
  {
    title: "트러블슈팅",
    intro: "원인은 추측하지 않고 로그, 프로세스, 수치로 좁혔고, 해결 뒤에는 같은 조건에서 다시 재서 확인했습니다.",
    items: [
      {
        head: "① 컨테이너로 바꾼 뒤 재부팅하자 API가 15초마다 끊김",
        figure: {
          src: asset("/images/hawe-trouble-systemd.webp"),
          alt: "원인 구조: 재부팅 때 옛 hawe.service가 8080을 두고 api 컨테이너와 충돌해 15초마다 재시작, 해제 후 부하와 메모리 변화",
          caption: "해제 전후 부하 2.14 → 0.82, 여유 메모리 416MB → 797MB",
          width: 1600,
          height: 768,
        },
        body: "",
        points: [
          "원인: jar 시절 등록한 systemd 서비스가 부팅 때 같이 켜져 8080을 두고 컨테이너와 충돌했고, Restart=on-failure 설정 때문에 재시작을 반복했습니다.",
          "조치: 프로세스 부모와 cgroup을 따라가 서비스를 특정하고 systemctl disable --now로 해제했습니다. 파일은 롤백용으로 보존하고, 런북에 점검 절차를 추가했습니다.",
          "검증: 재부팅 직후 부하 2.14 → 0.82(uptime 1분 평균), 여유 메모리 416MB → 797MB(free -m)",
          "배운 점: 배포 방식을 바꾸면 이전 방식의 자동 실행 설정까지 정리해야 합니다.",
        ],
      },
      {
        head: "② Lambda가 ECR 이미지를 가져오지 못함 (권한이 막힌 계정)",
        figure: {
          src: asset("/images/hawe-trouble-ecr.webp"),
          alt: "Lambda가 ECR 이미지를 못 가져온 문제의 원인과 해결 흐름, 요청한 최소 권한 저장소 정책",
          caption: "대상은 Lambda 서비스, 동작은 읽기 2개, 범위는 우리 계정 함수만",
          width: 1600,
          height: 883,
        },
        body: "함수 생성 때 \"Lambda does not have permission to access the ECR image\" 오류가 났습니다.",
        points: [
          "원인: ECR 저장소 정책에 Lambda 서비스 허용이 없었습니다. 콘솔 사용자는 ECR이 명시적으로 거부되어 있었고, EC2 역할도 정책 변경이 AccessDenied였습니다.",
          "조치: 이미지 읽기 동작 2개(BatchGetImage, GetDownloadUrlForLayer)만, aws:sourceArn으로 우리 계정 함수만 허용하는 최소 권한 정책을 직접 작성해 주최 측에 요청했습니다.",
          "검증: 11월 30일 승인 → 함수 생성 성공. 역할 생성도 막혀 있어 기존 역할을 지정해 우회했고, 콘솔 조회도 막혀 있어 함수 설정 변경과 확인은 EC2 역할의 CLI로 진행했습니다.",
        ],
      },
      {
        head: "③ Lambda 첫 호출이 계속 시간 초과",
        body: "직접 호출 시험에서 기본 제한 3초를 넘겼고, 30초로 늘려도 첫 호출은 실패했습니다.",
        points: [
          "원인: 모델(CLIP)을 새로 불러오는 콜드 스타트가 24~35초였습니다. 이후 호출은 1초 미만입니다.",
          "조치: 실행 로그(REPORT)로 콜드, 웜 시간을 나눠 잰 뒤 제한을 60초로 정하고, 백엔드 읽기 제한도 60초로 맞췄습니다. 시험할 때는 CLI 읽기 제한을 120초로 늘리고 결과 파일을 매번 지운 뒤 호출했습니다.",
          "검증: 콜드 24.0초, 34.9초 성공, 웜 0.24~0.40초. 판정은 비동기라 사용자 대기는 없습니다.",
        ],
      },
      {
        head: "④ SDK로 호출하면 FastAPI에 요청이 전달되지 않음",
        body: "HTTP로는 되던 판정이 백엔드의 SDK 호출로는 응답하지 않았습니다.",
        points: [
          "원인: SDK Invoke는 HTTP 요청이 아니라 JSON 이벤트라서, Web Adapter가 이를 FastAPI 경로로 넘기지 못했습니다.",
          "조치: AWS_LWA_PASS_THROUGH_PATH=/events로 이벤트를 받는 경로를 연결했습니다.",
          "검증: 로컬에서 읽기 전용 파일 시스템, 비루트, moto(S3 흉내)로 Lambda 환경을 재현해 3가지 호출 방식의 점수가 일치하는지 확인했습니다.",
        ],
      },
      {
        head: "⑤ 실제 휴대폰에서 서버에 접속하지 못함 (원인 세 개가 겹침)",
        body: "adb shell로 폰에서 직접 ping, nc를 실행해 PC에서는 되고 폰에서는 안 되는 구간을 하나씩 좁혔습니다.",
        points: [
          "앱 주소: 기본 주소가 에뮬레이터 전용(10.0.2.2) → 빌드할 때 서버 주소 주입(-PhaweApiBaseUrl)",
          "학교 Wi-Fi: 같은 Wi-Fi 기기끼리 통신 차단(AP 격리) → adb reverse로 USB를 통해 연결",
          "보안 그룹: 8080 소스가 '내 IP'라 폰은 거부 → 8080은 전체 허용, 대신 22를 내 IP로 제한",
        ],
      },
      {
        head: "⑥ 운영에서만 AI 미션이 예비 문장으로 나옴 (HTTP 401)",
        body: "로컬은 AI 문장인데, EC2는 계속 AI_FALLBACK이었습니다.",
        points: [
          "원인: 서버 로그에서 401을 확인했습니다. 키를 화면에 출력하지 않고 길이만 비교(정상 25자, EC2 14자)해 .env에 예시 값이 들어 있는 것을 찾았습니다.",
          "조치: 키를 다시 입력하고 게이트웨이 주소의 https:// 중복 오타를 고쳤습니다. 저장소에 올라갔던 키는 재발급 후 폐기했습니다.",
          "검증: generation_source = AI로 바뀌었습니다. 원칙: 실제 값은 .env, 예시 파일은 빈 값.",
        ],
      },
      {
        head: "⑦ 예방 점검: 컨테이너가 IAM 역할을 못 받을 위험",
        body: "IMDS 응답 홉 제한이 1이면 컨테이너 안에서는 역할 자격 증명을 받지 못해 S3, Lambda 호출이 실패합니다.",
        points: ["장애가 나기 전에 컨테이너 안에서 IMDS 토큰을 요청해 200 응답을 확인했고, 런북에 확인 명령을 추가해 EC2를 새로 만들 때도 점검하도록 했습니다."],
      },
      {
        head: "권한이 막힌 계정에서 쓴 우회 방법",
        body: "",
        points: [
          "RDS에서 MariaDB 생성 불가 → DB_URL 분리로 운영만 MySQL",
          "보안 그룹 규칙 추가 거부 → 공용 보안 그룹의 자기 참조 규칙",
          "IAM 역할 생성 거부 → 기존 역할을 Lambda 실행 역할로 지정",
          "콘솔에서 Lambda 설정 조회 거부 → EC2 역할의 CLI로 설정 변경, 확인",
          "ECR 정책 변경 거부 → 최소 권한 정책을 작성해 승인 요청",
        ],
      },
    ],
  },
  {
    title: "성능",
    intro: "설계를 바꿀 때마다 메모리와 응답 시간을 직접 재서 판단했습니다. 모든 수치는 운영 EC2와 Lambda 실행 로그에서 잰 실측값입니다.",
    figure: {
      src: asset("/images/hawe-memory.webp"),
      alt: "Lambda 전환 전후 EC2 메모리, 사진 판정 1회 처리 시간, vision 컨테이너 메모리 한도 재조정, Lambda 설정 결정",
      caption: "측정: free -m, docker stats, cgroup memory.stat, Lambda 실행 로그(REPORT)",
      width: 1374,
      height: 1070,
    },
    items: [
      { head: "EC2 여유 메모리 (Lambda 전환 전후)", body: "355MB → 1,303MB, 사용 1,399MB → 467MB, 스왑 20MB → 0", points: ["측정: free -m, 전환 직전, 직후 같은 조건. 컨테이너는 api 290 + vision 899MB → api 261MB만(docker stats)"] },
      { head: "사진 판정 시간", body: "Lambda 웜 0.24~0.40초(중간 0.33초), 콜드 24.0초, 34.9초", points: ["컨테이너 시절은 요청당 0.14초(1600x1200 JPEG 5회 평균). 웜은 약간 느리지만 판정이 비동기라 사용자 대기 시간에는 영향이 없습니다."] },
      { head: "vision 메모리 한도 재조정 (전환 전)", body: "한도 750MB에 모델 로딩만으로 550~720MB 사용 → 한도 1GB, 실사용(anon) 880~910MB, 판정 5회 OOM 0회", points: ["측정: docker stats, cgroup memory.stat(anon과 캐시 분리)"] },
      { head: "Lambda 설정", body: "메모리 3,008MB 설정, 최대 사용 약 1.49GB. 제한 시간 3초 → 30초 → 60초" },
      { head: "정상 동작 확인", body: "앱에서 사진 제출 → 별이 댓글 \"주제를 잘 담았어요\" 확인" },
    ],
    note: "하지 않은 것: 동시 접속 부하 테스트(k6 등)는 하지 않아 t3.small이 몇 명까지 버티는지는 아직 모릅니다. 비용은 청구 자료가 없어 금액으로 적지 않았고, 측정 횟수가 적어(웜 3회, 콜드 2회) 평균이 아니라 관측 범위로 적었습니다.",
  },
  {
    title: "데이터베이스",
    intro: "스키마와 마이그레이션 파일은 백엔드 팀원이 작성했고, 저는 운영 DB를 만들고, 안전하게 연결하고, 변경이 자동 반영되게 했습니다.",
    figure: {
      src: asset("/images/hawe-erd.webp"),
      alt: "HA'WE 테이블 구성: 회원, 그룹, 미션, 제출과 AI 판정, 소통과 알림, 배지 6개 영역 21개 테이블과 Flyway V1~V10 마이그레이션 이력",
      caption: "Flyway v10 기준 21개 테이블, 핵심 흐름 users → groups → missions → submissions → comments, reactions",
      width: 1374,
      height: 1222,
    },
    items: [
      { head: "RDS MySQL 구축", body: "외부 접근을 차단하고, 같은 보안 그룹에서만 3306을 허용했습니다." },
      { head: "MariaDB → MySQL 대응", body: "정책상 RDS에서 MariaDB를 쓸 수 없어 MySQL 드라이버를 추가하고 DB_URL로 분리했습니다." },
      { head: "호환성 확인", body: "MySQL 8 예약어 groups가 모두 백틱 처리되어 있는지 확인했습니다." },
      { head: "운영 반영", body: "2026.12.23 배포 때 서버가 시작하면서 운영 RDS에 마이그레이션 6개가 자동 적용된 것을 로그로 확인했습니다(v4 → v10)." },
      {
        head: "문제: Flyway 체크섬 불일치",
        body: "배포 후 이미 적용된 V1 파일이 수정되자, RDS와 로컬 모두 Migration checksum mismatch로 서버가 시작되지 않았습니다.",
        points: [
          "조치: 테스트 데이터뿐이라 DB를 초기화하고 다시 적용했습니다.",
          "재발 방지: 팀 규칙 \"배포된 파일은 고치지 않고 새 버전 파일을 추가\"를 정했고, 이후 V3~V10은 초기화 없이 자동 적용되었습니다.",
        ],
      },
    ],
  },
  {
    title: "배포",
    intro: "2GB 서버의 메모리를 실행에만 쓰도록, 빌드는 GitHub에서 하고 가끔만 쓰이는 판정은 서버 밖으로 옮겼습니다.",
    figure: {
      src: asset("/images/hawe-deploy.webp"),
      alt: "배포 경로: API 서버는 PR 검사, main 머지, GHCR, EC2 pull, 헬스체크 자동. 사진 판정은 PC 빌드, ECR, Lambda 갱신, 직접 호출 시험, .env 전환 수동",
      caption: "GitHub Actions 첫 실행 2026.12.23 (PR 검사, main push 모두 성공), EC2에는 읽기 전용 토큰만",
      width: 1374,
      height: 458,
    },
    items: [
      { head: "API 서버 (자동)", body: "PR은 Actions가 빌드만 검사하고, main 머지 때 이미지를 빌드해 비공개 GHCR에 커밋 SHA와 latest 태그로 올립니다. EC2에서 compose pull → up -d 후 헬스체크 UP을 확인합니다." },
      { head: "사진 판정 (수동)", body: "PC에서 Lambda용 Dockerfile을 빌드해 ECR에 SHA 태그로 올리고, EC2 CLI로 Lambda를 갱신한 뒤 직접 호출 시험으로 점수 JSON을 확인하고 .env 한 줄로 전환합니다." },
      { head: "되돌리기", body: "TAG=<이전 커밋> docker compose up -d로 이전 이미지를 실행합니다. Lambda는 .env에서 함수 이름을 지우면 기존 방식으로 돌아갑니다." },
      { head: "운영 확인", body: "헬스체크, 자동 재시작(unless-stopped), 로그 순환. docker logs, docker stats와 Lambda는 CloudWatch 로그로 확인합니다." },
    ],
  },
  {
    title: "결과와 회고",
    items: [
      {
        head: "결과",
        body: "",
        points: [
          "실행 환경: 로컬 PC → AWS(EC2, RDS, S3, Lambda)에서 운영",
          "배포: EC2에서 jar를 systemd로 실행 → Actions가 이미지 빌드 → GHCR → EC2는 받아서 실행, SHA 태그로 롤백",
          "사진 판정: EC2 컨테이너 상시 약 900MB → Lambda, 요청 때만 실행. 여유 메모리 355 → 1,303MB",
          "외부 노출: 열린 포트 2개(22는 내 IP만), 서버에 AWS 키 0개, 개발용 API 기본 꺼짐",
        ],
      },
      {
        head: "한계",
        body: "",
        points: [
          "HTTPS 없음: 도메인이 없어 HTTP 8080을 그대로 엽니다.",
          "서버 한 대: EC2가 멈추면 서비스 전체가 멈춥니다.",
          "부하 테스트 없음: 동시 접속 몇 명까지 버티는지 모릅니다.",
          "알람 없음: CloudWatch 알람이 없고, 로그는 직접 확인합니다.",
          "배포 일부 수동: EC2 교체와 Lambda 이미지 갱신은 직접 실행합니다.",
          "콜드 스타트: 첫 판정이 24~35초 걸려 별이 댓글이 늦게 달릴 수 있습니다.",
          "비밀값 관리: EC2의 .env 파일로 관리합니다.",
        ],
      },
      {
        head: "개선 계획",
        body: "",
        points: [
          "도메인 확보 → Nginx 리버스 프록시 + Let's Encrypt로 HTTPS, 8080은 내부망으로",
          "k6로 부하 테스트해 t3.small의 한계와 병목 측정",
          "CloudWatch 알람(헬스체크 실패, 메모리, Lambda 오류)",
          "Actions에서 ECR push, Lambda 갱신까지 자동화",
          "SSH 대신 SSM Session Manager로 접속해 22번 닫기",
          "규모가 커지면 Secrets Manager / Parameter Store로 비밀값 이전",
        ],
      },
      {
        head: "배운 점",
        body: "",
        points: [
          "재고 나서 바꾸기: 판정 컨테이너가 900MB를 상시 차지하는 것을 측정한 뒤 옮겼고, 옮긴 뒤 같은 방법으로 다시 쟀습니다.",
          "바꾸면 이전 것을 치우기: 컨테이너로 바꾼 뒤 남아 있던 systemd 서비스가 장애를 만들었습니다. 전환에는 정리 단계까지 포함돼야 합니다.",
          "막히면 필요한 만큼만 요청하기: 권한이 거부될 때 넓은 권한을 달라고 하지 않고, 동작 2개, 대상 1개로 줄인 정책을 써서 승인받았습니다.",
        ],
      },
    ],
  },
];

const tourCase: readonly CaseSection[] = [
  {
    title: "개요",
    intro:
      "한국관광공사 공공 API로 전국 관광지, 축제, 숙박, 음식점을 지역과 카테고리별로 찾고, 카카오 지도에 표시하며, 여행 일정을 달력으로 짜는 웹 서비스입니다.",
    items: [
      { head: "관광지 탐색", body: "시/도, 시군구와 카테고리로 찾고, 지도 마커와 장소 상세 정보를 봅니다." },
      { head: "여행 일정", body: "달력에서 날짜를 끌어 여행을 만들고, 시간별 계획을 끌어서 옮깁니다." },
      { head: "AI 코스 추천", body: "지역, 기간, 동행, 취향을 고르면 실제 장소 안에서 일자별 코스를 만듭니다." },
      { head: "그 밖에", body: "지역별 날씨, 예보, 블로그 후기, 즐겨찾기, 리뷰, 방문 기록, 한/영 전환" },
      { head: "백엔드", body: "Java 21, Spring Boot 3.5, Spring Security, MyBatis" },
      { head: "데이터베이스", body: "MariaDB, schema.sql" },
      { head: "프론트엔드", body: "HTML, CSS, JavaScript, FullCalendar, 카카오 지도 SDK" },
      { head: "외부 API", body: "한국관광공사 TourAPI, 기상청 예보, 네이버 블로그 검색, Claude API" },
      { head: "도구", body: "Maven, Git, spring-dotenv" },
    ],
    note: "상세 내용은 2026-11-24 기준입니다.",
  },
  {
    title: "내 역할",
    intro: "프로젝트를 처음 만들고, 백엔드 구조와 보안 설정, 주요 기능을 맡았습니다.",
    items: [
      { head: "구조", body: "기능별 패키지(Package by Feature)로 바꾸고 프론트엔드 파일을 분리했습니다. 데이터 접근을 JPA에서 MyBatis로 옮기고 schema.sql로 테이블을 만들게 했습니다." },
      { head: "보안", body: "Spring Security 접근 권한을 정리하고, 로그인이 필요한 API에는 JSON 401로 응답하게 했습니다. 일정 상세 조회에 본인 확인을 넣었습니다." },
      { head: "여행 일정 달력", body: "FullCalendar로 일정 달력을 만들고, 시간별 계획을 끌어서 옮기거나 늘리면 서버에 바로 저장되게 했습니다." },
      { head: "AI 코스 추천", body: "Claude API(Java SDK)로 추천을 만들었습니다. 관광공사 API에서 모은 실제 장소 후보 안에서만 고르게 했습니다." },
      { head: "검색", body: "지역, 카테고리 조건 전체에서 찾는 키워드 검색과 최근 30일 인기 검색어 1~10위를 만들었습니다." },
      { head: "외부 API 연동", body: "지역별 날씨와 예보, 네이버 블로그 후기 검색을 연동했습니다." },
      {
        head: "그 밖에 한 일",
        body: "",
        points: [
          "마이페이지, 설정 페이지(회원정보 수정, 비밀번호 변경, 라이트/다크 테마)",
          "사용성 평가(휴리스틱)로 찾은 6건 개선: 검색, 로그인 안내, 키보드 접근성, 목록 실패 처리, 회원가입 실시간 검증, 상세 창 통합",
          "아키텍처 문서 작성: 요청 처리 순서, 패키지별 기능, DB 관계, 보안 규칙",
        ],
      },
    ],
  },
  {
    title: "아키텍처",
    intro: "화면이 /api/...를 부르면 서버가 Controller → Service → Repository, 외부 API 순서로 처리하고 JSON으로 돌려줍니다.",
    figure: {
      src: asset("/images/tour-architecture.webp"),
      alt: "Local Connect 시스템 아키텍처: 브라우저, Spring Boot 서버, MariaDB, 외부 API의 연결 구조",
      caption: "Spring Boot 3.5 / Java 17 / MyBatis / MariaDB / Spring Security",
      width: 2016,
      height: 1325,
    },
    items: [
      { head: "브라우저", body: "HTML 10개 페이지와 JavaScript. 로그인은 세션 쿠키로 유지합니다. 카카오 지도와 FullCalendar는 브라우저가 직접 불러옵니다." },
      { head: "보안 검사", body: "SecurityConfig가 먼저 로그인이 필요한 주소인지 봅니다. 로그인하지 않았으면 JSON 401로 응답합니다." },
      { head: "Spring Boot", body: "기능별 패키지(auth, tour, weather, favorite, review, visit, schedule, search, blog, ai)마다 Controller → Service → Repository로 나눴습니다." },
      { head: "MariaDB", body: "users, favorites, reviews, visit_history, schedules, schedule_items, search_logs. 서버를 켤 때 schema.sql이 테이블을 만듭니다." },
      { head: "외부 API", body: "한국관광공사 TourAPI, 기상청 단기, 중기예보, 네이버 블로그 검색, Claude API. API 키는 .env로 분리했습니다." },
    ],
  },
  {
    title: "데이터 구조",
    intro: "users를 중심으로 즐겨찾기, 리뷰, 방문 기록, 일정이 1:N으로 연결됩니다. 일정은 다시 일정 항목과 1:N입니다.",
    figure: {
      src: asset("/images/tour-erd.webp"),
      alt: "Local Connect ERD: users, favorites, reviews, visit_history, schedules, schedule_items, search_logs 테이블 관계",
      caption: "MariaDB projectDB / 테이블 7개",
      width: 2016,
      height: 1325,
    },
    items: [
      { head: "users", body: "아이디와 이메일은 유니크로 막고, 비밀번호는 BCrypt로 저장합니다." },
      { head: "사용자 기록", body: "favorites, reviews, visit_history, schedules가 모두 user_id 외래키로 사용자에 묶입니다." },
      { head: "일정", body: "schedules 하나에 schedule_items 여러 개. 방문 시각, 종료 시각, 순서(item_order)로 하루 동선을 저장합니다." },
      { head: "관광지 참조", body: "content_id는 TourAPI의 contentId입니다. 외부 데이터라 외래키를 걸지 않고 값으로만 참조합니다." },
      { head: "search_logs", body: "사용자와 연결하지 않은 독립 테이블. 인기 검색어 집계용으로 created_at에 인덱스를 걸었습니다." },
    ],
  },
  {
    title: "핵심 결정과 트레이드오프",
    items: [
      { head: "AI는 실제 장소 안에서만 고르게", body: "관광공사 API에서 장소 후보를 먼저 모으고, AI는 그 목록 안에서만 고릅니다.\n고른 ID는 실제 장소 정보와 다시 합칩니다.", points: ["이유: 없는 장소가 추천되지 않게 하기 위해서입니다."] },
      { head: "API 키가 없으면 그 기능만 끔", body: "AI 추천과 블로그 후기는 키가 없으면 503과 이유를 돌려주고, 서버는 그대로 켜집니다.", points: ["이유: 키 하나 때문에 서비스 전체가 멈추지 않게 하기 위해서입니다."] },
      { head: "인기순은 직접 계산", body: "우리 사이트의 즐겨찾기 수 + 리뷰 수로 인기 점수를 만듭니다.", points: ["이유: 공공 API에는 인기순 정렬이 없습니다."] },
      { head: "공공 API 요청 줄이기", body: "시군구 목록은 서버 메모리에 저장해 두고, 시/도별로 150ms 간격으로 조회합니다. 검색은 입력 후 0.3초 뒤에 보냅니다.", points: ["이유: 공공 API의 초당 요청 제한에 걸리지 않게 하고, 글자마다 요청하지 않기 위해서입니다."] },
      { head: "인기 검색어 부풀리기 막기", body: "같은 사람이 1분 안에 같은 검색어를 보내면 한 번만 셉니다. 2글자 미만, 30자 초과, 미완성 한글은 기록하지 않습니다.", points: ["이유: 순위가 한 사람 때문에 바뀌지 않게 하기 위해서입니다."] },
      { head: "블로그는 링크만", body: "네이버 블로그 검색 API로 제목, 요약, 작성자, 날짜, 링크만 가져오고, 본문은 원문 링크로 보냅니다.", points: ["이유: 다른 사람의 글 본문을 복사하지 않기 위해서입니다."] },
    ],
  },
  {
    title: "트러블슈팅",
    items: [
      {
        head: "① 다른 사람의 일정이 보임",
        body: "로그인만 하면 주소의 번호만 바꿔서(/api/schedules/1, /2 ...) 다른 사람의 일정과 메모를 볼 수 있었습니다.",
        points: [
          "원인: 일정 상세 조회가 일정 주인인지 확인하지 않았습니다. 수정, 삭제에는 있던 확인이 조회에만 빠져 있었습니다.",
          "조치: 조회할 때 로그인한 사용자를 받아, 일정 주인이 아니면 \"권한 없음\" 오류를 내게 했습니다.",
          "검증: JDK 21로 컴파일했고, 화면은 이 주소를 쓰지 않아 영향이 없는 것을 확인했습니다.",
        ],
      },
      {
        head: "② 이유 없는 500 오류",
        body: "서비스에서 오류가 나면 화면에는 이유 없는 500 오류가 갔습니다.",
        points: [
          "원인: 오류를 한곳에서 처리하는 클래스가 없었고, 컨트롤러마다 try-catch 여부가 달랐습니다.",
          "조치: GlobalExceptionHandler를 만들어 IllegalArgumentException을 400과 { message }로 응답하게 했습니다.",
          "검증: 일정, 즐겨찾기, 리뷰, 방문 기록 서비스에 적용했고, 원래 try-catch가 있던 컨트롤러는 그대로 동작합니다.",
        ],
      },
      {
        head: "그 밖의 문제",
        body: "",
        points: [
          "축제 목록이 페이지마다 따로 정렬됨 → 전체 목록을 받아 정렬한 뒤 페이지를 나눔",
          "터미널 빌드가 \"release version 21 not supported\"로 실패 → 기본 JDK가 17이어서 JDK 21로 빌드",
        ],
      },
    ],
  },
  {
    title: "결과와 회고",
    items: [
      { head: "결과", body: "", points: ["HTML 10개 페이지와 기능별 패키지 10개로 관광지 탐색, 일정, AI 추천, 후기를 제공합니다.", "로그인이 필요한 API는 401, 남의 데이터 접근은 \"권한 없음\"으로 막습니다."] },
      { head: "한계", body: "", points: ["2026년 11월 작업은 아직 저장소에 커밋하지 않았습니다.", "AI 추천 조건을 늘린 뒤 실제 추천 요청으로는 확인하지 않았습니다.", "테스트는 기본 테스트 1개뿐입니다.", "HTML 10개에 헤더, 푸터가 복사되어 있고, 특수문자 처리 함수가 7개 파일에 중복되어 있습니다."] },
      { head: "개선 계획", body: "", points: ["지금까지의 변경 커밋", "중복 코드 정리", "소셜 로그인(카카오, 구글)", "방문 기록 개별 삭제"] },
    ],
  },
];

export const projects: readonly Project[] = [
  {
    id: "hawe",
    title: "HA'WE — AI 미션으로 일상을 나누는 소규모 그룹 앱",
    summary: "로컬에서 돌던 서버를 EC2, RDS, S3로 옮겨 Docker로 운영하고,\n무거운 사진 판정을 Lambda로 떼어 내 EC2 여유 메모리를 355MB → 1,303MB로 늘렸습니다.",
    role: "배포, 인프라 (AWS, Docker, CI)",
    period: "2026.10 ~ 2026.12",
    team: "4명",
    stack: ["EC2", "RDS", "S3", "IAM", "Lambda", "ECR", "Docker", "GitHub Actions"],
    status: "Completed",
    image: asset("/images/hawe-screens.webp"),
    screens: [asset("/images/hawe-screen-1.png"), asset("/images/hawe-screen-2.png")],
    brandColor: "linear-gradient(145deg, #182232 0%, #0e1624 50%, #151d2a 100%)",
    links: [{ label: "GitHub Repository", href: "https://github.com/Maenghansoo1/Sapphire" }],
    caseStudy: haweCase,
  },
  {
    id: "korea-tour-guide",
    title: "한국관광가이드 — 공공 관광 API로 관광지를 찾고 일정을 짜는 웹 서비스",
    summary: "AI가 실제 장소 안에서만 코스를 고르게 하고,\n다른 사람의 일정이 보이던 권한 문제를 막았습니다.",
    role: "백엔드, 보안 설정, 주요 기능",
    period: "2026.05 ~",
    team: "2명",
    stack: ["Spring Boot", "Spring Security", "MyBatis", "MariaDB", "Claude API", "TourAPI"],
    status: "In progress",
    image: asset("/images/tour-architecture.webp"),
    webScreen: asset("/images/tour-web.webp"),
    brandColor: "linear-gradient(145deg, #1d2a22 0%, #101a14 50%, #17221b 100%)",
    links: [{ label: "GitHub Repository", href: "https://github.com/Maenghansoo1/local-connect" }],
    caseStudy: tourCase,
  },
];

// 기술: 분류별로 정리한 기술 스택. logo는 public/logos 안의 파일 이름.
export type TechItem = { name: string; logo: string };
export type TechGroup = { id: string; title: string; items: readonly TechItem[] };

export const techGroups: readonly TechGroup[] = [
  {
    id: "language",
    title: "언어, 프레임워크",
    items: [
      { name: "Java", logo: "java" },
      { name: "Spring Boot", logo: "springboot" },
      { name: "Spring Security", logo: "springsecurity" },
      { name: "Python", logo: "code" },
      { name: "FastAPI", logo: "code" },
    ],
  },
  {
    id: "cloud",
    title: "클라우드, 인프라",
    items: [
      { name: "EC2", logo: "ec2" },
      { name: "RDS", logo: "rds" },
      { name: "S3", logo: "s3" },
      { name: "IAM 역할", logo: "iam" },
      { name: "Lambda", logo: "lambda" },
      { name: "ECR", logo: "ecr" },
      { name: "Bedrock", logo: "bedrock" },
      { name: "Amazon Linux 2023", logo: "linux" },
    ],
  },
  {
    id: "container",
    title: "컨테이너, 배포 자동화",
    items: [
      { name: "Docker", logo: "docker" },
      { name: "Docker Compose", logo: "docker" },
      { name: "GHCR", logo: "github" },
      { name: "GitHub Actions", logo: "github" },
    ],
  },
  {
    id: "database",
    title: "데이터베이스",
    items: [
      { name: "MySQL", logo: "mysql" },
      { name: "MariaDB", logo: "mariadb" },
      { name: "Flyway", logo: "flyway" },
      { name: "MyBatis", logo: "database" },
    ],
  },
  {
    id: "monitoring",
    title: "모니터링, 도구",
    items: [
      { name: "docker stats", logo: "docker" },
      { name: "docker logs", logo: "docker" },
      { name: "systemd", logo: "terminal" },
      { name: "SSH", logo: "terminal" },
      { name: "Git", logo: "github" },
    ],
  },
];

// 기술: 끌어 볼 수 있는 대표 기술 10개. 아래 목록에는 분류별 전체 기술(context)이 보인다.
export const skills: readonly Skill[] = [
  { id: "java", name: "Java", group: "software", icon: "J", context: "언어, 프레임워크 — Java, Spring Boot, Spring Security", position: { x: 9, y: 17 }, accent: "cyan" },
  { id: "python", name: "Python", group: "software", icon: "PY", context: "언어, 프레임워크 — Python, FastAPI", position: { x: 31, y: 11 }, accent: "cyan" },
  { id: "spring", name: "Spring Boot", group: "software", icon: "SB", context: "Spring Security, MyBatis 기반 백엔드", position: { x: 25, y: 47 }, accent: "cyan" },
  { id: "mysql", name: "MySQL", group: "software", icon: "DB", context: "데이터베이스 — MySQL, MariaDB, Flyway, MyBatis", position: { x: 12, y: 62 }, accent: "cyan" },
  { id: "git", name: "Git", group: "engineering", icon: "G", context: "모니터링, 도구 — Git, SSH", position: { x: 45, y: 36 }, accent: "violet" },
  { id: "linux", name: "Linux", group: "engineering", icon: "L", context: "Amazon Linux 2023, systemd, docker stats, docker logs", position: { x: 48, y: 67 }, accent: "violet" },
  { id: "docker", name: "Docker", group: "devops", icon: "D", context: "컨테이너 — Docker, Docker Compose, GHCR", position: { x: 62, y: 13 }, accent: "orange" },
  { id: "cicd", name: "GitHub Actions", group: "devops", icon: "CI", context: "배포 자동화 — GitHub Actions 워크플로", position: { x: 66, y: 54 }, accent: "orange" },
  { id: "iam", name: "IAM", group: "cloud", icon: "IAM", context: "IAM 역할, 최소 권한 정책", position: { x: 78, y: 27 }, accent: "gold" },
  { id: "aws", name: "AWS", group: "cloud", icon: "AWS", context: "클라우드, 인프라 — EC2, RDS, S3, Lambda, ECR, Bedrock", position: { x: 86, y: 58 }, accent: "gold" },
];

export const navigation: readonly NavigationItem[] = [
  { label: "홈", href: "#home", matchSectionIds: ["home"] },
  { label: "소개", href: "#about", matchSectionIds: ["about", "activities"] },
  { label: "기술", href: "#skills", matchSectionIds: ["skills"] },
  { label: "프로젝트", href: "#projects", matchSectionIds: ["projects"] },
  { label: "자격증", href: "#certifications", matchSectionIds: ["certifications"] },
  { label: "연락처", href: "#contact", matchSectionIds: ["contact"] },
];
