import {
  Typography,
  TypographyBlockquote,
  TypographyCaption,
  TypographyH1,
  TypographyH2,
  TypographyH3,
  TypographyH4,
  TypographyInlineCode,
  TypographyLarge,
  TypographyLead,
  TypographyLink,
  TypographyExternalLink,
  TypographyList,
  TypographyOrderedList,
  TypographyMuted,
  TypographyP,
  TypographySmall,
  Typeset,
  type TypesetPreset,
  type TypographyVariant,
} from "../components/ui/typography";
import { Badge } from "../components/ui/badge";
import { Card } from "../components/ui/card";
import type { Story } from "../playground/types";

const TYPE_SCALE_ROWS = [
  {
    token: "text-h1",
    variant: "h1" as const,
    meta: "40px / 40px · -1.5px · Medium (500)",
    sample: "P.V UI Kit Design System",
  },
  {
    token: "text-h2",
    variant: "h2" as const,
    meta: "26px / 26px · -1px · Medium (500)",
    sample: "섹션 타이틀 · Section Heading",
  },
  {
    token: "text-h3",
    variant: "h3" as const,
    meta: "22px / 26.4px · -0.5px · Medium (500)",
    sample: "서브 섹션 · Sub Heading",
  },
  {
    token: "text-h4",
    variant: "h4" as const,
    meta: "18px / 21.6px · 0px · Medium (500)",
    sample: "카드 헤더 · Card Title",
  },
  {
    token: "text-base",
    variant: "p" as const,
    meta: "16px / 24px · 0px · Regular (400)",
    sample: "본문 기본 텍스트 — Pretendard 기반 가독성 최적화 본문입니다.",
  },
  {
    token: "text-sm",
    variant: "body" as const,
    meta: "14px / 20px · 0px · Regular (400)",
    sample: "UI 기본 본문 — 백오피스 테이블·폼·설명에 가장 널리 사용됩니다.",
  },
  {
    token: "text-caption",
    variant: "caption" as const,
    meta: "13px / 20.5px · +1px · Regular (400)",
    sample: "CAPTION · 보조 메타데이터 및 라벨 캡션",
  },
  {
    token: "text-xs",
    variant: "small" as const,
    meta: "12px / 16px · 0px · Medium (500)",
    sample: "Small label · 배지·힌트·타임스탬프",
  },
];

const SAMPLE_BY_VARIANT: Record<TypographyVariant, string> = {
  h1: "P.V UI Kit Typography",
  h2: "Design Tokens & Rhythm",
  h3: "Component Hierarchy",
  h4: "Readable Back-office UI",
  p: "P.V UI Kit 타이포그래피는 Pretendard와 Geist Mono 조합으로 한국어·영문·숫자 데이터를 또렷하게 전달합니다.",
  body: "기본 UI 본문 텍스트(14px / 20px)로 폼 설명, 테이블 셀, 알림 메시지에 사용합니다.",
  lead: "디자인 시스템의 모든 텍스트 요소는 라이트·다크 모드 토큰을 자동으로 따릅니다.",
  large: "총 결제 금액 ₩12,480,000",
  small: "마지막 동기화: 2분 전",
  caption: "P.V UI KIT · FOUNDATION 1953:8995",
  muted: "보조 설명이나 비활성 안내 문구에 사용합니다.",
  blockquote: "일관된 타이포 리듬은 복잡한 데이터 화면에서도 사용자의 시선을 자연스럽게 안내합니다.",
  inlineCode: "npm i pv-ui-kit",
  list: "list",
  orderedList: "orderedList",
  link: "결제 연동 가이드 보기",
  externalLink: "P.V UI Kit Figma 바로가기",
};

