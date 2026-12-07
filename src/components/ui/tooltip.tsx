import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * Tooltip — P.V UI Kit Tooltip (Node 1953:11601, Page 1953:9040).
 *
 * P.V UI Kit 1:1 스펙:
 * - 배경: bg-tooltip (#000000), 텍스트: text-tooltip-foreground (#ffffff)
 * - 라운드: rounded-radius(10px), 패딩: px-xs(8px) py-1.5(6px)
 * - 3종 타입:
 *   - Default (h=28px): 12/16px w400 단일 줄
 *   - Shortcut (h=32px): gap-2xs(4px) + kbd (16×20px, px-2xs py-3xs, rounded-radius-sm(6px), bg-muted text-muted-foreground)
 *   - Formatted (h=46px): gap-3xs(2px) + Line 1 (12/16px w400) + Line 2 (12/16px w400 text-tooltip-foreground/75)
 * - 4종 방향(Top / Bottom / Left / Right) 및 12×5 / 5×12 벡터 화살표
 * - `open` 제어 프로퍼티 지원 (정적 미리보기 / 제어 표시)
 */
export interface TooltipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "content"> {
  /** 툴팁 내용 / 제목 */
  content: React.ReactNode;
  /** 2번째 보조 설명 줄 (Formatted 타입) */
  description?: React.ReactNode;
  /** 단축키 텍스트 (Shortcut 타입, 예: 'K', '⌘K') */
  shortcut?: string;
  /** 방향 */
  side?: "top" | "right" | "bottom" | "left";
  /** 방향 화살표 표시 여부 */
  arrow?: boolean;
  /** 강제 열림/닫힘 제어 (undefined면 호버/포커스 자동 제어) */
  open?: boolean;
  /** 마우스 커서를 따라다니는 툴팁 모드 */
  withCursor?: boolean;
  /** 커서 기준 칩 위치 */
  cursorPlacement?: "right" | "left" | "middle";
}

const sidePos: Record<NonNullable<TooltipProps["side"]>, string> = {
  top: "bottom-full left-1/2 mb-xs -translate-x-1/2",
  bottom: "top-full left-1/2 mt-xs -translate-x-1/2",
  left: "right-full top-1/2 mr-xs -translate-y-1/2",
  right: "left-full top-1/2 ml-xs -translate-y-1/2",
};

function TooltipArrow({ side }: { side: NonNullable<TooltipProps["side"]> }) {
  if (side === "top") {
    return (
      <svg
        width="12"
        height="5"
        viewBox="0 0 12 5"
        aria-hidden="true"
        className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 fill-tooltip"
      >
        <path d="M0 0H12L7.06 4.44C6.46 4.98 5.54 4.98 4.94 4.44L0 0Z" />
      </svg>
    );
  }
  if (side === "bottom") {
    return (
      <svg
        width="12"
        height="5"
        viewBox="0 0 12 5"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 fill-tooltip"
      >
        <path d="M0 5H12L7.06 0.56C6.46 0.02 5.54 0.02 4.94 0.56L0 5Z" />
      </svg>
    );
  }
  if (side === "left") {
    return (
      <svg
        width="5"
        height="12"
        viewBox="0 0 5 12"
        aria-hidden="true"
        className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 fill-tooltip"
      >
        <path d="M0 0V12L4.44 7.06C4.98 6.46 4.98 5.54 4.44 4.94L0 0Z" />
      </svg>
    );
  }
  return (
    <svg
      width="5"
      height="12"
      viewBox="0 0 5 12"
      aria-hidden="true"
      className="pointer-events-none absolute right-full top-1/2 -translate-y-1/2 fill-tooltip"
    >
      <path d="M5 0V12L0.56 7.06C0.02 6.46 0.02 5.54 0.56 4.94L5 0Z" />
    </svg>
  );
}

const cursorPos: Record<
  NonNullable<TooltipProps["cursorPlacement"]>,
  { dx: number; dy: number; transform: string }
> = {
  right: { dx: 24, dy: 10, transform: "translateY(-50%)" },
  left: { dx: -18, dy: 10, transform: "translate(-100%, -50%)" },
  middle: { dx: 0, dy: -14, transform: "translate(-50%, -100%)" },
};

/**
 * Figma "Cursor / Arrow"(9695:27060) 마우스 커서 그래픽 (갤러리/데모 호환용)
 */
function TooltipCursorArrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 30 30"
      className={cn("size-[30px]", className)}
      aria-hidden
      style={{ filter: "drop-shadow(0 2px 2px rgb(var(--backdrop) / 0.25))" }}
    >
      <path d="M11 21.02V5L22.59 16.62H15.81L15.4 16.74L11 21.02Z" fill="rgb(var(--primary-foreground))" />
      <path d="M20.08 21.69L16.48 23.22L11.8 12.13L15.48 10.58L20.08 21.69Z" fill="rgb(var(--primary-foreground))" />
      <path d="M15.6526 13.6347L13.8085 14.4088L16.9048 21.7853L18.7489 21.0112L15.6526 13.6347Z" fill="rgb(var(--backdrop))" />
      <path d="M12 7.41V18.6L14.97 15.73L15.4 15.59H20.16L12 7.41Z" fill="rgb(var(--backdrop))" />
    </svg>
  );
}

