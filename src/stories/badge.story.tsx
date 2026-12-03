import { Badge, type BadgeProps, type BadgeState, type BadgeVariant } from "../components/ui/badge";
import type { Story } from "../playground/types";
import { ArrowRightIcon, CheckIcon, PlusIcon, TrashIcon } from "../components/ui/icons";

const VARIANTS: BadgeVariant[] = [
  "primary",
  "secondary",
  "outline",
  "ghost",
  "destructive",
];

const STATES: BadgeState[] = ["default", "focus"];
const SIZES: NonNullable<BadgeProps["size"]>[] = ["sm", "default", "lg"];

export const badgeStory: Story = {
  name: "Badge",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-31170",
  controls: [
    { type: "select", name: "variant", label: "Variant", options: VARIANTS, default: "primary" },
    { type: "select", name: "state", label: "State", options: STATES, default: "default" },
    { type: "select", name: "size", label: "Size", options: SIZES, default: "default" },
    { type: "boolean", name: "showLeftIcon", label: "Show left icon", default: false },
    { type: "boolean", name: "showRightIcon", label: "Show right icon", default: false },
    { type: "boolean", name: "loading", label: "Show spinner", default: false },
    { type: "text", name: "label", label: "Label", default: "Label" },
  ],
  render: (args) => (
    <Badge
      variant={args.variant as BadgeVariant}
      state={args.state as BadgeState}
      size={args.size as BadgeProps["size"]}
      leftIcon={args.showLeftIcon ? <CheckIcon /> : undefined}
      rightIcon={args.showRightIcon ? <ArrowRightIcon /> : undefined}
      loading={Boolean(args.loading)}
    >
      {String(args.label)}
    </Badge>
  ),
  code: (args) => {
    const imports = ["Badge"];
    if (args.showLeftIcon && !args.loading) imports.push("CheckIcon");
    if (args.showRightIcon) imports.push("ArrowRightIcon");
    const props = [
      args.variant !== "primary" ? `variant="${String(args.variant)}"` : "",
      args.state !== "default" ? `state="${String(args.state)}"` : "",
      args.size !== "default" ? `size="${String(args.size)}"` : "",
      args.loading ? "loading" : args.showLeftIcon ? "leftIcon={<CheckIcon />}" : "",
      args.showRightIcon ? "rightIcon={<ArrowRightIcon />}" : "",
    ].filter(Boolean);

    return `import { ${imports.join(", ")} } from "pv-ui-kit";

export function BadgeDemo() {
  return (
    <Badge${props.length ? ` ${props.join(" ")}` : ""}>
      ${String(args.label)}
    </Badge>
  );
}`;
  },
  gallery: (
    <div className="flex flex-col gap-2xl">
      {/* 1. Figma ComponentSet 5×2 매트릭스 (Variant × State, Node 1953:31170) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Figma ComponentSet — Variant (5) × State (Default / Focus, Node 1953:31170)
        </span>
        <div className="flex flex-col gap-md">
          {STATES.map((st) => (
            <div key={st} className="flex flex-wrap items-center gap-md">
              <span className="w-16 text-xs text-muted-foreground">
                {st === "default" ? "Default" : "Focus"}
              </span>
              {VARIANTS.map((v) => (
                <Badge key={`${st}-${v}`} variant={v} state={st}>
                  Label
                </Badge>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 2. Figma Examples (Node 1953:31221) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Figma Examples (Node 1953:31221)
        </span>
        <div className="flex flex-wrap items-center gap-md">
          <Badge variant="primary">Badge</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="destructive" leftIcon={<TrashIcon />}>
            Destructive
          </Badge>
          <Badge variant="destructive">1</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="outline" rightIcon={<ArrowRightIcon />}>
            Outline
          </Badge>
        </div>
      </div>

      {/* 3. 아이콘·스피너 슬롯 & 확장 크기 */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Icons, Spinner &amp; Sizes (sm 18px / default 20px / lg 24px)
        </span>
        <div className="flex flex-wrap items-center gap-sm">
          <Badge variant="primary" leftIcon={<CheckIcon />}>
            완료됨
          </Badge>
          <Badge variant="secondary" leftIcon={<PlusIcon />}>
            새 항목
          </Badge>
          <Badge variant="destructive" loading>
            처리 중
          </Badge>
          <Badge size="sm" variant="secondary">
            Small 18px
          </Badge>
          <Badge size="default" variant="secondary">
            Default 20px
          </Badge>
          <Badge size="lg" variant="secondary">
            Large 24px
          </Badge>
        </div>
      </div>
    </div>
  ),
};
