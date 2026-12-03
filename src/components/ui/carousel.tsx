import * as React from "react";
import { cn } from "../../lib/utils";
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
} from "./icons";

/**
 * Carousel — P.V UI Kit Carousel (Page `1953:9008`).
 *
 * Figma ComponentSet 진리표:
 * | ComponentSet | Node ID | Variants (`Slides`) | Nav ↔ Track Gap | Card ↔ Card Gap | Nav Button | Slide Card |
 * | --- | --- | --- | --- | --- | --- | --- |
 * | `Carousel (Horizontal)` | `1953:26893` | `1 Slide` · `2 Slides` · `3 Slides` | `16px` (`gap-md`, `-left-4xl`/`-right-4xl`) | `16px` (`px-xs` + `-mx-xs`) | `32×32` (`size-2xl`), `16px` chevron, `border-border`, `bg-card`, `shadow-xs` | `rounded-radius` (10px), `p-md` (16px), `border-border`, `bg-card` |
 * | `Carousel (Vertical)` | `1953:26931` | `1` · `2` · `3` | `16px` (`gap-md`, `-top-4xl`/`-bottom-4xl`) | `16px` (`py-xs` + `-my-xs`) | `32×32` (`size-2xl`), `16px` chevron, `border-border`, `bg-card`, `shadow-xs` | `rounded-radius` (10px), `p-md` (16px), `border-border`, `bg-card` |
 */

interface CarouselContextValue {
  orientation: "horizontal" | "vertical";
  slidesPerView: number;
  currentIndex: number;
  totalItems: number;
  maxIndex: number;
  canScrollPrev: boolean;
  canScrollNext: boolean;
  scrollPrev: () => void;
  scrollNext: () => void;
  scrollTo: (index: number) => void;
  setTotalItems: (count: number) => void;
}

const CarouselContext = React.createContext<CarouselContextValue | null>(null);

export function useCarousel() {
  const ctx = React.useContext(CarouselContext);
  if (!ctx) {
    throw new Error("Carousel subcomponents must be used within <Carousel>.");
  }
  return ctx;
}

export interface CarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 슬라이드 방향 (기본: `"horizontal"`) */
  orientation?: "horizontal" | "vertical";
  /** 한 화면에 노출할 슬라이드 개수 (Figma `Slides`: 1 | 2 | 3) */
  slidesPerView?: 1 | 2 | 3;
  /** 무한 루프 여부 */
  loop?: boolean;
  /** 초기 슬라이드 인덱스 */
  defaultIndex?: number;
  /** 제어형 인덱스 */
  index?: number;
  onIndexChange?: (index: number) => void;
}

export const Carousel = React.forwardRef<HTMLDivElement, CarouselProps>(
  (
    {
      orientation = "horizontal",
      slidesPerView = 1,
      loop = false,
      defaultIndex = 0,
      index: controlledIndex,
      onIndexChange,
      className,
      onKeyDown,
      children,
      ...props
    },
    ref
  ) => {
    const [internalIndex, setInternalIndex] = React.useState(defaultIndex);
    const [totalItems, setTotalItems] = React.useState(0);

    const maxIndex = Math.max(0, totalItems - slidesPerView);
    const rawIndex = controlledIndex !== undefined ? controlledIndex : internalIndex;
    const currentIndex = Math.min(Math.max(0, rawIndex), maxIndex);

    const setIndex = React.useCallback(
      (next: number) => {
        const clamped = Math.min(Math.max(0, next), maxIndex);
        if (controlledIndex === undefined) setInternalIndex(clamped);
        onIndexChange?.(clamped);
      },
      [controlledIndex, maxIndex, onIndexChange]
    );

    const canScrollPrev = loop ? totalItems > slidesPerView : currentIndex > 0;
    const canScrollNext = loop ? totalItems > slidesPerView : currentIndex < maxIndex;

    const scrollPrev = React.useCallback(() => {
      if (currentIndex > 0) {
        setIndex(currentIndex - 1);
      } else if (loop) {
        setIndex(maxIndex);
      }
    }, [currentIndex, loop, maxIndex, setIndex]);

    const scrollNext = React.useCallback(() => {
      if (currentIndex < maxIndex) {
        setIndex(currentIndex + 1);
      } else if (loop) {
        setIndex(0);
      }
    }, [currentIndex, loop, maxIndex, setIndex]);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (orientation === "horizontal") {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          scrollPrev();
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          scrollNext();
        }
      } else {
        if (e.key === "ArrowUp") {
          e.preventDefault();
          scrollPrev();
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          scrollNext();
        }
      }
      onKeyDown?.(e);
    };

    return (
      <CarouselContext.Provider
        value={{
          orientation,
          slidesPerView,
          currentIndex,
          totalItems,
          maxIndex,
          canScrollPrev,
          canScrollNext,
          scrollPrev,
          scrollNext,
          scrollTo: setIndex,
          setTotalItems,
        }}
      >
        <div
          ref={ref}
          role="region"
          aria-roledescription="carousel"
          tabIndex={0}
          data-node-id={orientation === "horizontal" ? "1953:26893" : "1953:26931"}
          data-orientation={orientation}
          onKeyDown={handleKeyDown}
          className={cn(
            "relative rounded-radius outline-none focus-visible:ring-[3px] focus-visible:ring-ring",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </CarouselContext.Provider>
    );
  }
);
Carousel.displayName = "Carousel";

