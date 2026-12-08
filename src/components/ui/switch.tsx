import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

/**
 * Switch — P.V UI Kit Switch (Node 1953:13000), Switch Group (1953:13088),
 * Rich Switch Container (1953:13164), Page 1953:9035.
 *
 * P.V UI Kit 1:1 스펙:
 * - Default: 트랙 32×18px, 패딩 1px, 썸 16×16px (flat #ffffff, checked 이동 14px)
 * - Small:   트랙 24×14px, 패딩 1px, 썸 12×12px (flat #ffffff, checked 이동 10px)
 * - Unchecked bg: bg-foreground/20, Checked bg: bg-primary
 * - Focus ring: ring-2 ring-ring (#d4d4d4), Disabled: opacity-30 (단독) / opacity-50 (그룹)
 * - Switch Group: min-h-xl(24px), gap-xs(8px), layout inline/block, weight medium/normal
 * - Rich Switch Container: p-sm(12px), gap-sm(12px), rounded-radius(10px),
 *   checked border-primary/30 bg-primary/[0.05], flipped & children 슬롯 지원
 */
const switchVariants = cva(
  "group relative inline-flex shrink-0 cursor-pointer items-center rounded-radius-full p-px outline-none " +
    "transition-[color,background-color,border-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.2,0,0,1)] " +
    "focus-visible:ring-2 focus-visible:ring-ring " +
    "disabled:cursor-not-allowed",
  {
    variants: {
      size: {
        sm: "h-[14px] w-xl",
        small: "h-[14px] w-xl",
        md: "h-[18px] w-2xl",
        default: "h-[18px] w-2xl",
        lg: "h-xl w-[44px] p-3xs",
      },
      checked: {
        true: "bg-primary text-primary-foreground",
        false: "bg-foreground/20 dark:bg-foreground/25",
      },
    },
    defaultVariants: {
      size: "default",
      checked: false,
    },
  }
);

const thumbVariants = cva(
  "pointer-events-none block rounded-radius-full bg-primary-foreground " +
    "transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] will-change-transform",
  {
    variants: {
      size: {
        sm: "size-sm data-[state=checked]:translate-x-[10px] data-[state=unchecked]:translate-x-0",
        small: "size-sm data-[state=checked]:translate-x-[10px] data-[state=unchecked]:translate-x-0",
        md: "size-md data-[state=checked]:translate-x-[14px] data-[state=unchecked]:translate-x-0",
        default: "size-md data-[state=checked]:translate-x-[14px] data-[state=unchecked]:translate-x-0",
        lg: "size-lg data-[state=checked]:translate-x-lg data-[state=unchecked]:translate-x-0",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);

export interface SwitchProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type" | "onChange">,
    VariantProps<typeof switchVariants> {
  /** 켜짐 상태 (제어). */
  checked?: boolean;
  /** 비제어 초기 상태. */
  defaultChecked?: boolean;
  /** 상태 변경 콜백. */
  onCheckedChange?: (checked: boolean) => void;
  /** 스위치 라벨 (Switch Group / Rich Switch Container) */
  label?: React.ReactNode;
  /** 보조 설명 (Secondary text) */
  description?: React.ReactNode;
  /** Switch Group 배치 (Inline / Block) */
  layout?: "inline" | "block";
  /** 라벨 폰트 굵기 (Medium / Normal) */
  weight?: "medium" | "normal";
  /** Rich Switch Container 카드 스타일 (Node 1953:13164) */
  cardStyle?: boolean;
  /** 카드 레이아웃 좌우 반전 (스위치 우측 배치) */
  flipped?: boolean;
  /** 갤러리/테스트용 강제 시각 상태 */
  visualState?: "default" | "focus";
  /** Rich Switch Container 하단 추가 슬롯 */
  children?: React.ReactNode;
}

const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  (
    {
      className,
      size = "default",
      checked,
      defaultChecked = false,
      onCheckedChange,
      onClick,
      disabled,
      label,
      description,
      layout = "inline",
      weight = "medium",
      cardStyle = false,
      flipped = false,
      visualState = "default",
      children,
      id,
      ...props
    },
    ref
  ) => {
    const isControlled = checked !== undefined;
    const [internal, setInternal] = React.useState(defaultChecked);
    const isChecked = isControlled ? checked : internal;
    const state = isChecked ? "checked" : "unchecked";

    const generatedId = React.useId();
    const switchId = id ?? generatedId;

    const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled) return;
      if (!isControlled) setInternal((v) => !v);
      onCheckedChange?.(!isChecked);
      onClick?.(e);
    };

    const isStandalone = !label && !description && !cardStyle;

    const button = (
      <button
        ref={ref}
        id={switchId}
        type="button"
        role="switch"
        aria-checked={isChecked}
        disabled={disabled}
        data-slot="switch"
        data-state={state}
        data-node-id="1953:13000"
        className={cn(
          switchVariants({ size, checked: isChecked }),
          visualState === "focus" && "ring-2 ring-ring",
          isStandalone && disabled && "opacity-30",
          isStandalone && className
        )}
        onClick={toggle}
        {...props}
      >
        <span data-slot="switch-thumb" data-state={state} className={thumbVariants({ size })} />
      </button>
    );

    if (isStandalone) {
      return button;
    }

    if (cardStyle) {
      return (
        <div
          data-slot="rich-switch-container"
          data-state={state}
          data-flipped={flipped ? "true" : "false"}
          data-node-id="1953:13164"
          className={cn(
            "flex items-start gap-sm rounded-radius border p-sm transition-colors duration-150",
            isChecked
              ? "border-primary/30 bg-primary/[0.05]"
              : "border-border bg-background",
            flipped && "flex-row-reverse justify-between",
            disabled && "cursor-not-allowed opacity-50",
            className
          )}
        >
          <span className="inline-flex h-lg shrink-0 items-center pt-[1.5px]">
            {button}
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-1.5 select-none">
            {label && (
              <label
                htmlFor={switchId}
                className={cn(
                  "text-sm leading-5 text-foreground",
                  weight === "normal" ? "font-normal" : "font-medium",
                  disabled ? "cursor-not-allowed" : "cursor-pointer"
                )}
              >
                {label}
              </label>
            )}
            {description && (
              <p className="text-xs font-normal leading-4 text-muted-foreground">
                {description}
              </p>
            )}
            {children && <div className="pt-3xs">{children}</div>}
          </div>
        </div>
      );
    }

    return (
      <div
        data-slot="switch-group"
        data-layout={layout}
        data-node-id="1953:13088"
        className={cn(
          "min-h-xl gap-xs",
          layout === "block" ? "flex w-full" : "inline-flex",
          description ? "items-start" : "items-center",
          disabled && "cursor-not-allowed opacity-50",
          className
        )}
      >
        <span className={cn("inline-flex shrink-0 items-center", description && "mt-[1px]")}>
          {button}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-2xs select-none">
          {label && (
            <label
              htmlFor={switchId}
              className={cn(
                "text-sm leading-5 text-foreground",
                weight === "normal" ? "font-normal" : "font-medium",
                disabled ? "cursor-not-allowed" : "cursor-pointer"
              )}
            >
              {label}
            </label>
          )}
          {description && (
            <p className="text-xs font-normal leading-4 text-muted-foreground">
              {description}
            </p>
          )}
        </div>
      </div>
    );
  }
);
Switch.displayName = "Switch";

export { Switch, switchVariants };
