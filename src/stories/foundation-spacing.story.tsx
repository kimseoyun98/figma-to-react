import type { Story } from "../playground/types";

const SPACING_SCALE = [
  { token: "3xs", px: 2 },
  { token: "2xs", px: 4 },
  { token: "xs", px: 8 },
  { token: "sm", px: 12 },
  { token: "md", px: 16 },
  { token: "lg", px: 20 },
  { token: "xl", px: 24 },
  { token: "2xl", px: 32 },
  { token: "3xl", px: 40 },
  { token: "4xl", px: 48 },
  { token: "5xl", px: 64 },
  { token: "6xl", px: 80 },
  { token: "7xl", px: 96 },
  { token: "8xl", px: 112 },
  { token: "9xl", px: 128 },
  { token: "10xl", px: 144 },
] as const;

const RADIUS_SCALE = [
  { token: "rounded-radius-none", px: "0px", cls: "rounded-radius-none" },
  { token: "rounded-radius-sm", px: "6px", cls: "rounded-radius-sm" },
  { token: "rounded-radius-md", px: "8px", cls: "rounded-radius-md" },
  { token: "rounded-radius", px: "10px", cls: "rounded-radius" },
  { token: "rounded-radius-xl", px: "14px", cls: "rounded-radius-xl" },
  { token: "rounded-radius-2xl", px: "16px", cls: "rounded-radius-2xl" },
  { token: "rounded-radius-3xl", px: "22px", cls: "rounded-radius-3xl" },
  { token: "rounded-radius-4xl", px: "26px", cls: "rounded-radius-4xl" },
  { token: "rounded-radius-full", px: "9999px", cls: "rounded-radius-full" },
] as const;

const BREAKPOINTS = [
  { token: "sm", width: "640px", desc: "모바일 가로 / 소형 태블릿" },
  { token: "md", width: "768px", desc: "태블릿" },
  { token: "lg", width: "1024px", desc: "소형 데스크톱 / 노트북" },
  { token: "xl", width: "1280px", desc: "표준 데스크톱" },
  { token: "2xl", width: "1536px", desc: "와이드 모니터" },
] as const;

const PADDING_CLASS: Record<string, string> = {
  "3xs": "p-3xs",
  "2xs": "p-2xs",
  xs: "p-xs",
  sm: "p-sm",
  md: "p-md",
  lg: "p-lg",
  xl: "p-xl",
  "2xl": "p-2xl",
};

const RADIUS_CLASS: Record<string, string> = {
  none: "rounded-radius-none",
  sm: "rounded-radius-sm",
  md: "rounded-radius-md",
  default: "rounded-radius",
  xl: "rounded-radius-xl",
  "2xl": "rounded-radius-2xl",
  "3xl": "rounded-radius-3xl",
  full: "rounded-radius-full",
};

export const foundationSpacingStory: Story = {
  name: "Spacing & Radius",
  section: "foundation",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=4097-39",
  controls: [
    {
      type: "select",
      name: "padding",
      label: "padding token",
      options: ["3xs", "2xs", "xs", "sm", "md", "lg", "xl", "2xl"],
      default: "md",
    },
    {
      type: "select",
      name: "radius",
      label: "radius token",
      options: ["none", "sm", "md", "default", "xl", "2xl", "3xl", "full"],
      default: "default",
    },
  ],
  render: (args) => {
    const padKey = String(args.padding);
    const radKey = String(args.radius);
    const padCls = PADDING_CLASS[padKey] ?? "p-md";
    const radCls = RADIUS_CLASS[radKey] ?? "rounded-radius";
    const px = SPACING_SCALE.find((s) => s.token === padKey)?.px ?? 16;

    return (
      <div className="flex flex-col items-center gap-md">
        <div
          className={`border border-dashed border-primary/50 bg-primary/10 transition-all ${padCls} ${radCls}`}
        >
          <div
            className={`flex h-20 w-44 flex-col items-center justify-center border border-border bg-card shadow-xs ${radCls}`}
          >
            <span className="font-mono text-xs font-semibold text-foreground">
              {padCls} ({px}px)
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">{radCls}</span>
          </div>
        </div>
      </div>
    );
  },
  code: (args) => {
    const padCls = PADDING_CLASS[String(args.padding)] ?? "p-md";
    const radCls = RADIUS_CLASS[String(args.radius)] ?? "rounded-radius";
    return [
      `/* P.V UI Kit Spacing (Page 4097:39) & Radius (Page 4098:25) */`,
      `<div className="${padCls} ${radCls} border border-border bg-card">`,
      `  Content`,
      `</div>`,
    ].join("\n");
  },
  gallery: (
    <div className="flex flex-col gap-2xl">
      {/* 1. 16-Step Spacing Scale */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold text-muted-foreground">
          Spacing Scale — 16 Steps (Figma 4097:39)
        </span>
        <div className="divide-y divide-border rounded-radius-xl border border-border bg-card">
          {SPACING_SCALE.map((item) => (
            <div
              key={item.token}
              className="grid grid-cols-[90px_60px_1fr] items-center gap-sm px-md py-xs"
            >
              <code className="font-mono text-xs font-semibold text-primary">
                {item.token}
              </code>
              <span className="font-mono text-xs text-muted-foreground">
                {item.px}px
              </span>
              <div className="flex items-center">
                <div
                  className="h-3 rounded-radius-sm bg-primary/80"
                  style={{ width: `${item.px}px` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Border Radius Scale */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold text-muted-foreground">
          Border Radius Scale (Figma 4098:25)
        </span>
        <div className="grid grid-cols-2 gap-sm sm:grid-cols-3 lg:grid-cols-5">
          {RADIUS_SCALE.map((item) => (
            <div
              key={item.token}
              className="flex flex-col items-center gap-xs rounded-radius-lg border border-border bg-card p-md"
            >
              <div
                className={`size-14 border-2 border-primary bg-primary/10 ${item.cls}`}
              />
              <code className="font-mono text-[11px] font-semibold text-foreground">
                {item.token.replace("rounded-", "")}
              </code>
              <span className="font-mono text-[11px] text-muted-foreground">
                {item.px}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Breakpoints */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold text-muted-foreground">
          Responsive Breakpoints (Figma 4093:14809 · Tailwind v3 기본과 1:1)
        </span>
        <div className="divide-y divide-border rounded-radius-xl border border-border bg-card">
          {BREAKPOINTS.map((bp) => (
            <div
              key={bp.token}
              className="grid grid-cols-[80px_100px_1fr] items-center gap-sm px-md py-xs text-xs"
            >
              <code className="font-mono font-semibold text-primary">{bp.token}:</code>
              <span className="font-mono text-foreground">{bp.width}</span>
              <span className="text-muted-foreground">{bp.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
};
