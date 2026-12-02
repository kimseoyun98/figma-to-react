import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

/**
 * ButtonGroup — Figma "P.V UI Kit" Button Group (Page 1953:9006, Nodes 1953:27724 / 1953:28598)
 *
 * - Orientation: horizontal | vertical
 * - Variant: outline | ghost
 * - Size: xs (22px) | sm (28px) | default (32px) | lg (36px)
 * - Outer radius: 10px (rounded-radius), inner joined corners: 0px, shared 1px border (-ml-px / -mt-px)
 * - 일반 <Button> 또는 <ButtonGroupItem> 모두 자식으로 합성 가능
 */

export type ButtonGroupOrientation = "horizontal" | "vertical";
export type ButtonGroupVariant = "outline" | "ghost";
export type ButtonGroupSize = "xs" | "sm" | "default" | "lg";

interface ButtonGroupContextValue {
  orientation: ButtonGroupOrientation;
  variant: ButtonGroupVariant;
  size: ButtonGroupSize;
}

const ButtonGroupContext = React.createContext<ButtonGroupContextValue>({
  orientation: "horizontal",
  variant: "outline",
  size: "default",
});

export interface ButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 배치 방향 (기본값: horizontal) */
  orientation?: ButtonGroupOrientation;
  /** 하위 ButtonGroupItem 기본 스타일 (기본값: outline) */
  variant?: ButtonGroupVariant;
  /** 하위 ButtonGroupItem 기본 크기 (기본값: default) */
  size?: ButtonGroupSize;
}

const ButtonGroup = React.forwardRef<HTMLDivElement, ButtonGroupProps>(
  (
    {
      className,
      orientation = "horizontal",
      variant = "outline",
      size = "default",
      children,
      ...props
    },
    ref
  ) => {
    const ctx = React.useMemo(
      () => ({ orientation, variant, size }),
      [orientation, variant, size]
    );

    return (
      <ButtonGroupContext.Provider value={ctx}>
        <div
          ref={ref}
          role="group"
          data-orientation={orientation}
          data-node-id="1953:27616"
          className={cn(
            "inline-flex w-fit items-stretch",
            orientation === "horizontal"
              ? [
                  "flex-row",
                  "[&>*:not(:first-child)]:-ml-px",
                  "[&>*:not(:first-child)]:rounded-l-none",
                  "[&>*:not(:last-child)]:rounded-r-none",
                ]
              : [
                  "flex-col",
                  "[&>*:not(:first-child)]:-mt-px",
                  "[&>*:not(:first-child)]:rounded-t-none",
                  "[&>*:not(:last-child)]:rounded-b-none",
                ],
            "[&>*:hover]:relative [&>*:hover]:z-10",
            "[&>*:focus-visible]:relative [&>*:focus-visible]:z-20",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </ButtonGroupContext.Provider>
    );
  }
);
ButtonGroup.displayName = "ButtonGroup";

const buttonGroupItemVariants = cva(
  "inline-flex shrink-0 items-center justify-center whitespace-nowrap border font-medium transition-colors outline-none rounded-radius focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        outline:
          "border-border bg-card text-foreground hover:bg-secondary/60 active:bg-secondary data-[active=true]:bg-secondary data-[active=true]:text-foreground",
        ghost:
          "border-transparent bg-transparent text-foreground hover:bg-secondary active:bg-secondary/80 data-[active=true]:bg-secondary data-[active=true]:text-foreground",
      },
      size: {
        xs: "h-[22px] min-w-[22px] px-2 text-xs gap-1.5 [&_svg]:size-3.5",
        sm: "h-7 min-w-7 px-2.5 text-sm gap-1.5 [&_svg]:size-4",
        default: "h-8 min-w-8 px-2.5 text-sm gap-1.5 [&_svg]:size-4",
        lg: "h-9 min-w-9 px-3 text-sm gap-1.5 [&_svg]:size-4",
      },
      iconOnly: {
        true: "px-0",
        false: "",
      },
    },
    compoundVariants: [
      { size: "xs", iconOnly: true, className: "w-[22px]" },
      { size: "sm", iconOnly: true, className: "w-7" },
      { size: "default", iconOnly: true, className: "w-8" },
      { size: "lg", iconOnly: true, className: "w-9" },
    ],
    defaultVariants: {
      variant: "outline",
      size: "default",
      iconOnly: false,
    },
  }
);

