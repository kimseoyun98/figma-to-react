import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

/**
 * Toggle — P.V UI Kit Toggle (Node 1999:10837) & Toggle Icon Button (Node 1999:11751), Page 1999:10681.
 *
 * P.V UI Kit 1:1 스펙:
 * - 4종 규격:
 *   - xs (Extra small): h-[22px], px-xs(8px), gap-1.5, rounded-radius-md(8px), 12/16px w500, icon 12×12 (iconOnly 22×22)
 *   - sm (Small):       h-7(28px), px-2.5(10px), gap-1.5, rounded-radius-md(8px), 14/20px w500, icon 16×16 (iconOnly 28×28)
 *   - default / md:     h-2xl(32px), px-2.5(10px), gap-xs(8px), rounded-radius(10px), 14/20px w500, icon 16×16 (iconOnly 32×32)
 *   - lg (Large):       h-9(36px), px-2.5(10px), gap-xs(8px), rounded-radius(10px), 14/20px w500, icon 16×16 (iconOnly 36×36)
 * - 2종 스킨: Ghost (기본, active bg-foreground/5) / Outline (border-border bg-background, active bg-foreground/5)
 * - Focus: ring-2 ring-ring (#d4d4d4), Disabled: opacity-50
 */
const toggleVariants = cva(
  "inline-flex shrink-0 items-center justify-center font-medium outline-none select-none " +
    "transition-[color,background-color,border-color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] " +
    "focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-ring " +
    "disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-transparent text-foreground hover:bg-foreground/5 data-[state=on]:bg-foreground/5",
        ghost:
          "bg-transparent text-foreground hover:bg-foreground/5 data-[state=on]:bg-foreground/5",
        outline:
          "border border-border bg-background text-foreground hover:bg-foreground/5 " +
          "data-[state=on]:bg-foreground/5 focus-visible:border-foreground/20",
      },
      size: {
        xs: "h-[22px] gap-1.5 rounded-radius-md px-xs text-xs leading-4 [&_svg]:size-sm",
        sm: "h-7 gap-1.5 rounded-radius-md px-2.5 text-sm leading-5 [&_svg]:size-md",
        default: "h-2xl gap-xs rounded-radius px-2.5 text-sm leading-5 [&_svg]:size-md",
        md: "h-2xl gap-xs rounded-radius px-2.5 text-sm leading-5 [&_svg]:size-md",
        lg: "h-9 gap-xs rounded-radius px-2.5 text-sm leading-5 [&_svg]:size-md",
      },
      iconOnly: {
        true: "px-0",
        false: "",
      },
      position: {
        single: "",
        left: "rounded-r-none",
        middle: "rounded-none",
        right: "rounded-l-none",
      },
    },
    compoundVariants: [
      { iconOnly: true, size: "xs", class: "w-[22px]" },
      { iconOnly: true, size: "sm", class: "w-7" },
      { iconOnly: true, size: "default", class: "w-2xl" },
      { iconOnly: true, size: "md", class: "w-2xl" },
      { iconOnly: true, size: "lg", class: "w-9" },
    ],
    defaultVariants: {
      variant: "ghost",
      size: "default",
      iconOnly: false,
      position: "single",
    },
  }
);

export interface ToggleProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type">,
    VariantProps<typeof toggleVariants> {
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  /** 갤러리/테스트용 강제 시각 상태 */
  visualState?: "default" | "focus";
}

const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  (
    {
      className,
      variant,
      size,
      iconOnly,
      position,
      pressed,
      defaultPressed = false,
      onPressedChange,
      onClick,
      visualState = "default",
      ...props
    },
    ref
  ) => {
    const isControlled = pressed !== undefined;
    const [internal, setInternal] = React.useState(defaultPressed);
    const isOn = isControlled ? pressed : internal;

    return (
      <button
        ref={ref}
        type="button"
        aria-pressed={isOn}
        data-slot="toggle"
        data-state={isOn ? "on" : "off"}
        data-node-id={iconOnly ? "1999:11751" : "1999:10837"}
        className={cn(
          toggleVariants({ variant, size, iconOnly, position }),
          visualState === "focus" &&
            (variant === "outline"
              ? "z-10 border-foreground/20 ring-2 ring-ring"
              : "z-10 ring-2 ring-ring"),
          className
        )}
        onClick={(e) => {
          if (!isControlled) setInternal((v) => !v);
          onPressedChange?.(!isOn);
          onClick?.(e);
        }}
        {...props}
      />
    );
  }
);
Toggle.displayName = "Toggle";

export { Toggle, toggleVariants };
