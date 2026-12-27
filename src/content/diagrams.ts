// 사례 연구의 ERD와 아키텍처 그림. 좌표는 그림 안의 단위(viewBox)이며, components/sections/Diagram.tsx가 SVG로 그린다.

export type DiagramPoint = readonly [number, number];
export type DiagramMarker = "arrow" | "one" | "zeroOne" | "zeroMany";

export type DiagramNode = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  // 아키텍처 상자의 설명 줄
  lines?: readonly string[];
  // ERD 테이블의 [키, 컬럼] 줄과 생략한 컬럼 안내
  fields?: readonly (readonly [string, string])[];
  more?: string;
  bold?: boolean;
  dashed?: boolean;
};

export type DiagramGroup = { x: number; y: number; w: number; h: number; title: string; dashDot?: boolean };

export type DiagramEdge = {
  from: string;
  to: string;
  points: readonly DiagramPoint[];
  start?: DiagramMarker;
  end?: DiagramMarker;
  dashed?: boolean;
  label?: { x: number; y: number; text: string };
};

export type Diagram = {
  // 화면 낭독기용 설명
  alt: string;
  caption: string;
  viewBox: readonly [number, number, number, number];
  groups?: readonly DiagramGroup[];
  nodes: readonly DiagramNode[];
  edges: readonly DiagramEdge[];
  footnote?: { x: number; y: number; text: string };
};

type Fields = DiagramNode["fields"];

function table(id: string, [x, y, w, h]: readonly [number, number, number, number], fields: Fields, more?: string, style?: Pick<DiagramNode, "bold" | "dashed">): DiagramNode {
  return { id, x, y, w, h, title: id, fields, more, ...style };
}

function box(id: string, [x, y, w, h]: readonly [number, number, number, number], title: string, ...lines: string[]): DiagramNode {
  return { id, x, y, w, h, title, lines };
}

// ERD 관계선: 시작은 부모(1), 끝은 자식(N)
function rel(from: string, to: string, points: readonly DiagramPoint[], extra?: Partial<DiagramEdge>): DiagramEdge {
  return { from, to, points, start: "one", end: "zeroMany", ...extra };
}

function flow(from: string, to: string, points: readonly DiagramPoint[], extra?: Partial<DiagramEdge>): DiagramEdge {
  return { from, to, points, end: "arrow", ...extra };
}

