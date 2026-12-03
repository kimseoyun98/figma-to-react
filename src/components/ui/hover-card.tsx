import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * HoverCard — P.V UI Kit Hover Card 컴포넌트 (Page `1953:9017`, Component `1962:14383`).
 *
 * ### Figma 1:1 스펙 (`PUB=2428280273298549984`)
 * - Container (`1962:14383`):
 *   - 기본 너비 `w-[200px]` (자유 슬롯 콘텐츠에 따라 `className`으로 확장 가능)
 *   - 레이아웃: `flex flex-col gap-xs` (`8px`), 패딩 `p-xs` (`8px`)
 *   - 표면: `rounded-radius` (`10px`), `border border-border` (`#e5e5e5`), `bg-popover text-popover-foreground` (`#ffffff` / `#000000`)
 *   - 그림자: `shadow-md` (`0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)`)
 * - Trigger ↔ Card 간격: 기본 `sideOffset={8}` (Figma Example `1962:20203` 8px gap)
 *
 * ### 구성
 * - `HoverCard`: 호버/포커스 지연 타이머(`openDelay`/`closeDelay`) 및 `Escape` 닫기 관리 루트
 * - `HoverCardTrigger`: 마우스 호버·키보드 포커스 트리거 (`render` / `asChild` / 기본 `<span>` 래퍼 지원)
 * - `HoverCardContent`: 슬롯 기반 플로팅 프리뷰 카드 (`inline` 정적 프리뷰 지원)
 *
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1962-14383
 */

interface HoverCardContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  scheduleOpen: () => void;
  scheduleClose: () => void;
}

const HoverCardContext = React.createContext<HoverCardContextValue | null>(null);

function useHoverCard() {
  const ctx = React.useContext(HoverCardContext);
  if (!ctx) {
    throw new Error("HoverCard subcomponents must be used within <HoverCard>.");
  }
  return ctx;
}

function useOptionalHoverCard() {
  return React.useContext(HoverCardContext);
}

export interface HoverCardProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** 열림 지연 시간(ms, 기본 200) */
  openDelay?: number;
  /** 닫힘 지연 시간(ms, 기본 150) */
  closeDelay?: number;
  children: React.ReactNode;
}

export function HoverCard({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  openDelay = 200,
  closeDelay = 150,
  children,
}: HoverCardProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
  const timerRef = React.useRef<number | null>(null);

  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (controlledOpen === undefined) setInternalOpen(next);
      onOpenChange?.(next);
    },
    [controlledOpen, onOpenChange]
  );

  const clearTimer = React.useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const scheduleOpen = React.useCallback(() => {
    clearTimer();
    if (openDelay <= 0) {
      setOpen(true);
      return;
    }
    timerRef.current = window.setTimeout(() => setOpen(true), openDelay);
  }, [clearTimer, openDelay, setOpen]);

  const scheduleClose = React.useCallback(() => {
    clearTimer();
    if (closeDelay <= 0) {
      setOpen(false);
      return;
    }
    timerRef.current = window.setTimeout(() => setOpen(false), closeDelay);
  }, [clearTimer, closeDelay, setOpen]);

  React.useEffect(() => () => clearTimer(), [clearTimer]);

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        clearTimer();
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, clearTimer, setOpen]);

  return (
    <HoverCardContext.Provider value={{ open, setOpen, scheduleOpen, scheduleClose }}>
      <span
        data-slot="hover-card"
        data-state={open ? "open" : "closed"}
        className="relative inline-flex items-center"
      >
        {children}
      </span>
    </HoverCardContext.Provider>
  );
}

// ================= HoverCardTrigger =================
export interface HoverCardTriggerProps
  extends React.HTMLAttributes<HTMLElement> {
  /** Base UI 스타일 트리거 엘리먼트 교체 */
  render?: React.ReactElement;
  /** Radix 스타일 자식 엘리먼트 병합 */
  asChild?: boolean;
}

export const HoverCardTrigger = React.forwardRef<
  HTMLElement,
  HoverCardTriggerProps
