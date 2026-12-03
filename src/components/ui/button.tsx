import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { Spinner } from "./spinner";

export type ButtonVariant =
  | "primary"
  | "default"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive"
  | "destructive-tinted"
  | "link";

export type IconButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive";

export type ButtonSize = "xs" | "sm" | "default" | "md" | "lg" | "xl";
export type ButtonState = "default" | "hover" | "focus" | "invalid" | "disabled";

/**
 * Button — P.V UI Kit Button (ComponentSet `1953:29720`, Page `1953:9005`).
 *
 * Figma P.V UI Kit 1:1 스펙 (`PUB=2428280273298549984`):
 * - `Variant` (6종): `Primary` / `Secondary` / `Outline` / `Ghost` / `Link` / `Destructive`
 * - `Size` (4종 + 확장 `xl`):
 *   - `xs` (`Extra small`): `h-[22px]`, `px-xs`(8px), `gap-1.5`(6px), `rounded-radius-md`(8px), `text-xs font-medium`(12/16 w500), 아이콘 `12×12`(`size-sm`)
 *   - `sm` (`Small`): `h-7`(28px), `px-2.5`(10px), `gap-1.5`(6px), `rounded-radius-md`(8px), `text-sm font-medium`(14/20 w500), 아이콘 `16×16`(`size-md`)
 *   - `default` (`Default`): `h-2xl`(32px), `px-2.5`(10px), `gap-1.5`(6px), `rounded-radius-lg`(10px), `text-sm font-medium`(14/20 w500), 아이콘 `16×16`(`size-md`)
 *   - `lg` (`Large`): `h-9`(36px), `px-2.5`(10px), `gap-1.5`(6px), `rounded-radius-lg`(10px), `text-sm font-medium`(14/20 w500), 아이콘 `16×16`(`size-md`)
 * - `State` (5종): `Default` / `Hover & Active` / `Focus` / `Invalid` / `Disabled`
 * - 슬롯: `Show left icon` (`icon`), `Show right icon` (`rightIcon`), `Show spinner` (`loading` / `spinner`)
 *
 * 상태 진리표 (`variant` × `state` → 스타일):
 * | variant     | Default                            | Hover & Active                    | Focus                                           | Invalid                                    | Disabled |
 * |-------------|------------------------------------|-----------------------------------|-------------------------------------------------|--------------------------------------------|----------|
 * | primary     | `bg-primary text-primary-foreground` | `bg-primary/90`                 | `ring-2 ring-ring`                              | `border-destructive ring-2 ring-ring-destructive` | `opacity-50` |
 * | secondary   | `bg-secondary text-secondary-foreground` | `bg-secondary/80`           | `border-foreground/20 ring-2 ring-ring`         | `border-destructive ring-2 ring-ring-destructive` | `opacity-50` |
 * | outline     | `bg-card border-border text-foreground` | `bg-foreground/5 shadow-xs`  | `border-foreground/20 ring-2 ring-ring`         | `border-destructive ring-2 ring-ring-destructive` | `opacity-50 shadow-xs` |
 * | ghost       | `bg-transparent text-foreground`   | `bg-foreground/5`                 | `border-foreground/20 ring-2 ring-ring`         | `border-destructive ring-2 ring-ring-destructive` | `opacity-50` |
 * | link        | `bg-transparent text-foreground`   | `underline underline-offset-4`    | `border-foreground/20 ring-2 ring-ring underline` | `border-destructive ring-2 ring-ring-destructive underline` | `opacity-50` |
 * | destructive | `bg-destructive/15 text-destructive` | `bg-destructive/20`             | `border-destructive/50 ring-2 ring-ring-destructive` | `border-destructive ring-2 ring-ring-destructive` | `opacity-50` |
 *
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-29720
 */
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center whitespace-nowrap border font-medium outline-none transition-colors disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring",
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80 active:bg-secondary/80 focus-visible:border-foreground/20 focus-visible:ring-2 focus-visible:ring-ring",
        outline:
          "border-border bg-card text-foreground hover:bg-foreground/5 hover:shadow-xs active:bg-foreground/5 focus-visible:border-foreground/20 focus-visible:ring-2 focus-visible:ring-ring disabled:shadow-xs",
        ghost:
          "border-transparent bg-transparent text-foreground hover:bg-foreground/5 active:bg-foreground/5 focus-visible:border-foreground/20 focus-visible:ring-2 focus-visible:ring-ring",
        destructive:
          "border-transparent bg-destructive/15 text-destructive hover:bg-destructive/20 active:bg-destructive/20 focus-visible:border-destructive/50 focus-visible:ring-2 focus-visible:ring-ring-destructive",
        "destructive-tinted":
          "border-transparent bg-destructive/15 text-destructive hover:bg-destructive/20 active:bg-destructive/20 focus-visible:border-destructive/50 focus-visible:ring-2 focus-visible:ring-ring-destructive",
        link:
          "border-transparent bg-transparent text-foreground underline-offset-4 hover:underline active:underline focus-visible:border-foreground/20 focus-visible:ring-2 focus-visible:ring-ring focus-visible:underline",
      },
      size: {
        xs: "h-[22px] min-w-[22px] gap-1.5 rounded-radius-md px-xs text-xs [&_svg]:size-sm",
        sm: "h-7 min-w-7 gap-1.5 rounded-radius-md px-2.5 text-sm [&_svg]:size-md",
        default: "h-2xl min-w-2xl gap-1.5 rounded-radius-lg px-2.5 text-sm [&_svg]:size-md",
        md: "h-2xl min-w-2xl gap-1.5 rounded-radius-lg px-2.5 text-sm [&_svg]:size-md",
        lg: "h-9 min-w-9 gap-1.5 rounded-radius-lg px-2.5 text-sm [&_svg]:size-md",
        xl: "h-3xl min-w-3xl gap-xs rounded-radius-lg px-3.5 text-base [&_svg]:size-lg",
      },
      state: {
        default: "",
        hover: "",
        focus: "",
        invalid: "border-destructive ring-2 ring-ring-destructive focus-visible:ring-ring-destructive",
        disabled: "pointer-events-none opacity-50",
      },
      invalid: {
        true: "border-destructive ring-2 ring-ring-destructive focus-visible:ring-ring-destructive",
        false: "",
      },
    },
    compoundVariants: [
      // Hover forced state (Figma "State=Hover & Active")
      { variant: "primary", state: "hover", className: "bg-primary/90" },
      { variant: "default", state: "hover", className: "bg-primary/90" },
      { variant: "secondary", state: "hover", className: "bg-secondary/80" },
      { variant: "outline", state: "hover", className: "bg-foreground/5 shadow-xs" },
      { variant: "ghost", state: "hover", className: "bg-foreground/5" },
      { variant: "link", state: "hover", className: "underline" },
      { variant: "destructive", state: "hover", className: "bg-destructive/20" },
      { variant: "destructive-tinted", state: "hover", className: "bg-destructive/20" },
      // Focus forced state (Figma "State=Focus")
      { variant: "primary", state: "focus", className: "ring-2 ring-ring" },
      { variant: "default", state: "focus", className: "ring-2 ring-ring" },
      { variant: "secondary", state: "focus", className: "border-foreground/20 ring-2 ring-ring" },
      { variant: "outline", state: "focus", className: "border-foreground/20 ring-2 ring-ring" },
      { variant: "ghost", state: "focus", className: "border-foreground/20 ring-2 ring-ring" },
      { variant: "link", state: "focus", className: "border-foreground/20 ring-2 ring-ring underline" },
      {
        variant: "destructive",
        state: "focus",
        className: "border-destructive/50 ring-2 ring-ring-destructive",
      },
      {
        variant: "destructive-tinted",
        state: "focus",
        className: "border-destructive/50 ring-2 ring-ring-destructive",
      },
      // Link invalid state keeps underline (Figma 1953:29831)
      { variant: "link", state: "invalid", className: "underline" },
      { variant: "link", invalid: true, className: "underline" },
      // Outline disabled keeps subtle xs shadow (Figma 1953:29791)
      { variant: "outline", state: "disabled", className: "shadow-xs" },
    ],
    defaultVariants: {
      variant: "primary",
      size: "default",
      state: "default",
      invalid: false,
    },
  }
);

