import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { Separator } from "./separator";

/**
 * ButtonGroup — P.V UI Kit Button Group (Page `1953:9006`, Frame `1953:27616`).
 * - `Button Group Button` (`1953:27724`): `Variant` (`Outline` / `Ghost`) × `Size` (`xs`/`sm`/`default`/`lg`) × `Position` (`Left`/`Middle`/`Right`/`Top`/`Bottom`/`Single`) × `State` (`Default`/`Hover`/`Focus`/`Disabled`)
 * - `Button Group Icon Button` (`1953:28598`): 동일 4축 정사각형 아이콘 버튼 (`iconOnly`)
 *
 * Figma P.V UI Kit 1:1 스펙 (`PUB=2428280273298549984`):
 * - `Size` × 외곽 반경 / 패딩 / 아이콘 크기:
 *   - `xs`: 높이 `22px`, `px-xs`(8px), `gap-1.5`(6px), `rounded-radius-md`(8px), `text-xs font-medium`(12/16 w500), 아이콘 `12×12`(`size-sm`)
 *   - `sm`: 높이 `28px`(`h-7`), `px-2.5`(10px), `gap-1.5`(6px), `rounded-radius-md`(8px), `text-sm font-medium`(14/20 w500), 아이콘 `16×16`(`size-md`)
 *   - `default`: 높이 `32px`(`h-2xl`), `px-2.5`(10px), `gap-1.5`(6px), `rounded-radius-lg`(10px), `text-sm font-medium`(14/20 w500), 아이콘 `16×16`(`size-md`)
 *   - `lg`: 높이 `36px`(`h-9`), `px-2.5`(10px), `gap-1.5`(6px), `rounded-radius-lg`(10px), `text-sm font-medium`(14/20 w500), 아이콘 `16×16`(`size-md`)
 * - 접합 규칙: 인접 경계 `-ml-px` / `-mt-px`로 1px 테두리 공유, 접합 모서리 `0px`, 포커스 시 `z-20` 상승
 *
 * 상태 진리표 (`variant` × `state` → 스타일):
 * | variant | Default                           | Hover                | Focus                                   | Disabled     |
 * |---------|-----------------------------------|----------------------|-----------------------------------------|--------------|
 * | outline | `bg-card border-border text-foreground` | `bg-foreground/5` | `border-foreground/20 ring-2 ring-ring` | `opacity-50` |
 * | ghost   | `bg-transparent text-foreground`  | `bg-foreground/5`    | `ring-2 ring-ring`                      | `opacity-50` |
 *
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-9006
 */

export type ButtonGroupOrientation = "horizontal" | "vertical";
export type ButtonGroupVariant = "outline" | "ghost";
export type ButtonGroupSize = "xs" | "sm" | "default" | "lg";
export type ButtonGroupPosition = "left" | "middle" | "right" | "top" | "bottom" | "single";
export type ButtonGroupItemState = "default" | "hover" | "focus" | "disabled";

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
  /** 배치 방향 (기본값: `"horizontal"`) */
  orientation?: ButtonGroupOrientation;
  /** 하위 `ButtonGroupItem` 기본 스타일 (기본값: `"outline"`) */
  variant?: ButtonGroupVariant;
  /** 하위 `ButtonGroupItem` 기본 크기 (기본값: `"default"`) */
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
          data-variant={variant}
          data-size={size}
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
  "inline-flex shrink-0 items-center justify-center whitespace-nowrap border font-medium outline-none transition-colors disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        outline:
          "border-border bg-card text-foreground hover:bg-foreground/5 active:bg-foreground/5 focus-visible:border-foreground/20 focus-visible:ring-2 focus-visible:ring-ring data-[active=true]:bg-secondary data-[active=true]:text-foreground",
        ghost:
          "border-transparent bg-transparent text-foreground hover:bg-foreground/5 active:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring data-[active=true]:bg-secondary data-[active=true]:text-foreground",
      },
      size: {
        xs: "h-[22px] min-w-[22px] gap-1.5 rounded-radius-md px-xs text-xs [&_svg]:size-sm",
        sm: "h-7 min-w-7 gap-1.5 rounded-radius-md px-2.5 text-sm [&_svg]:size-md",
        default: "h-2xl min-w-2xl gap-1.5 rounded-radius-lg px-2.5 text-sm [&_svg]:size-md",
        lg: "h-9 min-w-9 gap-1.5 rounded-radius-lg px-2.5 text-sm [&_svg]:size-md",
      },
      position: {
        single: "",
        left: "rounded-r-none",
        middle: "rounded-radius-none",
        right: "rounded-l-none",
        top: "rounded-b-none",
        bottom: "rounded-t-none",
      },
      state: {
        default: "",
        hover: "bg-foreground/5",
        focus: "relative z-20 ring-2 ring-ring",
        disabled: "pointer-events-none opacity-50",
      },
      iconOnly: {
        true: "px-0",
        false: "",
      },
    },
    compoundVariants: [
      { variant: "outline", state: "focus", className: "border-foreground/20" },
      { size: "xs", iconOnly: true, className: "w-[22px]" },
      { size: "sm", iconOnly: true, className: "w-7" },
      { size: "default", iconOnly: true, className: "w-2xl" },
      { size: "lg", iconOnly: true, className: "w-9" },
    ],
    defaultVariants: {
      variant: "outline",
      size: "default",
      position: "single",
      state: "default",
      iconOnly: false,
    },
  }
);

