import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { CloseIcon } from "./icons";

/**
 * Input — P.V UI Kit Input & .Input Decoration (Page `1953:9018`, ComponentSet `1953:18886`, Decoration `1953:19926`).
 *
 * ### Figma 1:1 스펙 (`PUB=2428280273298549984`)
 * - **Sizes (4종)**:
 *   | Figma Size   | `inputSize`                   | Height | Padding     | Outer Gap | Inner Gap | Radius             | Font (Value / Prepend / Append) |
 *   |--------------|-------------------------------|--------|-------------|-----------|-----------|--------------------|---------------------------------|
 *   | Extra small  | `xs` / `xsmall`               | `22px` | `3px 8px`   | `6px`     | `4px`     | `rounded-radius-md` (8px) | `12/16px` (`text-xs`, w400) |
 *   | Small        | `sm` / `small`                | `28px` | `4px 10px`  | `6px`     | `4px`     | `rounded-radius-md` (8px) | `14/20px` (`text-sm`, w400) |
 *   | Regular      | `regular` / `default` / `md` / `medium` | `32px` | `6px 10px`  | `8px`     | `4px`     | `rounded-radius` (10px)   | `14/20px` (`text-sm`, w400) |
 *   | Large        | `lg` / `large`                | `36px` | `8px 10px`  | `12px`    | `4px`     | `rounded-radius` (10px)   | `14/20px` (`text-sm`, w400) |
 * - **Position (4종 — 연결형 Input Group용)**:
 *   - `default`: 4면 보더 + 전체 라운드
 *   - `left`: 좌측 라운드 + `border-r-0`
 *   - `right`: 우측 라운드 + `border-l-0`
 *   - `middle`: 라운드 없음 (`rounded-none`) + `border-x-0`
 * - **State (Figma 8종 매트릭스 대응)**:
 *   - `default` (Empty / Placeholder / Value): `border-input bg-card`
 *   - `focus` (`:focus-within`): `border-foreground/20 ring-2 ring-ring` (`#d4d4d4`)
 *   - `error` (`invalid`): `border-destructive bg-card` (`#dc2626`)
 *   - `error-focus` (`invalid` + `:focus-within`): `border-destructive ring-2 ring-ring-destructive` (`#fecaca`)
 *   - `disabled`: `opacity-50 cursor-not-allowed`
 * - **`.Input Decoration` (`1953:19926`)**:
 *   - `Type=Icon` (`tone="default"`, `#000000` `text-foreground`) / `Type=Icon muted` (`tone="muted"`, `#737373` `text-muted-foreground`)
 *   - `Size=Default` (`20×20`, `p-3xs`, 아이콘 `16×16`) / `Size=Large` (`40×40`, `p-sm`, 아이콘 `16×16`)
 *
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-18886
 */

export type InputSize =
  | "xs"
  | "xsmall"
  | "sm"
  | "small"
  | "regular"
  | "default"
  | "md"
  | "medium"
  | "lg"
  | "large";

export type InputPosition = "default" | "left" | "right" | "middle";
export type InputVisualState = "default" | "focus" | "error" | "error-focus" | "disabled";
export type InputDecorationTone = "default" | "muted";
export type InputDecorationSize = "default" | "large";