export const haweErd: Diagram = {
  alt: "HA'WE 데이터베이스 ERD. 테이블 21개의 주요 키와 1:N, 1:1 관계를 선으로 나타낸 그림",
  caption: "ERD.",
  viewBox: [0, 0, 856, 1073],
  nodes: [
    table("characters", [30.5, 37.5, 165.5, 89.5], [["PK", "id"], ["UK", "svg_key"]], "+ 1개 컬럼", { bold: true }),
    table("users", [250.5, 37.5, 151, 103], [["PK", "id"], ["UK", "email"], ["FK", "character_id"]], "+ 9개 컬럼"),
    table("notifications", [470, 37.5, 151.5, 103], [["PK", "id"], ["FK", "from_user_id"], ["FK", "to_user_id"]], "+ 7개 컬럼"),
    table("user_chain_accounts", [676, 37.5, 151.5, 89.5], [["PK,FK", "user_id"], ["UK", "address"]], "+ 1개 컬럼"),
    table("group_members", [30.5, 223, 172, 123.5], [["PK", "id"], ["FK,UK", "group_id"], ["FK,UK", "user_id"], ["FK", "character_id_override"]], "+ 4개 컬럼"),
    table("groups", [250.5, 223, 151, 103], [["PK", "id"], ["FK", "owner_id"], ["UK", "invite_code"]], "+ 5개 컬럼"),
    table("pokes", [470, 223, 151.5, 158], [["PK", "id"], ["FK,UK", "from_user_id"], ["FK,UK", "to_user_id"], ["FK", "group_id"], ["FK,UK", "mission_id"], ["UK", "type"]], "+ 1개 컬럼"),
    table("user_badges", [676, 223, 151.5, 103], [["PK", "id"], ["FK,UK", "user_id"], ["UK", "badge_code"]], "+ 8개 컬럼"),
    table("badge_mint_jobs", [676, 401.5, 151.5, 89], [["PK", "id"], ["FK,UK", "user_badge_id"]], "+ 9개 컬럼"),
    table("group_insights", [30.5, 429, 165, 103], [["PK", "id"], ["FK,UK", "group_id"], ["UK", "month"]], "+ 7개 컬럼"),
    table("missions", [250.5, 429, 151, 123.5], [["PK", "id"], ["FK,UK", "group_id"], ["UK", "mission_date"], ["UK", "slot_no"]], "+ 10개 컬럼"),
    table("submissions", [470, 442.5, 151.5, 103], [["PK", "id"], ["FK,UK", "mission_id"], ["FK,UK", "user_id"]], "+ 10개 컬럼"),
    table("group_mission_slots", [30.5, 607, 165, 103], [["PK", "id"], ["FK,UK", "group_id"], ["UK", "slot_no"]], "+ 2개 컬럼"),
    table("submission_guesses", [250.5, 634, 151, 103.5], [["PK", "id"], ["FK", "submission_id"], ["FK", "user_id"]], "+ 3개 컬럼"),
    table("reactions", [470, 635, 151.5, 103.5], [["PK", "id"], ["FK,UK", "submission_id"], ["FK,UK", "user_id"], ["UK", "sticker_type"]]),
    table("comments", [676, 635, 151.5, 103.5], [["PK", "id"], ["FK", "submission_id"], ["FK", "user_id"]], "+ 4개 컬럼"),
    table("template_bandit_applied", [30.5, 785.5, 165, 68.5], [["PK,FK", "mission_id"]], "+ 1개 컬럼"),
    table("submission_ai_reviews", [250.5, 806, 151, 103], [["PK", "id"], ["FK,UK", "submission_id"], ["UK", "kind"]], "+ 8개 컬럼"),
    table("comment_mentions", [676, 807, 151.5, 89.5], [["PK", "id"], ["FK", "comment_id"], ["FK", "mentioned_user_id"]]),
    table("template_bandit_stats", [30.5, 902, 165, 124], [["PK", "id"], ["UK", "scope"], ["UK", "group_id"], ["UK", "template"]], "+ 6개 컬럼", { dashed: true }),
    table("chain_burn_jobs", [250.5, 957, 151, 69], [["PK", "id"]], "+ 8개 컬럼", { dashed: true }),
  ],
  edges: [
    rel("characters", "users", [[196, 78.5], [250.5, 78.5]], { start: "zeroOne" }),
    rel("characters", "group_members", [[113, 127], [113, 223]], { start: "zeroOne" }),
    rel("users", "group_members", [[250.5, 127], [230, 127], [230, 236.5], [202.5, 236.5]]),
    rel("users", "groups", [[326, 140.5], [326, 223]], { label: { x: 285, y: 189, text: "owner" } }),
    rel("users", "notifications", [[401.5, 85.5], [470, 85.5]], { label: { x: 417, y: 80, text: "from, to" } }),
    rel("users", "user_chain_accounts", [[401.5, 113], [456.5, 113], [456.5, 154], [690, 154], [690, 127]], { end: "zeroOne" }),
    rel("users", "comments", [[401.5, 51], [456.5, 51], [456.5, 23.5], [662.5, 23.5], [662.5, 518], [703.5, 518], [703.5, 635]]),
    rel("users", "pokes", [[401.5, 127], [442.5, 127], [442.5, 236.5], [470, 236.5]]),
    rel("users", "submissions", [[401.5, 99.5], [429, 99.5], [429, 456], [470, 456]]),
    rel("users", "comment_mentions", [[346.5, 140.5], [346.5, 168], [635, 168], [635, 820.5], [676, 820.5]]),
    rel("users", "reactions", [[360, 140.5], [360, 181.5], [648.5, 181.5], [648.5, 649], [621.5, 649]]),
    rel("users", "user_badges", [[374, 140.5], [374, 195.5], [690, 195.5], [690, 223]]),
    rel("users", "submission_guesses", [[387.5, 140.5], [387.5, 209], [415.5, 209], [415.5, 607], [387.5, 607], [387.5, 634]]),
    rel("groups", "group_members", [[250.5, 270.5], [202.5, 270.5]]),
    rel("groups", "pokes", [[401.5, 270.5], [470, 270.5]]),
    rel("groups", "group_insights", [[250.5, 312], [223, 312], [223, 442.5], [195.5, 442.5]]),
    rel("groups", "missions", [[326, 326], [326, 429]]),
    rel("groups", "group_mission_slots", [[264, 326], [264, 415], [236.5, 415], [236.5, 620.5], [195.5, 620.5]]),
    rel("user_badges", "badge_mint_jobs", [[751.5, 326], [751.5, 401.5]], { end: "zeroOne", label: { x: 758, y: 367, text: "outbox" } }),
    rel("missions", "pokes", [[387.5, 429], [387.5, 367], [470, 367]]),
    rel("missions", "submissions", [[401.5, 490.5], [470, 490.5]]),
    rel("missions", "template_bandit_applied", [[250.5, 538.5], [223, 538.5], [223, 799], [195.5, 799]], { end: "zeroOne" }),
    rel("submissions", "submission_guesses", [[470, 532], [429, 532], [429, 649], [401.5, 649]]),
    rel("submissions", "submission_ai_reviews", [[470, 518.5], [442.5, 518.5], [442.5, 820.5], [401.5, 820.5]]),
    rel("submissions", "reactions", [[545.5, 545.5], [545.5, 635]]),
    rel("submissions", "comments", [[621.5, 532], [690, 532], [690, 635]]),
    rel("comments", "comment_mentions", [[751.5, 738.5], [751.5, 807]]),
  ],
  footnote: { x: 24, y: 1051, text: "주요 키만 표기함. 점선 테이블은 다른 테이블과 연결되지 않음" },
};