export interface ButtonGroupItemProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    Omit<VariantProps<typeof buttonGroupItemVariants>, "state" | "position"> {
  /** Figma "Position": `"single"` | `"left"` | `"middle"` | `"right"` | `"top"` | `"bottom"` */
  position?: ButtonGroupPosition;
  /** Figma "State": `"default"` | `"hover"` | `"focus"` | `"disabled"` */
  state?: ButtonGroupItemState;
  /** 좌측 아이콘 슬롯 (Figma "Show left icon") */
  icon?: React.ReactNode;
  /** 우측 아이콘 슬롯 (Figma "Show right icon") */
  rightIcon?: React.ReactNode;
  /** 아이콘 전용 정사각형 버튼 여부 (`Button Group Icon Button`, `1953:28598`) */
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
      position = "single",
      state = "default",
      icon,
      rightIcon,
      iconOnly: iconOnlyProp,
      active = false,
      disabled,
      type = "button",
      children,
      ...props
    },
    ref
  ) => {
    const ctx = React.useContext(ButtonGroupContext);
    const variant = variantProp ?? ctx.variant;
    const size = sizeProp ?? ctx.size;
    const isIconOnly =
      iconOnlyProp ?? (children == null && (Boolean(icon) || Boolean(rightIcon)));
    const isDisabled = Boolean(disabled || state === "disabled");

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        data-node-id={isIconOnly ? "1953:28598" : "1953:27724"}
        data-variant={variant}
        data-size={size}
        data-position={position}
        data-state={isDisabled ? "disabled" : state}
        data-active={active ? "true" : undefined}
        aria-pressed={active || undefined}
        className={cn(
          buttonGroupItemVariants({
            variant,
            size,
            position,
            state,
            iconOnly: isIconOnly,
          }),
          className
        )}
        {...props}
      >
        {icon ? <span className="inline-flex shrink-0">{icon}</span> : null}
        {children != null ? (
          typeof children === "string" || typeof children === "number" ? (
            <span className="truncate">{children}</span>
          ) : (
            children
          )
        ) : null}
        {rightIcon ? <span className="inline-flex shrink-0">{rightIcon}</span> : null}
      </button>
    );
  }
);
ButtonGroupItem.displayName = "ButtonGroupItem";

export interface ButtonGroupSeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: ButtonGroupOrientation;
}

/** ButtonGroupSeparator — 그룹 내 1px 구분선. */
const ButtonGroupSeparator = React.forwardRef<HTMLDivElement, ButtonGroupSeparatorProps>(
  ({ className, orientation: orientationProp, ...props }, ref) => {
    const ctx = React.useContext(ButtonGroupContext);
    const orientation =
      orientationProp ?? (ctx.orientation === "horizontal" ? "vertical" : "horizontal");

    return (
      <Separator
        ref={ref}
        orientation={orientation}
        decorative={false}
        className={cn(
          orientation === "vertical"
            ? "h-auto min-h-0 self-stretch"
            : "w-auto self-stretch",
          className
        )}
        {...props}
      />
    );
  }
);
ButtonGroupSeparator.displayName = "ButtonGroupSeparator";

export interface ButtonGroupTextProps extends React.HTMLAttributes<HTMLDivElement> {}

/** ButtonGroupText — 그룹 내 정적 텍스트/카운터 애드온 셀. */
const ButtonGroupText = React.forwardRef<HTMLDivElement, ButtonGroupTextProps>(
  ({ className, ...props }, ref) => {
    const ctx = React.useContext(ButtonGroupContext);
    const sizeClass =
      ctx.size === "xs"
        ? "h-[22px] rounded-radius-md px-xs text-xs"
        : ctx.size === "sm"
          ? "h-7 rounded-radius-md px-2.5 text-sm"
          : ctx.size === "lg"
            ? "h-9 rounded-radius-lg px-2.5 text-sm"
            : "h-2xl rounded-radius-lg px-2.5 text-sm";

    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex select-none items-center border border-border bg-muted font-medium text-muted-foreground",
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

