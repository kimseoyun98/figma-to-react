import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

/**
 * InputOTP — P.V UI Kit Input OTP 컴포넌트 (Page `1999:15927`, ComponentSet `1999:16048`).
 *
 * ### Figma 1:1 스펙 (`PUB=2428280273298549984`)
 * - **Sizes (4종)**:
 *   - `xs` (`Extra small`): `22×22px`, `rounded-radius-md` (8px), `text-xs` (`12/16px`, w400)
 *   - `sm` (`Small`): `28×28px`, `rounded-radius-md` (8px), `text-sm` (`14/20px`, w400)
 *   - `default` (`Default`): `32×32px`, `rounded-radius` (10px), `text-sm` (`14/20px`, w400)
 *   - `lg` (`Large`): `36×36px`, `rounded-radius` (10px), `text-sm` (`14/20px`, w400)
 * - **Position (4종)**: `default` (독립 4면 보더) / `left` (좌측 라운드, `border-r-0`) / `middle` (`rounded-none border-r-0`) / `right` (우측 라운드)
 * - **States (7종)**: `Empty` / `Placeholder` (`text-muted-foreground`) / `Value` (`text-foreground`) / `Focus` (`border-foreground/20 ring-2 ring-ring`) / `Error` (`border-destructive`) / `Error Focus` (`border-destructive ring-2 ring-ring-destructive`) / `Disabled` (`opacity-50`)
 * - **Separator**: `dash` (`—`, 기본) / `dot` (`·`)
 *
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1999-16048
 */

export type OtpSize = "xs" | "sm" | "default" | "lg";

interface OtpContextValue {
  size: OtpSize;
  disabled?: boolean;
  hasError?: boolean;
}

const OtpContext = React.createContext<OtpContextValue>({ size: "default" });

export interface InputOTPProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 크기: xs(22px), sm(28px), default(32px), lg(36px) */
  size?: OtpSize;
  /** 구버전 호환용 (true=lg, false=default) */
  isLarge?: boolean;
  /** 상단 제목 텍스트 */
  title?: string;
  /** 제목 표시 여부 */
  showTitle?: boolean;
  /** 하단 안내 텍스트 */
  belowText?: string;
  /** 하단 안내 표시 여부 */
  showBelowText?: boolean;
  /** 에러 상태 (하위 슬롯 기본 에러) */
  invalid?: boolean;
  /** 비활성화 */
  disabled?: boolean;
}

const InputOTP = React.forwardRef<HTMLDivElement, InputOTPProps>(
  (
    {
      className,
      size,
      isLarge,
      title = "Verification code",
      showTitle = true,
      belowText = "Enter the 6-digit code sent to your email.",
      showBelowText = true,
      invalid = false,
      disabled = false,
      children,
      ...props
    },
    ref
  ) => {
    const resolvedSize: OtpSize = size ?? (isLarge ? "lg" : "default");

    return (
      <OtpContext.Provider
        value={{ size: resolvedSize, disabled, hasError: invalid }}
      >
        <div
          ref={ref}
          data-slot="input-otp"
          data-node-id="1999:16048"
          data-size={resolvedSize}
          className={cn("flex flex-col items-center gap-xs", className)}
          {...props}
        >
          {showTitle ? (
            <p className="w-full text-center text-sm font-medium leading-5 text-foreground">
              {title}
            </p>
          ) : null}
          <div className="flex items-center justify-center gap-xs">
            {children}
          </div>
          {showBelowText ? (
            <p
              className={cn(
                "w-full text-center text-xs leading-4",
                invalid ? "text-destructive" : "text-muted-foreground"
              )}
            >
              {belowText}
            </p>
          ) : null}
        </div>
      </OtpContext.Provider>
    );
  }
);
InputOTP.displayName = "InputOTP";

/** InputOTPGroup — 연결형 슬롯 묶음 (예: 3자리 그룹) */
const InputOTPGroup = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="input-otp-group"
    className={cn("inline-flex items-center", className)}
    {...props}
  />
));
InputOTPGroup.displayName = "InputOTPGroup";