/**
 * IconButton — P.V UI Kit Icon Button (Frame `1953:30321`, Page `1953:9005`).
 *
 * Figma P.V UI Kit 1:1 스펙 (`PUB=2428280273298549984`):
 * - `Variant` (5종): `Primary` / `Secondary` / `Outline` / `Ghost` / `Destructive`
 * - `Size` (4종):
 *   - `xs`: `22×22`, `rounded-radius-md`(8px), 아이콘 `12×12`(`size-sm`)
 *   - `sm`: `28×28`, `rounded-radius-md`(8px), 아이콘 `16×16`(`size-md`)
 *   - `default`: `32×32`, `rounded-radius-lg`(10px), 아이콘 `16×16`(`size-md`)
 *   - `lg`: `36×36`, `rounded-radius-lg`(10px), 아이콘 `16×16`(`size-md`)
 * - `State` (5종): `Default` / `Hover & Active` / `Focus` / `Invalid` / `Disabled`
 *
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-30321
 */
const iconButtonVariants = cva(
  "inline-flex shrink-0 items-center justify-center border p-0 outline-none transition-colors disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80 active:bg-secondary/80 focus-visible:border-foreground/20 focus-visible:ring-2 focus-visible:ring-ring",
        outline:
          "border-border bg-card text-foreground hover:bg-foreground/5 hover:shadow-xs active:bg-foreground/5 focus-visible:border-foreground/20 focus-visible:ring-2 focus-visible:ring-ring disabled:shadow-xs",
        ghost:
          "border-transparent bg-transparent text-foreground hover:bg-foreground/5 active:bg-foreground/5 focus-visible:border-foreground/20 focus-visible:ring-2 focus-visible:ring-ring",
        destructive:
          "border-transparent bg-destructive/15 text-destructive hover:bg-destructive/20 active:bg-destructive/20 focus-visible:border-destructive/50 focus-visible:ring-2 focus-visible:ring-ring-destructive",
      },
      size: {
        xs: "h-[22px] w-[22px] rounded-radius-md [&_svg]:size-sm",
        sm: "h-7 w-7 rounded-radius-md [&_svg]:size-md",
        default: "h-2xl w-2xl rounded-radius-lg [&_svg]:size-md",
        lg: "h-9 w-9 rounded-radius-lg [&_svg]:size-md",
      },
      state: {
        default: "",
        hover: "",
        focus: "",
        invalid: "border-destructive ring-2 ring-ring-destructive focus-visible:ring-ring-destructive",
        disabled: "pointer-events-none opacity-50",
      },
      invalid: {
        true: "border-destructive ring-2 ring-ring-destructive focus-visible:ring-ring-destructive",
        false: "",
      },
    },
    compoundVariants: [
      { variant: "primary", state: "hover", className: "bg-primary/90" },
      { variant: "secondary", state: "hover", className: "bg-secondary/80" },
      { variant: "outline", state: "hover", className: "bg-foreground/5 shadow-xs" },
      { variant: "ghost", state: "hover", className: "bg-foreground/5" },
      { variant: "destructive", state: "hover", className: "bg-destructive/20" },
      { variant: "primary", state: "focus", className: "ring-2 ring-ring" },
      { variant: "secondary", state: "focus", className: "border-foreground/20 ring-2 ring-ring" },
      { variant: "outline", state: "focus", className: "border-foreground/20 ring-2 ring-ring" },
      { variant: "ghost", state: "focus", className: "border-foreground/20 ring-2 ring-ring" },
      {
        variant: "destructive",
        state: "focus",
        className: "border-destructive/50 ring-2 ring-ring-destructive",
      },
      { variant: "outline", state: "disabled", className: "shadow-xs" },
    ],
    defaultVariants: {
      variant: "primary",
      size: "default",
      state: "default",
      invalid: false,
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    Omit<VariantProps<typeof buttonVariants>, "invalid" | "state"> {
  /** Figma "State": `"default"` | `"hover"` | `"focus"` | `"invalid"` | `"disabled"` */
  state?: ButtonState;
  /** 좌측 아이콘 (예: `<PlusIcon />`) — Figma "Show left icon" */
  icon?: React.ReactNode;
  /** 우측 아이콘 — Figma "Show right icon" */
  rightIcon?: React.ReactNode;
  /** 로딩 상태 여부 — 활성화 시 스피너 표시 및 클릭 비활성화 */
  loading?: boolean;
  /** 커스텀 스피너 컴포넌트 — Figma "Show spinner" */
  spinner?: React.ReactNode;
  /** 알약(rounded-radius-full) 형태 */
  pill?: boolean;
  /** 에러/무효 상태 — Figma "State=Invalid" */
  invalid?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "default",
      state = "default",
      type = "button",
      icon,
      rightIcon,
      loading,
      spinner,
      pill,
      invalid,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const showSpinner = Boolean(loading || spinner);
    const isInvalid = Boolean(invalid || state === "invalid");
    const isDisabled = Boolean(disabled || loading || state === "disabled");

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-invalid={isInvalid || undefined}
        data-node-id="1953:29720"
        data-variant={variant}
        data-size={size}
        data-state={isDisabled ? "disabled" : isInvalid ? "invalid" : state}
        className={cn(
          buttonVariants({ variant, size, state, invalid: isInvalid }),
          pill && "!rounded-radius-full",
          className
        )}
        {...props}
      >
        {showSpinner ? (
          <span className="inline-flex shrink-0">
            {spinner || <Spinner size="sm" />}
          </span>
        ) : icon ? (
          <span className="inline-flex shrink-0">{icon}</span>
        ) : null}
        {children != null ? (
          typeof children === "string" || typeof children === "number" ? (
            <span data-label className="truncate">
              {children}
            </span>
          ) : (
            children
          )
        ) : null}
        {rightIcon && !showSpinner ? (
          <span className="inline-flex shrink-0">{rightIcon}</span>
        ) : null}
      </button>
    );
  }
);
Button.displayName = "Button";

export interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    Omit<VariantProps<typeof iconButtonVariants>, "invalid" | "state"> {
  /** Figma "Variant": `"primary"` | `"secondary"` | `"outline"` | `"ghost"` | `"destructive"` */
  variant?: IconButtonVariant;
  /** Figma "State": `"default"` | `"hover"` | `"focus"` | `"invalid"` | `"disabled"` */
  state?: ButtonState;
  /** 표시할 아이콘 노드 (또는 `children` 사용) */
  icon?: React.ReactNode;
  /** 로딩 스피너 표시 여부 */
  loading?: boolean;
  /** 알약(`rounded-radius-full`) 원형 버튼 형태 */
  pill?: boolean;
  /** 에러/무효 상태 — Figma "State=Invalid" */
  invalid?: boolean;
}

const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "default",
      state = "default",
      type = "button",
      icon,
      loading,
      pill,
      invalid,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const isInvalid = Boolean(invalid || state === "invalid");
    const isDisabled = Boolean(disabled || loading || state === "disabled");

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-invalid={isInvalid || undefined}
        data-node-id="1953:30321"
        data-variant={variant}
        data-size={size}
        data-state={isDisabled ? "disabled" : isInvalid ? "invalid" : state}
        className={cn(
          iconButtonVariants({ variant, size, state, invalid: isInvalid }),
          pill && "!rounded-radius-full",
          className
        )}
        {...props}
      >
        {loading ? <Spinner size="sm" /> : icon ?? children}
      </button>
    );
  }
);
IconButton.displayName = "IconButton";

export { Button, IconButton, buttonVariants, iconButtonVariants };

