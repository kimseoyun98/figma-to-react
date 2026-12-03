import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * Resizable — P.V UI Kit Resizable 컴포넌트 (Page 1953:9026, Node 1953:15016)
 *
 * 구성:
 * - ResizablePanelGroup: 가로(horizontal) 또는 세로(vertical) 분할 패널 컨테이너
 * - ResizablePanel: 비율(%) 기반 가변 패널 (defaultSize, minSize, maxSize)
 * - ResizableHandle: 드래그/키보드 조절 핸들 (Figma 1px divider + 4x24 / 24x4 pill handle)
 */

interface ResizableGroupContextValue {
  direction: "horizontal" | "vertical";
  sizes: number[];
  registerPanel: (index: number, defaultSize?: number, minSize?: number, maxSize?: number) => void;
  startDragging: (handleIndex: number, clientPos: number) => void;
  nudge: (handleIndex: number, deltaPercent: number) => void;
}

const ResizableGroupContext =
  React.createContext<ResizableGroupContextValue | null>(null);

export interface ResizablePanelGroupProps
  extends React.HTMLAttributes<HTMLDivElement> {
  direction?: "horizontal" | "vertical";
  onLayout?: (sizes: number[]) => void;
}

export const ResizablePanelGroup = React.forwardRef<
  HTMLDivElement,
  ResizablePanelGroupProps
>(({ direction = "horizontal", onLayout, className, children, ...props }, ref) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref, () => containerRef.current as HTMLDivElement);

  const panelMetaRef = React.useRef<
    Map<number, { defaultSize?: number; minSize: number; maxSize: number }>
  >(new Map());

  // children 중에서 ResizablePanel 개수 파악
  const childArray = React.Children.toArray(children);
  const panelCount = childArray.filter(
    (c) => React.isValidElement(c) && (c.type as { displayName?: string })?.displayName === "ResizablePanel"
  ).length;

  const [sizes, setSizes] = React.useState<number[]>(() => {
    const defaults: (number | undefined)[] = [];
    childArray.forEach((c) => {
      if (
        React.isValidElement(c) &&
        (c.type as { displayName?: string })?.displayName === "ResizablePanel"
      ) {
        defaults.push((c.props as ResizablePanelProps).defaultSize);
      }
    });
    const definedSum = defaults.reduce<number>((acc, v) => acc + (v ?? 0), 0);
    const undefinedCount = defaults.filter((v) => v === undefined).length;
    const remaining = Math.max(0, 100 - definedSum);
    return defaults.map((v) =>
      v !== undefined ? v : undefinedCount > 0 ? remaining / undefinedCount : 100 / Math.max(1, panelCount)
    );
  });

  const registerPanel = React.useCallback(
    (index: number, defaultSize?: number, minSize = 15, maxSize = 85) => {
      panelMetaRef.current.set(index, { defaultSize, minSize, maxSize });
    },
    []
  );

  const applyDelta = React.useCallback(
    (handleIndex: number, deltaPct: number, baseSizes: number[]) => {
      const leftIdx = handleIndex;
      const rightIdx = handleIndex + 1;
      if (leftIdx < 0 || rightIdx >= baseSizes.length) return baseSizes;

      const leftMeta = panelMetaRef.current.get(leftIdx) ?? { minSize: 15, maxSize: 85 };
      const rightMeta = panelMetaRef.current.get(rightIdx) ?? { minSize: 15, maxSize: 85 };

      const combined = baseSizes[leftIdx] + baseSizes[rightIdx];
      let nextLeft = baseSizes[leftIdx] + deltaPct;
      nextLeft = Math.max(leftMeta.minSize, Math.min(leftMeta.maxSize, nextLeft));
      let nextRight = combined - nextLeft;
      if (nextRight < rightMeta.minSize) {
        nextRight = rightMeta.minSize;
        nextLeft = combined - nextRight;
      } else if (nextRight > rightMeta.maxSize) {
        nextRight = rightMeta.maxSize;
        nextLeft = combined - nextRight;
      }

      const next = [...baseSizes];
      next[leftIdx] = Number(nextLeft.toFixed(2));
      next[rightIdx] = Number(nextRight.toFixed(2));
      return next;
    },
    []
  );

  const nudge = React.useCallback(
    (handleIndex: number, deltaPercent: number) => {
      setSizes((prev) => {
        const next = applyDelta(handleIndex, deltaPercent, prev);
        onLayout?.(next);
        return next;
      });
    },
    [applyDelta, onLayout]
  );

  const startDragging = React.useCallback(
    (handleIndex: number, startClientPos: number) => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const totalPx = direction === "horizontal" ? rect.width : rect.height;
      if (totalPx <= 0) return;

      const startSizes = [...sizes];

      const onPointerMove = (e: PointerEvent) => {
        const currentPos = direction === "horizontal" ? e.clientX : e.clientY;
        const deltaPct = ((currentPos - startClientPos) / totalPx) * 100;
        const next = applyDelta(handleIndex, deltaPct, startSizes);
        setSizes(next);
        onLayout?.(next);
      };

      const onPointerUp = () => {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        document.body.style.cursor = "";
        document.body.style.userSelect = "";
      };

      document.body.style.cursor =
        direction === "horizontal" ? "col-resize" : "row-resize";
      document.body.style.userSelect = "none";
      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);
    },
    [direction, sizes, applyDelta, onLayout]
  );

  // 각 Panel과 Handle에 순서 인덱스 주입
  let panelIdx = 0;
  let handleIdx = 0;
  const enhancedChildren = childArray.map((child) => {
    if (!React.isValidElement(child)) return child;
    const name = (child.type as { displayName?: string })?.displayName;
    if (name === "ResizablePanel") {
      const idx = panelIdx++;
      return React.cloneElement(
        child as React.ReactElement<ResizablePanelProps & { _panelIndex?: number }>,
        { _panelIndex: idx }
      );
    }
    if (name === "ResizableHandle") {
      const idx = handleIdx++;
      return React.cloneElement(
        child as React.ReactElement<ResizableHandleProps & { _handleIndex?: number }>,
        { _handleIndex: idx }
      );
    }
    return child;
  });

  return (
    <ResizableGroupContext.Provider
      value={{ direction, sizes, registerPanel, startDragging, nudge }}
    >
      <div
        ref={containerRef}
        data-panel-group-direction={direction}
        data-node-id="1953:15004"
        className={cn(
          "flex h-full w-full overflow-hidden",
          direction === "vertical" ? "flex-col" : "flex-row",
          className
        )}
        {...props}
      >
        {enhancedChildren}
      </div>
    </ResizableGroupContext.Provider>
  );
});
ResizablePanelGroup.displayName = "ResizablePanelGroup";

