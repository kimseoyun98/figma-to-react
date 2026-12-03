import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { CloseIcon } from "./icons";

/**
 * P.V UI Kit Input — SEED Design 아키텍처 & 인터랙션 규격 적용
 *
 * - Figma Node: 1953:18886 (Page 1953:9018 "Input & Input Group •")
 * - SEED Interaction:
 *   - 150ms cubic-bezier(0.2, 0, 0, 1) 부드러운 포커스 트랜지션
 *   - 선명하고 깔끔한 원터치 클리어 버튼 (active:scale-90 햅틱 피드백)
 *   - Zero layout shift 슬롯 (Prefix / Suffix / LeftIcon / RightIcon)
 * - P.V UI Kit 스펙:
 *   - Sizes: xsmall (28px, 8px radius) / small (32px, 8px radius) / medium (36px, 10px radius) / large (44px, 10px radius)
 *   - Position (Figma 1953:18886 1:1):
 *     - default: 전체 라운딩 + 4면 보더
 *     - left: 좌측 라운딩, 우측 0px + 우측 보더 제거 (border-r-0)
 *     - middle: 4모서리 0px (rounded-none) + 좌우 보더 제거 (border-x-0)
 *     - right: 우측 라운딩, 좌측 0px + 좌측 보더 제거 (border-l-0)
 *   - State: default / focus / invalid / disabled
 *   - Icons: P.V 공식 Lucide 아이콘 시스템 연동
 */
const inputContainerVariants = cva(
  "group relative flex w-full min-w-0 items-center border bg-card text-foreground shadow-xs " +
    "transition-[border-color,box-shadow,background-color] duration-150 ease-[cubic-bezier(0.2,0,0,1)] " +
    "focus-within:z-10 focus-within:ring-2 focus-within:ring-offset-0 " +
    "has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-60 has-[:disabled]:bg-muted/40",
  {
    variants: {
      inputSize: {
        xsmall: "h-7 px-2 text-xs gap-1",
        small: "h-8 px-2.5 text-xs gap-1.5",
        medium: "h-9 px-3 text-sm gap-2",
        large: "h-11 px-3.5 text-base gap-2.5",
        // 레거시 호환용 alias
        sm: "h-7 px-2 text-xs gap-1",
        md: "h-9 px-3 text-sm gap-2",
        lg: "h-11 px-3.5 text-base gap-2.5",
      },
      position: {
        default: "rounded-radius",
        left: "rounded-l-radius rounded-r-none border-r-0",
        right: "rounded-r-radius rounded-l-none border-l-0",
        middle: "rounded-none border-x-0",
      },
      invalid: {
        true: "border-destructive focus-within:border-destructive focus-within:ring-destructive/20",
        false: "border-input focus-within:border-primary focus-within:ring-primary/20",
      },
    },
    compoundVariants: [
      { inputSize: ["xsmall", "small", "sm"], position: "default", className: "rounded-radius-md" },
      { inputSize: ["xsmall", "small", "sm"], position: "left", className: "rounded-l-radius-md rounded-r-none" },
      { inputSize: ["xsmall", "small", "sm"], position: "right", className: "rounded-r-radius-md rounded-l-none" },
    ],
    defaultVariants: {
      inputSize: "medium",
      position: "default",
      invalid: false,
    },
  }
);

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "prefix">,
    VariantProps<typeof inputContainerVariants> {
  /** 좌측 아이콘 */
  leftIcon?: React.ReactNode;
  /** 우측 아이콘 */
  rightIcon?: React.ReactNode;
  /** 앞 고정 텍스트 (예: https://) */
  prefix?: React.ReactNode;
  /** 뒤 고정 텍스트 (예: .com) */
  suffix?: React.ReactNode;
  /** 에러 상태 (빨간 테두리 & 글로우 링) */
  invalid?: boolean;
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
      inputSize = "medium",
      position = "default",
      invalid = false,
      leftIcon,
      rightIcon,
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

    const hasValue = innerVal.length > 0;
    const showClear = clearable && hasValue && !disabled;

    return (
      <div
        className={cn(
          inputContainerVariants({ inputSize, position, invalid }),
          containerClassName
        )}
        data-node-id="1953:18886"
        data-position={position}
      >
        {leftIcon ? (
          <span className="inline-flex shrink-0 items-center justify-center text-muted-foreground [&_svg]:size-4">
            {leftIcon}
          </span>
        ) : null}

        {prefix != null ? (
          <span className="shrink-0 select-none text-xs text-muted-foreground font-medium">
            {prefix}
          </span>
        ) : null}

        <input
          ref={handleCombinedRef}
          type={type}
          value={value !== undefined ? value : innerVal}
          onChange={handleChange}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          className={cn(
            "min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed",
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
            className="inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-border text-muted-foreground transition-all duration-150 hover:bg-ring hover:text-foreground active:scale-90"
          >
            <CloseIcon size={10} strokeWidth={2.5} className="shrink-0" />
          </button>
        ) : null}

        {suffix != null ? (
          <span className="shrink-0 select-none text-xs text-muted-foreground font-medium">
            {suffix}
          </span>
        ) : null}

        {rightIcon ? (
          <span className="inline-flex shrink-0 items-center justify-center text-muted-foreground [&_svg]:size-4">
            {rightIcon}
          </span>
        ) : null}
      </div>
    );
  }
);

Input.displayName = "Input";

export { Input, inputContainerVariants, inputContainerVariants as inputVariants };