export const haweAppDiagram: Diagram = {
  alt: "HA'WE 앱 아키텍처. 클라이언트에서 REST API, 보안, Spring Boot 애플리케이션을 거쳐 데이터와 외부 서비스로 이어지는 구성도",
  caption: "시스템 구성.",
  viewBox: [18, 66, 771, 487],
  groups: [
    { x: 38, y: 87, w: 142.5, h: 445, title: "클라이언트" },
    { x: 211, y: 87, w: 136.5, h: 445, title: "보안, 연결" },
    { x: 378, y: 87, w: 216, h: 445, title: "애플리케이션 (Spring Boot)" },
    { x: 625, y: 87, w: 142, h: 445, title: "데이터, 외부" },
  ],
  nodes: [
    box("ios", [50.5, 118, 117.5, 43.5], "iOS 앱", "SwiftUI"),
    box("android", [50.5, 192.5, 117.5, 43.5], "Android 앱", "Kotlin, Compose"),
    box("ondevice", [50.5, 266.5, 117.5, 43.5], "기기 내 그림 인식", "LiteRT, Core ML"),
    box("rest", [223.5, 118, 111.5, 43.5], "REST API", "HTTP, JSON"),
    box("security", [223.5, 192.5, 111.5, 43.5], "Spring Security", "JWT 토큰 인증"),
    box("limit", [223.5, 266.5, 111.5, 43.5], "요청 제한", "Rate Limit"),
    box("csm", [390, 118, 191, 43.5], "Controller, Service, Mapper", "요청과 응답, 업무 규칙, SQL"),
    box("domain", [390, 192.5, 191, 86], "도메인 패키지", "인증, 회원, 그룹, 초대", "미션, 제출, 피드", "댓글, 반응, 콕찌르기, 알림", "달력, 인사이트, 배지, 마스코트"),
    box("common", [390, 309.5, 191, 74.5], "공통 모듈", "파일 저장 (로컬, S3)", "커밋 후 이벤트 비동기 처리", "공통 예외 처리"),
    box("jobs", [390, 396.5, 191, 74], "자동 작업", "매분 미션 발행, 마감", "매월 1일 인사이트 생성", "매일 03:30 배지 점검"),
    box("fallback", [390, 495, 191, 31], "실패하면 기본 미션으로 대체"),
    box("mysql", [636.5, 118, 118, 62], "MySQL (RDS)", "Flyway", "로컬은 MariaDB"),
    box("s3", [636.5, 217, 118, 62], "Amazon S3", "비공개 버킷", "presigned URL"),
    box("vision", [636.5, 315.5, 118, 44], "비전 AI 서비스", "Lambda, ONNX"),
    box("bedrock", [636.5, 408.5, 118, 43.5], "Amazon Bedrock", "LLM 미션 생성"),
  ],
  edges: [
    flow("ios", "rest", [[168, 136.5], [223.5, 136.5]]),
    flow("android", "rest", [[168, 204.5], [204.5, 204.5], [204.5, 149], [223.5, 149]]),
    flow("rest", "security", [[279, 161.5], [279, 192.5]]),
    flow("security", "limit", [[279, 236], [279, 266.5]]),
    flow("limit", "csm", [[335, 278.5], [371.5, 278.5], [371.5, 149], [390, 149]]),
    flow("csm", "mysql", [[581, 136.5], [636.5, 136.5]]),
    flow("csm", "domain", [[482, 161.5], [482, 192.5]]),
    flow("domain", "common", [[482, 278.5], [482, 309.5]]),
    flow("common", "s3", [[581, 322], [618, 322], [618, 266.5], [636.5, 266.5]]),
    flow("common", "vision", [[581, 346.5], [636.5, 346.5]]),
    flow("jobs", "bedrock", [[581, 433], [636.5, 433]]),
    flow("jobs", "fallback", [[482, 470.5], [482, 495]]),
  ],
};

