import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * ScrollArea & ScrollBar — P.V UI Kit Scroll Area 컴포넌트 (Page `1953:9027`, Scrollbar `1953:14936`).
 * 네이티브 브라우저 스크롤바를 숨기고 크로스브라우저 일관된 6px 커스텀 오버레이 스크롤바(포인터 드래그·트랙 클릭·RTL 지원)를 제공한다.
 *
 * 구성 (Composition):
 * ```text
 * ScrollArea
 * └── ScrollBar (선택 — 미지정 시 orientation 에 맞춰 자동 렌더, 단독 사용 시 Figma 프리미티브)
 * ```
 *
 * 상태 진리표 (`orientation` × `scrollbarVisibility`):
 * | Prop | Value | 렌더 결과 |
 * |------|-------|-----------|
 * | `orientation` | `vertical` | 세로 스크롤 + 우측(RTL은 좌측) 6px 커스텀 스크롤바 |
 * | `orientation` | `horizontal` | 가로 스크롤 + 하단 6px 커스텀 스크롤바 |
 * | `orientation` | `both` | 양방향 스크롤 + 세로·가로 커스텀 스크롤바 |
 * | `scrollbarVisibility` | `auto` | 오버플로 시 은은히 상시 표시, hover·스크롤·드래그 시 강조 |
 * | `scrollbarVisibility` | `hover` | 평상시 숨김, hover·스크롤·드래그 시 페이드인 (macOS / Base UI 스타일) |
 * | `scrollbarVisibility` | `always` | 오버플로 시 항상 선명하게 표시 |
 *
 * Figma 스펙:
 * - `Scrollbar` (`1953:14936`):
 *   - `Vertical` (`1953:14937`): `6×48px` (`w-1.5 h-4xl`), `rounded-radius-full`, `bg-muted`
 *   - `Horizontal` (`1953:14939`): `48×6px` (`w-4xl h-1.5`), `rounded-radius-full`, `bg-muted`
 * - `ScrollArea`: `rounded-radius` (10px), `border border-border`, `bg-background`, 6px 커스텀 썸 (`bg-border` → hover `bg-ring`)
 */

export type ScrollAreaOrientation = "vertical" | "horizontal" | "both";
export type ScrollAreaVisibility = "auto" | "hover" | "always";

interface ScrollAreaContextValue {
  viewportRef: React.RefObject<HTMLDivElement>;
  contentRef: React.RefObject<HTMLDivElement>;
  visibility: ScrollAreaVisibility;
  hovering: boolean;
  scrolling: boolean;
  bothAxes: boolean;
}

const ScrollAreaContext = React.createContext<ScrollAreaContextValue | null>(null);

export interface ScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 테두리/배경 카드 스타일 적용 (기본 true) */
  bordered?: boolean;
  /** 스크롤 방향 (기본 vertical; 자식으로 `<ScrollBar orientation="horizontal" />` 전달 시 가로 축 자동 활성) */
  orientation?: ScrollAreaOrientation;
  /** 커스텀 스크롤바 노출 방식 (기본 auto) */
  scrollbarVisibility?: ScrollAreaVisibility;
  /** 내부 스크롤 뷰포트 추가 클래스 */
  viewportClassName?: string;
  /** 내부 콘텐츠 래퍼 추가 클래스 (`flex flex-col gap-*`, 패딩 등 자식 레이아웃용) */
  contentClassName?: string;
  /** 내부 스크롤 뷰포트 DOM 속성 (`role`, `id`, `tabIndex`, `data-*` 등) */
  viewportProps?: React.HTMLAttributes<HTMLDivElement> & {
    [key: `data-${string}`]: string | undefined;
  };
}

export interface ScrollBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 스크롤바 방향 (Figma `Type: Vertical / Horizontal`) */
  orientation?: "vertical" | "horizontal";
}

const MIN_THUMB_PX = 28;

/**
 * 커스텀 스크롤바.
 * - `<ScrollArea>` 내부: 뷰포트와 연동되는 인터랙티브 오버레이 트랙/썸(드래그·트랙 점프·RTL 지원).
 * - `<ScrollArea>` 외부 단독 사용: Figma `Scrollbar` (`1953:14936`) 프리미티브 렌더.
 */
const ScrollBar = React.forwardRef<HTMLDivElement, ScrollBarProps>(
  ({ className, orientation = "vertical", ...props }, ref) => {
    const ctx = React.useContext(ScrollAreaContext);

    if (!ctx) {
      return (
        <div
          ref={ref}
          aria-hidden="true"
          data-slot="scroll-bar"
          data-orientation={orientation}
          data-node-id={orientation === "vertical" ? "1953:14937" : "1953:14939"}
          className={cn(
            "shrink-0 rounded-radius-full bg-border",
            orientation === "vertical" ? "h-4xl w-1.5" : "h-1.5 w-4xl",
            className
          )}
          {...props}
        />
      );
    }

    return (
      <ScrollAreaOverlayBar
        ref={ref}
        ctx={ctx}
        orientation={orientation}
        className={className}
        {...props}
      />
    );
  }
);
ScrollBar.displayName = "ScrollBar";

