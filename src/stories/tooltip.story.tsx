import { Tooltip, TooltipBubble } from "../components/ui/tooltip";
import type { TooltipProps } from "../components/ui/tooltip";
import { Button } from "../components/ui/button";
import { Info } from "lucide-react";
import type { Story } from "../playground/types";

const SIDES: NonNullable<TooltipProps["side"]>[] = ["top", "bottom", "left", "right"];

export const tooltipStory: Story = {
  name: "Tooltip",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-11601",
  controls: [
    { type: "select", name: "side", label: "side", options: SIDES, default: "top" },
    { type: "text", name: "content", label: "content", default: "Add to library" },
    { type: "text", name: "shortcut", label: "shortcut", default: "K" },
    { type: "text", name: "description", label: "description", default: "" },
    { type: "boolean", name: "arrow", label: "arrow", default: true },
    { type: "boolean", name: "open", label: "always open", default: false },
  ],
  code: (args) => {
    const props = [
      `content="${String(args.content)}"`,
      args.shortcut ? `shortcut="${String(args.shortcut)}"` : "",
      args.description ? `description="${String(args.description)}"` : "",
      args.side !== "top" ? `side="${String(args.side)}"` : "",
      !args.arrow ? "arrow={false}" : "",
      args.open ? "open" : "",
    ]
      .filter(Boolean)
      .join("\n      ");

    return `import { Button, Tooltip } from "pv-ui-kit";

export function TooltipDemo() {
  return (
    <Tooltip
      ${props}
    >
      <Button variant="outline">Hover me</Button>
    </Tooltip>
  );
}`;
  },
  render: (args) => (
    <div className="flex h-[120px] items-center justify-center">
      <Tooltip
        content={String(args.content)}
        shortcut={args.shortcut ? String(args.shortcut) : undefined}
        description={args.description ? String(args.description) : undefined}
        side={args.side as TooltipProps["side"]}
        arrow={Boolean(args.arrow)}
        open={args.open ? true : undefined}
      >
        <Button variant="outline">Hover me</Button>
      </Tooltip>
    </div>
  ),
  gallery: (
    <div className="flex flex-col gap-2xl p-xs">
      {/* 1. Figma 4-Side × 3-Type Static Matrix (12 Variants) */}
      <div className="flex flex-col gap-md">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          4 Sides (Top / Bottom / Left / Right) × 3 Types (Default / Shortcut / Formatted)
        </span>
        <div className="grid grid-cols-1 gap-lg sm:grid-cols-3">
          {/* Default */}
          <div className="flex flex-col gap-md">
            <span className="text-xs font-medium text-muted-foreground">Default (28px)</span>
            <div className="flex flex-wrap items-center gap-lg py-xs">
              {SIDES.map((s) => (
                <TooltipBubble key={`default-${s}`} side={s} content="Tooltip text" />
              ))}
            </div>
          </div>

          {/* Shortcut */}
          <div className="flex flex-col gap-md">
            <span className="text-xs font-medium text-muted-foreground">Shortcut (32px)</span>
            <div className="flex flex-wrap items-center gap-lg py-xs">
              {SIDES.map((s) => (
                <TooltipBubble key={`shortcut-${s}`} side={s} content="Tooltip text" shortcut="K" />
              ))}
            </div>
          </div>

          {/* Formatted */}
          <div className="flex flex-col gap-md">
            <span className="text-xs font-medium text-muted-foreground">Formatted (46px)</span>
            <div className="flex flex-wrap items-center gap-lg py-xs">
              {SIDES.map((s) => (
                <TooltipBubble
                  key={`formatted-${s}`}
                  side={s}
                  content="Tooltip text"
                  description="Line 2"
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Interactive Hover Triggers */}
      <div className="flex flex-col gap-sm border-t border-border pt-lg">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          인터랙티브 호버 예시 (Hover / Focus)
        </span>
        <div className="flex flex-wrap items-center gap-lg py-md">
          <Tooltip content="Add to library" side="top">
            <Button variant="outline">Default</Button>
          </Tooltip>
          <Tooltip content="Search documentation" shortcut="⌘K" side="top">
            <Button variant="outline">With Shortcut</Button>
          </Tooltip>
          <Tooltip
            content="자동 저장 활성화됨"
            description="마지막 변경사항이 1분 전에 저장되었습니다."
            side="bottom"
          >
            <Button variant="outline">Formatted (2 Lines)</Button>
          </Tooltip>
          <Tooltip content="도움말 보기" side="right">
            <Button variant="ghost" size="default" className="w-2xl px-0" aria-label="도움말">
              <Info className="size-md" />
            </Button>
          </Tooltip>
        </div>
      </div>
    </div>
  ),
};