// ================= ResizablePanel =================
export interface ResizablePanelProps
  extends React.HTMLAttributes<HTMLDivElement> {
  defaultSize?: number;
  minSize?: number;
  maxSize?: number;
  /** 내부 주입 인덱스 */
  _panelIndex?: number;
}

export const ResizablePanel = React.forwardRef<
  HTMLDivElement,
  ResizablePanelProps
>(
  (
    {
      defaultSize,
      minSize = 15,
      maxSize = 85,
      _panelIndex = 0,
      className,
      style,
      ...props
    },
    ref
  ) => {
    const ctx = React.useContext(ResizableGroupContext);

    React.useEffect(() => {
      ctx?.registerPanel(_panelIndex, defaultSize, minSize, maxSize);
    }, [ctx, _panelIndex, defaultSize, minSize, maxSize]);

    const size = ctx?.sizes[_panelIndex] ?? defaultSize ?? 50;

    return (
      <div
        ref={ref}
        style={{
          flexBasis: `${size}%`,
          flexGrow: 0,
          flexShrink: 0,
          ...style,
        }}
        className={cn("min-h-0 min-w-0 overflow-auto", className)}
        {...props}
      />
    );
  }
);
ResizablePanel.displayName = "ResizablePanel";

// ================= ResizableHandle =================
export interface ResizableHandleProps
  extends React.HTMLAttributes<HTMLDivElement> {
  withHandle?: boolean;
  /** 내부 주입 인덱스 */
  _handleIndex?: number;
}

export const ResizableHandle = React.forwardRef<
  HTMLDivElement,
  ResizableHandleProps
>(({ withHandle = true, _handleIndex = 0, className, ...props }, ref) => {
  const ctx = React.useContext(ResizableGroupContext);
  const direction = ctx?.direction ?? "horizontal";

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    const pos = direction === "horizontal" ? e.clientX : e.clientY;
    ctx?.startDragging(_handleIndex, pos);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2;
    if (direction === "horizontal") {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        ctx?.nudge(_handleIndex, -step);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        ctx?.nudge(_handleIndex, step);
      }
    } else {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        ctx?.nudge(_handleIndex, -step);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        ctx?.nudge(_handleIndex, step);
      }
    }
  };

  return (
    <div
      ref={ref}
      role="separator"
      tabIndex={0}
      aria-orientation={direction === "horizontal" ? "vertical" : "horizontal"}
      aria-label="패널 크기 조절 핸들"
      data-slot="resizable-handle"
      data-node-id="1953:15016"
      onPointerDown={handlePointerDown}
      onKeyDown={handleKeyDown}
      className={cn(
        "group relative flex shrink-0 select-none items-center justify-center bg-border transition-colors hover:bg-ring focus-visible:bg-primary focus-visible:outline-none",
        direction === "horizontal"
          ? "w-px cursor-col-resize after:absolute after:inset-y-0 after:left-1/2 after:w-sm after:-translate-x-1/2"
          : "h-px w-full cursor-row-resize after:absolute after:inset-x-0 after:top-1/2 after:h-sm after:-translate-y-1/2",
        className
      )}
      {...props}
    >
      {withHandle && (
        <div
          data-slot="resizable-handle-pill"
          className={cn(
            "z-10 shrink-0 rounded-radius-full bg-border transition-colors duration-150 group-hover:bg-ring group-focus-visible:bg-primary",
            direction === "horizontal" ? "h-xl w-2xs" : "h-2xs w-xl"
          )}
        />
      )}
    </div>
  );
});
ResizableHandle.displayName = "ResizableHandle";
