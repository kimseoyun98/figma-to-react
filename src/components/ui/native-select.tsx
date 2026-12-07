import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { ChevronDownIcon } from "./icons";

/**
 * NativeSelect, NativeSelectOption, NativeSelectOptGroup —
 * shadcn/ui Native Select 규격 + P.V UI Kit Input/Select 토큰 기반 네이티브 `<select>` 래퍼.
 *
 * 구성 (Composition):
 * ```text
 * NativeSelect
 * ├── NativeSelectOption
 * └── NativeSelectOptGroup
 *     ├── NativeSelectOption
 *     └── NativeSelectOption
 * ```
 *
 * 상태 진리표 (`selectSize` × `invalid` × `disabled`):
 * | Prop | Value | 렌더 결과 |
 * |------|-------|-----------|
 * | `selectSize` | `xs` | `h-[22px] rounded-radius-md ps-xs pe-6 text-xs` |
 * | `selectSize` | `sm` | `h-7 rounded-radius-md ps-2.5 pe-7 text-sm` |
 * | `selectSize` | `default` / `md` | `h-2xl (32px) rounded-radius ps-2.5 pe-8 text-sm` |
 * | `selectSize` | `lg` | `h-9 rounded-radius ps-2.5 pe-8 text-sm` |
 * | `invalid` / `aria-invalid` | `true` | `border-destructive focus-visible:ring-ring-destructive` |
 * | `disabled` | `true` | `opacity-50 cursor-not-allowed` (래퍼·아이콘 포함) |
 *
 * 접근성 & 다크 모드:
 * - 모바일·폼 기본 접근성(키보드/네이티브 피커/form submit)을 그대로 유지한다.
 * - `NativeSelectOption`·`NativeSelectOptGroup` 에 `bg-popover text-popover-foreground` 를 지정해
 *   Windows Chrome/Edge 다크 모드에서도 옵션 목록 대비가 깨지지 않는다.
 * - 논리 패딩(`ps-*`/`pe-*`)과 `end-*` 아이콘 위치로 RTL 레이아웃을 자동 지원한다.
 */

export type NativeSelectSize = "xs" | "sm" | "default" | "md" | "lg";

const nativeSelectVariants = cva(
  "w-full min-w-0 appearance-none border bg-card font-normal text-foreground shadow-2xs outline-none " +
    "transition-[border-color,box-shadow,background-color] duration-150 " +
    "focus-visible:ring-2 focus-visible:ring-offset-0 " +
    "disabled:pointer-events-none disabled:cursor-not-allowed",
  {
    variants: {
      selectSize: {
        xs: "h-[22px] rounded-radius-md ps-xs pe-6 text-xs leading-4",
        sm: "h-7 rounded-radius-md ps-2.5 pe-7 text-sm leading-5",
        default: "h-2xl rounded-radius ps-2.5 pe-8 text-sm leading-5",
        md: "h-2xl rounded-radius ps-2.5 pe-8 text-sm leading-5",
        lg: "h-9 rounded-radius ps-2.5 pe-8 text-sm leading-5",
      },
      invalid: {
        true: "border-destructive focus-visible:border-destructive focus-visible:ring-ring-destructive",
        false:
          "border-input hover:border-foreground/30 focus-visible:border-foreground/40 focus-visible:ring-ring",
      },
    },
    defaultVariants: {
      selectSize: "default",
      invalid: false,
    },
  }
);

export interface NativeSelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size">,
    VariantProps<typeof nativeSelectVariants> {
  /** 트리거 높이·패딩 프리셋 (P.V UI Kit Input/Select 스케일과 동일) */
  selectSize?: NativeSelectSize;
  /** 에러 테두리/링 표시 (`aria-invalid={true}` 전달 시에도 자동 활성화) */
  invalid?: boolean;
  /** 부모 너비 전체 채우기 (기본 false: 옵션 너비에 맞춤, `className="w-full"` 전달 시에도 자동 적용) */
  fullWidth?: boolean;
  /** 바깥 래퍼 div 추가 클래스 */
  wrapperClassName?: string;
}

const NativeSelect = React.forwardRef<HTMLSelectElement, NativeSelectProps>(
  (
    {
      className,
      wrapperClassName,
      selectSize = "default",
      invalid,
      fullWidth = false,
      disabled,
      "aria-invalid": ariaInvalid,
      ...props
    },
    ref
  ) => {
    const isInvalid =
      Boolean(invalid) || ariaInvalid === true || ariaInvalid === "true";
    const resolvedSize: NativeSelectSize = selectSize ?? "default";
    const shouldFillWidth =
      fullWidth || (typeof className === "string" && /\bw-full\b/.test(className));

    return (
      <div
        data-slot="native-select-wrapper"
        data-size={resolvedSize}
        data-invalid={isInvalid ? "true" : undefined}
        data-disabled={disabled ? "true" : undefined}
        className={cn(
          "group/native-select relative inline-flex max-w-full items-center",
          shouldFillWidth ? "w-full" : "w-fit",
          disabled && "cursor-not-allowed opacity-50",
          wrapperClassName
        )}
      >
        <select
          ref={ref}
          data-slot="native-select"
          data-size={resolvedSize}
          disabled={disabled}
          aria-invalid={ariaInvalid ?? (isInvalid ? true : undefined)}
          className={cn(
            nativeSelectVariants({ selectSize: resolvedSize, invalid: isInvalid }),
            className
          )}
          {...props}
        />
        <ChevronDownIcon
          aria-hidden="true"
          data-slot="native-select-icon"
          className={cn(
            "pointer-events-none absolute top-1/2 -translate-y-1/2 text-muted-foreground",
            resolvedSize === "xs" ? "end-1.5 size-3" : "end-xs size-4"
          )}
        />
      </div>
    );
  }
);
NativeSelect.displayName = "NativeSelect";

export interface NativeSelectOptionProps
  extends React.OptionHTMLAttributes<HTMLOptionElement> {}

const NativeSelectOption = React.forwardRef<HTMLOptionElement, NativeSelectOptionProps>(
  ({ className, ...props }, ref) => (
    <option
      ref={ref}
      data-slot="native-select-option"
      className={cn("bg-popover text-popover-foreground", className)}
      {...props}
    />
  )
);
NativeSelectOption.displayName = "NativeSelectOption";

export interface NativeSelectOptGroupProps
  extends React.OptgroupHTMLAttributes<HTMLOptGroupElement> {}

const NativeSelectOptGroup = React.forwardRef<
  HTMLOptGroupElement,
  NativeSelectOptGroupProps
>(({ className, ...props }, ref) => (
  <optgroup
    ref={ref}
    data-slot="native-select-optgroup"
    className={cn("bg-popover font-semibold text-popover-foreground", className)}
    {...props}
  />
));
NativeSelectOptGroup.displayName = "NativeSelectOptGroup";

export {
  NativeSelect,
  NativeSelectOption,
  NativeSelectOptGroup,
  nativeSelectVariants,
};
