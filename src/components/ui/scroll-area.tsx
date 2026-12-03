import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * ScrollArea & ScrollBar — P.V UI Kit Scroll Area 컴포넌트 (Page `1953:9027`, Scrollbar `1953:14936`).
 * 커스텀 스크롤바 컨테이너.
 *
 * Figma 스펙:
 * - `Scrollbar` (`1953:14936`):
 *   - `Vertical` (`1953:14937`): `6×48px` (`w-1.5 h-4xl`), `rounded-radius-full`, `bg-muted` (#f5f5f5)
 *   - `Horizontal` (`1953:14939`): `48×6px` (`w-4xl h-1.5`), `rounded-radius-full`, `bg-muted` (#f5f5f5)
 * - `ScrollArea`: `rounded-radius` (10px), `border border-border`, `bg-background`, 6px 커스텀 스크롤바
 */
export interface ScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 테두리/배경 카드 스타일 적용(기본 true) */
  bordered?: boolean;
  /** 스크롤 방향 (기본 vertical) */
  orientation?: "vertical" | "horizontal" | "both";
}

const ScrollArea = React.forwardRef<HTMLDivElement, ScrollAreaProps>(
  ({ className, bordered = true, orientation = "vertical", children, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="scroll-area"
      data-orientation={orientation}
      data-node-id="1953:14936"
      className={cn(
        "max-h-[220px] select-text",
        orientation === "vertical" && "overflow-y-auto overflow-x-hidden",
        orientation === "horizontal" && "overflow-x-auto overflow-y-hidden",
        orientation === "both" && "overflow-auto",
        // P.V UI Kit 6px 커스텀 스크롤바
        "[scrollbar-width:thin] [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar]:w-1.5",
        "[&::-webkit-scrollbar-track]:bg-transparent",
        "[&::-webkit-scrollbar-thumb]:rounded-radius-full [&::-webkit-scrollbar-thumb]:bg-border hover:[&::-webkit-scrollbar-thumb]:bg-ring",
        bordered && "rounded-radius border border-border bg-background px-md py-sm",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
);
ScrollArea.displayName = "ScrollArea";

export interface ScrollBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 스크롤바 방향 (Figma `Type: Vertical / Horizontal`) */
  orientation?: "vertical" | "horizontal";
}

/** 시각적 스크롤바 인디케이터 (Figma `Scrollbar` `1953:14936`) */
const ScrollBar = React.forwardRef<HTMLDivElement, ScrollBarProps>(
  ({ className, orientation = "vertical", ...props }, ref) => (
    <div
      ref={ref}
      aria-hidden="true"
      data-slot="scroll-bar"
      data-orientation={orientation}
      data-node-id={orientation === "vertical" ? "1953:14937" : "1953:14939"}
      className={cn(
        "shrink-0 rounded-radius-full bg-muted",
        orientation === "vertical" ? "h-4xl w-1.5" : "h-1.5 w-4xl",
        className
      )}
      {...props}
    />
  )
);
ScrollBar.displayName = "ScrollBar";

export { ScrollArea, ScrollBar };
