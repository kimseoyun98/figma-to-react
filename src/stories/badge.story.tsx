import { Badge, type BadgeProps, type BadgeState, type BadgeVariant } from "../components/ui/badge";
import type { Story } from "../playground/types";
import {
  AlertTriangleIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  CheckIcon,
  InfoIcon,
  PlusIcon,
  TrashIcon,
} from "../components/ui/icons";

const VARIANTS: BadgeVariant[] = [
  "primary",
  "secondary",
  "outline",
  "ghost",
  "destructive",
  "success",
  "warning",
  "info",
];

const STATES: BadgeState[] = ["default", "focus"];
const SIZES: NonNullable<BadgeProps["size"]>[] = ["sm", "default", "lg"];

const VARIANT_LABELS: Record<BadgeVariant, string> = {
  primary: "Primary",
  secondary: "Secondary",
  outline: "Outline",
  ghost: "Ghost",
  destructive: "Destructive",
  success: "Success",
  warning: "Warning",
  info: "Info",
};

function renderVariantIcon(variant: BadgeVariant) {
  switch (variant) {
    case "destructive":
      return <TrashIcon />;
    case "success":
      return <CheckCircleIcon />;
    case "warning":
      return <AlertTriangleIcon />;
    case "info":
      return <InfoIcon />;
    case "secondary":
      return <PlusIcon />;
    default:
      return <CheckIcon />;
  }
}

function BadgeMatrixPanel({ theme }: { theme: "light" | "dark" }) {
  const isDark = theme === "dark";
  return (
    <div
      className={
        isDark
          ? "dark flex flex-col gap-lg rounded-radius-xl border border-border bg-background p-md text-foreground"
          : "flex flex-col gap-lg rounded-radius-xl border border-border bg-background p-md text-foreground"
      }
    >
      <div className="flex items-center justify-between border-b border-border pb-xs">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {isDark ? "Dark Theme (.dark)" : "Light Theme (:root)"}
        </span>
        <span className="font-mono text-xs text-muted-foreground">
          8 variants × 3 sizes × 2 states
        </span>
      </div>

      {/* Variant (8) × Size (3) × State (2) */}
      <div className="flex flex-col gap-md">
        {SIZES.map((sz) => (
          <div key={sz} className="flex flex-col gap-xs">
            <span className="font-mono text-xs font-medium text-muted-foreground">
              size=&quot;{sz}&quot;
            </span>
            {STATES.map((st) => (
              <div key={`${sz}-${st}`} className="flex flex-wrap items-center gap-xs">
                <span className="w-14 text-xs text-muted-foreground">
                  {st === "default" ? "Default" : "Focus"}
                </span>
                {VARIANTS.map((v) => (
                  <Badge key={`${sz}-${st}-${v}`} variant={v} size={sz} state={st}>
                    {VARIANT_LABELS[v]}
                  </Badge>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* leftIcon 포함 예시 (8종) */}
      <div className="flex flex-col gap-xs border-t border-border pt-sm">
        <span className="text-xs font-medium text-muted-foreground">With leftIcon (8 variants)</span>
        <div className="flex flex-wrap items-center gap-xs">
          {VARIANTS.map((v) => (
            <Badge key={`icon-${v}`} variant={v} leftIcon={renderVariantIcon(v)}>
              {VARIANT_LABELS[v]}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}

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
      leftIcon={args.showLeftIcon ? renderVariantIcon(args.variant as BadgeVariant) : undefined}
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
      {/* 1. Light & Dark 전체 매트릭스: Variant (8) × Size (3) × State (2) + leftIcon */}
      <div className="flex flex-col gap-md">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          1. Full Matrix — Variant (8) × Size (3) × State (2) &amp; leftIcon (Light / Dark)
        </span>
        <BadgeMatrixPanel theme="light" />
        <BadgeMatrixPanel theme="dark" />
      </div>

      {/* 2. Figma Examples (Node 1953:31221) + 상태 배지 예시 */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          2. Figma Examples (Node 1953:31221) &amp; Status Badges
        </span>
        <div className="flex flex-wrap items-center gap-md">
          <Badge variant="primary">Badge</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="destructive" leftIcon={<TrashIcon />}>
            Destructive
          </Badge>
          <Badge variant="destructive">1</Badge>
          <Badge variant="success" leftIcon={<CheckCircleIcon />}>
            정상
          </Badge>
          <Badge variant="warning" leftIcon={<AlertTriangleIcon />}>
            주의
          </Badge>
          <Badge variant="info" leftIcon={<InfoIcon />}>
            안내
          </Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="outline" rightIcon={<ArrowRightIcon />}>
            Outline
          </Badge>
        </div>
      </div>

      {/* 3. 아이콘·스피너 슬롯 */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          3. Icons &amp; Spinner
        </span>
        <div className="flex flex-wrap items-center gap-sm">
          <Badge variant="success" leftIcon={<CheckIcon />}>
            완료됨
          </Badge>
          <Badge variant="secondary" leftIcon={<PlusIcon />}>
            새 항목
          </Badge>
          <Badge variant="warning" loading>
            대기 중
          </Badge>
          <Badge variant="destructive" loading>
            처리 중
          </Badge>
          <Badge variant="info" loading>
            동기화 중
          </Badge>
        </div>
      </div>
    </div>
  ),
};