export const typographyStory: Story = {
  name: "Typography",
  section: "foundation",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-8995",
  controls: [
    {
      type: "select",
      name: "variant",
      label: "variant",
      options: [
        "h1",
        "h2",
        "h3",
        "h4",
        "p",
        "body",
        "lead",
        "large",
        "small",
        "caption",
        "muted",
        "blockquote",
        "inlineCode",
        "link",
        "externalLink",
      ],
      default: "h2",
    },
    {
      type: "select",
      name: "typesetPreset",
      label: "typeset preset",
      options: ["default", "docs", "chat", "compact"],
      default: "default",
    },
  ],
  render: (args) => {
    const variant = args.variant as TypographyVariant;
    const preset = args.typesetPreset as TypesetPreset;

    return (
      <div className="flex w-full max-w-[560px] flex-col gap-lg">
        <div className="rounded-radius-lg border border-border bg-card p-lg">
          <span className="mb-xs inline-block font-mono text-xs text-muted-foreground">
            variant=&quot;{variant}&quot;
          </span>
          <div>
            <Typography
              variant={variant}
              {...(variant === "link" || variant === "externalLink"
                ? { href: "#typography-preview", onClick: (e) => e.preventDefault() }
                : {})}
            >
              {SAMPLE_BY_VARIANT[variant]}
            </Typography>
          </div>
        </div>

        <div className="rounded-radius-lg border border-border bg-card p-lg">
          <div className="mb-sm flex items-center justify-between">
            <span className="font-mono text-xs text-muted-foreground">
              &lt;Typeset preset=&quot;{preset}&quot;&gt;
            </span>
            <Badge variant="secondary">{preset}</Badge>
          </div>
          <Typeset preset={preset}>
            <h4>릴리즈 요약</h4>
            <p>
              <code>pv-ui-kit</code>은 Figma 파운데이션 토큰을 그대로 공유합니다.{" "}
              <a href="#typography-preview" onClick={(e) => e.preventDefault()}>
                토큰 문서
              </a>
              에서 라이트·다크 변수를 확인할 수 있습니다.
            </p>
            <ul>
              <li>단방향 <code>margin-block-start</code> 흐름으로 스트리밍 응답에도 안정적</li>
              <li><code>not-typeset</code> 클래스로 내부 UI 카드 스타일 격리</li>
            </ul>
          </Typeset>
        </div>
      </div>
    );
  },
  code: (args) => {
    const variant = String(args.variant);
    const preset = String(args.typesetPreset);
    return [
      `import { Typography, Typeset } from "pv-ui-kit";`,
      ``,
      `export function TypographyDemo() {`,
      `  return (`,
      `    <div className="space-y-lg">`,
      `      <Typography variant="${variant}">`,
      `        ${SAMPLE_BY_VARIANT[variant as TypographyVariant]}`,
      `      </Typography>`,
      ``,
      `      <Typeset${preset !== "default" ? ` preset="${preset}"` : ""}>`,
      `        <h4>릴리즈 요약</h4>`,
      `        <p>`,
      `          <code>pv-ui-kit</code>은 Figma 파운데이션 토큰을 그대로 공유합니다.`,
      `        </p>`,
      `      </Typeset>`,
      `    </div>`,
      `  );`,
      `}`,
    ].join("\n");
  },
  gallery: (
    <div className="flex flex-col gap-2xl">
      {/* 1. P.V UI Kit Type Scale */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold text-muted-foreground">
          P.V UI Kit Type Scale (Figma 1953:8995 · Pretendard + Geist Mono)
        </span>
        <div className="divide-y divide-border rounded-radius-xl border border-border bg-card">
          {TYPE_SCALE_ROWS.map((row) => (
            <div
              key={row.token}
              className="grid gap-xs px-lg py-md md:grid-cols-[200px_1fr] md:items-baseline"
            >
              <div className="flex flex-col gap-3xs">
                <code className="font-mono text-xs font-semibold text-link">
                  {row.token}
                </code>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {row.meta}
                </span>
              </div>
              <div className="min-w-0">
                <Typography variant={row.variant} className="mt-0">
                  {row.sample}
                </Typography>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Semantic Elements & Inline Helpers */}
      <div className="grid gap-lg lg:grid-cols-2">
        <div className="flex flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            Named Semantic Components
          </span>
          <div className="rounded-radius-xl border border-border bg-card p-lg">
            <TypographyH3>주문 정산 리포트</TypographyH3>
            <TypographyLead className="mt-xs">
              최근 30일 결제·환불 지표를 한눈에 요약합니다.
            </TypographyLead>
            <TypographyP>
              설정은 <TypographyInlineCode>pv-ui-kit/styles.css</TypographyInlineCode>를 한 번만
              불러오면 전역 토큰과 함께 자동 적용됩니다.
            </TypographyP>
            <TypographyBlockquote>
              “디자인 토큰을 단일 소스로 관리하면 피그마 변경이 코드까지 흔들림 없이 전달됩니다.”
            </TypographyBlockquote>
            <TypographyList>
              <li>
                <TypographyLarge className="inline text-sm">Pretendard</TypographyLarge> — 한글/영문 UI 본문 및 헤딩
              </li>
              <li>
                <TypographyInlineCode>Geist Mono</TypographyInlineCode> — 코드·로그·정렬 숫자
              </li>
            </TypographyList>
            <TypographyOrderedList>
              <li>테스트 API 키를 발급받습니다.</li>
              <li>결제창 SDK를 호출하고 승인 API로 검증합니다.</li>
            </TypographyOrderedList>
            <div className="mt-sm flex flex-col gap-2xs">
              <div className="flex flex-wrap items-center gap-md">
                <TypographyLink href="#guide" onClick={(e) => e.preventDefault()}>
                  내부 경로 링크 (link)
                </TypographyLink>
                <TypographyExternalLink
                  href="https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=4382-34"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  외부 링크 (externalLink)
                </TypographyExternalLink>
              </div>
              <span className="text-xs text-muted-foreground">
                외부 링크 = 파란색(text-link) + 2px 밑줄, 내부 링크 = 파란색(text-link, 호버 시 밑줄)
              </span>
              <div className="dark mt-xs flex flex-wrap items-center gap-md rounded-radius-md border border-border bg-background px-sm py-xs text-foreground">
                <span className="font-mono text-[10px] text-muted-foreground">Dark</span>
                <TypographyLink href="#guide-dark" onClick={(e) => e.preventDefault()}>
                  내부 경로 링크 (link)
                </TypographyLink>
                <TypographyExternalLink
                  href="https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=4382-34"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  외부 링크 (externalLink)
                </TypographyExternalLink>
              </div>
            </div>
            <div className="mt-md flex items-center justify-between border-t border-border pt-sm">
              <TypographyCaption>P.V UI KIT · TYPE SPEC</TypographyCaption>
              <div className="flex items-center gap-xs">
                <TypographySmall>v0.5.0</TypographySmall>
                <TypographyMuted>· Updated today</TypographyMuted>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Typeset Markdown Container + not-typeset Opt-out */}
        <div className="flex flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            Typeset Container (Markdown / HTML + not-typeset 격리)
          </span>
          <div className="rounded-radius-xl border border-border bg-card p-lg">
            <Typeset preset="docs">
              <h2>Typeset 문서 컨테이너</h2>
              <p>
                마크다운 렌더러 출력(<code>h1~h4</code>, <code>p</code>, <code>ul</code>,{" "}
                <code>blockquote</code>, <code>table</code>)을 <strong>단방향 리듬</strong>으로
                스타일링합니다.
              </p>
              <table>
                <thead>
                  <tr>
                    <th>Preset</th>
                    <th>용도</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>docs</code></td>
                    <td>가이드·블로그·긴 문서</td>
                  </tr>
                  <tr>
                    <td><code>chat</code></td>
                    <td>AI 메시지·대화 버블</td>
                  </tr>
                  <tr>
                    <td><code>compact</code></td>
                    <td>툴 출력·사이드 패널</td>
                  </tr>
                </tbody>
              </table>
              <Card className="not-typeset p-md">
                <div className="flex items-center justify-between gap-sm">
                  <span className="text-xs font-medium text-foreground">
                    not-typeset 격리 영역
                  </span>
                  <Badge variant="outline">Opted out</Badge>
                </div>
              </Card>
            </Typeset>
          </div>
        </div>
      </div>

      {/* 4. Heading Hierarchy Quick Reference */}
      <div className="flex flex-col gap-xs">
        <span className="text-xs font-semibold text-muted-foreground">
          Heading Hierarchy (H1 → H4)
        </span>
        <div className="flex flex-col gap-sm rounded-radius-xl border border-border bg-card p-lg">
          <TypographyH1>H1 — 40px Heading</TypographyH1>
          <TypographyH2>H2 — 26px Heading</TypographyH2>
          <TypographyH3>H3 — 22px Heading</TypographyH3>
          <TypographyH4>H4 — 18px Heading</TypographyH4>
        </div>
      </div>
    </div>
  ),
};
