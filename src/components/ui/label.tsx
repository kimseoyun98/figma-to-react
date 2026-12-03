import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

/**
 * Label — P.V UI Kit Label (Page `1953:9021`, ComponentSet `1953:18500`).
 *
 * ### Figma 1:1 스펙 (`PUB=2428280273298549984`)
 * - 8종 매트릭스: `Layout` (`Inline` / `Block`) × `State` (`Default` / `Error`) × `Weight` (`Medium` / `Normal`)
 * - 타이포: `text-sm leading-5` (`14/20px`), `gap-3xs` (`2px`)
 * - 색상: `Default` (`text-foreground` `#000000`) / `Error` (`text-destructive` `#dc2626`)
 *
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-18500
 */
const labelVariants = cva(
  "items-center gap-3xs text-sm leading-5 transition-colors peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
  {
    variants: {
      weight: {
        medium: "font-medium",
        normal: "font-normal",
      },
      state: {
        default: "text-foreground",
        error: "text-destructive",
      },
      layout: {
        inline: "inline-flex",
        block: "flex w-full",
      },
    },
    defaultVariants: {
      weight: "medium",
      state: "default",
      layout: "inline",
    },
  }
);

export interface LabelProps
  extends React.LabelHTMLAttributes<HTMLLabelElement>,
    VariantProps<typeof labelVariants> {}

const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, weight = "medium", state = "default", layout = "inline", ...props }, ref) => (
    <label
      ref={ref}
      data-slot="label"
      data-node-id="1953:18500"
      data-weight={weight}
      data-state={state}
      data-layout={layout}
      className={cn(labelVariants({ weight, state, layout }), className)}
      {...props}
    />
  )
);
Label.displayName = "Label";

export { Label, labelVariants };
