import * as React from "react";
import { cn } from "../../lib/utils";
import { CheckIcon, MinusIcon } from "./icons";

/**
 * P.V UI Kit Checkbox & RichCheckbox — Figma 1:1 정렬
 *
 * - Figma Page: `1953:9009` ("Checkbox")
 * - ComponentSets:
 *   - `Checkbox` (`1953:26531`): Checked? (`False` | `True` | `Indeterminate`) × State (`Default` | `Focus` | `Error Focus` | `Disabled`)
 *   - `Checkbox Group` (`1953:26617`): Layout (`Inline` | `Block`) × Checked? (`False` | `True`) × Weight (`Medium` | `Normal`) × Disabled (`False` | `True`)
 *   - `Rich Checkbox Container` (`2255:18595`): Checked (`False` | `True`) × Flipped (`False` | `True`) × Hover (`False` | `True`) × Error (`False` | `True`) + Line 2 / Editable Slot
 *
 * ### 상태 진리표 (Checkbox Truth Table)
 * | Checked?      | State       | Box Fill / Stroke                  | Focus Ring (3px)           | Opacity |
 * |---------------|-------------|------------------------------------|----------------------------|---------|
 * | False         | Default     | transparent / `border-input`       | -                          | 1       |
 * | False         | Focus       | `bg-background` / `border-foreground` | `ring-ring` (#d4d4d4)   | 1       |
 * | False         | Error Focus | `bg-background` / `border-destructive` | `ring-ring-destructive` | 1       |
 * | False         | Disabled    | transparent / `border-input`       | -                          | 0.5     |
 * | True          | Default     | `bg-primary` / `border-primary`    | -                          | 1       |
 * | True          | Focus       | `bg-primary` / `border-primary`    | `ring-ring` (#d4d4d4)      | 1       |
 * | True          | Error Focus | `bg-primary` / `border-primary`    | `ring-ring-destructive`    | 1       |
 * | True          | Disabled    | `bg-primary` / `border-primary`    | -                          | 0.5     |
 * | Indeterminate | Default     | `bg-primary` / `border-primary`    | -                          | 1       |
 * | Indeterminate | Focus       | `bg-primary` / `border-primary`    | `ring-ring` (#d4d4d4)      | 1       |
 * | Indeterminate | Disabled    | `bg-primary` / `border-primary`    | -                          | 0.5     |
 *
 * ### 상태 진리표 (RichCheckbox Truth Table — `2255:18595`)
 * | Checked | Error | Container Background                  | Container Border        |
 * |---------|-------|---------------------------------------|-------------------------|
 * | False   | False | `bg-card` (hover `bg-foreground/[0.03]`) | `border-border`       |
 * | False   | True  | `bg-card` (hover `bg-foreground/[0.03]`) | `border-destructive`  |
 * | True    | False | `bg-primary/5` (hover `bg-primary/[0.08]`) | `border-primary/30` |
 * | True    | True  | `bg-primary/5` (hover `bg-primary/[0.08]`) | `border-destructive`|
 */

export type CheckboxLayout = "inline" | "block";
export type CheckboxLabelWeight = "medium" | "normal";

