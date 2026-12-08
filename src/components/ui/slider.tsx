import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * Slider — P.V UI Kit Slider (Page `1953:9032`).
 *
 * Figma 컴포넌트 매핑:
 * - `Slider Horizontal` (`1953:14453`): `Type=Default | Range`, `State=Active | Disabled`
 *   - `Overall` 트랙: `h-2xs` (4px), `rounded-radius-full`, `bg-muted` (`#f5f5f5`)
 *   - `Value` 채움: `h-2xs` (4px), `rounded-radius-full`, `bg-primary` (`#3b82f6`)
 *   - `.Marker` (`1953:14539`): `12×12px` (`size-sm`), `rounded-radius-full`, `bg-background` (`#ffffff`), `border border-ring` (`#d4d4d4`), Focus `border-foreground/40 ring-2 ring-ring`
 *   - `Disabled`: `opacity-50`
 * - `Slider Vertical` (`1953:14500`): `w-2xs` (4px) 수직 트랙, `Type=Default | Range`, `State=Active | Disabled`
 */

export interface SliderProps
  extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    "defaultValue" | "onChange"
  > {
  /** 단일 값 (제어) */
  value?: number;
  /** 단일 초기 값 (비제어) */
  defaultValue?: number;
  /** 단일 값 변경 핸들러 */
  onValueChange?: (value: number) => void;
  /** 범위 값 [min, max] (제어) — 지정 시 듀얼 썸 Range 모드 활성화 */
  range?: [number, number];
  /** 범위 초기 값 [min, max] (비제어) — 지정 시 듀얼 썸 Range 모드 활성화 */
  defaultRange?: [number, number];
  /** 범위 값 변경 핸들러 */
  onRangeChange?: (range: [number, number]) => void;
  /** 방향 (Figma `Slider Horizontal` / `Slider Vertical`) */
  orientation?: "horizontal" | "vertical";
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  /** 라벨 행 표시 여부 (기본 true, vertical 모드에서는 기본 false) */
  showLabelRow?: boolean;
  /** true 면 라벨 행이 바 위, false 면 아래 (기본 true) */
  labelTop?: boolean;
  /** 좌측 라벨 */
  label?: React.ReactNode;
  /** 우측 값 라벨 (미지정 시 단일 `{pct}%`, 범위 `{low} - {high}`) */
  valueLabel?:
    | React.ReactNode
    | ((value: number | [number, number]) => React.ReactNode);
  /** 정적 미리보기용 썸 포커스 강제 표시 */
  focused?: boolean;
  /** 숨겨진 input / aria label */
  name?: string;
}

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function snap(v: number, min: number, max: number, step: number) {
  const stepped = Math.round((v - min) / step) * step + min;
  const decimals = String(step).includes(".")
    ? String(step).split(".")[1].length
    : 0;
  return clamp(Number(stepped.toFixed(decimals)), min, max);
}

