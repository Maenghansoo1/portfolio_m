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

// 사례 연구 안에서 이미지 대신 코드로 그리는 시각 요소
export type DiagramBox = { title: string; lines?: readonly string[]; tag?: string; tone?: "dashed" };
export type DiagramColumn = { title: string; wide?: boolean; boxes: readonly DiagramBox[] };
export type BarRow = { label: string; sub?: string; display: string; pct: number; tone?: "dark" | "light" | "muted" };
export type BarGroup = { title: string; unit?: string; rows: readonly BarRow[]; note?: string };
export type ErdTable = { name: string; fields: readonly (readonly [string, string?])[]; unique?: string };
export type ErdGroup = { title: string; tables: readonly ErdTable[] };

export type CaseVisual =
  | { kind: "screens"; items: readonly { src: string; alt: string; label: string }[]; caption?: string }
  | { kind: "flow"; label?: string; steps: readonly { title: string; body: string }[] }
  | { kind: "table"; label?: string; columns: readonly string[]; rows: readonly (readonly string[])[]; codeColumn?: number }
  | { kind: "erd"; label?: string; groups: readonly ErdGroup[]; caption?: string }
  | { kind: "list"; label?: string; items: readonly { head: string; body: string }[] }
  | { kind: "versions"; label?: string; items: readonly { code: string; title: string }[]; range?: { from: number; to: number; text: string }; caption?: string }
  | { kind: "diagram"; label?: string; columns: readonly DiagramColumn[]; edges?: readonly string[]; caption?: string }
  | { kind: "bars"; groups: readonly BarGroup[]; caption?: string };

