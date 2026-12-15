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
      "연인, 가족, 친구 같은 소규모 그룹에 매일 AI가 만든 미션을 열고, 내가 먼저 답해야 그룹원의 답을 볼 수 있는 일상 공유 앱입니다. 이미 아는 사람들끼리 부담 없이 일상을 나눠 관계가 멀어지는 것을 막는 것이 목적입니다.",
    items: [
      { head: "AI 미션 자동 발행", body: "그룹마다 정한 시각에 서버 스케줄러가 미션을 엽니다." },
      { head: "상호 공개", body: "내 미션을 올려야 그룹원의 답이 열립니다." },
      { head: "AI 판정", body: "사진 주제 적합도 판정(CLIP), 기기 안에서 그림 맞히기(CNN)" },
      { head: "소통", body: "댓글, 스티커, 콕 찌르기, 알림" },
      { head: "앱", body: "Android (Kotlin, Compose), iOS (SwiftUI)" },
      { head: "백엔드", body: "Java, Spring Boot, MyBatis, JWT, Flyway" },
      { head: "AI", body: "Python, FastAPI, ONNX (CLIP), CNN, Bedrock (Claude Haiku)" },
      { head: "데이터베이스", body: "MySQL (RDS), MariaDB (로컬)" },
      { head: "인프라 / 배포", body: "EC2, S3, IAM, Lambda, ECR / Docker, Docker Compose, GHCR, GitHub Actions" },
    ],
    note: "설계와 구현은 2026 한국인공지능융합기술학회 추계학술대회 논문으로도 정리했습니다.",
  },
  {
    title: "내 역할",
    intro: "로컬에서 돌던 서비스를 AWS로 옮기고, Docker 컨테이너로 운영할 수 있게 구성했습니다.",
    items: [
      { head: "AWS 인프라 이전 (EC2, RDS, S3, IAM, 탄력적 IP)", body: "RDS는 외부에서 막고, 사진은 S3 presigned URL로 주고받으며, 서버에는 AWS 키 없이 IAM 역할을 씁니다." },
      { head: "네트워크, 보안 (보안 그룹, IAM 최소 권한)", body: "보안 그룹 자기 참조로 서버와 DB만 연결하고, 인터넷에서 닿는 포트는 8080과 22 두 개로 줄였습니다." },
      { head: "컨테이너 운영 (Docker, Docker Compose)", body: "api, vision을 비root, 멀티 스테이지 이미지로 만들고, 메모리 한도, 헬스체크, 자동 재시작, 로그 순환을 설정했습니다." },
      { head: "이미지 저장소, CI (GHCR, GitHub Actions)", body: "올리기, 읽기 토큰을 분리한 GHCR을 구성하고 GitHub Actions 워크플로를 작성했습니다." },
      { head: "서버리스 전환, 개발 중 (Lambda, ECR, Lambda Web Adapter)", body: "사진 판정을 Lambda로 옮기는 중입니다. ECR 이미지와 최소 권한 정책 승인까지 진행했습니다." },
      { head: "환경 분리, AI 연동 (환경변수, Bedrock)", body: "DB_URL 하나로 로컬 MariaDB와 운영 MySQL을 전환하고, LLM 연동이 실패하면 고정 문장으로 대체합니다." },
      {
        head: "그 밖에 한 일",
        body: "",
        points: [
          "유출된 LLM 키 재발급",
          "경량화된 사진 판정 모델(ONNX)을 배포에 반영",
          "배포 운영 문서(구축, 배포, 롤백, 문제 해결)와 인프라 정리 문서 작성",
          "초기 웹 화면: Figma 31개 화면을 Cordova로 구현 (이후 네이티브 앱으로 대체)",
        ],
      },
    ],
  },
  {
    title: "아키텍처",
    figure: {
      src: asset("/images/hawe-architecture.webp"),
      alt: "HA'WE 인프라 아키텍처: 모바일 앱, EC2 안의 api와 vision 컨테이너, RDS MySQL, S3, LLM 게이트웨이, GHCR, 전환 예정인 Lambda와 ECR",
      caption: "실선은 현재 운영, 점선은 전환 예정(사진 판정 Lambda)",
      width: 1600,
      height: 1011,
    },
    items: [
      { head: "입구", body: "앱 → EC2 t3.small(탄력적 IP, HTTP 8080) → Docker Compose의 api 컨테이너(Spring Boot)" },
      { head: "DB", body: "RDS MySQL은 외부 접근 차단(Publicly accessible = No). 3306은 같은 보안 그룹의 서버만 허용합니다." },
      { head: "사진", body: "비공개 S3에 EC2 IAM 역할로 저장해 서버에 AWS 키가 없습니다. 앱은 1시간짜리 presigned URL로 S3에서 직접 받아, 사진이 EC2를 거치지 않습니다." },
      { head: "사진 판정", body: "외부에 공개하지 않은 vision 컨테이너(FastAPI + ONNX CLIP)가 맡습니다. 제출은 먼저 저장하고 응답한 뒤 판정은 별도 스레드에서 처리해, 사용자가 기다리지 않습니다." },
      { head: "미션 문장", body: "api → 주최 측 LiteLLM 게이트웨이 → Bedrock(Claude Haiku). 실패하면 고정 문장으로 대체합니다." },
      { head: "이미지", body: "비공개 GHCR에 두고, EC2는 읽기 전용 토큰으로 받습니다." },
      { head: "전환 준비 중", body: "사진 판정을 VPC 밖 Lambda로 옮깁니다. 백엔드가 AWS SDK로 호출하며 S3 키만 넘기고, Lambda가 S3에서 사진을 직접 읽습니다. Lambda용 이미지는 ECR에 둡니다." },
    ],
  },
  {
    title: "핵심 결정과 트레이드오프",
    figure: {
      src: asset("/images/hawe-security.webp"),
      alt: "외부 노출 지도: 8080과 22만 열고 RDS, vision, S3는 직접 접근을 막은 구조와 비밀값, 권한 원칙",
      caption: "인터넷에서 닿는 문은 8080, 22 두 개뿐",
      width: 1600,
      height: 936,
    },
    items: [
      { head: "1) 밖으로 여는 문은 두 개만", body: "8080(앱 API)과 22(SSH, 내 IP만)만 열고 RDS, vision, S3는 직접 접근을 막았습니다. 서버에는 AWS 키를 두지 않고 IAM 역할을 씁니다.", points: ["이유: 계정 정책상 보안 그룹 규칙 추가가 거부되어, 같은 보안 그룹끼리만 3306을 허용하는 자기 참조 규칙으로 RDS를 연결했습니다.", "남은 것: 8080이 HTTP로 직접 열려 있습니다. HTTPS는 개선 계획에 있습니다."] },
      { head: "2) 사진은 S3에서 직접 받기", body: "서버는 1시간짜리 presigned URL만 내려 주고, 앱이 S3에서 사진을 직접 받습니다.", points: ["이유: EC2 트래픽과 부하를 줄이면서 버킷은 비공개로 유지할 수 있습니다."] },
      { head: "3) 환경변수 하나로 DB 전환", body: "DB_URL만 바꿔 로컬 MariaDB와 운영 RDS MySQL을 코드 수정 없이 오갑니다.", points: ["이유: 계정 정책상 RDS에서 MariaDB를 쓸 수 없었습니다."] },
      { head: "4) EC2에서는 빌드하지 않고 받기만", body: "이미지는 PC에서 빌드해 비공개 GHCR에 올리고, EC2는 받아서 실행만 합니다.", points: ["이유: 2GB 서버의 메모리를 빌드에 쓰지 않기 위해서입니다. 올리기 토큰은 PC에만, EC2에는 읽기 전용 토큰만 둡니다."] },
      { head: "5) 사진 판정은 VPC 밖 Lambda로", body: "무거운 사진 판정을 EC2에서 떼어 Lambda로 옮기는 중입니다.", points: ["이유: 2GB 서버를 api 800MB와 vision 1GB로 나누면 OS, Docker 몫은 약 85MB만 남습니다. VPC 밖에 두면 NAT 게이트웨이(월 약 4~5만 원, 설계상 예상치)가 필요 없습니다.", "대가: VPC 밖 Lambda는 RDS에 닿지 않습니다. 그래서 S3 키만 받아 사진을 직접 읽고 점수만 돌려줍니다."] },
      { head: "6) 미션 발행은 EC2에 남기기", body: "AI 미션 발행은 api 안의 스케줄러가 계속 맡습니다.", points: ["이유: 발행에 RDS가 필요해 Lambda로 빼려면 VPC 안에 넣어야 하고, 그러면 Bedrock으로 나가는 NAT 비용이 듭니다. 그룹마다 발행 시각이 달라 고정 시각 EventBridge 하나로 대체하기도 어렵습니다."] },
    ],
  },
  {
    title: "트러블슈팅",
    items: [
      {
        head: "① 컨테이너 전환 후 재부팅하자 API가 15초마다 끊김",
        figure: {
          src: asset("/images/hawe-trouble-systemd.webp"),
          alt: "원인 구조: 재부팅 때 옛 hawe.service가 8080을 두고 api 컨테이너와 충돌해 15초마다 재시작, 해제 후 부하와 메모리 변화",
          caption: "해제 전후 부하 2.14 → 0.82, 사용 가능 메모리 416MB → 797MB",
          width: 1600,
          height: 768,
        },
        body: "",
        points: [
          "원인: jar 시절 등록한 systemd 서비스 2개가 부팅 때 함께 켜져 8080을 두고 컨테이너와 충돌했고, Restart=on-failure 설정 때문에 재시작을 반복했습니다.",
          "조치: 프로세스 부모와 cgroup을 추적해 서비스를 특정하고 systemctl disable --now로 해제했습니다. 서비스 파일은 롤백용으로 남기고, 운영 문서에 점검 절차를 추가했습니다.",
          "검증: 재부팅 직후 부하 2.14 → 0.82(uptime 1분 평균), 사용 가능 메모리 416MB → 797MB(free -m)",
        ],
      },
      {
        head: "② Lambda가 ECR 이미지를 가져오지 못함",
        figure: {
          src: asset("/images/hawe-trouble-ecr.webp"),
          alt: "Lambda가 ECR 이미지를 못 가져온 문제의 원인과 해결 흐름, 요청한 최소 권한 저장소 정책",
          caption: "대상은 Lambda 서비스, 동작은 읽기 2개, 범위는 우리 계정 함수만",
          width: 1600,
          height: 883,
        },
        body: "Lambda 함수를 만들 때 \"Lambda does not have permission to access the ECR image\" 오류가 났습니다.",
        points: [
          "원인: ECR 저장소 정책에 lambda.amazonaws.com 허용이 없었습니다. 콘솔 사용자는 ECR이 명시적으로 거부되어 있었고, EC2 역할의 SetRepositoryPolicy도 AccessDenied여서 직접 고칠 수 없었습니다.",
          "조치: 이미지 읽기 동작 2개(BatchGetImage, GetDownloadUrlForLayer)만 허용하고 aws:sourceArn으로 우리 계정 Lambda만 허용하는 정책을 작성해 주최 측에 요청했습니다.",
          "검증: 11월 30일 승인되었습니다. 승인 후 Lambda 함수 생성과 연동은 개발 중입니다.",
        ],
      },
      {
        head: "그 밖의 문제",
        body: "",
        points: [
          "vision 메모리 한도(750MB)에 근접: 모델을 불러오는 것만으로 550~720MB를 썼습니다. 실제 사용량(anon)과 캐시를 나눠 측정한 뒤 vision 1GB, api 800MB로 다시 나눴고, 판정 5회에서 OOM 0회와 요청당 0.14초를 확인했습니다.",
          "SDK 직접 호출이 FastAPI에 전달되지 않음: Invoke는 HTTP 요청이 아니라 JSON 이벤트라서 생긴 문제입니다. Lambda Web Adapter의 AWS_LWA_PASS_THROUGH_PATH=/events로 연결하고, 로컬에서 읽기 전용 파일 시스템, 비root, moto(S3)로 재현해 3가지 방식의 점수가 일치하는지 확인했습니다.",
          "실제 휴대폰에서 서버 접속 불가: 에뮬레이터 전용 주소, 학교 Wi-Fi의 AP 격리, 내 IP만 허용한 8080 규칙이 겹친 문제였습니다. 휴대폰에서 ping, nc로 구간을 나눠 원인을 찾고, 빌드할 때 주소를 주입하고 adb reverse를 쓰고, 보안 그룹 규칙을 정리해 접속을 확인했습니다.",
          "운영에서만 AI 미션 실패(401): EC2 .env에 예시 키가 들어 있었습니다. 키를 화면에 출력하지 않고 길이만 비교(25자 vs 14자)해 찾았고, 유출된 키는 재발급하고 폐기했습니다. 이후 AI 생성을 확인했습니다.",
          "예방 점검, 컨테이너가 IAM 역할을 받지 못할 위험: IMDS hop limit이 1이면 컨테이너 안에서 응답을 받지 못합니다. 장애가 나기 전에 컨테이너 안에서 IMDS 토큰을 요청해 200을 확인했고, 운영 문서에 확인 명령을 추가했습니다.",
          "권한이 제한된 계정: RDS MariaDB 불가 → DB_URL 분리, 보안 그룹 규칙 추가 거부 → 자기 참조 규칙, ECR 목록 조회 권한 없음 → 이미지 URI 직접 입력으로 대응했습니다.",
        ],
      },
    ],
  },
  {
    title: "성능",
    figure: {
      src: asset("/images/hawe-memory.webp"),
      alt: "t3.small 2GB 메모리 배분: api 한도 800MB, vision 한도 1GB, OS와 Docker 약 85MB, 그리고 실측값",
      caption: "측정: docker stats, cgroup memory.stat, 1600x1200 JPEG 판정 5회",
      width: 1600,
      height: 737,
    },
    items: [
      { head: "서버 부하 (1분 평균)", body: "2.14 → 0.82", points: ["측정: uptime, 재부팅 직후, 옛 systemd 서비스 해제 전후"] },
      { head: "사용 가능 메모리", body: "416MB → 797MB", points: ["측정: free -m available, 같은 조건"] },
      { head: "vision 메모리", body: "한도 750MB에 550~720MB 사용 → 한도 1GB, 실제(anon) 880~910MB, 판정 5회 OOM 0회", points: ["측정: docker stats, cgroup memory.stat"] },
      { head: "현재 api 메모리", body: "약 250~280MB / 한도 800MB (docker stats)" },
      { head: "현재 사진 판정 시간", body: "요청당 0.14초 (첫 요청 0.23초) — vision 컨테이너 안, 1600x1200 JPEG 5회" },
    ],
    note: "비용은 실제 청구액 자료가 없어 수치로 적지 않았습니다. 모니터링은 CloudWatch 알람 없이 docker logs, docker stats로 직접 확인합니다.",
  },
  {
    title: "테스트, 배포",
    figure: {
      src: asset("/images/hawe-deploy.webp"),
      alt: "컨테이너 배포 파이프라인: 코드 커밋, 이미지 빌드, GHCR, EC2 교체, 자동 복구, 이전 커밋 태그로 롤백",
      caption: "같은 이미지로 로컬과 EC2를 실행하고, 커밋 번호 태그로 되돌림",
      width: 1600,
      height: 822,
    },
    items: [
      { head: "1. 코드 관리", body: "GitHub 브랜치와 PR. GitHub Actions 워크플로(PR은 빌드 확인, main 머지는 GHCR push)를 작성했습니다." },
      { head: "2. 테스트", body: "Lambda 전환 코드는 로컬에서 읽기 전용 파일 시스템, 비root, moto(S3)로 재현해 3가지 방식의 점수 일치를 확인했습니다." },
      { head: "3. 빌드", body: "PC에서 docker compose build. 멀티 스테이지, 비root 이미지이며, 모델 파일(429MB)은 이미지에서 분리해 볼륨으로 연결합니다." },
      { head: "4. 배포", body: "커밋 번호와 latest 태그로 GHCR에 올리고, EC2에서 compose pull → up -d를 직접 실행합니다. 롤백은 TAG=<이전 커밋>으로 합니다." },
      { head: "5. 운영 확인", body: "헬스체크, 자동 재시작(unless-stopped), 로그 순환. docker logs, docker stats로 직접 확인합니다." },
    ],
    note: "GitHub Actions는 워크플로 작성까지입니다. 작업 브랜치가 아직 main에 머지되지 않아 실제 실행 이력은 없습니다. 작업 내용은 저장소의 chore/containerize(컨테이너화), feat/vision-lambda(Lambda 전환) 브랜치에서 볼 수 있습니다.",
  },
  {
    title: "결과와 회고",
    items: [
      { head: "결과", body: "", points: ["로컬에서 돌던 서비스를 AWS(EC2, RDS, S3)로 옮겨 운영하고 있습니다.", "인터넷에서 직접 닿는 곳은 8080과 22 두 개뿐이고, 서버에는 AWS 키가 없습니다.", "컨테이너 전환 뒤 생긴 문제를 수치로 확인하며 해결했습니다. (부하 2.14 → 0.82)"] },
      { head: "한계", body: "", points: ["사진 판정 Lambda 전환은 코드, ECR 이미지, 권한 승인까지 마쳤고, 운영은 아직 EC2 vision 컨테이너입니다.", "HTTPS를 적용하지 않아 HTTP 8080이 직접 열려 있습니다.", "EC2 배포는 직접 실행하고, GitHub Actions는 실행 이력이 없습니다.", "CloudWatch 로그, 알람이 없습니다."] },
      { head: "개선 계획", body: "", points: ["Lambda 전환을 마치고 지연 시간과 메모리 측정", "ALB 또는 Nginx로 HTTPS 적용", "CloudWatch 로그와 알람 구성", "SSH 대신 SSM Session Manager로 접속", "GitHub Actions에서 EC2 배포까지 자동화"] },
    ],
    note: "배운 점: 배포 방식을 바꾸면 이전 방식의 자동 실행 설정까지 정리해야 한다는 것을 배웠습니다.",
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
    summary: "권한이 제한된 계정에서 DB와 사진 저장소를 외부에 열지 않고 운영 서버를 구성했습니다.",
    role: "배포, 인프라",
    period: "2026.09 ~",
    team: "4명",
    stack: ["EC2", "RDS", "S3", "IAM", "Docker", "Lambda"],
    status: "In progress",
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