>(
  (
    {
      className,
      render,
      asChild = false,
      children,
      onMouseEnter,
      onMouseLeave,
      onFocus,
      onBlur,
      ...props
    },
    ref
  ) => {
    const { open, scheduleOpen, scheduleClose } = useHoverCard();

    const triggerHandlers = {
      onMouseEnter: (e: React.MouseEvent<HTMLElement>) => {
        scheduleOpen();
        onMouseEnter?.(e);
      },
      onMouseLeave: (e: React.MouseEvent<HTMLElement>) => {
        scheduleClose();
        onMouseLeave?.(e);
      },
      onFocus: (e: React.FocusEvent<HTMLElement>) => {
        scheduleOpen();
        onFocus?.(e);
      },
      onBlur: (e: React.FocusEvent<HTMLElement>) => {
        scheduleClose();
        onBlur?.(e);
      },
    };

    const mergeIntoElement = (el: React.ReactElement<Record<string, unknown>>) =>
      React.cloneElement(el, {
        ...props,
        "data-slot": "hover-card-trigger",
        "data-state": open ? "open" : "closed",
        className: cn(el.props.className as string | undefined, className),
        onMouseEnter: (e: React.MouseEvent<HTMLElement>) => {
          (el.props.onMouseEnter as ((ev: React.MouseEvent<HTMLElement>) => void) | undefined)?.(e);
          triggerHandlers.onMouseEnter(e);
        },
        onMouseLeave: (e: React.MouseEvent<HTMLElement>) => {
          (el.props.onMouseLeave as ((ev: React.MouseEvent<HTMLElement>) => void) | undefined)?.(e);
          triggerHandlers.onMouseLeave(e);
        },
        onFocus: (e: React.FocusEvent<HTMLElement>) => {
          (el.props.onFocus as ((ev: React.FocusEvent<HTMLElement>) => void) | undefined)?.(e);
          triggerHandlers.onFocus(e);
        },
        onBlur: (e: React.FocusEvent<HTMLElement>) => {
          (el.props.onBlur as ((ev: React.FocusEvent<HTMLElement>) => void) | undefined)?.(e);
          triggerHandlers.onBlur(e);
        },
        ...(children !== undefined && el.props.children === undefined ? { children } : {}),
      });

    if (render && React.isValidElement(render)) {
      return mergeIntoElement(render as React.ReactElement<Record<string, unknown>>);
    }

    if (asChild && React.isValidElement(children)) {
      return mergeIntoElement(children as React.ReactElement<Record<string, unknown>>);
    }

    return (
      <span
        ref={ref as React.Ref<HTMLSpanElement>}
        data-slot="hover-card-trigger"
        data-state={open ? "open" : "closed"}
        className={cn("inline-flex cursor-pointer items-center", className)}
        {...triggerHandlers}
        {...props}
      >
        {children}
      </span>
    );
  }
);
HoverCardTrigger.displayName = "HoverCardTrigger";

// ================= HoverCardContent =================
export interface HoverCardContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  /** 트리거와 카드 사이 여백(px, Figma 기본 8) */
  sideOffset?: number;
  /** 문서/갤러리 정적 미리보기용 인라인 렌더링 (`<HoverCard>` 없이도 사용 가능) */
  inline?: boolean;
}

const CARD_SURFACE_CLASSES =
  "flex w-[200px] flex-col gap-xs rounded-radius border border-border bg-popover p-xs text-popover-foreground shadow-md outline-none";

export const HoverCardContent = React.forwardRef<
  HTMLDivElement,
  HoverCardContentProps
>(
  (
    {
      className,
      side = "bottom",
      align = "center",
      sideOffset = 8,
      inline = false,
      onMouseEnter,
      onMouseLeave,
      style,
      ...props
    },
    ref
  ) => {
    const ctx = useOptionalHoverCard();

    if (inline) {
      return (
        <div
          ref={ref}
          data-slot="hover-card-content"
          data-node-id="1962:14383"
          data-state="open"
          data-side={side}
          data-align={align}
          style={style}
          className={cn(CARD_SURFACE_CLASSES, className)}
          {...props}
        />
      );
    }

    if (!ctx) {
      throw new Error("HoverCardContent must be used within <HoverCard> unless `inline` is set.");
    }

    const { open, scheduleOpen, scheduleClose } = ctx;
    if (!open) return null;

    const sidePositionStyle: React.CSSProperties =
      side === "top"
        ? { bottom: `calc(100% + ${sideOffset}px)` }
        : side === "bottom"
          ? { top: `calc(100% + ${sideOffset}px)` }
          : side === "left"
            ? { right: `calc(100% + ${sideOffset}px)` }
            : { left: `calc(100% + ${sideOffset}px)` };

    const alignClass =
      side === "top" || side === "bottom"
        ? align === "start"
          ? "left-0"
          : align === "end"
            ? "right-0"
            : "left-1/2 -translate-x-1/2"
        : align === "start"
          ? "top-0"
          : align === "end"
            ? "bottom-0"
            : "top-1/2 -translate-y-1/2";

    return (
      <div
        ref={ref}
        role="dialog"
        data-slot="hover-card-content"
        data-node-id="1962:14383"
        data-state="open"
        data-side={side}
        data-align={align}
        style={{ ...sidePositionStyle, ...style }}
        onMouseEnter={(e) => {
          scheduleOpen();
          onMouseEnter?.(e);
        }}
        onMouseLeave={(e) => {
          scheduleClose();
          onMouseLeave?.(e);
        }}
        className={cn(
          CARD_SURFACE_CLASSES,
          "absolute z-50 transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
          alignClass,
          className
        )}
        {...props}
      />
    );
  }
);
HoverCardContent.displayName = "HoverCardContent";
