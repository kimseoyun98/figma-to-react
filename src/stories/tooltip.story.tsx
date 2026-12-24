import * as React from "react";
import { Tooltip, TooltipBubble } from "../components/ui/tooltip";
import type { TooltipProps } from "../components/ui/tooltip";
import { Button } from "../components/ui/button";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { Info } from "lucide-react";
import type { Story } from "../playground/types";

const SIDES: NonNullable<TooltipProps["side"]>[] = ["top", "bottom", "left", "right"];

function DialogTooltipDemo() {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="flex flex-wrap items-center justify-between gap-sm rounded-radius-xl border border-border bg-card p-md">
      <div className="flex min-w-0 flex-1 flex-col gap-3xs">
        <span className="text-sm font-medium text-foreground">
          Dialog 본문(ScrollArea) 맨 위 요소의 Top Tooltip
        </span>
        <span className="text-xs text-muted-foreground">
          Tooltip이 document.body 포털(z-[60])로 렌더되어 DialogContent(overflow-hidden)와
          DialogBody(ScrollArea) 상단 경계 밖으로 잘리지 않고 표시됩니다.
        </span>
      </div>
      <Button variant="primary" onClick={() => setOpen(true)}>
        Dialog 안 Tooltip 확인
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent variant="desktop-scrollable" className="max-h-[340px]">
          <DialogHeader>
            <DialogTitle>Dialog 안 Tooltip 테스트</DialogTitle>
            <DialogDescription>
              본문 맨 위 요소에 마우스를 올리거나 포커스해 상단 툴팁이 잘리지 않는지 확인하세요.
            </DialogDescription>
          </DialogHeader>
          <DialogBody className="flex flex-col gap-md">
            <div className="flex flex-wrap items-center gap-sm">
              <Tooltip content="본문 맨 위에서도 잘리지 않습니다" side="top">
                <Button variant="outline" size="sm" id="dlg-tooltip-top">
                  맨 위 Top 툴팁
                </Button>
              </Tooltip>
              <Tooltip content="단축키 안내" shortcut="⌘S" side="top">
                <Button variant="outline" size="sm">
                  Top + Shortcut
                </Button>
              </Tooltip>
              <Tooltip
                content="우측 툴팁"
                description="ScrollArea 경계 밖으로도 온전히 표시됩니다."
                side="right"
              >
                <Button variant="ghost" size="sm" aria-label="우측 도움말">
                  <Info className="size-md" />
                </Button>
              </Tooltip>
            </div>
            <p className="text-sm text-muted-foreground">
              스크롤 가능한 본문 영역입니다. 본문을 스크롤해도 열려 있는 툴팁이 트리거 위치를
              추적하고, 화면 가장자리에 닿으면 반대 방향으로 자동 전환됩니다.
            </p>
            <p className="text-sm text-muted-foreground">
              추가 안내 영역 1 — 결제 수단, 정산 주기, 수수료 정책 등의 세부 항목마다 도움말
              툴팁을 안전하게 배치할 수 있습니다.
            </p>
            <div className="flex items-center justify-between pt-xs">
              <span className="text-xs text-muted-foreground">하단 요소 테스트</span>
              <Tooltip content="하단 공간이 부족하면 위로 자동 뒤집힙니다" side="bottom">
                <Button variant="outline" size="sm" id="dlg-tooltip-bottom">
                  Bottom 툴팁
                </Button>
              </Tooltip>
            </div>
          </DialogBody>
          <DialogFooter align="right">
            <Button variant="primary" onClick={() => setOpen(false)}>
              닫기
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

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

      {/* 3. Dialog 안 Tooltip (포털 클리핑 방지 확인) */}
      <div className="flex flex-col gap-sm border-t border-border pt-lg">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Dialog 안 Tooltip (overflow-hidden / ScrollArea 클리핑 방지)
        </span>
        <DialogTooltipDemo />
      </div>
    </div>
  ),
};