const slotVariants = cva(
  "relative flex shrink-0 select-none items-center justify-center border bg-card font-normal text-foreground transition-[border-color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
  {
    variants: {
      size: {
        xs: "size-[22px] text-xs",
        sm: "size-7 text-sm",
        default: "size-2xl text-sm",
        lg: "size-9 text-sm",
      },
      position: {
        default: "rounded-radius",
        left: "rounded-l-radius rounded-r-none border-r-0",
        middle: "rounded-none border-r-0",
        right: "rounded-r-radius rounded-l-none",
      },
      active: {
        true: "z-10 border-foreground/20 ring-2 ring-ring",
        false: "border-input",
      },
      hasError: {
        true: "z-10 border-destructive",
        false: "",
      },
    },
    compoundVariants: [
      { size: ["xs", "sm"], position: "default", className: "rounded-radius-md" },
      { size: ["xs", "sm"], position: "left", className: "rounded-l-radius-md rounded-r-none" },
      { size: ["xs", "sm"], position: "right", className: "rounded-r-radius-md rounded-l-none" },
      {
        active: true,
        hasError: true,
        className: "z-20 border-destructive ring-2 ring-ring-destructive",
      },
    ],
    defaultVariants: {
      size: "default",
      position: "default",
      active: false,
      hasError: false,
    },
  }
);

export interface InputOTPSlotProps
  extends React.HTMLAttributes<HTMLDivElement>,
    Omit<VariantProps<typeof slotVariants>, "size"> {
  /** 표시할 글자(채워진 숫자). 없으면 빈 슬롯 */
  char?: React.ReactNode;
  /** 미입력 시 표시할 플레이스홀더 문자 (예: `"0"`) */
  placeholder?: React.ReactNode;
  /** 사이즈 오버라이드 */
  size?: OtpSize;
  /** 구버전 호환용 */
  isLarge?: boolean;
}

const InputOTPSlot = React.forwardRef<HTMLDivElement, InputOTPSlotProps>(
  (
    {
      className,
      char,
      placeholder,
      active = false,
      hasError,
      position = "default",
      size,
      isLarge,
      ...props
    },
    ref
  ) => {
    const ctx = React.useContext(OtpContext);
    const resolvedSize: OtpSize = size ?? (isLarge ? "lg" : ctx.size);
    const resolvedError = hasError ?? ctx.hasError ?? false;
    const hasChar = char != null && char !== "";

    return (
      <div
        ref={ref}
        data-slot="input-otp-slot"
        data-size={resolvedSize}
        data-position={position}
        data-active={active ? "true" : undefined}
        data-invalid={resolvedError ? "true" : undefined}
        className={cn(
          slotVariants({
            size: resolvedSize,
            position,
            active,
            hasError: resolvedError,
          }),
          ctx.disabled && "cursor-not-allowed opacity-50",
          className
        )}
        {...props}
      >
        {hasChar ? (
          <span className="text-center text-foreground">{char}</span>
        ) : placeholder != null ? (
          <span className="text-center text-muted-foreground">{placeholder}</span>
        ) : active ? (
          <span
            aria-hidden="true"
            className="h-3.5 w-px animate-pulse bg-foreground"
          />
        ) : null}
      </div>
    );
  }
);
InputOTPSlot.displayName = "InputOTPSlot";

export interface InputOTPSeparatorProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** 구분자 스타일 (`dash`: `—`, `dot`: `·`, Figma Examples 1999:16205) */
  variant?: "dash" | "dot";
}

/** InputOTPSeparator — 슬롯 그룹 사이의 구분 대시 / 점 */
const InputOTPSeparator = React.forwardRef<
  HTMLDivElement,
  InputOTPSeparatorProps
>(({ className, variant = "dash", ...props }, ref) => (
  <div
    ref={ref}
    role="separator"
    data-slot="input-otp-separator"
    data-node-id="4247:4204"
    data-variant={variant}
    className={cn(
      "flex shrink-0 items-center justify-center",
      variant === "dot" ? "w-xs" : "w-sm",
      className
    )}
    {...props}
  >
    {variant === "dot" ? (
      <span className="size-1 rounded-radius-full bg-foreground" />
    ) : (
      <span className="h-px w-full rounded-radius-full bg-foreground" />
    )}
  </div>
));
InputOTPSeparator.displayName = "InputOTPSeparator";

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator, slotVariants };