// ================= CarouselContent =================
export const CarouselContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  const { orientation, slidesPerView, currentIndex, setTotalItems } = useCarousel();
  const count = React.Children.count(children);

  React.useEffect(() => {
    setTotalItems(count);
  }, [count, setTotalItems]);

  const translatePct = (currentIndex * 100) / slidesPerView;

  return (
    <div
      ref={ref}
      className={cn(
        "overflow-hidden",
        orientation === "vertical" && "h-[300px]",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "flex transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)]",
          orientation === "horizontal"
            ? "-mx-xs flex-row"
            : "-my-xs h-[calc(100%+theme(spacing.md))] flex-col"
        )}
        style={{
          transform:
            orientation === "horizontal"
              ? `translate3d(-${translatePct}%, 0, 0)`
              : `translate3d(0, -${translatePct}%, 0)`,
        }}
      >
        {children}
      </div>
    </div>
  );
});
CarouselContent.displayName = "CarouselContent";

// ================= CarouselItem =================
export const CarouselItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, style, ...props }, ref) => {
  const { orientation, slidesPerView } = useCarousel();
  const basis = `${100 / slidesPerView}%`;

  return (
    <div
      ref={ref}
      role="group"
      aria-roledescription="slide"
      style={{
        flexBasis: basis,
        ...(orientation === "horizontal"
          ? { minWidth: basis }
          : { minHeight: basis }),
        ...style,
      }}
      className={cn(
        "shrink-0 grow-0",
        orientation === "horizontal" ? "px-xs" : "py-xs",
        className
      )}
      {...props}
    />
  );
});
CarouselItem.displayName = "CarouselItem";

// ================= CarouselPrevious / Next =================
export interface CarouselButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** 버튼 모서리 형태 (`circle`: `rounded-radius-full`, `rounded`: `rounded-radius` 10px) */
  shape?: "circle" | "rounded";
}

const NAV_BUTTON_BASE =
  "inline-flex size-2xl cursor-pointer items-center justify-center border border-border bg-card text-foreground shadow-xs transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-accent focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring active:scale-[0.96] disabled:pointer-events-none disabled:bg-card/30 disabled:opacity-50";

export const CarouselPrevious = React.forwardRef<
  HTMLButtonElement,
  CarouselButtonProps
>(({ className, shape = "circle", ...props }, ref) => {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel();

  return (
    <button
      ref={ref}
      type="button"
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      aria-label="이전 슬라이드"
      className={cn(
        NAV_BUTTON_BASE,
        shape === "circle" ? "rounded-radius-full" : "rounded-radius",
        orientation === "horizontal"
          ? "absolute -left-4xl top-1/2 -translate-y-1/2"
          : "absolute -top-4xl left-1/2 -translate-x-1/2",
        className
      )}
      {...props}
    >
      {orientation === "horizontal" ? (
        <ChevronLeftIcon className="size-md" />
      ) : (
        <ChevronUpIcon className="size-md" />
      )}
    </button>
  );
});
CarouselPrevious.displayName = "CarouselPrevious";

export const CarouselNext = React.forwardRef<
  HTMLButtonElement,
  CarouselButtonProps
>(({ className, shape = "circle", ...props }, ref) => {
  const { orientation, scrollNext, canScrollNext } = useCarousel();

  return (
    <button
      ref={ref}
      type="button"
      disabled={!canScrollNext}
      onClick={scrollNext}
      aria-label="다음 슬라이드"
      className={cn(
        NAV_BUTTON_BASE,
        shape === "circle" ? "rounded-radius-full" : "rounded-radius",
        orientation === "horizontal"
          ? "absolute -right-4xl top-1/2 -translate-y-1/2"
          : "absolute -bottom-4xl left-1/2 -translate-x-1/2",
        className
      )}
      {...props}
    >
      {orientation === "horizontal" ? (
        <ChevronRightIcon className="size-md" />
      ) : (
        <ChevronDownIcon className="size-md" />
      )}
    </button>
  );
});
CarouselNext.displayName = "CarouselNext";

// ================= CarouselDots =================
export const CarouselDots = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { currentIndex, maxIndex, scrollTo } = useCarousel();
  const count = maxIndex + 1;
  if (count <= 1) return null;

  return (
    <div
      ref={ref}
      className={cn("mt-sm flex items-center justify-center gap-2xs", className)}
      {...props}
    >
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => scrollTo(i)}
          aria-label={`슬라이드 ${i + 1}`}
          aria-current={i === currentIndex ? "true" : undefined}
          className={cn(
            "h-1.5 cursor-pointer rounded-radius-full transition-all duration-200 ease-[cubic-bezier(0.2,0,0,1)]",
            i === currentIndex
              ? "w-lg bg-primary"
              : "w-1.5 bg-border hover:bg-muted-foreground/50"
          )}
        />
      ))}
    </div>
  );
});
CarouselDots.displayName = "CarouselDots";
