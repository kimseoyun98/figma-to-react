import {
  Button,
  IconButton,
  type ButtonProps,
  type ButtonState,
  type IconButtonProps,
  type IconButtonVariant,
} from "../components/ui/button";
import { ChevronRightIcon, PlusIcon } from "../components/ui/icons";
import type { Story } from "../playground/types";

const VARIANTS: NonNullable<ButtonProps["variant"]>[] = [
  "primary",
  "secondary",
  "outline",
  "ghost",
  "link",
  "destructive",
];

const ICON_VARIANTS: IconButtonVariant[] = [
  "primary",
  "secondary",
  "outline",
  "ghost",
  "destructive",
];

const SIZES: NonNullable<IconButtonProps["size"]>[] = ["xs", "sm", "default", "lg"];
const STATES: ButtonState[] = ["default", "hover", "focus", "invalid", "disabled"];

export const buttonStory: Story = {
  name: "Button",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-9005",
  controls: [
    { type: "select", name: "variant", label: "Variant", options: VARIANTS, default: "primary" },
    { type: "select", name: "size", label: "Size", options: SIZES, default: "default" },
    { type: "select", name: "state", label: "State", options: STATES, default: "default" },
    { type: "text", name: "children", label: "Label", default: "Label" },
    { type: "boolean", name: "icon", label: "Show left icon", default: false },
    { type: "boolean", name: "rightIcon", label: "Show right icon", default: false },
    { type: "boolean", name: "loading", label: "Show spinner", default: false },
    { type: "boolean", name: "pill", label: "Pill", default: false },
  ],
  render: (args) => (
    <Button
      variant={args.variant as ButtonProps["variant"]}
      size={args.size as ButtonProps["size"]}
      state={args.state as ButtonState}
      loading={Boolean(args.loading)}
      pill={Boolean(args.pill)}
      icon={args.icon ? <PlusIcon /> : undefined}
      rightIcon={args.rightIcon ? <ChevronRightIcon /> : undefined}
    >
      {String(args.children) || undefined}
    </Button>
  ),
  code: (args) => {
    const imports = ["Button"];
    if (args.icon && !args.loading) imports.push("PlusIcon");
    if (args.rightIcon && !args.loading) imports.push("ChevronRightIcon");

    const props = [
      args.variant !== "primary" ? `variant="${String(args.variant)}"` : "",
      args.size !== "default" ? `size="${String(args.size)}"` : "",
      args.state === "disabled"
        ? "disabled"
        : args.state === "invalid"
          ? "invalid"
          : args.state !== "default"
            ? `state="${String(args.state)}"`
            : "",
      args.loading ? "loading" : "",
      args.pill ? "pill" : "",
      args.icon && !args.loading ? "icon={<PlusIcon />}" : "",
      args.rightIcon && !args.loading ? "rightIcon={<ChevronRightIcon />}" : "",
    ].filter(Boolean);

    return `import { ${imports.join(", ")} } from "pv-ui-kit";

export function ButtonDemo() {
  return (
    <Button${props.length ? ` ${props.join(" ")}` : ""}>
      ${String(args.children)}
    </Button>
  );
}`;
  },
  gallery: (
    <div className="flex flex-col gap-2xl">
      {/* 1. Button: Variant × Size (Default State, Node 1953:29720) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Button — Variant (6) × Size (xs / sm / default / lg, Node 1953:29720)
        </span>
        <div className="flex flex-col gap-sm">
          {VARIANTS.map((variant) => (
            <div key={variant} className="flex flex-wrap items-center gap-sm">
              <span className="w-24 shrink-0 font-mono text-xs text-muted-foreground">
                {variant}
              </span>
              {SIZES.map((size) => (
                <Button key={`${variant}-${size}`} variant={variant} size={size}>
                  Label
                </Button>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 2. Button: Variant × State (5 States, Default Size) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Button — Variant (6) × State (Default / Hover / Focus / Invalid / Disabled)
        </span>
        <div className="flex flex-col gap-sm">
          {VARIANTS.map((variant) => (
            <div key={`st-${variant}`} className="flex flex-wrap items-center gap-sm">
              <span className="w-24 shrink-0 font-mono text-xs text-muted-foreground">
                {variant}
              </span>
              {STATES.map((st) => (
                <Button key={`${variant}-${st}`} variant={variant} state={st}>
                  Label
                </Button>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Button: Left Icon / Right Icon / Spinner */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Button — Left Icon, Right Icon &amp; Spinner Slots
        </span>
        <div className="flex flex-wrap items-center gap-sm">
          <Button variant="outline" rightIcon={<ChevronRightIcon />}>
            Label
          </Button>
          <Button variant="outline" icon={<PlusIcon />}>
            Label
          </Button>
          <Button variant="outline" loading>
            Label
          </Button>
          <Button variant="primary" icon={<PlusIcon />}>
            With Left Icon
          </Button>
          <Button variant="primary" rightIcon={<ChevronRightIcon />}>
            With Right Icon
          </Button>
          <Button variant="primary" loading>
            Loading
          </Button>
        </div>
      </div>

      {/* 4. Icon Button: Variant (5) × Size (4) & State (5) (Node 1953:30321) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Icon Button — Variant (5) × Size (xs / sm / default / lg) &amp; States (Node 1953:30321)
        </span>
        <div className="flex flex-col gap-sm">
          {ICON_VARIANTS.map((variant) => (
            <div key={`icon-${variant}`} className="flex flex-wrap items-center gap-sm">
              <span className="w-24 shrink-0 font-mono text-xs text-muted-foreground">
                {variant}
              </span>
              {SIZES.map((size) => (
                <IconButton
                  key={`icon-sz-${variant}-${size}`}
                  variant={variant}
                  size={size}
                  icon={<PlusIcon />}
                  aria-label={`${variant} ${size}`}
                />
              ))}
              <span className="mx-xs text-xs text-muted-foreground">|</span>
              {STATES.slice(1).map((st) => (
                <IconButton
                  key={`icon-st-${variant}-${st}`}
                  variant={variant}
                  state={st}
                  icon={<PlusIcon />}
                  aria-label={`${variant} ${st}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
};

