import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * Radio / RadioGroup / RadioGroupItem — P.V UI Kit Radio (Page `1953:9025`).
 *
 * Figma 컴포넌트 매핑:
 * - `Radio` (`1953:15087`): `16×16px` 원형(`size-md`), 선택 시 `bg-primary border-primary` + 중앙 `8×8px`(`size-xs`) 흰색 도트(`bg-primary-foreground`)
 *   - Focus (`1953:15096`/`1953:15098`): `ring-2 ring-ring` (#d4d4d4)
 *   - Error Focus (`1953:15106`/`1953:15108`): `border-destructive ring-2 ring-ring-destructive` (#fecaca)
 *   - Disabled (`1953:15111`/`1953:15093`): `opacity-50`
 * - `Radio Group` (`1953:15164`): `gap-xs` (8px), `min-h-xl` (24px), `layout="inline" | "block"`, `weight="medium" | "normal"`, 14/20px
 * - `Rich Radio Container` (`2256:19124`): `p-sm` (12px), `gap-sm` (12px), `rounded-radius` (10px), `flipped`, `shortcut`, `error`, `Line 1` (14/20 w500) + `Line 2` (12/16 muted)
 *
 * ### 상태 진리표 (Radio Indicator Truth Table)
 * | Checked | Error | Focus | Circle Style                                                   | Dot (8×8) |
 * |---------|-------|-------|----------------------------------------------------------------|-----------|
 * | `false` | `false` | `false` | `border-input bg-background`                                 | hidden    |
 * | `false` | `false` | `true`  | `border-foreground/50 bg-background ring-2 ring-ring`        | hidden    |
 * | `false` | `true`  | any     | `border-destructive bg-background ring-2 ring-ring-destructive` | hidden |
 * | `true`  | `false` | `false` | `border-primary bg-primary`                                  | `scale-100` |
 * | `true`  | `false` | `true`  | `border-primary bg-primary ring-2 ring-ring`                 | `scale-100` |
 * | `true`  | `true`  | any     | `border-primary bg-primary ring-2 ring-ring-destructive`     | `scale-100` |
 */

export type RadioVisualState = "default" | "focus" | "error-focus" | "disabled";

export interface RadioProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  error?: boolean;
  /** 정적 미리보기용 상태 강제 지정 (Figma `State`) */
  visualState?: RadioVisualState;
}

/** 단독 라디오 인디케이터 (Figma `Radio` `1953:15087`) */
const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  ({ className, checked, defaultChecked, disabled, error, visualState, ...props }, ref) => {
    const isDisabled = disabled || visualState === "disabled";
    const isFocus = visualState === "focus";
    const isError = error || visualState === "error-focus";

    return (
      <span
        data-slot="radio"
        data-node-id="1953:15087"
        className={cn(
          "relative inline-flex size-md shrink-0 items-center justify-center",
          isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
          className
        )}
      >
        <input
          ref={ref}
          type="radio"
          checked={checked}
          defaultChecked={defaultChecked}
          disabled={isDisabled}
          className="peer sr-only"
          {...props}
        />
        <span
          aria-hidden="true"
          className={cn(
            "flex size-md items-center justify-center rounded-radius-full border transition-colors duration-150",
            "peer-focus-visible:ring-2",
            isError
              ? "peer-focus-visible:ring-ring-destructive"
              : "peer-focus-visible:ring-ring",
            checked
              ? "border-primary bg-primary"
              : isError
              ? "border-destructive bg-background"
              : "border-input bg-background",
            isFocus && "ring-2 ring-ring",
            isFocus && !checked && "border-foreground/50",
            isError && "ring-2 ring-ring-destructive"
          )}
        >
          <span
            className={cn(
              "size-xs rounded-radius-full bg-primary-foreground transition-transform duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
              checked ? "scale-100" : "scale-0"
            )}
          />
        </span>
      </span>
    );
  }
);
Radio.displayName = "Radio";

interface RadioGroupContextValue {
  value?: string;
  onValueChange?: (value: string) => void;
  name: string;
  disabled?: boolean;
}
const RadioGroupContext = React.createContext<RadioGroupContextValue | null>(null);

let radioGroupId = 0;

export interface RadioGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** 선택된 값 (제어) */
  value?: string;
  /** 초기 선택값 (비제어) */
  defaultValue?: string;
  /** 값 변경 핸들러 */
  onValueChange?: (value: string) => void;
  /** 그룹 name (생략 시 자동 생성) */
  name?: string;
  /** 전체 비활성화 */
  disabled?: boolean;
}

const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
  ({ className, value, defaultValue, onValueChange, name, disabled, children, ...props }, ref) => {
    const isControlled = value !== undefined;
    const [internal, setInternal] = React.useState(defaultValue);
    const current = isControlled ? value : internal;
    const autoName = React.useMemo(() => name ?? `radio-group-${++radioGroupId}`, [name]);

    return (
      <RadioGroupContext.Provider
        value={{
          value: current,
          name: autoName,
          disabled,
          onValueChange: (v) => {
            if (!isControlled) setInternal(v);
            onValueChange?.(v);
          },
        }}
      >
        <div
          ref={ref}
          role="radiogroup"
          data-slot="radio-group"
          data-node-id="1953:15164"
          className={cn("flex flex-col gap-xs", className)}
          {...props}
        >
          {children}
        </div>
      </RadioGroupContext.Provider>
    );
  }
);
RadioGroup.displayName = "RadioGroup";