export interface CheckboxProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "type" | "checked" | "defaultChecked" | "onChange" | "size"
  > {
  /** 제어 모드 체크 상태 */
  checked?: boolean;
  /** 비제어 모드 초기 체크 상태 */
  defaultChecked?: boolean;
  /** 부모(부분 선택) 상태 — Checked?=Indeterminate (minus 바 표시) */
  indeterminate?: boolean;
  /** 에러 상태 (State=Error Focus) */
  invalid?: boolean;
  /** Figma Focus / Error Focus 시각 프리뷰 강제 표시 */
  focused?: boolean;
  /** 모바일 사이즈(18px). 기본은 Figma 표준 16px */
  mobile?: boolean;
  /** Figma Checkbox Group Layout (`inline` | `block`) */
  layout?: CheckboxLayout;
  /** Figma Checkbox Group Label Weight (`medium` w500 | `normal` w400) */
  labelWeight?: CheckboxLabelWeight;
  /** 우측 라벨 */
  label?: React.ReactNode;
  /** 라벨 하단 보조 설명 (Line 2) */
  description?: React.ReactNode;
  onCheckedChange?: (checked: boolean) => void;
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      checked,
      defaultChecked,
      indeterminate = false,
      disabled = false,
      invalid = false,
      focused = false,
      mobile = false,
      layout = "inline",
      labelWeight = "medium",
      label,
      description,
      onCheckedChange,
      className,
      ...inputProps
    },
    ref
  ) => {
    const isControlled = checked !== undefined;
    const [internal, setInternal] = React.useState(defaultChecked ?? false);
    const isChecked = isControlled ? checked : internal;
    const isIndeterminate = Boolean(indeterminate);
    const isActive = isChecked || isIndeterminate;

    const inputRef = React.useRef<HTMLInputElement>(null);
    React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

    const showCheck = isChecked && !isIndeterminate;
    const showMinus = isIndeterminate;

    React.useEffect(() => {
      if (inputRef.current) {
        inputRef.current.indeterminate = isIndeterminate;
      }
    }, [isIndeterminate]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const next = e.target.checked;
      if (!isControlled) setInternal(next);
      onCheckedChange?.(next);
    };

    const hasText = label != null || description != null;
    const hasDescription = description != null;

    return (
      <label
        data-node-id={hasText ? "1953:26617" : "1953:26531"}
        data-state={
          isIndeterminate ? "indeterminate" : isChecked ? "checked" : "unchecked"
        }
        className={cn(
          "group relative select-none gap-xs",
          layout === "block" ? "flex w-full" : "inline-flex shrink-0",
          hasDescription ? "items-start" : "items-center",
          hasText && !hasDescription && "min-h-xl",
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
          className
        )}
      >
        <input
          ref={inputRef}
          type="checkbox"
          className="peer sr-only"
          checked={isControlled ? checked : undefined}
          defaultChecked={isControlled ? undefined : defaultChecked}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          onChange={handleChange}
          {...inputProps}
        />

        {/* 체크박스 박스 본체 (Figma 16×16, radius 4px, 3px semantic focus ring) */}
        <span
          aria-hidden="true"
          className={cn(
            "relative flex shrink-0 items-center justify-center rounded border",
            "transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
            "active:scale-[0.92] group-has-[:disabled]:active:scale-100",
            hasDescription && "mt-3xs",
            mobile ? "size-[18px]" : "size-4",
            // 기본 fill & border
            isActive
              ? "border-primary bg-primary text-primary-foreground"
              : invalid
              ? "border-destructive bg-background"
              : "border-input bg-transparent",
            // 키보드 포커스 링 (Figma 3px ring-ring / ring-ring-destructive, offset 없음)
            invalid
              ? "peer-focus-visible:ring-[3px] peer-focus-visible:ring-ring-destructive"
              : cn(
                  "peer-focus-visible:ring-[3px] peer-focus-visible:ring-ring",
                  !isActive &&
                    "peer-focus-visible:border-foreground peer-focus-visible:bg-background"
                ),
            // 명시적 focused 상태 프리뷰
            focused &&
              (invalid
                ? "ring-[3px] ring-ring-destructive"
                : cn(
                    "ring-[3px] ring-ring",
                    !isActive && "border-foreground bg-background"
                  ))
          )}
        >
          <CheckIcon
            size={mobile ? 13 : 12}
            strokeWidth={2.5}
            className={cn(
              "absolute transition-transform duration-150 ease-out",
              showCheck ? "scale-100 opacity-100" : "scale-0 opacity-0"
            )}
          />

          <MinusIcon
            size={mobile ? 13 : 12}
            strokeWidth={2.5}
            className={cn(
              "absolute text-primary-foreground transition-transform duration-150 ease-out",
              showMinus ? "scale-100 opacity-100" : "scale-0 opacity-0"
            )}
          />
        </span>

        {/* 텍스트 라벨 & 설명 슬롯 */}
        {hasText && (
          <span
            className={cn(
              "flex min-w-0 flex-col gap-3xs",
              layout === "block" && "flex-1"
            )}
          >
            {label != null && (
              <span
                className={cn(
                  "text-sm text-foreground",
                  labelWeight === "normal" ? "font-normal" : "font-medium"
                )}
              >
                {label}
              </span>
            )}
            {description != null && (
              <span className="text-xs font-normal text-muted-foreground">
                {description}
              </span>
            )}
          </span>
        )}
      </label>
    );
  }
);

Checkbox.displayName = "Checkbox";

/**
 * RichCheckbox / RichCheckboxContainer — Figma Rich Checkbox Container (`2255:18595`).
 *
 * 카드형 체크박스 컨테이너.
 * - Padding: `p-sm` (12px), Gap: `gap-sm` (12px), Radius: `rounded-radius` (10px)
 * - `flipped`: 체크박스를 우측에 배치 (`Flipped: True`)
 * - `description`: 하단 보조 설명 (`Show Line 2`)
 * - `children`: 하단 자유 슬롯 (`Show slot`)
 * - `shortcut`: 우측 단축키 슬롯 (`kbd`)
 */
