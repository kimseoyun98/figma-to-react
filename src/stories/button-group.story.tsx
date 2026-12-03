import * as React from "react";
import {
  ButtonGroup,
  ButtonGroupItem,
  ButtonGroupText,
  type ButtonGroupItemState,
  type ButtonGroupOrientation,
  type ButtonGroupSize,
  type ButtonGroupVariant,
} from "../components/ui/button-group";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ChevronDownIcon,
  DownloadIcon,
  MinusIcon,
  MoreHorizontalIcon,
  PlusIcon,
  SearchIcon,
  TrashIcon,
} from "../components/ui/icons";
import type { Story } from "../playground/types";

const ORIENTATIONS: ButtonGroupOrientation[] = ["horizontal", "vertical"];
const VARIANTS: ButtonGroupVariant[] = ["outline", "ghost"];
const SIZES: ButtonGroupSize[] = ["xs", "sm", "default", "lg"];
const STATES: ButtonGroupItemState[] = ["default", "hover", "focus", "disabled"];

export const buttonGroupStory: Story = {
  name: "Button Group",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-9006",
  controls: [
    { type: "select", name: "orientation", label: "Orientation", options: ORIENTATIONS, default: "horizontal" },
    { type: "select", name: "variant", label: "Variant", options: VARIANTS, default: "outline" },
    { type: "select", name: "size", label: "Size", options: SIZES, default: "default" },
    { type: "select", name: "state", label: "State", options: STATES, default: "default" },
  ],
  render: (args) => (
    <ButtonGroup
      orientation={args.orientation as ButtonGroupOrientation}
      variant={args.variant as ButtonGroupVariant}
      size={args.size as ButtonGroupSize}
    >
      <ButtonGroupItem state={args.state as ButtonGroupItemState}>Archive</ButtonGroupItem>
      <ButtonGroupItem state={args.state as ButtonGroupItemState}>Report</ButtonGroupItem>
      <ButtonGroupItem state={args.state as ButtonGroupItemState}>Snooze</ButtonGroupItem>
    </ButtonGroup>
  ),
  code: (args) => {
    const props = [
      args.orientation !== "horizontal" ? `orientation="${String(args.orientation)}"` : "",
      args.variant !== "outline" ? `variant="${String(args.variant)}"` : "",
      args.size !== "default" ? `size="${String(args.size)}"` : "",
    ].filter(Boolean);
    const itemAttr =
      args.state === "disabled"
        ? " disabled"
        : args.state !== "default"
          ? ` state="${String(args.state)}"`
          : "";

    return `import { ButtonGroup, ButtonGroupItem } from "pv-ui-kit";

export function ButtonGroupDemo() {
  return (
    <ButtonGroup${props.length ? ` ${props.join(" ")}` : ""}>
      <ButtonGroupItem${itemAttr}>Archive</ButtonGroupItem>
      <ButtonGroupItem${itemAttr}>Report</ButtonGroupItem>
      <ButtonGroupItem${itemAttr}>Snooze</ButtonGroupItem>
    </ButtonGroup>
  );
}`;
  },
  gallery: <ButtonGroupGallery />,
};

