import * as React from "react";
import { cn } from "../../lib/utils";
import {
  Checkbox,
  type CheckboxLabelWeight,
  type CheckboxLayout,
} from "./checkbox";

/**
 * CheckboxGroup / CheckboxGroupItem — P.V UI Kit Checkbox Group (Page 1953:9009, Node 1953:26617).
 *
 * 다중 선택 그룹. Checkbox를 재사용해 항목(체크박스 + 제목 + 선택적 설명)을 구성한다.
 * - Layout: `block`(기본, 항목이 컨테이너 폭 채움) | `inline`(항목 내용 폭만큼 가로 배치)
 * - Weight: `medium`(w500, 기본) | `normal`(w400)
 * - 접근성: 컨테이너 `role="group"`, 항목 `label`과 `input` 자동 `id` 바인딩
 */
interface CheckboxGroupContextValue {
  value: string[];
  toggle: (itemValue: string, next: boolean) => void;
  disabled?: boolean;
  layout: CheckboxLayout;
  weight: CheckboxLabelWeight;
}

const CheckboxGroupContext = React.createContext<CheckboxGroupContextValue | null>(
  null
);

export interface CheckboxGroupProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** 제어 모드 선택값 목록 */
  value?: string[];
  /** 비제어 모드 초기 선택값 목록 */
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** 그룹 전체 비활성화 */
  disabled?: boolean;
  /** 항목 배치 레이아웃 (Figma Layout: Block | Inline) */
  layout?: CheckboxLayout;
  /** 항목 라벨 굵기 (Figma Weight: Medium | Normal) */
  weight?: CheckboxLabelWeight;
}

const CheckboxGroup = React.forwardRef<HTMLDivElement, CheckboxGroupProps>(
  (
    {
      className,
      value,
      defaultValue,
      onValueChange,
      disabled,
      layout = "block",
      weight = "medium",
      children,
      ...props
    },
    ref
  ) => {
    const isControlled = value !== undefined;
    const [internal, setInternal] = React.useState<string[]>(defaultValue ?? []);
    const current = isControlled ? value : internal;

    const toggle = React.useCallback(
      (itemValue: string, next: boolean) => {
        const nextArr = next
          ? Array.from(new Set([...current, itemValue]))
          : current.filter((v) => v !== itemValue);
        if (!isControlled) setInternal(nextArr);
        onValueChange?.(nextArr);
      },
      [current, isControlled, onValueChange]
    );

    return (
      <CheckboxGroupContext.Provider
        value={{ value: current, toggle, disabled, layout, weight }}
      >
        <div
          ref={ref}
          role="group"
          data-node-id="1953:26617"
          className={cn(
            layout === "inline"
              ? "flex flex-wrap items-center gap-md"
              : "flex w-full flex-col gap-sm",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </CheckboxGroupContext.Provider>
    );
  }
);
CheckboxGroup.displayName = "CheckboxGroup";

export interface CheckboxGroupItemProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** 그룹 선택값에서 이 항목을 식별하는 값 */
  value: string;
  /** 제목 */
  title?: React.ReactNode;
  /** 설명 문구 */
  description?: React.ReactNode;
  /** 들여쓰기 단계 */
  depth?: number;
  /** 체크 상태 오버라이드 */
  checked?: boolean;
  /** 부모(부분 선택) minus 표시 */
  indeterminate?: boolean;
  /** 항목별 레이아웃 오버라이드 */
  layout?: CheckboxLayout;
  /** 항목별 라벨 굵기 오버라이드 */
  weight?: CheckboxLabelWeight;
  /** 에러 상태 */
  invalid?: boolean;
  disabled?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

const CheckboxGroupItem = React.forwardRef<HTMLDivElement, CheckboxGroupItemProps>(
  (
    {
      className,
      style,
      value,
      title,
      description,
      depth = 0,
      checked,
      indeterminate = false,
      layout,
      weight,
      invalid = false,
      disabled,
      onCheckedChange,
      ...props
    },
    ref
  ) => {
    const ctx = React.useContext(CheckboxGroupContext);
    if (!ctx) throw new Error("CheckboxGroupItem must be used within CheckboxGroup");
    const id = React.useId();
    const isDisabled = disabled || ctx.disabled;
    const isChecked = checked ?? ctx.value.includes(value);
    const resolvedLayout = layout ?? ctx.layout;
    const resolvedWeight = weight ?? ctx.weight;
    const hasDescription = description != null;

    return (
      <div
        ref={ref}
        data-node-id="1953:26617"
        className={cn(
          "gap-xs",
          resolvedLayout === "inline"
            ? "inline-flex shrink-0"
            : "flex w-full",
          hasDescription ? "items-start" : "min-h-xl items-center",
          className
        )}
        style={
          depth > 0
            ? { paddingLeft: depth * 16, paddingRight: depth * 16, ...style }
            : style
        }
        {...props}
      >
        <Checkbox
          id={id}
          className={hasDescription ? "mt-3xs" : undefined}
          checked={isChecked}
          indeterminate={indeterminate}
          invalid={invalid}
          disabled={isDisabled}
          onCheckedChange={(next) => {
            ctx.toggle(value, next);
            onCheckedChange?.(next);
          }}
        />
        {(title != null || description != null) && (
          <span
            className={cn(
              "flex min-w-0 flex-col gap-2xs",
              resolvedLayout === "block" && "flex-1",
              isDisabled && "cursor-not-allowed opacity-50"
            )}
          >
            {title != null && (
              <label
                htmlFor={id}
                className={cn(
                  "text-sm text-foreground",
                  resolvedWeight === "normal" ? "font-normal" : "font-medium",
                  isDisabled ? "cursor-not-allowed" : "cursor-pointer"
                )}
              >
                {title}
              </label>
            )}
            {description != null && (
              <span className="text-xs font-normal text-muted-foreground">
                {description}
              </span>
            )}
          </span>
        )}
      </div>
    );
  }
);
CheckboxGroupItem.displayName = "CheckboxGroupItem";

export { CheckboxGroup, CheckboxGroupItem };