const inputContainerVariants = cva(
  "group relative flex w-full min-w-0 items-center border bg-card text-foreground " +
    "transition-[border-color,box-shadow,background-color] duration-150 ease-[cubic-bezier(0.2,0,0,1)] " +
    "focus-within:z-10 focus-within:ring-2 focus-within:ring-offset-0 " +
    "has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50",
  {
    variants: {
      inputSize: {
        xs: "h-[22px] px-xs py-[3px] gap-1.5 text-xs",
        xsmall: "h-[22px] px-xs py-[3px] gap-1.5 text-xs",
        sm: "h-7 px-2.5 py-2xs gap-1.5 text-sm",
        small: "h-7 px-2.5 py-2xs gap-1.5 text-sm",
        regular: "h-2xl px-2.5 py-1.5 gap-xs text-sm",
        default: "h-2xl px-2.5 py-1.5 gap-xs text-sm",
        md: "h-2xl px-2.5 py-1.5 gap-xs text-sm",
        medium: "h-2xl px-2.5 py-1.5 gap-xs text-sm",
        lg: "h-9 px-2.5 py-xs gap-sm text-sm",
        large: "h-9 px-2.5 py-xs gap-sm text-sm",
      },
      position: {
        default: "rounded-radius",
        left: "rounded-l-radius rounded-r-none border-r-0",
        right: "rounded-r-radius rounded-l-none border-l-0",
        middle: "rounded-none border-x-0",
      },
      invalid: {
        true: "border-destructive focus-within:border-destructive focus-within:ring-ring-destructive",
        false: "border-input focus-within:border-foreground/20 focus-within:ring-ring",
      },
      visualState: {
        default: "",
        focus: "z-10 border-foreground/20 ring-2 ring-ring",
        error: "border-destructive",
        "error-focus": "z-10 border-destructive ring-2 ring-ring-destructive",
        disabled: "cursor-not-allowed opacity-50",
      },
    },
    compoundVariants: [
      {
        inputSize: ["xs", "xsmall", "sm", "small"],
        position: "default",
        className: "rounded-radius-md",
      },
      {
        inputSize: ["xs", "xsmall", "sm", "small"],
        position: "left",
        className: "rounded-l-radius-md rounded-r-none",
      },
      {
        inputSize: ["xs", "xsmall", "sm", "small"],
        position: "right",
        className: "rounded-r-radius-md rounded-l-none",
      },
    ],
    defaultVariants: {
      inputSize: "regular",
      position: "default",
      invalid: false,
      visualState: "default",
    },
  }
);

const inputDecorationVariants = cva(
  "inline-flex shrink-0 items-center justify-center [&_svg]:size-md",
  {
    variants: {
      tone: {
        default: "text-foreground",
        muted: "text-muted-foreground",
      },
      size: {
        default: "size-lg p-3xs",
        large: "size-3xl p-sm",
      },
    },
    defaultVariants: {
      tone: "default",
      size: "default",
    },
  }
);

export interface InputDecorationProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof inputDecorationVariants> {}

/**
 * InputDecoration — Figma `.Input Decoration` (`1953:19926`) 1:1 구현.
 * - `tone="default"` (`#000000`) / `tone="muted"` (`#737373`)
 * - `size="default"` (`20×20`, `p-3xs`) / `size="large"` (`40×40`, `p-sm`)
 */
