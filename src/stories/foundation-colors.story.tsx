import * as React from "react";
import { Check, Copy } from "lucide-react";
import type { Story } from "../playground/types";

interface ColorTokenSpec {
  name: string;
  twBg: string;
  cssVar: string;
  lightHex: string;
  darkHex: string;
  usage: string;
}

const CORE_TOKENS: ColorTokenSpec[] = [
  { name: "background", twBg: "bg-background", cssVar: "--background", lightHex: "#ffffff", darkHex: "#0a0a0a", usage: "페이지 기본 배경" },
  { name: "foreground", twBg: "bg-foreground", cssVar: "--foreground", lightHex: "#000000", darkHex: "#fafafa", usage: "기본 본문·제목 텍스트" },
  { name: "card", twBg: "bg-card", cssVar: "--card", lightHex: "#ffffff", darkHex: "#171717", usage: "카드·입력 필드 표면" },
  { name: "popover", twBg: "bg-popover", cssVar: "--popover", lightHex: "#ffffff", darkHex: "#171717", usage: "드롭다운·팝오버 표면" },
  { name: "primary", twBg: "bg-primary", cssVar: "--primary", lightHex: "#2563eb", darkHex: "#2563eb", usage: "주요 액션·강조 (Blue 600 · 라이트·다크 동일 · fg #ffffff)" },
  { name: "link", twBg: "bg-link", cssVar: "--link", lightHex: "#2563eb", darkHex: "#60a5fa", usage: "링크·파란 강조 글자 (Blue 600 / 400 · 배경 대비 5.17 / 7.79)" },
  { name: "secondary", twBg: "bg-secondary", cssVar: "--secondary", lightHex: "#f5f5f5", darkHex: "#262626", usage: "보조 버튼·배지 배경" },
  { name: "muted", twBg: "bg-muted", cssVar: "--muted", lightHex: "#f5f5f5", darkHex: "#262626", usage: "서브 영역·비활성 표면" },
  { name: "muted-foreground", twBg: "bg-muted-foreground", cssVar: "--muted-foreground", lightHex: "#737373", darkHex: "#a3a3a3", usage: "보조 텍스트·플레이스홀더" },
  { name: "tertiary-foreground", twBg: "bg-tertiary-foreground", cssVar: "--tertiary-foreground", lightHex: "#a3a3a3", darkHex: "#737373", usage: "3차 약한 아이콘·줄 번호" },
  { name: "border", twBg: "bg-border", cssVar: "--border", lightHex: "#e5e5e5", darkHex: "#262626", usage: "구분선·카드 테두리" },
  { name: "input", twBg: "bg-input", cssVar: "--input", lightHex: "#e5e5e5", darkHex: "#262626", usage: "입력 컨트롤 테두리" },
  { name: "ring", twBg: "bg-ring", cssVar: "--ring", lightHex: "#d4d4d4", darkHex: "#737373", usage: "포커스 링" },
];

const STATUS_TOKENS: ColorTokenSpec[] = [
  { name: "destructive", twBg: "bg-destructive", cssVar: "--destructive", lightHex: "#dc2626", darkHex: "#dc2626", usage: "삭제·오류·경고 액션 (Red 600 · fg #ffffff)" },
  { name: "ring-destructive", twBg: "bg-ring-destructive", cssVar: "--ring-destructive", lightHex: "#fecaca", darkHex: "#dc2626", usage: "오류 입력 포커스 링" },
  { name: "success", twBg: "bg-success", cssVar: "--success", lightHex: "#16a34a", darkHex: "#4ade80", usage: "성공·완료·추가(Diff) (Green 600 / 400 · fg #ffffff / #0a0a0a)" },
  { name: "warning", twBg: "bg-warning", cssVar: "--warning", lightHex: "#d97706", darkHex: "#fbbf24", usage: "주의·대기 상태 (Amber 600 / 400 · fg #ffffff / #0a0a0a)" },
  { name: "info", twBg: "bg-info", cssVar: "--info", lightHex: "#2563eb", darkHex: "#60a5fa", usage: "정보 안내 (Blue 600 / 400 · fg #ffffff / #0a0a0a)" },
  { name: "tooltip", twBg: "bg-tooltip", cssVar: "--tooltip", lightHex: "#000000", darkHex: "#262626", usage: "툴팁 다크 칩 배경" },
];