export interface ButtonGroupItemProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonGroupItemVariants> {
  /** 좌측 아이콘 슬롯 */
  icon?: React.ReactNode;
  /** 우측 아이콘 슬롯 */
  rightIcon?: React.ReactNode;
  /** 아이콘 전용 정사각형 버튼 여부 */
  iconOnly?: boolean;
  /** 활성(선택) 상태 */
  active?: boolean;
}

const ButtonGroupItem = React.forwardRef<HTMLButtonElement, ButtonGroupItemProps>(
  (
    {
      className,
      variant: variantProp,
      size: sizeProp,
      icon,
      rightIcon,
      iconOnly: iconOnlyProp,
      active = false,
      type = "button",
      children,
      ...props
    },
    ref
  ) => {
    const ctx = React.useContext(ButtonGroupContext);
    const variant = variantProp ?? ctx.variant;
    const size = sizeProp ?? ctx.size;
    const isIconOnly = iconOnlyProp ?? (children == null && (Boolean(icon) || Boolean(rightIcon)));

    return (
      <button
        ref={ref}
        type={type}
        data-active={active ? "true" : undefined}
        aria-pressed={active || undefined}
        className={cn(
          buttonGroupItemVariants({ variant, size, iconOnly: isIconOnly }),
          className
        )}
        {...props}
      >
        {icon ? <span className="inline-flex shrink-0">{icon}</span> : null}
        {children != null ? (typeof children === "string" || typeof children === "number" ? <span className="truncate">{children}</span> : children) : null}
        {rightIcon ? <span className="inline-flex shrink-0">{rightIcon}</span> : null}
      </button>
    );
  }
);
ButtonGroupItem.displayName = "ButtonGroupItem";

export interface ButtonGroupSeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: ButtonGroupOrientation;
}

const ButtonGroupSeparator = React.forwardRef<HTMLDivElement, ButtonGroupSeparatorProps>(
  ({ className, orientation: orientationProp, ...props }, ref) => {
    const ctx = React.useContext(ButtonGroupContext);
    const orientation = orientationProp ?? (ctx.orientation === "horizontal" ? "vertical" : "horizontal");

    return (
      <div
        ref={ref}
        role="separator"
        aria-orientation={orientation}
        className={cn(
          "shrink-0 bg-border",
          orientation === "vertical" ? "w-px self-stretch" : "h-px self-stretch",
          className
        )}
        {...props}
      />
    );
  }
);
ButtonGroupSeparator.displayName = "ButtonGroupSeparator";

export interface ButtonGroupTextProps extends React.HTMLAttributes<HTMLDivElement> {}

const ButtonGroupText = React.forwardRef<HTMLDivElement, ButtonGroupTextProps>(
  ({ className, ...props }, ref) => {
    const ctx = React.useContext(ButtonGroupContext);
    const sizeClass =
      ctx.size === "xs"
        ? "h-[22px] px-2 text-xs"
        : ctx.size === "sm"
          ? "h-7 px-2.5 text-sm"
          : ctx.size === "lg"
            ? "h-9 px-3 text-sm"
            : "h-8 px-2.5 text-sm";

    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center rounded-radius border border-border bg-muted font-medium text-muted-foreground select-none",
          sizeClass,
          className
        )}
        {...props}
      />
    );
  }
);
ButtonGroupText.displayName = "ButtonGroupText";

export {
  ButtonGroup,
  ButtonGroupItem,
  ButtonGroupSeparator,
  ButtonGroupText,
  buttonGroupItemVariants,
};
