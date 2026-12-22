import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { SpinnerIcon } from "./icons";

export type BadgeVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive"
  | "success"
  | "warning"
  | "info";
export type BadgeState = "default" | "focus";

/**
 * Badge — P.V UI Kit Badge (ComponentSet `1953:31170`, Page `1953:9003`).
 * - `Variant`: `Primary` / `Secondary` / `Outline` / `Ghost` / `Destructive` + 상태 색 3종(`Success` / `Warning` / `Info`)
 * - `State`: `Default` (`1953:31171`..`31191`) / `Focus` (`1953:31196`..`31216`)
 *
 * Figma P.V UI Kit 1:1 스펙 (`PUB=2428280273298549984`):
 * - 크기: 높이 `20px` (`h-lg`), 패딩 `px-xs py-3xs`(8px 2px), 간격 `gap-2xs`(4px), 모서리 `rounded-radius-full`(9999px)
 * - 타이포: `text-xs font-semibold`(Pretendard Variable `12px/16px`, weight `600`, `ls: 0`)
 * - 아이콘/스피너 슬롯: `12×12` (`size-sm`) — `Show left icon`, `Show right icon`, `Show spinner`
 * - Variant 색상:
 *   - `primary`: `bg-primary`(#3b82f6 / 다크 #60a5fa), `text-primary-foreground`(#ffffff / 다크 #0a0a0a)
 *   - `secondary`: `bg-secondary`(#f5f5f5), `text-secondary-foreground`(#171717)
 *   - `outline`: `bg-card`(#ffffff), `border-border`(#e5e5e5, 1px), `text-foreground`(#000000)
 *   - `ghost`: `bg-transparent`, `text-foreground`(#000000)
 *   - `destructive`: `bg-destructive/15`(#dc2626 15% 틴트), `text-destructive`(#dc2626), 기본 테두리 없음
 *   - `success`: `bg-success/15`(#16a34a / 다크 #4ade80 15% 틴트), `text-success`, 기본 테두리 없음
 *   - `warning`: `bg-warning/15`(#d97706 / 다크 #fbbf24 15% 틴트), `text-warning`, 기본 테두리 없음
 *   - `info`: `bg-info/15`(#2563eb / 다크 #60a5fa 15% 틴트), `text-info`, 기본 테두리 없음
 * - Focus 링: 일반 4종 `ring-2 ring-ring`(#d4d4d4) (+ Secondary/Outline/Ghost `border-foreground/25`), `destructive` `border-destructive/60 ring-2 ring-ring-destructive`(#fecaca), `success`/`warning`/`info` `border-{status}/60 ring-2 ring-ring`
 * - 레거시 `color` 호환: `success`→`success`, `warning`→`warning`, `destructive`→`destructive`, `neutral`→`secondary`. 단, `color="info"`는 기존 소비자 하위 호환을 위해 `primary` 매핑을 유지한다(정보 틴트 배지는 `variant="info"` 직접 지정).
 *
 * 상태 진리표 (`variant` × `state` → 스타일):
 * | variant     | Default 배경 / 테두리 / 텍스트                             | Focus 추가 링 / 테두리 |
 * |-------------|-----------------------------------------------------------|------------------------|
 * | primary     | `bg-primary` / `border-transparent` / `text-primary-foreground` | `ring-2 ring-ring` |
 * | secondary   | `bg-secondary` / `border-transparent` / `text-secondary-foreground` | `border-foreground/25 ring-2 ring-ring` |
 * | outline     | `bg-card` / `border-border` / `text-foreground`           | `border-foreground/25 ring-2 ring-ring` |
 * | ghost       | `bg-transparent` / `border-transparent` / `text-foreground` | `border-foreground/25 ring-2 ring-ring` |
 * | destructive | `bg-destructive/15` / `border-transparent` / `text-destructive` | `border-destructive/60 ring-2 ring-ring-destructive` |
 * | success     | `bg-success/15` / `border-transparent` / `text-success`   | `border-success/60 ring-2 ring-ring` |
 * | warning     | `bg-warning/15` / `border-transparent` / `text-warning`   | `border-warning/60 ring-2 ring-ring` |
 * | info        | `bg-info/15` / `border-transparent` / `text-info`         | `border-info/60 ring-2 ring-ring` |
 *
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-31170
 */