const CHART_TOKENS: ColorTokenSpec[] = [
  { name: "chart-1", twBg: "bg-chart-1", cssVar: "--chart-1", lightHex: "#93c5fd", darkHex: "#93c5fd", usage: "차트 시리즈 1 (Blue 300)" },
  { name: "chart-2", twBg: "bg-chart-2", cssVar: "--chart-2", lightHex: "#3b82f6", darkHex: "#60a5fa", usage: "차트 시리즈 2 (Blue 500)" },
  { name: "chart-3", twBg: "bg-chart-3", cssVar: "--chart-3", lightHex: "#2563eb", darkHex: "#3b82f6", usage: "차트 시리즈 3 (Blue 600)" },
  { name: "chart-4", twBg: "bg-chart-4", cssVar: "--chart-4", lightHex: "#1d4ed8", darkHex: "#2563eb", usage: "차트 시리즈 4 (Blue 700)" },
  { name: "chart-5", twBg: "bg-chart-5", cssVar: "--chart-5", lightHex: "#1e40af", darkHex: "#1d4ed8", usage: "차트 시리즈 5 (Blue 800)" },
];

const PERSON_TOKENS: ColorTokenSpec[] = [
  { name: "person-1", twBg: "bg-person-1", cssVar: "--person-1", lightHex: "#2563eb", darkHex: "#2563eb", usage: "팀원 아바타 1 (Blue 600 · 흰 글자 대비 5.17:1)" },
  { name: "person-2", twBg: "bg-person-2", cssVar: "--person-2", lightHex: "#7c3aed", darkHex: "#7c3aed", usage: "팀원 아바타 2 (Violet 600 · 흰 글자 대비 5.70:1)" },
  { name: "person-3", twBg: "bg-person-3", cssVar: "--person-3", lightHex: "#047857", darkHex: "#047857", usage: "팀원 아바타 3 (Emerald 700 · 흰 글자 대비 5.48:1)" },
  { name: "person-4", twBg: "bg-person-4", cssVar: "--person-4", lightHex: "#b45309", darkHex: "#b45309", usage: "팀원 아바타 4 (Amber 700 · 흰 글자 대비 5.02:1)" },
  { name: "person-5", twBg: "bg-person-5", cssVar: "--person-5", lightHex: "#e11d48", darkHex: "#e11d48", usage: "팀원 아바타 5 (Rose 600 · 흰 글자 대비 4.70:1)" },
  { name: "person-6", twBg: "bg-person-6", cssVar: "--person-6", lightHex: "#0e7490", darkHex: "#0e7490", usage: "팀원 아바타 6 (Cyan 700 · 흰 글자 대비 5.36:1)" },
  { name: "person-7", twBg: "bg-person-7", cssVar: "--person-7", lightHex: "#c2410c", darkHex: "#c2410c", usage: "팀원 아바타 7 (Orange 700 · 흰 글자 대비 5.18:1)" },
  { name: "person-8", twBg: "bg-person-8", cssVar: "--person-8", lightHex: "#c026d3", darkHex: "#c026d3", usage: "팀원 아바타 8 (Fuchsia 600 · 흰 글자 대비 4.71:1)" },
  { name: "person-foreground", twBg: "bg-person-foreground", cssVar: "--person-foreground", lightHex: "#ffffff", darkHex: "#ffffff", usage: "팀원 아바타 이니셜 글자색 (라이트·다크 동일)" },
];

const SIDEBAR_TOKENS: ColorTokenSpec[] = [
  { name: "sidebar", twBg: "bg-sidebar", cssVar: "--sidebar", lightHex: "#ffffff", darkHex: "#171717", usage: "사이드바 기본 배경" },
  { name: "sidebar-foreground", twBg: "bg-sidebar-foreground", cssVar: "--sidebar-foreground", lightHex: "#404040", darkHex: "#fafafa", usage: "사이드바 메뉴 텍스트" },
  { name: "sidebar-primary", twBg: "bg-sidebar-primary", cssVar: "--sidebar-primary", lightHex: "#2563eb", darkHex: "#2563eb", usage: "사이드바 주요 강조 (Blue 600 · 라이트·다크 동일 · fg #ffffff)" },
  { name: "sidebar-accent", twBg: "bg-sidebar-accent", cssVar: "--sidebar-accent", lightHex: "#f5f5f5", darkHex: "#262626", usage: "사이드바 호버·활성 배경" },
  { name: "sidebar-accent-hover", twBg: "bg-sidebar-accent-hover", cssVar: "--sidebar-accent-hover", lightHex: "#e5e5e5", darkHex: "#404040", usage: "사이드바 활성 항목 호버 배경" },
  { name: "sidebar-border", twBg: "bg-sidebar-border", cssVar: "--sidebar-border", lightHex: "#e5e5e5", darkHex: "#262626", usage: "사이드바 경계선" },
];

