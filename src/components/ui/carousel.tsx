import * as React from "react";
import { cn } from "../../lib/utils";
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
} from "./icons";

/**
 * Carousel — P.V UI Kit Carousel 컴포넌트 (Page 1953:9008, Node 1953:26877)
 *
 * 구성:
 * - Carousel: 슬라이드 상태, 방향(horizontal / vertical), slidesPerView(1~3), loop, 키보드 탐색 관리 루트
 * - CarouselContent: 오버플로 클리핑 및 트랙 슬라이드 래퍼
 * - CarouselItem: 개별 슬라이드 아이템
 * - CarouselPrevious / CarouselNext: 이전/다음 이동 원형 버튼 (SEED 150ms 햅틱 피드백)
 * - CarouselDots: 페이지 인디케이터 점 목록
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
  /** 슬라이드 방향 (기본: horizontal) */
  orientation?: "horizontal" | "vertical";
  /** 한 화면에 노출할 슬라이드 개수 (기본: 1) */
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
          data-node-id="1953:26877"
          onKeyDown={handleKeyDown}
          className={cn("relative outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl", className)}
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
        orientation === "vertical" && "h-64",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "flex transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)]",
          orientation === "horizontal" ? "flex-row" : "h-full flex-col"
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
        orientation === "horizontal" ? "px-1.5" : "py-1.5",
        className
      )}
      {...props}
    />
  );
});
CarouselItem.displayName = "CarouselItem";

// ================= CarouselPrevious / Next =================
export const CarouselPrevious = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, ...props }, ref) => {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel();

  return (
    <button
      ref={ref}
      type="button"
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      aria-label="이전 슬라이드"
      className={cn(
        "inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground shadow-xs transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-secondary active:scale-[0.95] disabled:pointer-events-none disabled:opacity-40",
        orientation === "horizontal"
          ? "absolute -left-10 top-1/2 -translate-y-1/2"
          : "absolute -top-10 left-1/2 -translate-x-1/2",
        className
      )}
      {...props}
    >
      {orientation === "horizontal" ? (
        <ChevronLeftIcon className="size-4" />
      ) : (
        <ChevronUpIcon className="size-4" />
      )}
    </button>
  );
});
CarouselPrevious.displayName = "CarouselPrevious";

export const CarouselNext = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, ...props }, ref) => {
  const { orientation, scrollNext, canScrollNext } = useCarousel();

  return (
    <button
      ref={ref}
      type="button"
      disabled={!canScrollNext}
      onClick={scrollNext}
      aria-label="다음 슬라이드"
      className={cn(
        "inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground shadow-xs transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-secondary active:scale-[0.95] disabled:pointer-events-none disabled:opacity-40",
        orientation === "horizontal"
          ? "absolute -right-10 top-1/2 -translate-y-1/2"
          : "absolute -bottom-10 left-1/2 -translate-x-1/2",
        className
      )}
      {...props}
    >
      {orientation === "horizontal" ? (
        <ChevronRightIcon className="size-4" />
      ) : (
        <ChevronDownIcon className="size-4" />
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
      className={cn("mt-3 flex items-center justify-center gap-1.5", className)}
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
            "h-1.5 cursor-pointer rounded-full transition-all duration-200 ease-[cubic-bezier(0.2,0,0,1)]",
            i === currentIndex
              ? "w-5 bg-primary"
              : "w-1.5 bg-border hover:bg-muted-foreground/50"
          )}
        />
      ))}
    </div>
  );
});
CarouselDots.displayName = "CarouselDots";