interface ScrollAreaOverlayBarProps extends ScrollBarProps {
  ctx: ScrollAreaContextValue;
  orientation: "vertical" | "horizontal";
}

const ScrollAreaOverlayBar = React.forwardRef<HTMLDivElement, ScrollAreaOverlayBarProps>(
  ({ ctx, orientation, className, ...props }, ref) => {
    const { viewportRef, contentRef, visibility, hovering, scrolling, bothAxes } = ctx;
    const trackRef = React.useRef<HTMLDivElement>(null);
    const [dragging, setDragging] = React.useState(false);
    const [metrics, setMetrics] = React.useState({
      hasOverflow: false,
      thumbSize: 0,
      thumbOffset: 0,
    });

    const dragStateRef = React.useRef<{
      pointerId: number;
      startPointer: number;
      startScroll: number;
      scrollRatio: number;
    } | null>(null);

    const setMergedRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        (trackRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
      },
      [ref]
    );

    const isVertical = orientation === "vertical";

    const updateMetrics = React.useCallback(() => {
      const vp = viewportRef.current;
      const track = trackRef.current;
      if (!vp || !track) return;

      const clientSize = isVertical ? vp.clientHeight : vp.clientWidth;
      const scrollSize = isVertical ? vp.scrollHeight : vp.scrollWidth;
      const maxScroll = Math.max(0, scrollSize - clientSize);

      if (maxScroll <= 1 || clientSize <= 0) {
        setMetrics((prev) =>
          prev.hasOverflow ? { hasOverflow: false, thumbSize: 0, thumbOffset: 0 } : prev
        );
        return;
      }

      const trackRect = track.getBoundingClientRect();
      // 트랙 내부 패딩(2px × 2 = 4px) 제외한 실제 이동 가능 길이
      const trackSize = Math.max(0, (isVertical ? trackRect.height : trackRect.width) - 4);
      if (trackSize <= 0) return;

      const thumbSize = Math.min(
        trackSize,
        Math.max(MIN_THUMB_PX, (clientSize / scrollSize) * trackSize)
      );
      const maxThumbOffset = Math.max(0, trackSize - thumbSize);

      let progress: number;
      if (isVertical) {
        progress = Math.min(1, Math.max(0, vp.scrollTop / maxScroll));
      } else {
        const isRtl = window.getComputedStyle(vp).direction === "rtl";
        if (isRtl) {
          // 현대 브라우저 RTL scrollLeft: 0(오른쪽 시작) → -maxScroll(왼쪽 끝)
          progress = Math.min(1, Math.max(0, (maxScroll + vp.scrollLeft) / maxScroll));
        } else {
          progress = Math.min(1, Math.max(0, vp.scrollLeft / maxScroll));
        }
      }

      const thumbOffset = progress * maxThumbOffset;

      setMetrics((prev) => {
        if (
          prev.hasOverflow &&
          Math.abs(prev.thumbSize - thumbSize) < 0.5 &&
          Math.abs(prev.thumbOffset - thumbOffset) < 0.5
        ) {
          return prev;
        }
        return { hasOverflow: true, thumbSize, thumbOffset };
      });
    }, [isVertical, viewportRef]);

    React.useEffect(() => {
      const vp = viewportRef.current;
      if (!vp) return;

      updateMetrics();
      const rafId = window.requestAnimationFrame(updateMetrics);

      const onScroll = () => updateMetrics();
      vp.addEventListener("scroll", onScroll, { passive: true });

      const ro =
        typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => updateMetrics()) : null;
      if (ro) {
        ro.observe(vp);
        if (contentRef.current) ro.observe(contentRef.current);
        if (trackRef.current) ro.observe(trackRef.current);
      }

      return () => {
        window.cancelAnimationFrame(rafId);
        vp.removeEventListener("scroll", onScroll);
        ro?.disconnect();
      };
    }, [updateMetrics, viewportRef, contentRef]);

    const handleThumbPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      const vp = viewportRef.current;
      const track = trackRef.current;
      if (!vp || !track) return;

      const clientSize = isVertical ? vp.clientHeight : vp.clientWidth;
      const scrollSize = isVertical ? vp.scrollHeight : vp.scrollWidth;
      const maxScroll = Math.max(0, scrollSize - clientSize);
      const trackRect = track.getBoundingClientRect();
      const trackSize = Math.max(0, (isVertical ? trackRect.height : trackRect.width) - 4);
      const maxThumbOffset = Math.max(1, trackSize - metrics.thumbSize);

      dragStateRef.current = {
        pointerId: e.pointerId,
        startPointer: isVertical ? e.clientY : e.clientX,
        startScroll: isVertical ? vp.scrollTop : vp.scrollLeft,
        scrollRatio: maxScroll / maxThumbOffset,
      };
      setDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    };

    const handleThumbPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      const state = dragStateRef.current;
      const vp = viewportRef.current;
      if (!state || !vp) return;

      const delta = (isVertical ? e.clientY : e.clientX) - state.startPointer;
      const nextScroll = state.startScroll + delta * state.scrollRatio;
      if (isVertical) {
        vp.scrollTop = nextScroll;
      } else {
        vp.scrollLeft = nextScroll;
      }
    };

    const handleThumbPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
      const state = dragStateRef.current;
      if (!state) return;
      if (e.currentTarget.hasPointerCapture(state.pointerId)) {
        e.currentTarget.releasePointerCapture(state.pointerId);
      }
      dragStateRef.current = null;
      setDragging(false);
    };

    const handleTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.target !== e.currentTarget) return;
      const vp = viewportRef.current;
      const track = trackRef.current;
      if (!vp || !track) return;

      const trackRect = track.getBoundingClientRect();
      const clickPos = isVertical
        ? e.clientY - trackRect.top - 2
        : e.clientX - trackRect.left - 2;
      const trackSize = Math.max(1, (isVertical ? trackRect.height : trackRect.width) - 4);
      const maxThumbOffset = Math.max(1, trackSize - metrics.thumbSize);
      const ratio = Math.min(1, Math.max(0, (clickPos - metrics.thumbSize / 2) / maxThumbOffset));

      const clientSize = isVertical ? vp.clientHeight : vp.clientWidth;
      const scrollSize = isVertical ? vp.scrollHeight : vp.scrollWidth;
      const maxScroll = Math.max(0, scrollSize - clientSize);

      if (isVertical) {
        vp.scrollTo({ top: ratio * maxScroll, behavior: "smooth" });
      } else {
        const isRtl = window.getComputedStyle(vp).direction === "rtl";
        const targetLeft = isRtl ? -(1 - ratio) * maxScroll : ratio * maxScroll;
        vp.scrollTo({ left: targetLeft, behavior: "smooth" });
      }
    };

    const isActive = hovering || scrolling || dragging;
    const visibilityClass = !metrics.hasOverflow
      ? "pointer-events-none opacity-0"
      : visibility === "always"
        ? "opacity-100"
        : visibility === "hover"
          ? isActive
            ? "opacity-100"
            : "pointer-events-none opacity-0"
          : isActive
            ? "opacity-100"
            : "opacity-80";

    return (
      <div
        ref={setMergedRef}
        aria-hidden="true"
        data-slot="scroll-area-scrollbar"
        data-orientation={orientation}
        data-visible={metrics.hasOverflow ? "true" : "false"}
        data-dragging={dragging ? "true" : undefined}
        data-node-id={isVertical ? "1953:14937" : "1953:14939"}
        onPointerDown={handleTrackPointerDown}
        className={cn(
          "absolute z-10 flex touch-none select-none p-[2px] transition-opacity duration-150",
          isVertical
            ? cn("top-0 end-0 w-2.5 flex-col", bothAxes ? "bottom-2.5" : "bottom-0")
            : cn("start-0 bottom-0 h-2.5 flex-row", bothAxes ? "end-2.5" : "end-0"),
          visibilityClass,
          className
        )}
        {...props}
      >
        <div
          data-slot="scroll-area-thumb"
          onPointerDown={handleThumbPointerDown}
          onPointerMove={handleThumbPointerMove}
          onPointerUp={handleThumbPointerEnd}
          onPointerCancel={handleThumbPointerEnd}
          className={cn(
            "relative shrink-0 rounded-radius-full transition-colors",
            isVertical ? "w-full" : "h-full",
            dragging
              ? "bg-muted-foreground/70"
              : "bg-border hover:bg-ring active:bg-muted-foreground/70"
          )}
          style={
            isVertical
              ? {
                  height: `${metrics.thumbSize}px`,
                  transform: `translate3d(0, ${metrics.thumbOffset}px, 0)`,
                }
              : {
                  width: `${metrics.thumbSize}px`,
                  transform: `translate3d(${metrics.thumbOffset}px, 0, 0)`,
                }
          }
        />
      </div>
    );
  }
);
ScrollAreaOverlayBar.displayName = "ScrollAreaOverlayBar";