function SwatchCard({
  token,
  showCssVar,
}: {
  token: ColorTokenSpec;
  showCssVar: boolean;
}) {
  const [copied, setCopied] = React.useState(false);

  const copyToken = async () => {
    const text = showCssVar ? `var(${token.cssVar})` : token.twBg;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      /* ignore */
    }
  };

  return (
    <button
      type="button"
      onClick={copyToken}
      className="group flex flex-col overflow-hidden rounded-radius-lg border border-border bg-card text-left transition-colors hover:border-foreground/30"
      title={`클릭하여 ${showCssVar ? token.cssVar : token.twBg} 복사`}
    >
      <div className={`relative h-14 w-full border-b border-border ${token.twBg}`}>
        <span
          className={`absolute end-xs top-xs inline-flex items-center gap-3xs rounded-radius-sm bg-card/90 px-1.5 py-3xs font-mono text-[10px] text-foreground shadow-2xs transition-opacity ${
            copied ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          }`}
        >
          {copied ? <Check className="size-3 text-success" /> : <Copy className="size-3" />}
          {copied ? "Copied" : "Copy"}
        </span>
      </div>
      <div className="flex flex-col gap-3xs p-sm">
        <span className="font-mono text-xs font-semibold text-foreground">
          {showCssVar ? token.cssVar : token.name}
        </span>
        <span className="font-mono text-[11px] text-muted-foreground">
          {token.lightHex} / {token.darkHex}
        </span>
        <span className="text-[11px] text-muted-foreground">{token.usage}</span>
      </div>
    </button>
  );
}

function ColorPreview({
  group,
  showCssVar,
}: {
  group: string;
  showCssVar: boolean;
}) {
  const list =
    group === "status"
      ? STATUS_TOKENS
      : group === "chart"
        ? CHART_TOKENS
        : group === "person"
          ? PERSON_TOKENS
          : group === "sidebar"
            ? SIDEBAR_TOKENS
            : CORE_TOKENS.slice(0, 6);

  return (
    <div className="grid w-full max-w-[680px] grid-cols-2 gap-sm sm:grid-cols-3">
      {list.map((token) => (
        <SwatchCard key={token.name} token={token} showCssVar={showCssVar} />
      ))}
    </div>
  );
}

export const foundationColorsStory: Story = {
  name: "Colors",
  section: "foundation",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-8994",
  controls: [
    {
      type: "select",
      name: "group",
      label: "palette group",
      options: ["semantic", "status", "chart", "person", "sidebar"],
      default: "semantic",
    },
    {
      type: "boolean",
      name: "showCssVar",
      label: "show CSS var",
      default: false,
    },
  ],
  render: (args) => (
    <ColorPreview
      group={String(args.group)}
      showCssVar={Boolean(args.showCssVar)}
    />
  ),
  code: () =>
    [
      `/* src/tokens.css — 라이트/다크 RGB 채널 토큰 (단일 소스) */`,
      `:root {`,
      `  --primary: 37 99 235;       /* #2563eb · Blue 600 */`,
      `  --destructive: 220 38 38;    /* #dc2626 · Red 600 */`,
      `  --border: 229 229 229;       /* #e5e5e5 · Neutral 200 */`,
      `}`,
      ``,
      `/* Tailwind 유틸리티 (불투명도 수정자 지원) */`,
      `<div className="bg-primary text-primary-foreground border border-border" />`,
      `<a className="text-link hover:underline" />`,
    ].join("\n"),
  gallery: (
    <div className="flex flex-col gap-2xl">
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold text-muted-foreground">
          Core Semantic Tokens (클릭하여 복사 · Light / Dark Hex)
        </span>
        <div className="grid grid-cols-2 gap-sm sm:grid-cols-3 lg:grid-cols-4">
          {CORE_TOKENS.map((t) => (
            <SwatchCard key={t.name} token={t} showCssVar={false} />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold text-muted-foreground">
          Status &amp; Feedback
        </span>
        <div className="grid grid-cols-2 gap-sm sm:grid-cols-3 lg:grid-cols-6">
          {STATUS_TOKENS.map((t) => (
            <SwatchCard key={t.name} token={t} showCssVar={false} />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold text-muted-foreground">
          Chart Blue 5-Step Palette (Page 1999:12481)
        </span>
        <div className="grid grid-cols-2 gap-sm sm:grid-cols-5">
          {CHART_TOKENS.map((t) => (
            <SwatchCard key={t.name} token={t} showCssVar={false} />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold text-muted-foreground">
          Person Categorical Palette (팀원 아바타 8색 + Foreground)
        </span>
        <div className="grid grid-cols-2 gap-sm sm:grid-cols-3 lg:grid-cols-5">
          {PERSON_TOKENS.map((t) => (
            <SwatchCard key={t.name} token={t} showCssVar={false} />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold text-muted-foreground">
          Sidebar Semantic Palette (Node 2047:13443)
        </span>
        <div className="grid grid-cols-2 gap-sm sm:grid-cols-5">
          {SIDEBAR_TOKENS.map((t) => (
            <SwatchCard key={t.name} token={t} showCssVar={false} />
          ))}
        </div>
      </div>
    </div>
  ),
};
