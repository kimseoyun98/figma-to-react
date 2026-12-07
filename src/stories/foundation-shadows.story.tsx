import type { Story } from "../playground/types";

const SHADOW_SCALE = [
  { token: "shadow-2xs", usage: "인풋·버튼 미세 음영", css: "0 1px 0 0 rgba(0,0,0,0.05)" },
  { token: "shadow-xs", usage: "플로팅 액션·배지", css: "0 1px 2px 0 rgba(0,0,0,0.05)" },
  { token: "shadow-sm", usage: "카드·기본 서피스", css: "0 1px 3px 0 rgba(0,0,0,0.1)" },
  { token: "shadow-md", usage: "드롭다운·컨텍스트 메뉴", css: "0 4px 6px -1px rgba(0,0,0,0.1)" },
  { token: "shadow-lg", usage: "팝오버·호버카드·시트", css: "0 10px 15px -3px rgba(0,0,0,0.1)" },
  { token: "shadow-xl", usage: "모달·다이얼로그", css: "0 20px 25px -5px rgba(0,0,0,0.1)" },
  { token: "shadow-2xl", usage: "최상위 오버레이", css: "0 25px 50px -12px rgba(0,0,0,0.25)" },
  { token: "shadow-overlay", usage: "플로팅 패널 시맨틱 별칭 (= shadow-lg)", css: "0 10px 15px -3px rgba(0,0,0,0.1)" },
] as const;

const SHADOW_CLASS: Record<string, string> = {
  "2xs": "shadow-2xs",
  xs: "shadow-xs",
  sm: "shadow-sm",
  md: "shadow-md",
  lg: "shadow-lg",
  xl: "shadow-xl",
  "2xl": "shadow-2xl",
  overlay: "shadow-overlay",
};

export const foundationShadowsStory: Story = {
  name: "Shadows",
  section: "foundation",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-8997",
  controls: [
    {
      type: "select",
      name: "shadow",
      label: "shadow token",
      options: ["2xs", "xs", "sm", "md", "lg", "xl", "2xl", "overlay"],
      default: "md",
    },
  ],
  render: (args) => {
    const key = String(args.shadow);
    const cls = SHADOW_CLASS[key] ?? "shadow-md";
    const spec = SHADOW_SCALE.find((s) => s.token === cls) ?? SHADOW_SCALE[3];

    return (
      <div
        className={`flex h-32 w-64 flex-col items-center justify-center gap-xs rounded-radius-xl border border-border bg-card p-lg transition-shadow ${cls}`}
      >
        <code className="font-mono text-sm font-semibold text-foreground">
          {spec.token}
        </code>
        <span className="text-center text-xs text-muted-foreground">
          {spec.usage}
        </span>
      </div>
    );
  },
  code: (args) => {
    const cls = SHADOW_CLASS[String(args.shadow)] ?? "shadow-md";
    return [
      `/* P.V UI Kit Elevation / Shadows (Page 1953:8997) */`,
      `<div className="rounded-radius-xl border border-border bg-card ${cls}">`,
      `  Elevated Surface`,
      `</div>`,
    ].join("\n");
  },
  gallery: (
    <div className="grid grid-cols-1 gap-lg sm:grid-cols-2 lg:grid-cols-4">
      {SHADOW_SCALE.map((item) => (
        <div
          key={item.token}
          className={`flex flex-col justify-between gap-md rounded-radius-xl border border-border bg-card p-lg ${item.token}`}
        >
          <div className="flex flex-col gap-3xs">
            <code className="font-mono text-xs font-semibold text-primary">
              {item.token}
            </code>
            <span className="text-xs text-foreground">{item.usage}</span>
          </div>
          <code className="font-mono text-[10px] text-muted-foreground">
            {item.css}
          </code>
        </div>
      ))}
    </div>
  ),
};