const badgeVariants = cva(
  "inline-flex items-center justify-center gap-2xs rounded-radius-full border font-semibold whitespace-nowrap select-none " +
    "transition-[color,background-color,border-color,box-shadow,transform] duration-150 ease-[cubic-bezier(0.2,0,0,1)] " +
    "focus-visible:outline-none",
  {
    variants: {
      variant: {
        primary:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80 focus-visible:border-foreground/25 focus-visible:ring-2 focus-visible:ring-ring",
        outline:
          "border-border bg-card text-foreground hover:bg-secondary/60 focus-visible:border-foreground/25 focus-visible:ring-2 focus-visible:ring-ring",
        ghost:
          "border-transparent bg-transparent text-foreground hover:bg-secondary/80 focus-visible:border-foreground/25 focus-visible:ring-2 focus-visible:ring-ring",
        destructive:
          "border-transparent bg-destructive/15 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/60 focus-visible:ring-2 focus-visible:ring-ring-destructive",
        success:
          "border-transparent bg-success/15 text-success hover:bg-success/20 focus-visible:border-success/60 focus-visible:ring-2 focus-visible:ring-ring",
        warning:
          "border-transparent bg-warning/15 text-warning hover:bg-warning/20 focus-visible:border-warning/60 focus-visible:ring-2 focus-visible:ring-ring",
        info:
          "border-transparent bg-info/15 text-info hover:bg-info/20 focus-visible:border-info/60 focus-visible:ring-2 focus-visible:ring-ring",
      },
      state: {
        default: "",
        focus: "",
      },
      size: {
        sm: "px-1.5 py-0 text-xs",
        default: "h-lg px-xs py-3xs text-xs",
        lg: "h-xl px-sm py-2xs text-xs",
      },
    },
    compoundVariants: [
      { variant: "primary", state: "focus", className: "ring-2 ring-ring" },
      {
        variant: "secondary",
        state: "focus",
        className: "border-foreground/25 ring-2 ring-ring",
      },
      {
        variant: "outline",
        state: "focus",
        className: "border-foreground/25 ring-2 ring-ring",
      },
      {
        variant: "ghost",
        state: "focus",
        className: "border-foreground/25 ring-2 ring-ring",
      },
      {
        variant: "destructive",
        state: "focus",
        className: "border-destructive/60 ring-2 ring-ring-destructive",
      },
      {
        variant: "success",
        state: "focus",
        className: "border-success/60 ring-2 ring-ring",
      },
      {
        variant: "warning",
        state: "focus",
        className: "border-warning/60 ring-2 ring-ring",
      },
      {
        variant: "info",
        state: "focus",
        className: "border-info/60 ring-2 ring-ring",
      },
    ],
    defaultVariants: {
      variant: "primary",
      state: "default",
      size: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    Omit<VariantProps<typeof badgeVariants>, "variant" | "state"> {
  /** P.V UI Kit 8종 변형 (기본 `"primary"`) */
  variant?: BadgeVariant;
  /** Figma "State": `"default"` | `"focus"` (시각적 포커스 링 강제 표시용) */
  state?: BadgeState;
  /**
   * 레거시 호환용 컬러 속성 (생략 가능).
   * - `success` → `success`, `warning` → `warning`, `destructive` → `destructive`, `neutral` → `secondary`
   * - `info`는 기존 하위 호환을 위해 `primary` 매핑을 유지 (정보 틴트 배지는 `variant="info"` 직접 사용)
   */
  color?: "info" | "neutral" | "destructive" | "success" | "warning";
  /** 좌측 아이콘 슬롯 (Figma "Show left icon", 12×12) */
  leftIcon?: React.ReactNode;
  /** 우측 아이콘 슬롯 (Figma "Show right icon", 12×12) */
  rightIcon?: React.ReactNode;
  /** 로딩 스피너 표시 여부 (Figma "Show spinner", 12×12) */
  loading?: boolean;
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      className,
      variant,
      state = "default",
      color,
      size = "default",
      leftIcon,
      rightIcon,
      loading = false,
      children,
      onClick,
      ...props
    },
    ref
  ) => {
    // 레거시 color 속성을 P.V UI Kit variant로 호환 매핑
    // (기존 하위 호환을 위해 color="info"는 "primary" 매핑 유지)
    let resolvedVariant: BadgeVariant = variant ?? "primary";
    if (!variant && color) {
      if (color === "info") resolvedVariant = "primary";
      else if (color === "destructive") resolvedVariant = "destructive";
      else if (color === "success") resolvedVariant = "success";
      else if (color === "warning") resolvedVariant = "warning";
      else resolvedVariant = "secondary";
    }

    const isClickable = Boolean(onClick);

    return (
      <span
        ref={ref}
        data-node-id="1953:31170"
        data-variant={resolvedVariant}
        data-state={state}
        className={cn(
          badgeVariants({ variant: resolvedVariant, state, size }),
          isClickable && "cursor-pointer active:scale-95",
          className
        )}
        onClick={onClick}
        {...props}
      >
        {loading ? (
          <SpinnerIcon className="size-sm shrink-0 animate-spin" />
        ) : (
          leftIcon && (
            <span data-badge-left-icon className="inline-flex shrink-0 [&>svg]:size-sm">
              {leftIcon}
            </span>
          )
        )}
        {children != null && <span>{children}</span>}
        {rightIcon && (
          <span data-badge-right-icon className="inline-flex shrink-0 [&>svg]:size-sm">
            {rightIcon}
          </span>
        )}
      </span>
    );
  }
);
Badge.displayName = "Badge";

export { Badge, badgeVariants };
