import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

/**
 * Skeleton — P.V UI Kit Skeleton (Page `1953:9031`, Node `1957:49254`).
 *
 * Figma 스펙:
 * - 배경: `bg-muted` (`#f5f5f5` / 다크 `#262626`)
 * - 3종 플레이스홀더 프리셋:
 *   - `avatar` (`1957:49259`): `48×48px` (`size-4xl`), `rounded-radius-full`
 *   - `line` (`1957:49264`): `h-md` (16px), `w-full`, `rounded-radius-md` (8px)
 *   - `object` (`1957:49269`): `h-[132px]`, `w-full`, `rounded-radius-md` (8px)
 *   - `default`: 범용 `rounded-radius-md bg-muted` 블록
 */
const skeletonVariants = cva("bg-muted", {
  variants: {
    variant: {
      default: "rounded-radius-md",
      avatar: "size-4xl shrink-0 rounded-radius-full",
      line: "h-md w-full rounded-radius-md",
      object: "h-[132px] w-full rounded-radius-md",
    },
    animate: {
      true: "animate-pulse",
      false: "",
    },
  },
  defaultVariants: {
    variant: "default",
    animate: true,
  },
});

export interface SkeletonProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof skeletonVariants> {}

const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, variant = "default", animate = true, ...props }, ref) => (
    <div
      ref={ref}
      aria-hidden="true"
      data-slot="skeleton"
      data-variant={variant}
      data-node-id={
        variant === "avatar"
          ? "1957:49259"
          : variant === "line"
          ? "1957:49264"
          : variant === "object"
          ? "1957:49269"
          : "1957:49254"
      }
      className={cn(skeletonVariants({ variant, animate }), className)}
      {...props}
    />
  )
);
Skeleton.displayName = "Skeleton";

export { Skeleton, skeletonVariants };