export type CaseSection = {
  title: string;
  // 설명보다 먼저 보여 줄 시각 요소 (예: 앱 화면)
  lead?: CaseVisual;
  intro?: string;
  visuals?: readonly CaseVisual[];
  itemsLabel?: string;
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
    lead: {
      kind: "screens",
      items: [
        { src: asset("/images/hawe-app-login.webp"), alt: "HA'WE 로그인 화면", label: "로그인" },
        { src: asset("/images/hawe-app-invite.webp"), alt: "6자리 초대 코드 입력 화면", label: "초대 코드" },
        { src: asset("/images/hawe-app-groups.webp"), alt: "내 그룹 목록 화면", label: "그룹 목록" },
        { src: asset("/images/hawe-app-mission.webp"), alt: "오늘의 미션과 참여 현황 화면", label: "오늘의 미션" },
        { src: asset("/images/hawe-app-camera.webp"), alt: "사진 미션 촬영 화면", label: "촬영" },
      ],
      caption: "앱 화면 · 디자인 시안 (화면 구현은 팀원 담당)",
    },
    intro:
      "소규모 그룹(연인, 가족, 친구, 최대 6명)에 매일 정해진 시각마다 AI가 만든 사진, 글, 그림 미션이 열리고, 내가 먼저 답해야 그룹원의 답을 볼 수 있는 일상 공유 앱입니다. 사진 미션은 이미지 AI가 주제에 맞는지 판단해 마스코트 '별이'가 칭찬 댓글을 남깁니다.",
    visuals: [
      {
        kind: "flow",
        label: "사용 흐름",
        steps: [
          { title: "가입 · 그룹", body: "그룹을 만들거나 6자리 초대 코드로 참여" },
          { title: "미션 도착", body: "정해진 시각에 AI가 만든 미션이 열림" },
          { title: "답하기", body: "사진, 글, 그림으로 1인 1회 제출" },
          { title: "잠금 해제", body: "그룹원의 답과 집계 결과가 열림" },
          { title: "소통 · 기록", body: "반응, 댓글, 콕 찌르기, 달력 도장" },
        ],
      },
    ],
    items: [
      { head: "잠금", body: "내가 그 미션에 답하기 전에는 그룹원의 답과 집계가 블러 처리되어 보이지 않습니다." },
      { head: "미션 발행", body: "그룹마다 하루 1~5개, 정한 시각에 서버가 자동으로 엽니다. 미션은 사용자가 아니라 AI가 만듭니다." },
      { head: "미션 형식", body: "사진 3종, 글 5종(삼행시, 밸런스 게임 등), 그림 2종. 관계마다 어울리는 톤과 금지 주제가 다릅니다." },
      { head: "마스코트 '별이'", body: "AI 계정이 사진, 그림 제출물에 칭찬 댓글을 남깁니다. 점수나 부정 평가는 보여 주지 않습니다." },
    ],
    note: "설계와 구현은 2026 한국인공지능융합기술학회 추계학술대회 논문으로도 정리했습니다.",
  },
  {
    title: "문제와 해결",
    intro:
      "청년 고립 문제에서 출발했습니다. 혼자 지내는 청년이 늘면서 가까운 사람과의 연락이 줄고, 일상을 먼저 공유하는 데 부담을 느낍니다.\n그래서 소규모 그룹에 매일 정해진 시각에 가벼운 미션을 발행하고, 먼저 답해야 그룹원의 답이 공개되도록 해 일상 공유의 부담을 낮췄습니다.",
    visuals: [
      {
        kind: "table",
        label: "네 가지 문제와 해결 방향",
        columns: ["문제", "요구사항", "해결"],
        rows: [
          ["대화 계기 부재", "매일 자동으로 대화 주제 제공", "관계에 맞춘 AI 일일 미션"],
          ["먼저 올리는 부담", "모두가 같은 조건으로 공유", "제출 후 공개되는 잠금 피드"],
          ["참여 동기 부족", "참여를 유도하고 보상하는 장치", "콕 찌르기, 도장, 배지"],
          ["관계 소원", "함께한 기록을 쌓아 관계 유지", "그룹 달력, 월별 인사이트"],
        ],
      },
    ],
  },
  {
    title: "내 역할",
    intro: "기능 개발은 팀원들이 맡았고, 저는 그 결과물이 실제 서버에서 안전하고 가볍게 돌아가도록 만드는 일을 맡았습니다.",
    items: [
      { head: "AWS 인프라 구축", body: "EC2, RDS(외부 접근 차단), 비공개 S3를 구성하고, 서버에는 AWS 키 없이 IAM 역할로 접근합니다." },
      { head: "컨테이너화, CI", body: "api를 비루트, 멀티 스테이지 이미지로 만들고, GitHub Actions → 비공개 GHCR → EC2로 배포되게 했습니다." },
      { head: "사진 판정 Lambda 전환", body: "상시 약 900MB를 쓰던 판정 컨테이너를 Lambda로 옮겨 EC2 여유 메모리를 355MB → 1,303MB로 늘렸습니다." },
      { head: "보안, 운영", body: "개발용 로그인 API를 기본으로 꺼 두고, 유출된 LLM 키를 재발급하고, 팀원도 배포할 수 있게 배포 런북을 작성했습니다." },
    ],
    note: "앱, 백엔드 기능, DB 스키마, AI 모델은 팀원이 맡았고, 저는 이것들을 운영 환경에 올리고 연결했습니다.",
  },
  {
    title: "앱 아키텍처",
    intro:
      "네이티브 앱 2종이 Spring Boot 서버의 REST API를 쓰고, 서버는 기능별 패키지와 계층 구조로 나뉩니다. 오래 걸리는 후처리는 DB 커밋 뒤 비동기로, 정기 작업은 서버 안 스케줄러가 맡습니다.",
    visuals: [
      {
        kind: "diagram",
        columns: [
          {
            title: "클라이언트",
            boxes: [
              { title: "iOS 앱", lines: ["SwiftUI"] },
              { title: "Android 앱", lines: ["Kotlin · Compose"] },
              { title: "기기 안 AI", lines: ["그림 인식 · LiteRT, Core ML", "업로드 전 얼굴 가림"] },
            ],
          },
          {
            title: "보안 · 연결",
            boxes: [
              { title: "REST API", lines: ["HTTP · JSON · /api/**"] },
              { title: "Spring Security", lines: ["JWT 무상태 인증", "액세스 30분 · 갱신 14일"] },
              { title: "시도 제한", lines: ["초대 코드 10분 10회"] },
              { title: "공통 오류 응답", lines: ["{ code, message }"] },
            ],
          },
          {
            title: "애플리케이션 · Spring Boot 4",
            wide: true,
            boxes: [
              { title: "Controller → Service → Mapper", lines: ["요청 · 응답 / 업무 규칙 / SQL(MyBatis)"] },
              { title: "기능별 패키지 16개", lines: ["인증 · 회원 · 그룹 · 초대", "미션 · 틀 선택 · 제출 · AI 판정", "댓글 · 반응 · 콕 찌르기 · 알림 · 달력"] },
              { title: "커밋 후 이벤트 (비동기)", lines: ["제출 → 사진 판정 · 별이 반응", "댓글 · 콕 찌르기 → 알림"] },
              { title: "자동 작업 (스케줄러)", lines: ["매분 미션 발행 · 마감", "매월 1일 그룹 인사이트"] },
              { title: "실패하면 대체", lines: ["AI 미션 실패 → 고정 문장", "사진 판정 2회 실패 → 기록 후 건너뜀"] },
            ],
          },
          {
            title: "데이터 · 외부",
            boxes: [
              { title: "MySQL (RDS)", lines: ["Flyway v10 · 테이블 21개"] },
              { title: "Amazon S3", lines: ["사진 · 그림 원본"] },
              { title: "비전 AI", lines: ["Lambda · CLIP(ONNX)"] },
              { title: "LLM", lines: ["Bedrock · Claude Haiku"] },
            ],
          },
        ],
        caption: "애플리케이션 구성 · main 브랜치 코드 기준 (앱과 백엔드 구현은 팀원 담당)",
      },
    ],
    items: [
      { head: "계층 구조", body: "패키지마다 controller → service → dao(MyBatis) → domain/dto. 오류는 공통 처리기가 { code, message }로 응답합니다." },
      { head: "커밋 후 비동기", body: "제출 저장이 확정된 뒤에만 판정과 알림이 실행되어, 저장이 취소되면 후처리도 생기지 않고 응답은 기다리지 않습니다." },
      { head: "설정으로 켜고 끄기", body: "틀 선택 실험, 배지 발행, 검색어 AI 확장 같은 기능은 기본으로 꺼 두고 환경 변수로 켭니다." },
    ],
  },
  {
    title: "데이터베이스",
    intro:
      "회원이 그룹에 들고, 그룹마다 미션이 열리고, 미션에 제출하고, 제출에 반응하는 흐름이 그대로 테이블 관계가 됩니다. MySQL 8 · Flyway v10 기준 21개 테이블이며, 스키마는 백엔드 팀원이 설계했고 운영 DB 구축 · 연결 · 반영은 제가 맡았습니다.",
    visuals: [
      {
        kind: "erd",
        groups: [
          {
            title: "회원 · 배지",
            tables: [
              { name: "characters", fields: [["id", "PK"], ["name"], ["svg_key", "UK"]] },
              { name: "users", fields: [["id", "PK"], ["email", "UK"], ["nickname"], ["character_id", "FK"], ["is_ai", "별이"], ["featured_badge_code"]] },
              { name: "user_badges", fields: [["id", "PK"], ["user_id", "FK"], ["badge_code"], ["status"], ["token_id · tx_hash"]], unique: "UK (user, badge_code)" },
              { name: "badge_mint_jobs", fields: [["user_badge_id", "FK · UK"], ["status · attempts"], ["next_attempt_at"], ["last_error"]] },
              { name: "user_chain_accounts", fields: [["user_id", "PK · FK"], ["address", "UK"]] },
              { name: "chain_burn_jobs", fields: [["address"], ["status · attempts"], ["next_attempt_at"]] },
            ],
          },
          {
            title: "그룹 · 알림",
            tables: [
              { name: "groups", fields: [["id", "PK"], ["owner_id", "→users"], ["invite_code", "UK"], ["relation_type"], ["daily_mission_count"], ["start_date"]] },
              { name: "group_members", fields: [["group_id", "FK"], ["user_id", "FK"], ["role"], ["*_override", "그룹별"]], unique: "UK (group, user)" },
              { name: "group_mission_slots", fields: [["group_id", "FK"], ["slot_no"], ["publish_time"], ["deadline_time"]], unique: "UK (group, slot_no)" },
              { name: "group_insights", fields: [["group_id", "FK"], ["month"], ["payload", "JSON"]], unique: "UK (group, month)" },
              { name: "notifications", fields: [["from_user_id", "→users"], ["to_user_id", "→users"], ["type"], ["payload", "JSON"], ["is_read"]] },
            ],
          },
          {
            title: "미션",
            tables: [
              { name: "missions", fields: [["id", "PK"], ["group_id", "FK"], ["mission_date"], ["slot_no"], ["template · params"], ["published_at"], ["deadline_at"], ["generation_source", "AI / 대체"], ["experiment_arm"]], unique: "UK (group, date, slot)" },
              { name: "template_bandit_applied", fields: [["mission_id", "PK · FK"], ["applied_at"]] },
              { name: "pokes", fields: [["from_user_id", "→users"], ["to_user_id", "→users"], ["group_id", "→groups"], ["mission_id", "FK"], ["type"]], unique: "UK (from, to, mission, type)" },
              { name: "template_bandit_stats", fields: [["scope · group_id"], ["template"], ["alpha · beta"]], unique: "UK (scope, group, template)" },
            ],
          },
          {
            title: "제출 · 소통",
            tables: [
              { name: "submissions", fields: [["id", "PK"], ["mission_id", "FK"], ["user_id", "→users"], ["media_url"], ["answer_text"], ["choice_value"], ["is_late"]], unique: "UK (mission, user) = 1인 1회" },
              { name: "submission_ai_reviews", fields: [["submission_id", "FK"], ["kind · status"], ["fit_score"], ["comment"], ["model_version"]], unique: "UK (submission, kind)" },
              { name: "submission_guesses", fields: [["submission_id", "FK"], ["user_id", "→users"], ["guess_text"], ["is_correct"]] },
              { name: "reactions", fields: [["submission_id", "FK"], ["user_id", "→users"], ["sticker_type"]], unique: "UK (submission, user, sticker)" },
              { name: "comments", fields: [["id", "PK"], ["submission_id", "FK"], ["user_id", "→users"], ["content · image_url"], ["ai_detail", "JSON"]] },
              { name: "comment_mentions", fields: [["comment_id", "FK"], ["mentioned_user_id", "→users"]] },
            ],
          },
        ],
        caption: "ERD · PK 기본 키 · FK 외래 키 · UK 유일 제약 · →users는 users를 가리키는 FK · 배지 4개 테이블은 선택 기능(체인 발행)용 · 스키마 설계: 백엔드 팀원",
      },
      {
        kind: "table",
        label: "규칙을 지키는 제약",
        columns: ["서비스 규칙", "DB에서의 장치", "효과"],
        codeColumn: 1,
        rows: [
          ["미션당 1인 1회 제출", "UK submissions(mission_id, user_id)", "동시에 두 번 눌러도 한 건만 저장"],
          ["그룹 · 날짜 · 슬롯당 미션 1개", "UK missions(group_id, mission_date, slot_no)", "스케줄러가 겹쳐 돌아도 중복 발행 없음"],
          ["스티커 반응은 토글", "UK reactions(submission, user, sticker)", "같은 스티커 중복 방지"],
          ["콕 찌르기 중복 방지", "UK pokes(from, to, mission, type)", "같은 미션에 같은 사람을 반복해 찌를 수 없음"],
          ["그룹 인사이트는 월 1회", "UK group_insights(group_id, month)", "다시 만들어도 한 달에 한 건"],
          ["초대 코드 · 이메일 고유", "UK groups(invite_code), UK users(email)", "코드 충돌 · 중복 가입 방지"],
        ],
      },
      {
        kind: "list",
        label: "설계 포인트",
        items: [
          { head: "도장은 저장하지 않음", body: "제출 기록과 마감 시각으로 계산해 데이터가 어긋날 일이 없습니다." },
          { head: "시각을 미션에 고정 저장", body: "발행 · 마감 시각을 미션 행에 넣어, 설정을 바꿔도 지난 지각 판정이 변하지 않습니다." },
          { head: "별이는 회원 한 명", body: "users.is_ai로 AI 계정을 표시하고, 댓글의 판정 근거는 JSON(ai_detail)으로 둡니다." },
          { head: "작업 큐 테이블", body: "배지 발행은 status · attempts · next_attempt_at으로 재시도 상태를 DB에 남깁니다." },
        ],
      },
      {
        kind: "versions",
        label: "마이그레이션 이력",
        items: [
          { code: "V1", title: "초기 스키마" },
          { code: "V2", title: "캐릭터 시드" },
          { code: "V3", title: "알림 참조" },
          { code: "V4", title: "AI 마스코트" },
          { code: "V5", title: "배지" },
          { code: "V6", title: "틀 선택 통계" },
          { code: "V7", title: "체인 계정" },
          { code: "V8", title: "배지 발행 작업" },
          { code: "V9", title: "체인 복구" },
          { code: "V10", title: "체인 소각 작업" },
        ],
        range: { from: 5, to: 10, text: "2026.12.23 배포 때 운영 RDS에 자동 적용 (v4 → v10)" },
        caption: "\"Successfully applied 6 migrations … now at version v10\" · V3 이후는 모두 초기화 없이 적용",
      },
    ],
    itemsLabel: "운영에서 한 일",
    items: [
      { head: "RDS MySQL 구축", body: "외부 접근을 차단하고, 같은 보안 그룹에서만 3306을 허용했습니다." },
      { head: "MariaDB → MySQL 대응", body: "정책상 RDS에서 MariaDB를 쓸 수 없어 MySQL 드라이버를 추가하고, DB_URL 하나로 로컬과 운영을 전환하게 했습니다." },
      { head: "자동 반영 확인", body: "배포 때 서버가 시작하며 마이그레이션을 적용하는 것을 로그로 확인했습니다 (v4 → v10)." },
      { head: "체크섬 불일치 해결", body: "이미 적용된 V1이 수정되어 서버가 시작되지 않았습니다. 초기화 후 \"배포된 파일은 고치지 않고 새 버전을 추가한다\"는 팀 규칙을 정했습니다." },
    ],
  },
  {
    title: "배포 아키텍처",
    intro: "메모리 2GB 서버 한 대라는 제약 안에서, 데이터는 관리형 서비스(RDS, S3)에 맡기고, 서버는 Docker로 실행하고, 가끔만 쓰이는 무거운 판정은 Lambda로 떼어 냈습니다.",
    visuals: [
      {
        kind: "diagram",
        columns: [
          {
            title: "클라이언트",
            boxes: [
              { title: "Android 앱", lines: ["Kotlin · Compose"] },
              { title: "iOS 앱", lines: ["SwiftUI"] },
            ],
          },
          {
            title: "AWS · 서울 리전",
            wide: true,
            boxes: [
              { title: "EC2 t3.small", tag: "VPC", lines: ["탄력적 IP · 메모리 2GB · IAM 역할", "Docker Compose · api 컨테이너(800MB)", "이미지는 GHCR에서 받기만 (빌드 안 함)"] },
              { title: "RDS MySQL 8.4", tag: "VPC", lines: ["외부 접근 차단 (Public = No)", "3306은 같은 보안 그룹만"] },
              { title: "Lambda · hawe-vision", tag: "VPC 밖", lines: ["컨테이너 이미지 · CLIP(ONNX)", "3,008MB · 제한 60초 · 이미지는 ECR"] },
              { title: "S3 · 비공개 버킷", tag: "VPC 밖", lines: ["사진 · 그림 원본", "presigned URL(1시간) · IAM 역할로 접근"] },
            ],
          },
          {
            title: "외부 서비스",
            boxes: [
              { title: "LLM 게이트웨이", lines: ["LiteLLM → Bedrock", "Claude Haiku · 실패 시 고정 문장"] },
              { title: "배포 경로", tone: "dashed", lines: ["GitHub Actions → GHCR → EC2", "PC → ECR → Lambda"] },
            ],
          },
        ],
        edges: [
          "앱 → EC2 · HTTP 8080, REST · JWT (유일한 공개 입구)",
          "EC2 → RDS · JDBC 3306, 같은 보안 그룹만 허용",
          "EC2 → Lambda · SDK Invoke, 커밋 후 비동기",
          "Lambda → S3 · 사진 읽기 (S3 키만 전달)",
          "앱 ← S3 · presigned URL로 직접 받기 (EC2를 거치지 않음)",
        ],
        caption: "운영 구성 · 2026.12.23 기준",
      },
      {
        kind: "flow",
        label: "사진 미션 한 번이 지나가는 길",
        steps: [
          { title: "미션 발행", body: "스케줄러 → LLM 문장" },
          { title: "제출", body: "앱 → EC2 (얼굴 가림 후)" },
          { title: "저장 · 즉시 응답", body: "S3 원본 + RDS 기록" },
          { title: "적합도 판정", body: "커밋 후 Lambda 비동기" },
          { title: "별이 댓글", body: "점수는 숨기고 칭찬만" },
        ],
      },
      {
        kind: "flow",
        label: "배포 경로 · API 서버 (자동)",
        steps: [
          { title: "PR", body: "Actions가 빌드만 검사" },
          { title: "main 머지", body: "api 이미지 빌드" },
          { title: "GHCR (비공개)", body: "커밋 SHA + latest 태그" },
          { title: "EC2", body: "compose pull · up -d" },
          { title: "확인", body: "헬스체크 UP" },
        ],
      },
      {
        kind: "flow",
        label: "배포 경로 · 사진 판정 (수동)",
        steps: [
          { title: "PC에서 빌드", body: "Lambda용 Dockerfile" },
          { title: "ECR", body: "SHA 태그로 push" },
          { title: "Lambda", body: "EC2 CLI로 설정 · 갱신" },
          { title: "직접 호출 시험", body: "점수 JSON 확인" },
          { title: "전환", body: ".env 한 줄" },
        ],
      },
    ],
    items: [
      { head: "입구는 하나", body: "앱은 EC2의 8080으로만 들어옵니다. RDS, Lambda, S3는 인터넷에서 바로 닿지 않습니다." },
      { head: "데이터는 서버 밖", body: "DB는 RDS, 사진은 S3에 둬서 EC2를 교체하거나 재시작해도 데이터가 남습니다." },
      { head: "판정은 기다리지 않게", body: "제출은 저장 즉시 응답하고, 판정은 커밋 뒤 따로 돌아 콜드 스타트(24~35초)가 사용자에게 보이지 않습니다." },
      { head: "되돌리기", body: "이전 커밋 태그로 이미지를 다시 실행하고, Lambda는 .env에서 함수 이름을 지우면 기존 방식으로 돌아갑니다." },
    ],
  },
  {
    title: "핵심 결정과 트레이드오프",
    visuals: [
      {
        kind: "table",
        label: "외부 노출 지도 · 인터넷에서 닿는 문은 8080, 22 두 개",
        columns: ["입구", "허용 범위", "대상", "의미"],
        rows: [
          ["8080", "전체 허용", "api 컨테이너", "앱 사용자 전체가 쓰는 유일한 공개 입구"],
          ["22", "내 IP만", "SSH", "관리자 PC에서만 서버에 접속"],
          ["3306", "같은 보안 그룹만", "RDS", "소스를 IP가 아니라 보안 그룹 자신으로 지정"],
          ["S3 · Lambda", "공개 주소 없음", "IAM 역할", "presigned URL과 SDK 호출로만 접근"],
          ["그 외", "차단", "—", "DB 직접 접속, 다른 모든 포트"],
        ],
      },
    ],
    items: [
      { head: "1) 여는 문은 두 개, 서버에 키는 없게", body: "8080만 전체에 열고 22는 내 IP만 허용했습니다. S3와 Lambda는 공개 주소 없이 EC2 IAM 역할로만 접근합니다.", points: ["대가: 도메인이 없어 8080이 HTTP로 열려 있습니다."] },
      { head: "2) EC2에서는 빌드하지 않고 받기만", body: "이미지는 GitHub Actions에서 빌드하고, EC2는 읽기 전용 토큰으로 받아 실행만 합니다.", points: ["이유: 2GB 서버의 메모리를 빌드에 쓰지 않고, 서버가 뚫려도 이미지를 바꿀 수 없게 하려고."] },
      { head: "3) 사진 판정은 VPC 밖 Lambda로", body: "사진이 올라올 때만 필요한 판정이 상시 약 900MB를 차지해, 컨테이너 이미지 Lambda로 옮겼습니다.", points: ["대가: VPC 밖이라 RDS에 닿지 않아 S3 키만 받아 점수만 돌려주는 구조로 제한했고, 대신 NAT 비용이 들지 않습니다."] },
      { head: "4) Lambda는 공개 URL 없이 SDK로만 호출", body: "Function URL을 만들지 않고 백엔드가 IAM 역할로 직접 호출합니다.", points: ["이유: 주소만 알면 누구나 부를 수 있는 입구를 새로 만들지 않기 위해서."] },
      { head: "5) 환경 변수로 동작 전환", body: "같은 이미지를 DB_URL(MariaDB ↔ MySQL), STORAGE_TYPE(로컬 ↔ S3), Lambda 함수 이름으로 환경별로 다르게 실행합니다.", points: ["이유: Lambda 전환과 되돌리기를 코드 배포 없이 설정 한 줄로 하기 위해서."] },
    ],
  },
  {
    title: "트러블슈팅",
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
          "원인: jar 시절 등록한 systemd 서비스가 부팅 때 같이 켜져 8080을 두고 컨테이너와 충돌하며 재시작을 반복했습니다.",
          "조치: 프로세스와 cgroup을 따라가 서비스를 찾아 해제하고, 런북에 점검 절차를 추가했습니다.",
          "검증: 재부팅 직후 부하 2.14 → 0.82, 여유 메모리 416MB → 797MB",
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
        body: "",
        points: [
          "원인: ECR 정책에 Lambda 허용이 없었고, 권한이 제한된 계정이라 직접 고칠 수 없었습니다.",
          "조치: 이미지 읽기 동작 2개, 우리 계정 함수만 허용하는 최소 권한 정책을 작성해 주최 측에 요청했습니다.",
          "검증: 승인 후 함수 생성에 성공했습니다.",
        ],
      },
      {
        head: "③ Lambda 첫 호출이 계속 시간 초과",
        body: "",
        points: [
          "원인: CLIP 모델을 새로 불러오는 콜드 스타트가 24~35초였습니다.",
          "조치: 실행 로그로 콜드, 웜 시간을 나눠 잰 뒤 제한 시간을 3초 → 60초로 정했습니다.",
          "검증: 콜드 호출 성공, 웜 0.24~0.40초. 판정이 비동기라 사용자는 기다리지 않습니다.",
        ],
      },
      {
        head: "그 밖의 문제",
        body: "",
        points: [
          "SDK 호출이 FastAPI에 전달되지 않음 → Lambda Web Adapter의 이벤트 경로 설정으로 해결",
          "실제 휴대폰에서 접속 불가 → 앱 주소, 학교 Wi-Fi AP 격리, 보안 그룹 규칙을 구간별로 나눠 해결",
          "운영에서만 AI 미션 401 → 키를 출력하지 않고 길이만 비교해 잘못된 값을 찾고, 유출 키는 재발급",
        ],
      },
    ],
  },
  {
    title: "성능",
    intro: "설계를 바꿀 때마다 메모리와 응답 시간을 운영 서버에서 직접 재서 판단했습니다.",
    visuals: [
      {
        kind: "bars",
        groups: [
          {
            title: "Lambda 전환 전후 EC2 메모리",
            unit: "MB · free -m · t3.small 전체 약 1.9GB",
            rows: [
              { label: "여유", sub: "전환 전", display: "355", pct: 19, tone: "light" },
              { label: "여유", sub: "전환 후", display: "1,303", pct: 69, tone: "dark" },
              { label: "사용", sub: "전환 전", display: "1,399", pct: 74, tone: "light" },
              { label: "사용", sub: "전환 후", display: "467", pct: 25, tone: "dark" },
            ],
            note: "컨테이너: api 290 + vision 899MB → api 261MB만",
          },
          {
            title: "사진 판정 1회 처리 시간",
            unit: "초 · 로그 눈금 0.1 → 100",
            rows: [
              { label: "컨테이너 시절", sub: "요청당 평균", display: "0.14", pct: 5, tone: "muted" },
              { label: "Lambda 웜", sub: "최소", display: "0.24", pct: 13, tone: "dark" },
              { label: "Lambda 웜", sub: "최대", display: "0.40", pct: 20, tone: "dark" },
              { label: "Lambda 콜드", sub: "첫 호출", display: "24.0", pct: 79, tone: "light" },
              { label: "Lambda 콜드", sub: "첫 호출", display: "34.9", pct: 85, tone: "light" },
            ],
            note: "웜은 컨테이너보다 약간 느리지만, 판정이 비동기라 사용자 대기 시간에는 영향이 없습니다.",
          },
        ],
        caption: "측정: free -m, docker stats, Lambda 실행 로그(REPORT)",
      },
    ],
    note: "부하 테스트는 하지 않았고, 측정 횟수가 적어(웜 3회, 콜드 2회) 관측 범위로 적었습니다.",
  },
  {
    title: "결과와 회고",
    items: [
      { head: "결과", body: "", points: ["로컬에서 돌던 서비스를 AWS(EC2, RDS, S3, Lambda)에서 운영", "이미지 빌드부터 EC2 배포, 롤백까지 정리된 배포 경로", "EC2 여유 메모리 355MB → 1,303MB, 열린 포트 2개, 서버에 AWS 키 0개"] },
      { head: "한계", body: "", points: ["도메인이 없어 HTTPS 미적용", "서버 한 대, 부하 테스트와 CloudWatch 알람 없음", "Lambda 이미지 갱신은 수동"] },
      { head: "개선 계획", body: "", points: ["도메인 확보 후 Nginx와 Let's Encrypt로 HTTPS", "k6 부하 테스트와 CloudWatch 알람", "Lambda 갱신까지 Actions로 자동화"] },
    ],
    note: "배운 점: 바꾸기 전에 재고, 바꾼 뒤에는 같은 방법으로 다시 재야 합니다. 그리고 전환에는 이전 방식을 치우는 단계까지 포함돼야 합니다.",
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
    summary: "로컬 서버를 AWS로 옮겨 Docker로 운영하고,\n사진 판정을 Lambda로 떼어 내 EC2 여유 메모리를 355MB → 1,303MB로 늘렸습니다.",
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