const Slider = React.forwardRef<HTMLDivElement, SliderProps>(
  (
    {
      className,
      value,
      defaultValue = 50,
      onValueChange,
      range,
      defaultRange,
      onRangeChange,
      orientation = "horizontal",
      min = 0,
      max = 100,
      step = 1,
      disabled = false,
      showLabelRow,
      labelTop = true,
      label = "Label",
      valueLabel,
      focused = false,
      name,
      "aria-label": ariaLabel,
      ...props
    },
    ref
  ) => {
    const isRange = range !== undefined || defaultRange !== undefined;
    const isVertical = orientation === "vertical";
    const shouldShowLabelRow = showLabelRow ?? !isVertical;

    const [internalSingle, setInternalSingle] = React.useState(defaultValue);
    const [internalRange, setInternalRange] = React.useState<[number, number]>(
      defaultRange ?? [35, 65]
    );
    const [activeThumb, setActiveThumb] = React.useState<0 | 1 | null>(null);
    const trackRef = React.useRef<HTMLDivElement>(null);

    const currentSingle = value !== undefined ? value : internalSingle;
    const currentRange: [number, number] =
      range !== undefined ? range : internalRange;

    const toPct = (v: number) =>
      max === min ? 0 : ((clamp(v, min, max) - min) / (max - min)) * 100;

    const commitSingle = React.useCallback(
      (next: number) => {
        const snapped = snap(next, min, max, step);
        if (value === undefined) setInternalSingle(snapped);
        onValueChange?.(snapped);
      },
      [min, max, step, value, onValueChange]
    );

    const commitRange = React.useCallback(
      (idx: 0 | 1, next: number) => {
        const snapped = snap(next, min, max, step);
        const nextTuple: [number, number] =
          idx === 0
            ? [Math.min(snapped, currentRange[1]), currentRange[1]]
            : [currentRange[0], Math.max(snapped, currentRange[0])];
        if (range === undefined) setInternalRange(nextTuple);
        onRangeChange?.(nextTuple);
      },
      [min, max, step, currentRange, range, onRangeChange]
    );

    const valueFromClientPos = React.useCallback(
      (clientX: number, clientY: number) => {
        const rect = trackRef.current?.getBoundingClientRect();
        if (!rect) return min;
        const ratio = isVertical
          ? 1 - (clientY - rect.top) / rect.height
          : (clientX - rect.left) / rect.width;
        return min + clamp(ratio, 0, 1) * (max - min);
      },
      [isVertical, min, max]
    );

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      if (disabled) return;
      e.preventDefault();
      const targetVal = valueFromClientPos(e.clientX, e.clientY);

      let thumbIdx: 0 | 1 = 0;
      if (isRange) {
        const dist0 = Math.abs(targetVal - currentRange[0]);
        const dist1 = Math.abs(targetVal - currentRange[1]);
        thumbIdx = dist0 <= dist1 ? 0 : 1;
        commitRange(thumbIdx, targetVal);
      } else {
        commitSingle(targetVal);
      }

      setActiveThumb(thumbIdx);
      e.currentTarget.setPointerCapture(e.pointerId);
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (disabled || activeThumb === null) return;
      const targetVal = valueFromClientPos(e.clientX, e.clientY);
      if (isRange) {
        commitRange(activeThumb, targetVal);
      } else {
        commitSingle(targetVal);
      }
    };

    const handlePointerUp = () => {
      setActiveThumb(null);
    };

    const handleThumbKeyDown =
      (idx: 0 | 1) => (e: React.KeyboardEvent<HTMLSpanElement>) => {
        if (disabled) return;
        const cur = isRange ? currentRange[idx] : currentSingle;
        const bigStep = step * 10;
        let next: number | null = null;
        if (e.key === "ArrowRight" || e.key === "ArrowUp") next = cur + step;
        else if (e.key === "ArrowLeft" || e.key === "ArrowDown")
          next = cur - step;
        else if (e.key === "PageUp") next = cur + bigStep;
        else if (e.key === "PageDown") next = cur - bigStep;
        else if (e.key === "Home") next = min;
        else if (e.key === "End") next = max;

        if (next !== null) {
          e.preventDefault();
          if (isRange) commitRange(idx, next);
          else commitSingle(next);
        }
      };

    const startPct = isRange ? toPct(currentRange[0]) : 0;
    const endPct = isRange ? toPct(currentRange[1]) : toPct(currentSingle);

    const secondary =
      typeof valueLabel === "function"
        ? valueLabel(isRange ? currentRange : currentSingle)
        : valueLabel !== undefined
        ? valueLabel
        : isRange
        ? `${currentRange[0]} - ${currentRange[1]}`
        : `${Math.round(endPct)}%`;

    const labelRow = shouldShowLabelRow ? (
      <div className="flex h-lg items-center justify-between gap-xs">
        <span className="text-sm font-medium leading-5 text-foreground">
          {label}
        </span>
        <span className="text-sm font-normal leading-5 text-muted-foreground">
          {secondary}
        </span>
      </div>
    ) : null;

    const thumbCls = cn(
      "absolute size-sm rounded-radius-full border border-ring bg-background transition-shadow duration-150 outline-none",
      "hover:border-foreground/40 focus-visible:border-foreground/40 focus-visible:ring-2 focus-visible:ring-ring",
      focused && "border-foreground/40 ring-2 ring-ring",
      disabled ? "cursor-not-allowed" : "cursor-grab active:cursor-grabbing"
    );

    return (
      <div
        ref={ref}
        data-slot="slider"
        data-orientation={orientation}
        data-disabled={disabled ? "true" : undefined}
        data-node-id={isVertical ? "1953:14500" : "1953:14453"}
        className={cn(
          "flex select-none",
          isVertical ? "h-[240px] w-fit flex-col items-center" : "w-full flex-col gap-xs",
          disabled && "cursor-not-allowed opacity-50",
          className
        )}
        {...props}
      >
        {labelTop && labelRow}

        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={cn(
            "relative flex touch-none items-center justify-center",
            isVertical ? "h-full w-md" : "h-md w-full",
            disabled ? "cursor-not-allowed" : "cursor-pointer"
          )}
        >
          {/* Overall 트랙 (4px) */}
          <div
            data-slot="slider-track"
            className={cn(
              "relative overflow-hidden rounded-radius-full bg-muted",
              isVertical ? "h-full w-2xs" : "h-2xs w-full"
            )}
          >
            {/* Value 채움 (Primary #3b82f6) */}
            <div
              data-slot="slider-range"
              className="absolute rounded-radius-full bg-primary"
              style={
                isVertical
                  ? {
                      left: 0,
                      right: 0,
                      bottom: `${startPct}%`,
                      height: `${Math.max(0, endPct - startPct)}%`,
                    }
                  : {
                      top: 0,
                      bottom: 0,
                      left: `${startPct}%`,
                      width: `${Math.max(0, endPct - startPct)}%`,
                    }
              }
            />
          </div>

          {/* 썸 (.Marker 12×12) */}
          {(isRange ? ([0, 1] as const) : ([0] as const)).map((idx) => {
            const thumbVal = isRange ? currentRange[idx] : currentSingle;
            const thumbPct = isRange
              ? idx === 0
                ? startPct
                : endPct
              : endPct;
            return (
              <span
                key={idx}
                role="slider"
                tabIndex={disabled ? -1 : 0}
                aria-label={
                  ariaLabel ??
                  (typeof label === "string"
                    ? isRange
                      ? `${label} ${idx === 0 ? "최소" : "최대"}`
                      : label
                    : "Slider")
                }
                aria-orientation={orientation}
                aria-valuemin={isRange && idx === 1 ? currentRange[0] : min}
                aria-valuemax={isRange && idx === 0 ? currentRange[1] : max}
                aria-valuenow={thumbVal}
                aria-disabled={disabled || undefined}
                data-slot="slider-thumb"
                data-node-id="1953:14539"
                onKeyDown={handleThumbKeyDown(idx)}
                className={thumbCls}
                style={
                  isVertical
                    ? {
                        left: "50%",
                        bottom: `${thumbPct}%`,
                        transform: "translate(-50%, 50%)",
                      }
                    : {
                        top: "50%",
                        left: `${thumbPct}%`,
                        transform: "translate(-50%, -50%)",
                      }
                }
              />
            );
          })}
        </div>

        {!labelTop && labelRow}

        {name && (
          <input
            type="hidden"
            name={name}
            value={isRange ? currentRange.join(",") : String(currentSingle)}
          />
        )}
      </div>
    );
  }
);
Slider.displayName = "Slider";

export { Slider };
