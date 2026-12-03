import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

/**
 * Spinner — P.V UI Kit Spinner (Node `1953:14612`, Page `1953:9033`).
 *
 * Figma 스펙:
 * - `Size`:
 *   - `sm` (`Small`, `1953:14619`/`14615`): `12×12px` (`size-sm`)
 *   - `default` (`Default`, `1953:14617`/`14613`): `16×16px` (`size-md`)
 *   - `lg`: `24×24px` (`size-xl`)
 * - `Type`:
 *   - `mirrored=false` (`Type=Default`): 시계 방향 270° 오픈 아크
 *   - `mirrored=true` (`Type=Mirrored`): 좌우 반전(반시계 방향) 오픈 아크
 * - 접근성: `role="status"`, `aria-label="로딩 중"`
 */
const spinnerVariants = cva("shrink-0 text-current", {
  variants: {
    size: {
      sm: "size-sm",
      default: "size-md",
      md: "size-md",
      lg: "size-xl",
    },
    animate: {
      true: "animate-spin",
      false: "",
    },
  },
  defaultVariants: {
    size: "default",
    animate: true,
  },
});

export interface SpinnerProps
  extends React.SVGAttributes<SVGSVGElement>,
    VariantProps<typeof spinnerVariants> {
  /** 좌우 반전 변형 (Figma `Type=Mirrored`) */
  mirrored?: boolean;
}

const Spinner = React.forwardRef<SVGSVGElement, SpinnerProps>(
  (
    {
      className,
      size = "default",
      animate = true,
      mirrored = false,
      strokeWidth = 2,
      ...props
    },
    ref
  ) => (
    <svg
      ref={ref}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role="status"
      aria-label="로딩 중"
      data-slot="spinner"
      data-size={size}
      data-mirrored={mirrored ? "true" : "false"}
      data-node-id={
        mirrored
          ? size === "sm"
            ? "1953:14615"
            : "1953:14613"
          : size === "sm"
          ? "1953:14619"
          : "1953:14617"
      }
      className={cn(
        spinnerVariants({ size, animate }),
        mirrored && animate && "[animation-direction:reverse]",
        className
      )}
      {...props}
    >
      <g transform={mirrored ? "translate(24 0) scale(-1 1)" : undefined}>
        <path d="M21 12a9 9 0 1 1-6.219-8.56" />
      </g>
    </svg>
  )
);
Spinner.displayName = "Spinner";

export { Spinner, spinnerVariants };
