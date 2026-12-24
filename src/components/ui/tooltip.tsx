import * as React from "react";
import * as ReactDOM from "react-dom";
import { cn } from "../../lib/utils";
import { Kbd } from "./kbd";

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
 * - `document.body` 포털 + `position: fixed` (`z-[60]`)로 Dialog/ScrollArea 클리핑 방지, 화면 가장자리 자동 flip
 * - `open` 제어 프로퍼티 지원 (정적 미리보기 / 제어 표시)
 */
export type TooltipSide = "top" | "right" | "bottom" | "left";

export interface TooltipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "content"> {
  /** 툴팁 내용 / 제목 */
  content: React.ReactNode;
  /** 2번째 보조 설명 줄 (Formatted 타입) */
  description?: React.ReactNode;
  /** 단축키 텍스트 (Shortcut 타입, 예: 'K', '⌘K') */
  shortcut?: string;
  /** 방향 */
  side?: TooltipSide;
  /** 방향 화살표 표시 여부 */
  arrow?: boolean;
  /** 강제 열림/닫힘 제어 (undefined면 호버/포커스 자동 제어) */
  open?: boolean;
  /** 마우스 커서를 따라다니는 툴팁 모드 */
  withCursor?: boolean;
  /** 커서 기준 칩 위치 */
  cursorPlacement?: "right" | "left" | "middle";
}

const TOOLTIP_SIDE_OFFSET = 8; // 기존 mb-xs/mt-xs/mr-xs/ml-xs (8px)와 동일
const TOOLTIP_VIEWPORT_MARGIN = 8;

