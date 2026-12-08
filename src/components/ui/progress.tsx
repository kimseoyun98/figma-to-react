import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * Progress — P.V UI Kit Progress 컴포넌트 (Page `1953:9023`, Node `1953:17809`).
 * 작업의 진행률을 표시하는 진행 막대.
 *
 * Figma 스펙 (`1953:17809`):
 * - 레이아웃: `flex items-center gap-md` (16px 간격)
 * - Track (`Overall` `1953:17812`): `h-2xs` (4px), `rounded-radius-full`, `bg-muted` (#f5f5f5)
 * - Indicator (`Progress` `1953:17817`): `h-full`, `rounded-radius-full`, `bg-primary` (#3b82f6)
 * - Percentage (`Show %: On` `1953:17813`): 우측 인라인 `text-xs font-medium leading-4 text-muted-foreground tabular-nums` (12/16px w500 #737373)
 * - 선택적 상단 라벨 행(`label` 전달 시)도 하위 호환 지원.
 *
 * ### 상태 진리표 (Show % Truth Table)
 * | showPercentage | label     | 렌더 구조                                       |
 * |----------------|-----------|-------------------------------------------------|
 * | `false`        | undefined | 4px 진행 막대 단독                              |
 * | `true`         | undefined | `[4px 진행 막대] ←16px→ [N%]` 가로 인라인 행     |
 * | any            | string    | 상단 라벨 행 + 하단 진행 막대(옵션 인라인 %)    |
 */
export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 진행률 (min~max 범위). 기본 50 */
  value?: number;
  /** 범위 최소 (기본 0) */
  min?: number;
  /** 범위 최대 (기본 100) */
  max?: number;
  /** Figma `Show %` — 막대 우측에 인라인 퍼센트 표시 (기본 false) */
  showPercentage?: boolean;
  /** 좌측 상단 라벨 텍스트 (지정 시 상단 라벨 행 표시) */
  label?: string;
  /** 커스텀 수치 텍스트(예: "50%"). 미지정 시 진행 비율을 `%` 로 자동 표기 */
  valueLabel?: string;
  /** 상단 라벨 행 표시 여부 (기본값: `label` 전달 시 true) */
  showLabelRow?: boolean;
  /** 상단 라벨 행 우측 보조 라벨 표시 여부 (기본 true) */
  showSecondaryLabel?: boolean;
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  (
    {
      className,
      value = 50,
      min = 0,
      max = 100,
      showPercentage = false,
      label,
      valueLabel,
      showLabelRow,
      showSecondaryLabel = true,
      ...props
    },
    ref
  ) => {
    const span = max - min || 1;
    const pct = Math.min(100, Math.max(0, ((value - min) / span) * 100));
    const formattedPct = valueLabel ?? `${Math.round(pct)}%`;
    const renderLabelRow = showLabelRow ?? Boolean(label);

    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-label={label ?? `진행률 ${formattedPct}`}
        data-slot="progress"
        data-node-id="1953:17809"
        className={cn("flex w-full flex-col gap-xs", className)}
        {...props}
      >
        {renderLabelRow ? (
          <div className="flex items-center justify-between">
            {label != null ? (
              <span className="text-sm font-medium leading-5 text-foreground">
                {label}
              </span>
            ) : null}
            {showSecondaryLabel ? (
              <span className="text-xs font-medium leading-4 text-muted-foreground tabular-nums">
                {formattedPct}
              </span>
            ) : null}
          </div>
        ) : null}

        <div className="flex w-full items-center gap-md">
          <div
            data-slot="progress-track"
            data-node-id="1953:17811"
            className="relative h-2xs w-full flex-1 overflow-hidden rounded-radius-full bg-muted"
          >
            <div
              data-slot="progress-indicator"
              className="h-full rounded-radius-full bg-primary transition-[width] duration-300 ease-[cubic-bezier(0.2,0,0,1)]"
              style={{ width: `${pct}%` }}
            />
          </div>

          {showPercentage ? (
            <span
              data-slot="progress-percentage"
              className="shrink-0 text-xs font-medium leading-4 text-muted-foreground tabular-nums"
            >
              {formattedPct}
            </span>
          ) : null}
        </div>
      </div>
    );
  }
);
Progress.displayName = "Progress";

export { Progress };