export interface RadioGroupItemProps
  extends Omit<React.LabelHTMLAttributes<HTMLLabelElement>, "title"> {
  value: string;
  /** 항목 제목/라벨 */
  title?: React.ReactNode;
  /** 보조 설명 (Figma `Line 2`) */
  description?: React.ReactNode;
  /** 우측 또는 라벨 옆 뱃지 */
  badge?: React.ReactNode;
  /** 우측 단축키 슬롯 (Figma `Show Shortcut: On`) */
  shortcut?: React.ReactNode;
  /** 라디오 그룹 레이아웃 (Figma `Layout: Inline / Block`) */
  layout?: "inline" | "block";
  /** 라벨 폰트 굵기 (Figma `Weight: Medium / Normal`) */
  weight?: "medium" | "normal";
  /** 비활성화 여부 */
  disabled?: boolean;
  /** 에러 상태 */
  error?: boolean;
  /** Rich Radio Container 카드 스타일 (Figma `2256:19124`) */
  cardStyle?: boolean;
  /** Rich Radio Container 라디오 우측 반전 (Figma `Flipped: True`) */
  flipped?: boolean;
}

const RadioGroupItem = React.forwardRef<HTMLLabelElement, RadioGroupItemProps>(
  (
    {
      className,
      value,
      title,
      description,
      badge,
      shortcut,
      layout = "block",
      weight = "medium",
      disabled,
      error = false,
      cardStyle = false,
      flipped = false,
      children,
      ...props
    },
    ref
  ) => {
    const ctx = React.useContext(RadioGroupContext);
    if (!ctx) throw new Error("RadioGroupItem must be used within RadioGroup");

    const isDisabled = disabled || ctx.disabled;
    const checked = ctx.value === value;

    const indicator = (
      <span
        aria-hidden="true"
        className={cn(
          "relative flex size-md shrink-0 items-center justify-center rounded-radius-full border transition-colors duration-150",
          cardStyle && "mt-3xs",
          "peer-focus-visible:ring-2",
          error
            ? "peer-focus-visible:ring-ring-destructive"
            : "peer-focus-visible:ring-ring",
          checked
            ? "border-primary bg-primary"
            : error
            ? "border-destructive bg-background"
            : "border-input bg-background"
        )}
      >
        <span
          className={cn(
            "size-xs rounded-radius-full bg-primary-foreground transition-transform duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
            checked ? "scale-100" : "scale-0"
          )}
        />
      </span>
    );

    return (
      <label
        ref={ref}
        data-slot="radio-group-item"
        data-state={checked ? "checked" : "unchecked"}
        data-node-id={cardStyle ? "2256:19124" : "1953:15164"}
        className={cn(
          "group relative select-none transition-colors duration-150",
          cardStyle
            ? cn(
                "flex w-full items-start gap-sm rounded-radius border p-sm",
                flipped && "flex-row-reverse justify-between",
                error
                  ? checked
                    ? "border-destructive bg-primary/[0.06] hover:bg-primary/[0.1]"
                    : "border-destructive bg-background hover:bg-muted/60"
                  : checked
                  ? "border-primary/40 bg-primary/[0.06] hover:bg-primary/[0.1]"
                  : "border-border bg-background hover:bg-muted/60"
              )
            : cn(
                "min-h-xl items-center gap-xs",
                layout === "inline" ? "inline-flex w-fit" : "flex w-full"
              ),
          isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
          className
        )}
        {...props}
      >
        <input
          type="radio"
          name={ctx.name}
          value={value}
          checked={checked}
          disabled={isDisabled}
          onChange={() => ctx.onValueChange?.(value)}
          className="peer sr-only"
        />

        {indicator}

        {(title != null || description != null || badge != null || shortcut != null || children != null) && (
          <span
            className={cn(
              "flex min-w-0 flex-1 flex-col",
              cardStyle ? "gap-1.5" : "gap-3xs"
            )}
          >
            {(title != null || badge != null || shortcut != null) && (
              <span className="flex items-center justify-between gap-xs">
                {title != null && (
                  <span
                    className={cn(
                      "text-sm leading-5 text-foreground",
                      weight === "normal" ? "font-normal" : "font-medium"
                    )}
                  >
                    {title}
                  </span>
                )}
                {(badge != null || shortcut != null) && (
                  <span className="flex shrink-0 items-center gap-2xs">
                    {badge}
                    {shortcut}
                  </span>
                )}
              </span>
            )}
            {description != null && (
              <span className="text-xs leading-4 text-muted-foreground">
                {description}
              </span>
            )}
            {children}
          </span>
        )}
      </label>
    );
  }
);
RadioGroupItem.displayName = "RadioGroupItem";

export { Radio, RadioGroup, RadioGroupItem };