export const haweDeployDiagram: Diagram = {
  alt: "HA'WE 배포 아키텍처. 모바일 앱, AWS의 VPC 안 EC2와 RDS, VPC 밖 S3와 Lambda, 외부 서비스의 연결 구성도",
  caption: "배포 구성.",
  viewBox: [18, 611, 771, 487],
  groups: [
    { x: 38, y: 632, w: 154.5, h: 445.5, title: "클라이언트" },
    { x: 236, y: 632, w: 370.5, h: 445.5, title: "AWS" },
    { x: 365.5, y: 656.5, w: 235, h: 408, title: "VPC", dashDot: true },
    { x: 378, y: 681.5, w: 210.5, h: 198, title: "퍼블릭 서브넷" },
    { x: 378, y: 910.5, w: 210.5, h: 142, title: "프라이빗 서브넷" },
    { x: 643.5, y: 632, w: 124, h: 445.5, title: "외부 서비스" },
  ],
  nodes: [
    box("mobile", [50.5, 706, 130, 43.5], "모바일 앱", "iOS, Android"),
    box("drawing", [50.5, 811.5, 130, 62], "그림 인식", "기기 안의 소형 CNN", "LiteRT, Core ML"),
    box("face", [50.5, 916, 130, 62.5], "얼굴 검출", "모자이크한 뒤 업로드", "ML Kit, Vision"),
    box("s3", [248, 811.5, 99.5, 62], "S3", "사진, 그림", "비공개 버킷"),
    box("ec2", [402.5, 706, 161, 43.5], "EC2, Docker, Spring Boot", "Java 25, JWT, MyBatis"),
    box("scheduler", [402.5, 774, 161, 43.5], "스케줄러, 비동기 처리", "틀 선택, 결과 재검증"),
    box("worker", [402.5, 836, 161, 31.5], "배지 발급 워커"),
    box("lambda", [248, 934.5, 99.5, 62], "비전 서비스", "Lambda, ONNX", "ECR 컨테이너"),
    box("rds", [402.5, 966, 161, 44], "RDS, MySQL", "테이블 21개"),
    box("bedrock", [656, 774, 99.5, 43.5], "Bedrock", "Claude Haiku 4.5"),
    box("evm", [656, 829.5, 99.5, 44], "EVM 체인", "미배포"),
  ],
  edges: [
    flow("mobile", "ec2", [[180.5, 724.5], [402.5, 724.5]], { start: "arrow", label: { x: 247.5, y: 719, text: "HTTP 8080, REST, JWT" } }),
    flow("ec2", "s3", [[402.5, 737], [334.5, 737], [334.5, 811.5]], { label: { x: 340, y: 777, text: "업로드" } }),
    flow("scheduler", "lambda", [[402.5, 805], [384.5, 805], [384.5, 895], [297.5, 895], [297.5, 934.5]], { start: "arrow", label: { x: 390.5, y: 898, text: "SDK 비동기 호출" } }),
    flow("scheduler", "bedrock", [[563.5, 792.5], [656, 792.5]], { start: "arrow", label: { x: 601, y: 787, text: "문장" } }),
    flow("worker", "evm", [[563.5, 848.5], [656, 848.5]], { dashed: true, label: { x: 598, y: 843, text: "web3j" } }),
    flow("ec2", "rds", [[563.5, 737], [582, 737], [582, 978.5], [563.5, 978.5]], { start: "arrow", label: { x: 552, y: 898, text: "JDBC" } }),
  ],
};
