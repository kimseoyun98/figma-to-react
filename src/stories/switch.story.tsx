import { Switch } from "../components/ui/switch";
import type { SwitchProps } from "../components/ui/switch";
import { Badge } from "../components/ui/badge";
import type { Story } from "../playground/types";

const SIZES: NonNullable<SwitchProps["size"]>[] = ["small", "default", "lg"];
const LAYOUTS: NonNullable<SwitchProps["layout"]>[] = ["inline", "block"];
const WEIGHTS: NonNullable<SwitchProps["weight"]>[] = ["medium", "normal"];

export const switchStory: Story = {
  name: "Switch",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-13000",
  controls: [
    { type: "select", name: "size", label: "size", options: SIZES, default: "default" },
    { type: "select", name: "layout", label: "layout", options: LAYOUTS, default: "inline" },
    { type: "select", name: "weight", label: "weight", options: WEIGHTS, default: "medium" },
    { type: "boolean", name: "checked", label: "checked", default: true },
    { type: "boolean", name: "cardStyle", label: "card style", default: false },
    { type: "boolean", name: "flipped", label: "flipped", default: false },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
    { type: "text", name: "label", label: "label", default: "Airplane Mode" },
    {
      type: "text",
      name: "description",
      label: "description",
      default: "모든 무선 통신 기능을 일시적으로 비활성화합니다.",
    },
  ],
  render: (args, setArg) => (
    <div className="w-[320px]">
      <Switch
        size={args.size as SwitchProps["size"]}
        layout={args.layout as SwitchProps["layout"]}
        weight={args.weight as SwitchProps["weight"]}
        checked={Boolean(args.checked)}
        onCheckedChange={(v) => setArg("checked", v)}
        cardStyle={Boolean(args.cardStyle)}
        flipped={Boolean(args.flipped)}
        disabled={Boolean(args.disabled)}
        label={args.label ? String(args.label) : undefined}
        description={args.description ? String(args.description) : undefined}
      />
    </div>
  ),
  gallery: (
    <div className="flex flex-col gap-2xl">
      {/* 1. Standalone Switch — 2 Sizes × 6 States */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Switch (Default 32×18 · Small 24×14 × 6 States)
        </span>
        <div className="flex flex-col gap-md">
          {(
            [
              { label: "Default (32×18)", size: "default" as const },
              { label: "Small (24×14)", size: "small" as const },
            ] as const
          ).map((row) => (
            <div key={row.size} className="flex flex-wrap items-center gap-lg">
              <span className="w-[110px] text-xs text-muted-foreground">{row.label}</span>
              <div className="flex flex-col items-center gap-2xs">
                <Switch size={row.size} />
                <span className="text-xs text-muted-foreground">Unchecked</span>
              </div>
              <div className="flex flex-col items-center gap-2xs">
                <Switch size={row.size} visualState="focus" />
                <span className="text-xs text-muted-foreground">Focus</span>
              </div>
              <div className="flex flex-col items-center gap-2xs">
                <Switch size={row.size} defaultChecked />
                <span className="text-xs text-muted-foreground">Checked</span>
              </div>
              <div className="flex flex-col items-center gap-2xs">
                <Switch size={row.size} defaultChecked visualState="focus" />
                <span className="text-xs text-muted-foreground">Checked Focus</span>
              </div>
              <div className="flex flex-col items-center gap-2xs">
                <Switch size={row.size} disabled />
                <span className="text-xs text-muted-foreground">Disabled</span>
              </div>
              <div className="flex flex-col items-center gap-2xs">
                <Switch size={row.size} defaultChecked disabled />
                <span className="text-xs text-muted-foreground">Checked Dis.</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Switch Group (Inline / Block × Medium / Normal × Disabled) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Switch Group (Inline / Block × Weight Medium / Normal)
        </span>
        <div className="grid grid-cols-1 gap-md sm:grid-cols-2">
          <div className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">Inline</span>
            <Switch label="Medium Unchecked" weight="medium" />
            <Switch label="Medium Checked" weight="medium" defaultChecked />
            <Switch label="Normal Checked" weight="normal" defaultChecked />
            <Switch label="Disabled" weight="medium" defaultChecked disabled />
          </div>
          <div className="flex max-w-[260px] flex-col gap-xs">
            <span className="text-xs text-muted-foreground">Block (240px)</span>
            <Switch layout="block" label="Block Medium" weight="medium" />
            <Switch layout="block" label="Block Checked" weight="medium" defaultChecked />
            <Switch layout="block" label="Block Normal" weight="normal" defaultChecked />
            <Switch layout="block" label="Block Disabled" weight="normal" disabled />
          </div>
        </div>
      </div>

      {/* 3. Rich Switch Container (Checked / Unchecked × Flipped + Slot) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Rich Switch Container (Unchecked / Checked × Flipped + Slot)
        </span>
        <div className="grid max-w-[540px] grid-cols-1 gap-sm sm:grid-cols-2">
          <Switch
            cardStyle
            label="자동 백업"
            description="매일 자정에 프로젝트 데이터를 백업합니다."
          />
          <Switch
            cardStyle
            flipped
            label="실시간 알림"
            description="중요한 변경 사항을 즉시 알려드립니다."
          />
          <Switch
            cardStyle
            defaultChecked
            label="2단계 인증 (2FA)"
            description="로그인 시 추가 인증 코드를 요구합니다."
          >
            <Badge variant="secondary">권장 보안 설정</Badge>
          </Switch>
          <Switch
            cardStyle
            flipped
            defaultChecked
            label="다크 모드 자동 전환"
            description="시스템 테마 설정을 자동으로 따릅니다."
          />
        </div>
      </div>
    </div>
  ),
};
