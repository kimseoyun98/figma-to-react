import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * HoverCard — P.V UI Kit Hover Card 컴포넌트 (Page 1953:9017, Node 1962:14383)
 *
 * 구성:
 * - HoverCard: 호버/포커스 지연 타이머(openDelay / closeDelay) 관리 루트
 * - HoverCardTrigger: 마우스 호버 또는 키보드 포커스 트리거 래퍼
 * - HoverCardContent: 플로팅 프리뷰 카드 (rounded-[10px], border, bg-popover, shadow-overlay, p-4)
 */

interface HoverCardContextValue {
  open: boolean;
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

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const scheduleOpen = React.useCallback(() => {
    clearTimer();
    timerRef.current = window.setTimeout(() => setOpen(true), openDelay);
  }, [openDelay, setOpen]);

  const scheduleClose = React.useCallback(() => {
    clearTimer();
    timerRef.current = window.setTimeout(() => setOpen(false), closeDelay);
  }, [closeDelay, setOpen]);

  React.useEffect(() => () => clearTimer(), []);

  return (
    <HoverCardContext.Provider value={{ open, scheduleOpen, scheduleClose }}>
      <span className="relative inline-flex items-center">{children}</span>
    </HoverCardContext.Provider>
  );
}

// ================= HoverCardTrigger =================
export interface HoverCardTriggerProps
  extends React.HTMLAttributes<HTMLSpanElement> {}

export const HoverCardTrigger = React.forwardRef<
  HTMLSpanElement,
  HoverCardTriggerProps
>(({ className, onMouseEnter, onMouseLeave, onFocus, onBlur, ...props }, ref) => {
  const { scheduleOpen, scheduleClose } = useHoverCard();

  return (
    <span
      ref={ref}
      onMouseEnter={(e) => {
        scheduleOpen();
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        scheduleClose();
        onMouseLeave?.(e);
      }}
      onFocus={(e) => {
        scheduleOpen();
        onFocus?.(e);
      }}
      onBlur={(e) => {
        scheduleClose();
        onBlur?.(e);
      }}
      className={cn("inline-flex cursor-pointer items-center", className)}
      {...props}
    />
  );
});
HoverCardTrigger.displayName = "HoverCardTrigger";

// ================= HoverCardContent =================
export interface HoverCardContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  sideOffset?: number;
}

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
      onMouseEnter,
      onMouseLeave,
      style,
      ...props
    },
    ref
  ) => {
    const { open, scheduleOpen, scheduleClose } = useHoverCard();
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
        data-node-id="1962:14383"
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
          "absolute z-50 w-72 rounded-[10px] border border-border bg-popover p-4 text-popover-foreground shadow-overlay outline-none transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)] animate-in fade-in-0 zoom-in-95",
          alignClass,
          className
        )}
        {...props}
      />
    );
  }
);
HoverCardContent.displayName = "HoverCardContent";
