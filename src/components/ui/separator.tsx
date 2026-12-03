import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * Separator — P.V UI Kit Separator 컴포넌트 (Page `1953:9028`, Node `1953:14894`).
 *
 * Figma 스펙 (`1953:14894`):
 * - `Direction`: Horizontal (`Default`) | Vertical (`Vertical`)
 * - `Spacing`:
 *   - `none`: 여백 없음 (`1px`)
 *   - `regular`: Horizontal `my-2xs` (상하 4px → 총 9px), Vertical `mx-3xs` (좌우 2px → 총 5px)
 *   - `spacious`: Horizontal `my-xs` (상하 8px → 총 17px), Vertical `mx-xs` (좌우 8px → 총 17px)
 * - 1px 라인 (`bg-border`, `#e5e5e5`)
 * - 접근성: `decorative={false}` 시 `role="separator"` 및 `aria-orientation` 전달
 */
export interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  /** P.V UI Kit Spacing 변형 (Figma `None` / `Regular` / `Spacious`) */
  spacing?: "none" | "regular" | "spacious";
  /** 스크린리더 노출 여부 (기본 true: 장식용) */
  decorative?: boolean;
}

const spacingClasses: Record<
  "horizontal" | "vertical",
  Record<"none" | "regular" | "spacious", string>
> = {
  horizontal: {
    none: "my-0",
    regular: "my-2xs",
    spacious: "my-xs",
  },
  vertical: {
    none: "mx-0",
    regular: "mx-3xs",
    spacious: "mx-xs",
  },
};

const Separator = React.forwardRef<HTMLDivElement, SeparatorProps>(
  (
    {
      className,
      orientation = "horizontal",
      spacing = "none",
      decorative = true,
      ...props
    },
    ref
  ) => (
    <div
      ref={ref}
      role={decorative ? "none" : "separator"}
      aria-orientation={decorative ? undefined : orientation}
      data-slot="separator"
      data-orientation={orientation}
      data-node-id="1953:14894"
      className={cn(
        "shrink-0 bg-border",
        orientation === "horizontal" ? "h-px w-full" : "h-full min-h-md w-px",
        spacingClasses[orientation][spacing],
        className
      )}
      {...props}
    />
  )
);
Separator.displayName = "Separator";

export { Separator };