const ScrollArea = React.forwardRef<HTMLDivElement, ScrollAreaProps>(
  (
    {
      className,
      bordered = true,
      orientation = "vertical",
      scrollbarVisibility = "auto",
      viewportClassName,
      contentClassName,
      viewportProps,
      children,
      onPointerEnter,
      onPointerLeave,
      ...props
    },
    ref
  ) => {
    const viewportRef = React.useRef<HTMLDivElement>(null);
    const contentRef = React.useRef<HTMLDivElement>(null);
    const scrollTimerRef = React.useRef<number | null>(null);
    const [hovering, setHovering] = React.useState(false);
    const [scrolling, setScrolling] = React.useState(false);

    const {
      className: vpPropClassName,
      onScroll: vpOnScroll,
      tabIndex: vpTabIndex,
      ...restViewportProps
    } = viewportProps ?? {};

    // 자식으로 직접 전달된 `<ScrollBar />` 분리 (shadcn/ui composition 패턴 지원)
    const contentChildren: React.ReactNode[] = [];
    let customVerticalBar: React.ReactElement<ScrollBarProps> | null = null;
    let customHorizontalBar: React.ReactElement<ScrollBarProps> | null = null;

    React.Children.forEach(children, (child) => {
      if (React.isValidElement<ScrollBarProps>(child) && child.type === ScrollBar) {
        const barOrientation = child.props.orientation ?? "vertical";
        if (barOrientation === "horizontal") customHorizontalBar = child;
        else customVerticalBar = child;
      } else {
        contentChildren.push(child);
      }
    });

    const allowVertical =
      orientation === "vertical" || orientation === "both" || customVerticalBar !== null;
    const allowHorizontal =
      orientation === "horizontal" || orientation === "both" || customHorizontalBar !== null;
    const effectiveOrientation: ScrollAreaOrientation =
      allowVertical && allowHorizontal ? "both" : allowHorizontal ? "horizontal" : "vertical";

    React.useEffect(() => {
      return () => {
        if (scrollTimerRef.current != null) window.clearTimeout(scrollTimerRef.current);
      };
    }, []);

    const handleScroll = () => {
      setScrolling(true);
      if (scrollTimerRef.current != null) window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = window.setTimeout(() => setScrolling(false), 600);
    };

    const contextValue = React.useMemo<ScrollAreaContextValue>(
      () => ({
        viewportRef,
        contentRef,
        visibility: scrollbarVisibility,
        hovering,
        scrolling,
        bothAxes: effectiveOrientation === "both",
      }),
      [scrollbarVisibility, hovering, scrolling, effectiveOrientation]
    );

    return (
      <ScrollAreaContext.Provider value={contextValue}>
        <div
          ref={ref}
          data-slot="scroll-area"
          data-orientation={effectiveOrientation}
          data-hovering={hovering ? "true" : undefined}
          data-scrolling={scrolling ? "true" : undefined}
          data-node-id="1953:14936"
          onPointerEnter={(e) => {
            setHovering(true);
            onPointerEnter?.(e);
          }}
          onPointerLeave={(e) => {
            setHovering(false);
            onPointerLeave?.(e);
          }}
          className={cn(
            "relative flex flex-col overflow-hidden select-text",
            bordered && "rounded-radius border border-border bg-background",
            className
          )}
          {...props}
        >
          <div
            ref={viewportRef}
            tabIndex={vpTabIndex ?? 0}
            data-slot="scroll-area-viewport"
            onScroll={(e) => {
              handleScroll();
              vpOnScroll?.(e);
            }}
            className={cn(
              "min-h-0 min-w-0 w-full flex-auto rounded-[inherit] outline-none",
              "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
              // 네이티브 브라우저 스크롤바 완전 숨김 (Chrome/Edge/Safari/Firefox)
              "[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
              effectiveOrientation === "vertical" && "overflow-y-auto overflow-x-hidden",
              effectiveOrientation === "horizontal" && "overflow-x-auto overflow-y-hidden",
              effectiveOrientation === "both" && "overflow-auto",
              bordered && "px-md py-sm",
              viewportClassName,
              vpPropClassName
            )}
            {...restViewportProps}
          >
            <div
              ref={contentRef}
              data-slot="scroll-area-content"
              className={cn(
                effectiveOrientation === "vertical" ? "w-full" : "min-w-full w-fit",
                contentClassName
              )}
            >
              {contentChildren}
            </div>
          </div>

          {allowVertical && (customVerticalBar ?? <ScrollBar orientation="vertical" />)}
          {allowHorizontal && (customHorizontalBar ?? <ScrollBar orientation="horizontal" />)}
        </div>
      </ScrollAreaContext.Provider>
    );
  }
);
ScrollArea.displayName = "ScrollArea";

export { ScrollArea, ScrollBar };