function TooltipArrow({ side }: { side: TooltipSide }) {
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
  side?: TooltipSide;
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
          <Kbd data-slot="tooltip-kbd" className="font-sans">
            {shortcut}
          </Kbd>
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

interface TooltipCoords {
  top: number;
  left: number;
  side: TooltipSide;
  scopedDark: boolean;
}

function computeTooltipCoords(
  trigger: HTMLElement,
  bubble: HTMLElement,
  preferredSide: TooltipSide
): TooltipCoords {
  const t = trigger.getBoundingClientRect();
  const bw = bubble.offsetWidth;
  const bh = bubble.offsetHeight;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const offset = TOOLTIP_SIDE_OFFSET;
  const margin = TOOLTIP_VIEWPORT_MARGIN;

  const spaceTop = t.top - offset - margin;
  const spaceBottom = vh - t.bottom - offset - margin;
  const spaceLeft = t.left - offset - margin;
  const spaceRight = vw - t.right - offset - margin;

  let resolvedSide: TooltipSide = preferredSide;
  if (preferredSide === "top" && bh > spaceTop && spaceBottom > spaceTop) {
    resolvedSide = "bottom";
  } else if (preferredSide === "bottom" && bh > spaceBottom && spaceTop > spaceBottom) {
    resolvedSide = "top";
  } else if (preferredSide === "left" && bw > spaceLeft && spaceRight > spaceLeft) {
    resolvedSide = "right";
  } else if (preferredSide === "right" && bw > spaceRight && spaceLeft > spaceRight) {
    resolvedSide = "left";
  }

  let top = 0;
  let left = 0;

  if (resolvedSide === "top") {
    top = t.top - offset - bh;
    left = t.left + (t.width - bw) / 2;
  } else if (resolvedSide === "bottom") {
    top = t.bottom + offset;
    left = t.left + (t.width - bw) / 2;
  } else if (resolvedSide === "left") {
    top = t.top + (t.height - bh) / 2;
    left = t.left - offset - bw;
  } else {
    top = t.top + (t.height - bh) / 2;
    left = t.right + offset;
  }

  left = Math.max(margin, Math.min(left, Math.max(margin, vw - bw - margin)));
  top = Math.max(margin, Math.min(top, Math.max(margin, vh - bh - margin)));

  const scopedDark = Boolean(
    trigger.closest(".dark") && !document.documentElement.classList.contains("dark")
  );

  return { top, left, side: resolvedSide, scopedDark };
}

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
      onKeyDown,
      onMouseEnter,
      onMouseLeave,
      onMouseMove,
      onFocus,
      onBlur,
      ...props
    },
    ref
  ) => {
    const tooltipId = React.useId();
    const [hovered, setHovered] = React.useState(false);
    const [focused, setFocused] = React.useState(false);
    const [dismissed, setDismissed] = React.useState(false);
    const [cursor, setCursor] = React.useState<{ x: number; y: number } | null>(null);
    const [coords, setCoords] = React.useState<TooltipCoords | null>(null);
    const [entered, setEntered] = React.useState(false);

    const wrapperRef = React.useRef<HTMLSpanElement>(null);
    const bubbleRef = React.useRef<HTMLSpanElement>(null);
    React.useImperativeHandle(ref, () => wrapperRef.current as HTMLSpanElement);

    const isControlled = open !== undefined;
    const isVisible = isControlled ? Boolean(open) : (hovered || focused) && !dismissed;
    const cursorConfig = withCursor && cursor ? cursorPos[cursorPlacement] : null;

    const updatePosition = React.useCallback(() => {
      if (typeof window === "undefined") return;
      const wrapper = wrapperRef.current;
      const bubble = bubbleRef.current;
      if (!wrapper || !bubble) return;
      const next = computeTooltipCoords(wrapper, bubble, side);
      setCoords((prev) => {
        if (
          prev &&
          Math.abs(prev.top - next.top) < 0.5 &&
          Math.abs(prev.left - next.left) < 0.5 &&
          prev.side === next.side &&
          prev.scopedDark === next.scopedDark
        ) {
          return prev;
        }
        return next;
      });
    }, [side]);

    // 포털 위치 계산 + scroll(capture) / resize / ResizeObserver 추적
    React.useLayoutEffect(() => {
      if (!isVisible) {
        setCoords(null);
        setEntered(false);
        return;
      }

      if (!cursorConfig) {
        updatePosition();
      }

      const onReposition = () => {
        if (!cursorConfig) updatePosition();
      };
      window.addEventListener("scroll", onReposition, true);
      window.addEventListener("resize", onReposition);

      const ro =
        typeof ResizeObserver !== "undefined"
          ? new ResizeObserver(() => {
              if (!cursorConfig) updatePosition();
            })
          : null;
      if (ro) {
        if (wrapperRef.current) ro.observe(wrapperRef.current);
        if (bubbleRef.current) ro.observe(bubbleRef.current);
      }

      return () => {
        window.removeEventListener("scroll", onReposition, true);
        window.removeEventListener("resize", onReposition);
        ro?.disconnect();
      };
    }, [isVisible, cursorConfig, updatePosition]);

    // 등장 트랜지션(opacity + scale) — 제어 open=true 는 즉시 표시, 인터랙티브는 다음 프레임에 100% 전환
    React.useEffect(() => {
      if (!isVisible) return;
      if (isControlled || cursorConfig) {
        setEntered(true);
        return;
      }
      const rafId = window.requestAnimationFrame(() => setEntered(true));
      return () => window.cancelAnimationFrame(rafId);
    }, [isVisible, isControlled, cursorConfig]);

    // 호버 중(포커스 없는 상태 포함) Esc 키로 닫기
    React.useEffect(() => {
      if (!isVisible || isControlled) return;
      const onDocKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") setDismissed(true);
      };
      document.addEventListener("keydown", onDocKeyDown);
      return () => document.removeEventListener("keydown", onDocKeyDown);
    }, [isVisible, isControlled]);

    const trigger = React.isValidElement(children)
      ? React.cloneElement(children as React.ReactElement<Record<string, unknown>>, {
          "aria-describedby": isVisible
            ? tooltipId
            : ((children.props as Record<string, unknown>)["aria-describedby"] as
                | string
                | undefined),
        })
      : children;

    const scopedDark =
      coords?.scopedDark ??
      Boolean(
        typeof document !== "undefined" &&
          wrapperRef.current?.closest(".dark") &&
          !document.documentElement.classList.contains("dark")
      );

    const bubbleStyle: React.CSSProperties =
      cursorConfig && cursor
        ? {
            position: "fixed",
            left: `${cursor.x + cursorConfig.dx}px`,
            top: `${cursor.y + cursorConfig.dy}px`,
            transform: cursorConfig.transform,
          }
        : coords
          ? {
              position: "fixed",
              left: `${coords.left}px`,
              top: `${coords.top}px`,
            }
          : {
              position: "fixed",
              left: "0px",
              top: "0px",
              visibility: "hidden",
            };

    const resolvedSide = coords?.side ?? side;

    return (
      <span
        ref={wrapperRef}
        data-slot="tooltip"
        aria-describedby={
          !React.isValidElement(children) && isVisible ? tooltipId : undefined
        }
        onKeyDown={(e) => {
          if (e.key === "Escape") setDismissed(true);
          onKeyDown?.(e);
        }}
        onMouseEnter={(e) => {
          setHovered(true);
          setDismissed(false);
          if (withCursor) setCursor({ x: e.clientX, y: e.clientY });
          onMouseEnter?.(e);
        }}
        onMouseLeave={(e) => {
          setHovered(false);
          setDismissed(false);
          if (withCursor) setCursor(null);
          onMouseLeave?.(e);
        }}
        onFocus={(e) => {
          setFocused(true);
          setDismissed(false);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setFocused(false);
            setDismissed(false);
          }
          onBlur?.(e);
        }}
        onMouseMove={
          withCursor
            ? (e) => {
                setCursor({ x: e.clientX, y: e.clientY });
                onMouseMove?.(e);
              }
            : onMouseMove
        }
        className={cn("relative inline-flex", className)}
        {...props}
      >
        {trigger}
        {isVisible &&
          typeof document !== "undefined" &&
          ReactDOM.createPortal(
            <TooltipBubble
              ref={bubbleRef}
              id={tooltipId}
              content={content}
              description={description}
              shortcut={shortcut}
              side={resolvedSide}
              arrow={arrow && !cursorConfig}
              className={cn(
                scopedDark && "dark",
                "pointer-events-none fixed z-[60] will-change-[opacity,transform]",
                cursorConfig
                  ? "transition-none opacity-100"
                  : cn(
                      "transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
                      entered && coords ? "opacity-100 scale-100" : "opacity-0 scale-95"
                    )
              )}
              style={bubbleStyle}
            />,
            document.body
          )}
      </span>
    );
  }
);
Tooltip.displayName = "Tooltip";

export { Tooltip, TooltipBubble, TooltipCursorArrow };
