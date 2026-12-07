import * as React from "react";
import { Toggle } from "../components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "../components/ui/toggle-group";
import type { ToggleProps } from "../components/ui/toggle";
import type { Story } from "../playground/types";
import { Bold, Italic, Underline, Bookmark, AlignLeft, AlignCenter, AlignRight } from "lucide-react";

const VARIANTS: NonNullable<ToggleProps["variant"]>[] = ["ghost", "outline"];
const SIZES: NonNullable<ToggleProps["size"]>[] = ["xs", "sm", "default", "lg"];

export const toggleStory: Story = {
  name: "Toggle & Toggle Group",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1999-10837",
  controls: [
    { type: "select", name: "variant", label: "variant", options: VARIANTS, default: "outline" },
    { type: "select", name: "size", label: "size", options: SIZES, default: "default" },
    { type: "boolean", name: "iconOnly", label: "icon only", default: false },
    { type: "boolean", name: "pressed", label: "pressed", default: false },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
    { type: "text", name: "label", label: "label", default: "Bookmark" },
  ],
  code: (args) => {
    const props = [
      args.variant !== "ghost" ? `variant="${String(args.variant)}"` : "",
      args.size !== "default" ? `size="${String(args.size)}"` : "",
      args.iconOnly ? `iconOnly aria-label="${String(args.label)}"` : "",
      args.pressed ? "defaultPressed" : "",
      args.disabled ? "disabled" : "",
    ]
      .filter(Boolean)
      .join(" ");
    const propStr = props ? ` ${props}` : "";

    return `import { Toggle, ToggleGroup, ToggleGroupItem } from "pv-ui-kit";
import { Bookmark, Bold, Italic, Underline } from "lucide-react";

export function ToggleDemo() {
  return (
    <div className="flex items-center gap-md">
      <Toggle${propStr}>
        <Bookmark />${args.iconOnly ? "" : `\n        ${String(args.label)}`}
      </Toggle>

      <ToggleGroup type="multiple" variant="outline" defaultValue={["bold"]}>
        <ToggleGroupItem value="bold" aria-label="Bold">
          <Bold />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="Italic">
          <Italic />
        </ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label="Underline">
          <Underline />
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}`;
  },
  render: (args, setArg) => (
    <div className="p-md">
      <Toggle
        variant={args.variant as ToggleProps["variant"]}
        size={args.size as ToggleProps["size"]}
        iconOnly={Boolean(args.iconOnly)}
        pressed={Boolean(args.pressed)}
        onPressedChange={(v) => setArg("pressed", v)}
        disabled={Boolean(args.disabled)}
        aria-label={args.iconOnly ? String(args.label) : undefined}
      >
        <Bookmark />
        {!args.iconOnly && String(args.label)}
      </Toggle>
    </div>
  ),
  gallery: <ToggleCombinedGallery />,
};

function ToggleCombinedGallery() {
  const [formatting, setFormatting] = React.useState<string[]>(["bold"]);
  const [filter, setFilter] = React.useState("all");
  const [range, setRange] = React.useState("24h");
  const [align, setAlign] = React.useState("left");

  return (
    <div className="flex flex-col gap-2xl">
      {/* 1. Single Toggle — 4 Exact Figma Sizes × 2 Skins */}
      <div className="flex flex-col gap-md">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Toggle — 4 Sizes (xs 22px · sm 28px · default 32px · lg 36px) × Ghost / Outline
        </span>
        {VARIANTS.map((variant) => (
          <div key={variant} className="flex flex-col gap-sm">
            <span className="text-xs font-medium text-muted-foreground">Skin: {variant}</span>
            <div className="flex flex-wrap items-center gap-sm">
              {SIZES.map((sz) => (
                <Toggle key={`off-${sz}`} variant={variant} size={sz}>
                  <Bookmark />
                  {sz}
                </Toggle>
              ))}
              {SIZES.map((sz) => (
                <Toggle key={`on-${sz}`} variant={variant} size={sz} defaultPressed>
                  <Bookmark />
                  {sz}
                </Toggle>
              ))}
              <Toggle variant={variant} size="default" visualState="focus" defaultPressed>
                Focus
              </Toggle>
              <Toggle variant={variant} size="default" disabled>
                Disabled
              </Toggle>
            </div>
          </div>
        ))}
      </div>

      {/* 2. Toggle Icon Button (Node 1999:11751) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Toggle Icon Button (22×22 · 28×28 · 32×32 · 36×36)
        </span>
        <div className="flex flex-wrap items-center gap-md">
          {VARIANTS.map((variant) => (
            <div key={variant} className="flex items-center gap-xs">
              <span className="w-12 text-xs text-muted-foreground">{variant}</span>
              {SIZES.map((sz) => (
                <Toggle
                  key={`${variant}-${sz}`}
                  variant={variant}
                  size={sz}
                  iconOnly
                  defaultPressed={sz === "default"}
                  aria-label={`Bold ${sz}`}
                >
                  <Bold />
                </Toggle>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Toggle Group Examples (Figma Examples) */}
      <div className="flex flex-col gap-md border-t border-border pt-lg">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Toggle Group (Toolbar · Segmented Filter · Vertical)
        </span>

        <div className="flex flex-wrap items-center gap-lg">
          <div className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">Rich Text (Multiple · Outline)</span>
            <ToggleGroup
              type="multiple"
              variant="outline"
              size="default"
              value={formatting}
              onValueChange={setFormatting}
            >
              <ToggleGroupItem value="bold" iconOnly aria-label="Bold">
                <Bold />
              </ToggleGroupItem>
              <ToggleGroupItem value="italic" iconOnly aria-label="Italic">
                <Italic />
              </ToggleGroupItem>
              <ToggleGroupItem value="underline" iconOnly aria-label="Underline">
                <Underline />
              </ToggleGroupItem>
            </ToggleGroup>
          </div>

          <div className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">Filter (Single · Outline · sm)</span>
            <ToggleGroup
              type="single"
              variant="outline"
              size="sm"
              value={filter}
              onValueChange={(v) => v && setFilter(v)}
            >
              <ToggleGroupItem value="all">All</ToggleGroupItem>
              <ToggleGroupItem value="missed">Missed</ToggleGroupItem>
            </ToggleGroup>
          </div>

          <div className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">Time Range (Single · Outline · xs)</span>
            <ToggleGroup
              type="single"
              variant="outline"
              size="xs"
              value={range}
              onValueChange={(v) => v && setRange(v)}
            >
              <ToggleGroupItem value="24h">Last 24 hours</ToggleGroupItem>
              <ToggleGroupItem value="7d">Last 7 days</ToggleGroupItem>
            </ToggleGroup>
          </div>

          <div className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">Align (Ghost · Vertical)</span>
            <ToggleGroup
              type="single"
              variant="ghost"
              size="sm"
              orientation="vertical"
              value={align}
              onValueChange={(v) => v && setAlign(v)}
            >
              <ToggleGroupItem value="left" iconOnly aria-label="Align left">
                <AlignLeft />
              </ToggleGroupItem>
              <ToggleGroupItem value="center" iconOnly aria-label="Align center">
                <AlignCenter />
              </ToggleGroupItem>
              <ToggleGroupItem value="right" iconOnly aria-label="Align right">
                <AlignRight />
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
        </div>
      </div>
    </div>
  );
}
