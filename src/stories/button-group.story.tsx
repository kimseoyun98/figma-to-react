import * as React from "react";
import {
  ButtonGroup,
  ButtonGroupItem,
  ButtonGroupText,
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

export const buttonGroupStory: Story = {
  name: "Button Group",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-9006",
  controls: [
    { type: "select", name: "orientation", label: "orientation", options: ORIENTATIONS, default: "horizontal" },
    { type: "select", name: "variant", label: "variant", options: VARIANTS, default: "outline" },
    { type: "select", name: "size", label: "size", options: SIZES, default: "default" },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
  ],
  render: (args) => (
    <ButtonGroup
      orientation={args.orientation as ButtonGroupOrientation}
      variant={args.variant as ButtonGroupVariant}
      size={args.size as ButtonGroupSize}
    >
      <ButtonGroupItem disabled={Boolean(args.disabled)}>Archive</ButtonGroupItem>
      <ButtonGroupItem disabled={Boolean(args.disabled)}>Report</ButtonGroupItem>
      <ButtonGroupItem disabled={Boolean(args.disabled)}>Snooze</ButtonGroupItem>
    </ButtonGroup>
  ),
  gallery: <ButtonGroupGallery />,
};

function ButtonGroupGallery() {
  const [view, setView] = React.useState<"day" | "week" | "month">("week");
  const [count, setCount] = React.useState(3);

  return (
    <div className="flex flex-col gap-8">
      {/* 1. Sizes (Figma Button Group Examples) */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Sizes (Extra Small / Small / Default / Large)
        </span>
        <div className="flex flex-col items-start gap-3">
          {SIZES.map((size) => (
            <div key={size} className="flex items-center gap-4">
              <span className="w-16 font-mono text-xs text-muted-foreground">{size}</span>
              <ButtonGroup size={size}>
                <ButtonGroupItem>Left</ButtonGroupItem>
                <ButtonGroupItem>Middle</ButtonGroupItem>
                <ButtonGroupItem>Right</ButtonGroupItem>
              </ButtonGroup>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Interactive Active Group & Split Action */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Interactive Selection & Split Actions
        </span>
        <div className="flex flex-wrap items-center gap-4">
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
            <ButtonGroupText className="min-w-[40px] justify-center tabular-nums">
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

      {/* 3. Icon Button Group & Ghost Variant */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Icon Button Group (Outline / Ghost)
        </span>
        <div className="flex flex-wrap items-center gap-4">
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
        </div>
      </div>

      {/* 4. Vertical Button Group (Text & Icon) */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Vertical Button Group (Text & Icon)
        </span>
        <div className="flex items-start gap-6">
          <ButtonGroup orientation="vertical">
            <ButtonGroupItem>Top</ButtonGroupItem>
            <ButtonGroupItem>Middle</ButtonGroupItem>
            <ButtonGroupItem>Bottom</ButtonGroupItem>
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