const InputDecoration = React.forwardRef<HTMLSpanElement, InputDecorationProps>(
  ({ className, tone = "default", size = "default", ...props }, ref) => (
    <span
      ref={ref}
      data-slot="input-decoration"
      data-node-id="1953:19926"
      data-tone={tone}
      data-size={size}
      className={cn(inputDecorationVariants({ tone, size }), className)}
      {...props}
    />
  )
);
InputDecoration.displayName = "InputDecoration";

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "prefix">,
    Omit<VariantProps<typeof inputContainerVariants>, "visualState"> {
  /** 좌측 아이콘 (`.Input Decoration`) */
  leftIcon?: React.ReactNode;
  /** 우측 아이콘 (`.Input Decoration`) */
  rightIcon?: React.ReactNode;
  /** 좌우 아이콘 톤 (`default`: #000000 / `muted`: #737373, Figma 기본 `default`) */
  decorationTone?: InputDecorationTone;
  /** 앞 고정 텍스트 (Figma `Prepend`, 예: `https://`, `$`) */
  prefix?: React.ReactNode;
  /** 뒤 고정 텍스트 (Figma `Append`, 예: `USD`, `12 results`) */
  suffix?: React.ReactNode;
  /** 에러 상태 (빨간 테두리 & 에러 포커스 링) */
  invalid?: boolean;
  /** 정적 상태 미리보기 강제 지정 (문서/갤러리용) */
  state?: InputVisualState;
  /** 원클릭 지우기 버튼 활성화 */
  clearable?: boolean;
  /** 지우기 버튼 클릭 콜백 */
  onClear?: () => void;
  /** 외부 컨테이너 추가 클래스 */
  containerClassName?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      containerClassName,
      inputSize = "regular",
      position = "default",
      invalid = false,
      state,
      leftIcon,
      rightIcon,
      decorationTone = "default",
      prefix,
      suffix,
      clearable = false,
      onClear,
      type = "text",
      value,
      defaultValue,
      onChange,
      disabled,
      ...props
    },
    ref
  ) => {
    const inputRef = React.useRef<HTMLInputElement | null>(null);
    const [innerVal, setInnerVal] = React.useState<string>(
      (value !== undefined ? value : defaultValue ?? "") as string
    );

    React.useEffect(() => {
      if (value !== undefined) {
        setInnerVal(String(value));
      }
    }, [value]);

    const handleCombinedRef = (node: HTMLInputElement | null) => {
      inputRef.current = node;
      if (typeof ref === "function") {
        ref(node);
      } else if (ref) {
        (ref as React.MutableRefObject<HTMLInputElement | null>).current = node;
      }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (value === undefined) {
        setInnerVal(e.target.value);
      }
      onChange?.(e);
    };

    const handleClear = (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      e.stopPropagation();
      if (inputRef.current) {
        inputRef.current.value = "";
      }
      setInnerVal("");
      onClear?.();
      const event = new Event("input", { bubbles: true });
      inputRef.current?.dispatchEvent(event);
      inputRef.current?.focus();
    };

    const isExtraSmall = inputSize === "xs" || inputSize === "xsmall";
    const effectiveInvalid = invalid || state === "error" || state === "error-focus";
    const effectiveDisabled = disabled || state === "disabled";
    const hasValue = innerVal.length > 0;
    const showClear = clearable && hasValue && !effectiveDisabled;

    return (
      <div
        className={cn(
          inputContainerVariants({
            inputSize,
            position,
            invalid: effectiveInvalid,
            visualState: state ?? "default",
          }),
          containerClassName
        )}
        data-slot="input"
        data-node-id="1953:18886"
        data-size={inputSize}
        data-position={position}
        data-invalid={effectiveInvalid ? "true" : undefined}
      >
        {leftIcon ? (
          <InputDecoration
            tone={decorationTone}
            className={isExtraSmall ? "size-md p-0 [&_svg]:size-sm" : undefined}
          >
            {leftIcon}
          </InputDecoration>
        ) : null}

        <div className="flex min-w-0 flex-1 items-center gap-2xs">
          {prefix != null ? (
            <span className="shrink-0 select-none font-normal text-muted-foreground">
              {prefix}
            </span>
          ) : null}

          <input
            ref={handleCombinedRef}
            type={type}
            value={value !== undefined ? value : innerVal}
            onChange={handleChange}
            disabled={effectiveDisabled}
            aria-invalid={effectiveInvalid || undefined}
            className={cn(
              "min-w-0 flex-1 bg-transparent font-normal text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed",
              className
            )}
            {...props}
          />

          {showClear ? (
            <button
              type="button"
              tabIndex={-1}
              onClick={handleClear}
              aria-label="입력 지우기"
              className="inline-flex size-md shrink-0 items-center justify-center rounded-radius-full bg-border text-muted-foreground transition-all duration-150 hover:bg-ring hover:text-foreground active:scale-90"
            >
              <CloseIcon size={10} strokeWidth={2.5} className="shrink-0" />
            </button>
          ) : null}

          {suffix != null ? (
            <span className="shrink-0 select-none font-normal text-muted-foreground">
              {suffix}
            </span>
          ) : null}
        </div>

        {rightIcon ? (
          <InputDecoration
            tone={decorationTone}
            className={isExtraSmall ? "size-md p-0 [&_svg]:size-sm" : undefined}
          >
            {rightIcon}
          </InputDecoration>
        ) : null}
      </div>
    );
  }
);

Input.displayName = "Input";

export {
  Input,
  InputDecoration,
  inputContainerVariants,
  inputContainerVariants as inputVariants,
  inputDecorationVariants,
};