export interface TooltipBubbleProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "content"> {
  content: React.ReactNode;
  description?: React.ReactNode;
  shortcut?: string;
  side?: "top" | "right" | "bottom" | "left";
  arrow?: boolean;
}

/**
 * 정적 툴팁 버블 — 툴팁 디자인 프리뷰 및 커스텀 포지셔닝용 (Node 1953:11601).
 */
const TooltipBubble = React.forwardRef<HTMLSpanElement, TooltipBubbleProps>(
  ({ className, content, description, shortcut, side = "top", arrow = true, ...props }, ref) => (
    <span
      ref={ref}
      role="tooltip"
      data-slot="tooltip-content"
      data-side={side}
      data-node-id="1953:11601"
      className={cn(
        "relative inline-flex flex-col gap-3xs rounded-radius bg-tooltip px-xs py-1.5 text-xs font-normal leading-4 text-tooltip-foreground",
        className
      )}
      {...props}
    >
      <span className="inline-flex items-center gap-2xs whitespace-nowrap">
        <span>{content}</span>
        {shortcut && (
          <kbd
            data-slot="tooltip-kbd"
            className="inline-flex h-lg min-w-md items-center justify-center rounded-radius-sm bg-muted px-2xs py-3xs font-sans text-xs font-normal leading-4 text-muted-foreground"
          >
            {shortcut}
          </kbd>
        )}
      </span>
      {description && (
        <span className="whitespace-nowrap text-xs font-normal leading-4 text-tooltip-foreground/75">
          {description}
        </span>
      )}
      {arrow && <TooltipArrow side={side} />}
    </span>
  )
);
TooltipBubble.displayName = "TooltipBubble";

const Tooltip = React.forwardRef<HTMLSpanElement, TooltipProps>(
  (
    {
      className,
      content,
      description,
      shortcut,
      side = "top",
      arrow = true,
      open,
      withCursor = false,
      cursorPlacement = "right",
      children,
      ...props
    },
    ref
  ) => {
    const tooltipId = React.useId();
    const [dismissed, setDismissed] = React.useState(false);
    const [cursor, setCursor] = React.useState<{ x: number; y: number } | null>(null);
    const wrapperRef = React.useRef<HTMLSpanElement>(null);
    React.useImperativeHandle(ref, () => wrapperRef.current as HTMLSpanElement);

    const trigger = React.isValidElement(children)
      ? React.cloneElement(children as React.ReactElement, { "aria-describedby": tooltipId })
      : children;

    const pos = withCursor && cursor ? cursorPos[cursorPlacement] : null;
    const isControlled = open !== undefined;

    return (
      <span
        ref={wrapperRef}
        data-slot="tooltip"
        aria-describedby={React.isValidElement(children) ? undefined : tooltipId}
        onKeyDown={(e) => {
          if (e.key === "Escape") setDismissed(true);
        }}
        onMouseEnter={() => setDismissed(false)}
        onMouseLeave={() => {
          setDismissed(false);
          if (withCursor) setCursor(null);
        }}
        onFocus={() => setDismissed(false)}
        onBlur={() => setDismissed(false)}
        onMouseMove={
          withCursor
            ? (e) => {
                const rect = wrapperRef.current?.getBoundingClientRect();
                if (rect) setCursor({ x: e.clientX - rect.left, y: e.clientY - rect.top });
              }
            : undefined
        }
        className={cn("group/tooltip relative inline-flex", className)}
        {...props}
      >
        {trigger}
        <TooltipBubble
          id={tooltipId}
          content={content}
          description={description}
          shortcut={shortcut}
          side={side}
          arrow={arrow && !pos}
          className={cn(
            "pointer-events-none absolute z-50 transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)] will-change-[opacity,transform]",
            isControlled
              ? open
                ? "opacity-100 scale-100"
                : "opacity-0 scale-95"
              : cn(
                  "opacity-0 scale-95",
                  !dismissed &&
                    "group-hover/tooltip:opacity-100 group-hover/tooltip:scale-100 group-focus-within/tooltip:opacity-100 group-focus-within/tooltip:scale-100"
                ),
            pos ? "transition-none" : sidePos[side]
          )}
          style={
            pos && cursor
              ? {
                  left: cursor.x + pos.dx,
                  top: cursor.y + pos.dy,
                  transform: pos.transform,
                }
              : undefined
          }
        />
      </span>
    );
  }
);
Tooltip.displayName = "Tooltip";

export { Tooltip, TooltipBubble, TooltipCursorArrow };