export interface RichCheckboxProps
  extends Omit<CheckboxProps, "layout" | "labelWeight"> {
  /** 체크박스 우측 배치 여부 (Figma Flipped) */
  flipped?: boolean;
  /** Hover 시각 상태 강제 프리뷰 (Figma Hover: True) */
  hovered?: boolean;
  /** 우측 보조 단축키/장식 슬롯 */
  shortcut?: React.ReactNode;
  /** 하단 확장 슬롯 (Figma Editable slot) */
  children?: React.ReactNode;
}

const RichCheckbox = React.forwardRef<HTMLInputElement, RichCheckboxProps>(
  (
    {
      checked,
      defaultChecked,
      indeterminate = false,
      disabled = false,
      invalid = false,
      focused = false,
      mobile = false,
      flipped = false,
      hovered = false,
      label,
      description,
      shortcut,
      children,
      onCheckedChange,
      className,
      ...inputProps
    },
    ref
  ) => {
    const isControlled = checked !== undefined;
    const [internal, setInternal] = React.useState(defaultChecked ?? false);
    const isChecked = isControlled ? checked : internal;
    const isIndeterminate = Boolean(indeterminate);
    const isActive = isChecked || isIndeterminate;

    const inputRef = React.useRef<HTMLInputElement>(null);
    React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

    const showCheck = isChecked && !isIndeterminate;
    const showMinus = isIndeterminate;

    React.useEffect(() => {
      if (inputRef.current) {
        inputRef.current.indeterminate = isIndeterminate;
      }
    }, [isIndeterminate]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const next = e.target.checked;
      if (!isControlled) setInternal(next);
      onCheckedChange?.(next);
    };

    const checkboxEl = (
      <span className="flex shrink-0 items-center pt-3xs">
        <span
          aria-hidden="true"
          className={cn(
            "relative flex shrink-0 items-center justify-center rounded border",
            "transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
            mobile ? "size-[18px]" : "size-4",
            isActive
              ? "border-primary bg-primary text-primary-foreground"
              : "border-input bg-transparent",
            invalid
              ? "peer-focus-visible:ring-[3px] peer-focus-visible:ring-ring-destructive"
              : "peer-focus-visible:ring-[3px] peer-focus-visible:ring-ring",
            focused &&
              (invalid
                ? "ring-[3px] ring-ring-destructive"
                : "ring-[3px] ring-ring")
          )}
        >
          <CheckIcon
            size={mobile ? 13 : 12}
            strokeWidth={2.5}
            className={cn(
              "absolute transition-transform duration-150 ease-out",
              showCheck ? "scale-100 opacity-100" : "scale-0 opacity-0"
            )}
          />
          <MinusIcon
            size={mobile ? 13 : 12}
            strokeWidth={2.5}
            className={cn(
              "absolute text-primary-foreground transition-transform duration-150 ease-out",
              showMinus ? "scale-100 opacity-100" : "scale-0 opacity-0"
            )}
          />
        </span>
      </span>
    );

    return (
      <label
        data-node-id="2255:18595"
        data-state={
          isIndeterminate ? "indeterminate" : isChecked ? "checked" : "unchecked"
        }
        className={cn(
          "group relative flex w-full select-none items-start gap-sm rounded-radius border p-sm transition-colors duration-150",
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
          isActive
            ? cn(
                "bg-primary/5",
                !disabled && "hover:bg-primary/[0.08]",
                hovered && "bg-primary/[0.08]",
                invalid ? "border-destructive" : "border-primary/30"
              )
            : cn(
                "bg-card",
                !disabled && "hover:bg-foreground/[0.03]",
                hovered && "bg-foreground/[0.03]",
                invalid ? "border-destructive" : "border-border"
              ),
          className
        )}
      >
        <input
          ref={inputRef}
          type="checkbox"
          className="peer sr-only"
          checked={isControlled ? checked : undefined}
          defaultChecked={isControlled ? undefined : defaultChecked}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          onChange={handleChange}
          {...inputProps}
        />

        {!flipped && checkboxEl}

        <span className="flex min-w-0 flex-1 flex-col gap-1.5">
          {label != null && (
            <span className="text-sm font-medium text-foreground">{label}</span>
          )}
          {description != null && (
            <span className="text-xs font-normal text-muted-foreground">
              {description}
            </span>
          )}
          {children != null && <div className="w-full">{children}</div>}
        </span>

        {shortcut != null && (
          <span className="flex shrink-0 items-center">{shortcut}</span>
        )}

        {flipped && checkboxEl}
      </label>
    );
  }
);

RichCheckbox.displayName = "RichCheckbox";

export type RichCheckboxContainerProps = RichCheckboxProps;
export { Checkbox, RichCheckbox, RichCheckbox as RichCheckboxContainer };