function ButtonGroupGallery() {
  const [view, setView] = React.useState<"day" | "week" | "month">("week");
  const [count, setCount] = React.useState(3);

  return (
    <div className="flex flex-col gap-2xl">
      {/* 1. Figma Sizes & Variants (Node 1953:27724) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Sizes — Extra Small (22px) / Small (28px) / Default (32px) / Large (36px)
        </span>
        <div className="flex flex-col items-start gap-sm">
          {SIZES.map((size) => (
            <div key={size} className="flex items-center gap-md">
              <span className="w-16 font-mono text-xs text-muted-foreground">{size}</span>
              <ButtonGroup size={size}>
                <ButtonGroupItem>Default</ButtonGroupItem>
                <ButtonGroupItem>Button</ButtonGroupItem>
                <ButtonGroupItem>Group</ButtonGroupItem>
                <ButtonGroupItem iconOnly icon={<PlusIcon />} aria-label="Add" />
              </ButtonGroup>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Button Group Item States (Default / Hover / Focus / Disabled) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          States — Outline &amp; Ghost × Default / Hover / Focus / Disabled (Nodes 1953:27724 &amp; 1953:28598)
        </span>
        <div className="flex flex-col gap-sm">
          {VARIANTS.map((variant) => (
            <div key={`bg-st-${variant}`} className="flex flex-wrap items-center gap-md">
              <span className="w-16 font-mono text-xs text-muted-foreground">{variant}</span>
              {STATES.map((st) => (
                <div key={`${variant}-${st}`} className="flex items-center gap-xs">
                  <ButtonGroup variant={variant}>
                    <ButtonGroupItem state={st}>Label</ButtonGroupItem>
                    <ButtonGroupItem state={st} iconOnly icon={<PlusIcon />} aria-label={st} />
                  </ButtonGroup>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Figma Examples — Toolbar, Interactive Selection & Stepper */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Figma Examples — Toolbar, Split Actions &amp; Stepper
        </span>
        <div className="flex flex-wrap items-center gap-md">
          {/* Figma Toolbar Example: [<-] [Archive | Report] [Snooze | ...] */}
          <div className="flex items-center gap-xs">
            <ButtonGroup>
              <ButtonGroupItem iconOnly icon={<ArrowLeftIcon />} aria-label="Back" />
            </ButtonGroup>
            <ButtonGroup>
              <ButtonGroupItem>Archive</ButtonGroupItem>
              <ButtonGroupItem>Report</ButtonGroupItem>
            </ButtonGroup>
            <ButtonGroup>
              <ButtonGroupItem>Snooze</ButtonGroupItem>
              <ButtonGroupItem iconOnly icon={<MoreHorizontalIcon />} aria-label="More" />
            </ButtonGroup>
          </div>

          <ButtonGroup>
            <ButtonGroupItem active={view === "day"} onClick={() => setView("day")}>
              Day
            </ButtonGroupItem>
            <ButtonGroupItem active={view === "week"} onClick={() => setView("week")}>
              Week
            </ButtonGroupItem>
            <ButtonGroupItem active={view === "month"} onClick={() => setView("month")}>
              Month
            </ButtonGroupItem>
          </ButtonGroup>

          <ButtonGroup>
            <ButtonGroupItem icon={<DownloadIcon />}>Export</ButtonGroupItem>
            <ButtonGroupItem iconOnly icon={<ChevronDownIcon />} aria-label="More export options" />
          </ButtonGroup>

          <ButtonGroup>
            <ButtonGroupItem
              iconOnly
              icon={<MinusIcon />}
              aria-label="Decrease"
              onClick={() => setCount((c) => Math.max(0, c - 1))}
            />
            <ButtonGroupText className="min-w-3xl justify-center tabular-nums">
              {count}
            </ButtonGroupText>
            <ButtonGroupItem
              iconOnly
              icon={<PlusIcon />}
              aria-label="Increase"
              onClick={() => setCount((c) => c + 1)}
            />
          </ButtonGroup>
        </div>
      </div>

      {/* 4. Icon Button Groups & Vertical Orientation */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Icon Button Groups &amp; Vertical Orientation
        </span>
        <div className="flex flex-wrap items-start gap-xl">
          <ButtonGroup variant="outline">
            <ButtonGroupItem iconOnly icon={<ArrowLeftIcon />} aria-label="Previous" />
            <ButtonGroupItem iconOnly icon={<SearchIcon />} aria-label="Search" />
            <ButtonGroupItem iconOnly icon={<ArrowRightIcon />} aria-label="Next" />
            <ButtonGroupItem iconOnly icon={<MoreHorizontalIcon />} aria-label="More" />
          </ButtonGroup>

          <ButtonGroup variant="ghost">
            <ButtonGroupItem iconOnly icon={<ArrowLeftIcon />} aria-label="Previous" />
            <ButtonGroupItem iconOnly icon={<DownloadIcon />} aria-label="Download" />
            <ButtonGroupItem iconOnly icon={<TrashIcon />} aria-label="Delete" />
          </ButtonGroup>

          <ButtonGroup orientation="vertical">
            <ButtonGroupItem>Archive</ButtonGroupItem>
            <ButtonGroupItem>Report</ButtonGroupItem>
          </ButtonGroup>

          <ButtonGroup orientation="vertical">
            <ButtonGroupItem iconOnly icon={<PlusIcon />} aria-label="Zoom in" />
            <ButtonGroupItem iconOnly icon={<MinusIcon />} aria-label="Zoom out" />
          </ButtonGroup>
        </div>
      </div>
    </div>
  );
}

