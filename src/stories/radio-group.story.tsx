import { Radio, RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import type { RadioGroupItemProps, RadioVisualState } from "../components/ui/radio-group";
import { Badge } from "../components/ui/badge";
import { Kbd } from "../components/ui/kbd";
import type { Story } from "../playground/types";

const OPTS = [
  {
    value: "starter",
    title: "Starter",
    desc: "개인 및 소규모 프로젝트용 무료 요금제",
    badge: "Free",
    shortcut: "1",
  },
  {
    value: "pro",
    title: "Pro",
    desc: "고급 협업 기능과 우선 지원이 포함된 플랜",
    badge: "추천",
    shortcut: "2",
  },
  {
    value: "enterprise",
    title: "Enterprise",
    desc: "대규모 전사 배포 및 맞춤형 보안 제공",
    badge: "문의",
    shortcut: "3",
  },
];

const RADIO_STATES: { key: RadioVisualState; label: string }[] = [
  { key: "default", label: "Default" },
  { key: "focus", label: "Focus" },
  { key: "error-focus", label: "Error Focus" },
  { key: "disabled", label: "Disabled" },
];

export const radioGroupStory: Story = {
  name: "Radio & Radio Group",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-15087",
  controls: [
    { type: "boolean", name: "cardStyle", label: "card style (Rich Radio)", default: false },
    { type: "boolean", name: "flipped", label: "flipped (우측 라디오)", default: false },
    {
      type: "select",
      name: "layout",
      label: "layout",
      options: ["block", "inline"],
      default: "block",
    },
    {
      type: "select",
      name: "weight",
      label: "weight",
      options: ["medium", "normal"],
      default: "medium",
    },
    { type: "boolean", name: "error", label: "error", default: false },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
  ],
  code: (args) => {
    const itemProps = [
      args.layout !== "block" ? `layout="${String(args.layout)}"` : "",
      args.weight !== "medium" ? `weight="${String(args.weight)}"` : "",
      args.cardStyle ? "cardStyle" : "",
      args.flipped ? "flipped" : "",
      args.error ? "error" : "",
    ]
      .filter(Boolean)
      .join(" ");
    const extra = itemProps ? ` ${itemProps}` : "";
    const disabledProp = args.disabled ? " disabled" : "";

    return `import { RadioGroup, RadioGroupItem } from "pv-ui-kit";

export function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="pro"${disabledProp}>
      <RadioGroupItem value="starter" title="Starter"${extra} />
      <RadioGroupItem value="pro" title="Pro"${extra} />
      <RadioGroupItem value="enterprise" title="Enterprise"${extra} />
    </RadioGroup>
  );
}`;
  },
  render: (args, setArg) => (
    <div className="w-[340px]">
      <RadioGroup
        value={String(args.value ?? "pro")}
        onValueChange={(v) => setArg("value", v)}
        disabled={Boolean(args.disabled)}
        className={args.layout === "inline" && !args.cardStyle ? "flex-row flex-wrap gap-md" : undefined}
      >
        {OPTS.map((o) => (
          <RadioGroupItem
            key={o.value}
            value={o.value}
            title={o.title}
            description={args.cardStyle ? o.desc : undefined}
            layout={args.layout as RadioGroupItemProps["layout"]}
            weight={args.weight as RadioGroupItemProps["weight"]}
            error={Boolean(args.error)}
            cardStyle={Boolean(args.cardStyle)}
            flipped={Boolean(args.flipped)}
            badge={args.cardStyle ? <Badge variant="secondary">{o.badge}</Badge> : null}
            shortcut={args.cardStyle ? <Kbd>{o.shortcut}</Kbd> : null}
          />
        ))}
      </RadioGroup>
    </div>
  ),
  gallery: (
    <div className="flex flex-col gap-xl">
      {/* 1. Radio 단독 8-상태 매트릭스 (Figma 1953:15087) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold text-muted-foreground">
          Radio Indicator (16×16 · Inner Dot 8×8)
        </span>
        <div className="grid max-w-[440px] grid-cols-5 items-center gap-md text-xs text-muted-foreground">
          <span />
          {RADIO_STATES.map((s) => (
            <span key={s.key} className="text-center">
              {s.label}
            </span>
          ))}

          <span>Unchecked</span>
          {RADIO_STATES.map((s) => (
            <div key={`off-${s.key}`} className="flex justify-center">
              <Radio
                name={`preview-off-${s.key}`}
                checked={false}
                readOnly
                visualState={s.key}
              />
            </div>
          ))}

          <span>Checked</span>
          {RADIO_STATES.map((s) => (
            <div key={`on-${s.key}`} className="flex justify-center">
              <Radio
                name={`preview-on-${s.key}`}
                checked
                readOnly
                visualState={s.key}
              />
            </div>
          ))}
        </div>
      </div>

      {/* 2. Radio Group (Figma 1953:15164): Layout × Weight × Disabled */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold text-muted-foreground">
          Radio Group (Inline / Block · Medium / Normal)
        </span>
        <div className="flex flex-wrap gap-2xl">
          <div className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">Block · Medium</span>
            <RadioGroup defaultValue="comfortable" className="w-[200px]">
              <RadioGroupItem value="default" title="Default" weight="medium" />
              <RadioGroupItem value="comfortable" title="Comfortable" weight="medium" />
              <RadioGroupItem value="compact" title="Compact" weight="medium" />
            </RadioGroup>
          </div>

          <div className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">Block · Normal · Disabled</span>
            <RadioGroup defaultValue="opt-1" disabled className="w-[200px]">
              <RadioGroupItem value="opt-1" title="Option One" weight="normal" />
              <RadioGroupItem value="opt-2" title="Option Two" weight="normal" />
            </RadioGroup>
          </div>

          <div className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">Inline · Normal</span>
            <RadioGroup defaultValue="all" className="flex-row gap-md">
              <RadioGroupItem value="all" title="전체" layout="inline" weight="normal" />
              <RadioGroupItem value="mentions" title="멘션만" layout="inline" weight="normal" />
              <RadioGroupItem value="none" title="없음" layout="inline" weight="normal" />
            </RadioGroup>
          </div>
        </div>
      </div>

      {/* 3. Rich Radio Container (Figma 2256:19124) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold text-muted-foreground">
          Rich Radio Container (Default / Flipped / Error / Shortcut)
        </span>
        <div className="grid max-w-[740px] grid-cols-1 gap-lg sm:grid-cols-2">
          <div className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">Default + Line 2 + Shortcut</span>
            <RadioGroup defaultValue="pro">
              {OPTS.map((o) => (
                <RadioGroupItem
                  key={o.value}
                  value={o.value}
                  title={o.title}
                  description={o.desc}
                  cardStyle
                  shortcut={<Kbd>{o.shortcut}</Kbd>}
                />
              ))}
            </RadioGroup>
          </div>

          <div className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">Flipped & Error & Disabled</span>
            <RadioGroup defaultValue="kube">
              <RadioGroupItem
                value="kube"
                title="Kubernetes"
                description="컨테이너 오케스트레이션 클러스터에서 실행"
                cardStyle
                flipped
              />
              <RadioGroupItem
                value="vm"
                title="Virtual Machine"
                description="전용 가상 머신 인스턴스 프로비저닝"
                cardStyle
                flipped
                error
              />
              <RadioGroupItem
                value="bare"
                title="Bare Metal"
                description="현재 리전에서는 선택할 수 없습니다."
                cardStyle
                flipped
                disabled
              />
            </RadioGroup>
          </div>
        </div>
      </div>
    </div>
  ),
};
