import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * Chart — P.V UI Kit Chart 컴포넌트 세트 (Page `1999:12481`).
 *
 * Figma 프레임 / 스펙 진리표:
 * | Figma Frame / Component | Node ID | 핵심 스펙 |
 * | --- | --- | --- |
 * | `Charts (Theme colors)` | `1999:12540` | `--chart-1`(#93c5fd) ~ `--chart-5`(#1e40af) 5단계 블루, X축 `12/16` (`text-xs`), Bar `rx=6` |
 * | `Chart Tooltips` (6종 + Custom) | `1999:12689` | `px-sm py-xs` (12/8px), `rounded-radius` (10px), `border-border`, `bg-popover`, `shadow-overlay`, Dot `10×10 r=2`, Value `12/16 w500 font-mono` |
 * | `Charts building blocks` / `.Legend` | `1999:12785` / `1999:13022` | Legend `gap-md` (16px), Item `gap-2xs` (4px), Dot `8×8 rounded-radius-full`, Label `12/16 text-foreground` |
 * | `Examples` (Line / Area / Bar) | `1999:13340` | Card `rounded-radius-xl` (14px), `border-border`, Header `px-md py-sm border-b`, Body `p-xl`, Curve `smooth/linear/step`, Bar `grouped/stacked` |
 * | `Charts - Pie Charts` | `1999:13457` | Center value `text-h2` (26/26 w500 ls=-1px) + `gap-3xs` + `text-xs`, Footer `14/20` (`text-sm`) |
 * | `Charts - Radial Charts` | `1999:13634` | Single Shape / Multi Ring / Grid / Stacked 180°, Center value `text-h2` |
 */

export const PV_CHART_COLORS = [
  "rgb(var(--chart-1))", // #93c5fd (Blue 300)
  "rgb(var(--chart-2))", // #3b82f6 (Blue 500)
  "rgb(var(--chart-3))", // #2563eb (Blue 600)
  "rgb(var(--chart-4))", // #1d4ed8 (Blue 700)
  "rgb(var(--chart-5))", // #1e40af (Blue 800)
] as const;

export interface ChartSeriesConfig {
  key: string;
  label: string;
  color?: string;
  unit?: string;
  icon?: React.ReactNode;
}

function getSeriesColor(series: ChartSeriesConfig, index: number): string {
  return series.color ?? PV_CHART_COLORS[index % PV_CHART_COLORS.length];
}

// ================= ChartTooltip (Figma Node 1999:12689) =================
export type ChartTooltipIndicator = "dot" | "line" | "none";

export interface ChartTooltipRow {
  label: string;
  value: string | number;
  unit?: string;
  color?: string;
  icon?: React.ReactNode;
}

export interface ChartTooltipProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 상단 라벨 (미지정 시 No Label 변형) */
  label?: React.ReactNode;
  rows: ChartTooltipRow[];
  /** 인디케이터 형태: `dot`(10×10 r=2 사각 도트), `line`(2×12 세로 라인 바), `none` */
  indicator?: ChartTooltipIndicator;
  /** 행 라벨 색상 톤 (`default`: `text-foreground`, `muted`: `text-muted-foreground`) */
  labelTone?: "default" | "muted";
  /** Advanced / Custom 변형: 하단 구분선 아래 합계/메타 행 */
  footer?: {
    label: React.ReactNode;
    value: string | number;
    unit?: string;
    color?: string;
    icon?: React.ReactNode;
  };
}

export const ChartTooltip = React.forwardRef<HTMLDivElement, ChartTooltipProps>(
  (
    { label, rows, indicator = "dot", labelTone = "muted", footer, className, ...props },
    ref
  ) => (
    <div
      ref={ref}
      data-node-id="1999:12689"
      className={cn(
        "min-w-[136px] rounded-radius border border-border bg-popover px-sm py-xs text-xs text-popover-foreground shadow-overlay",
        className
      )}
      {...props}
    >
      {label !== undefined && label !== null && (
        <div
          className={cn(
            "text-xs font-semibold text-foreground",
            indicator === "line" ? "mb-2xs" : "mb-xs"
          )}
        >
          {label}
        </div>
      )}
      <div className="flex flex-col gap-2xs">
        {rows.map((row, idx) => (
          <div key={idx} className="flex items-center justify-between gap-md">
            <span
              className={cn(
                "flex items-center",
                indicator === "line" ? "gap-2xs" : "gap-xs",
                labelTone === "default" ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {row.icon ? (
                <span className="inline-flex size-sm shrink-0 items-center justify-center text-muted-foreground">
                  {row.icon}
                </span>
              ) : indicator === "dot" && row.color ? (
                <span
                  className="size-2.5 shrink-0 rounded-sm"
                  style={{ backgroundColor: row.color }}
                />
              ) : indicator === "line" && row.color ? (
                <span
                  className="h-3 w-3xs shrink-0 rounded-radius-full"
                  style={{ backgroundColor: row.color }}
                />
              ) : null}
              <span>{row.label}</span>
            </span>
            <span className="font-mono text-xs font-medium tabular-nums text-foreground">
              {row.value}
              {row.unit && (
                <span className="ml-0.5 font-sans text-xs font-normal text-muted-foreground">
                  {row.unit}
                </span>
              )}
            </span>
          </div>
        ))}
      </div>
      {footer && (
        <div className="mt-xs flex items-center justify-between gap-md border-t border-border pt-xs">
          <span className="flex items-center gap-2xs text-muted-foreground">
            {footer.icon ? (
              <span className="inline-flex size-sm shrink-0 items-center justify-center text-muted-foreground">
                {footer.icon}
              </span>
            ) : footer.color ? (
              <span
                className="size-2.5 shrink-0 rounded-sm"
                style={{ backgroundColor: footer.color }}
              />
            ) : null}
            <span>{footer.label}</span>
          </span>
          <span className="font-mono text-xs font-medium tabular-nums text-foreground">
            {footer.value}
            {footer.unit && (
              <span className="ml-0.5 font-sans text-xs font-normal text-muted-foreground">
                {footer.unit}
              </span>
            )}
          </span>
        </div>
      )}
    </div>
  )
);
ChartTooltip.displayName = "ChartTooltip";

// ================= Motion & Dynamic Floating Tooltip Helpers =================
interface ChartPointer {
  x: number;
  y: number;
  width: number;
  height: number;
}

function useChartPointer() {
  const [pointer, setPointer] = React.useState<ChartPointer | null>(null);

  const onMouseMove = React.useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPointer({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      width: rect.width,
      height: rect.height,
    });
  }, []);

  const onMouseLeave = React.useCallback(() => {
    setPointer(null);
  }, []);

  return { pointer, onMouseMove, onMouseLeave };
}

function useInViewReveal(animated: boolean) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = React.useState(!animated);

  React.useEffect(() => {
    if (!animated) {
      setRevealed(true);
      return;
    }
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      setRevealed(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setRevealed(true);
      return;
    }

    let raf1 = 0;
    let raf2 = 0;
    const triggerReveal = () => {
      raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => setRevealed(true));
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          triggerReveal();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [animated]);

  return { ref, revealed };
}

interface FloatingChartTooltipProps extends ChartTooltipProps {
  /** 차트 컨테이너 기준 마우스 포인터 위치 */
  pointer?: ChartPointer | null;
  /** 데이터 컬럼/포인트 기준 X 비율 (0~100, 지정 시 X 위치를 포인트에 스냅) */
  anchorXPct?: number;
  /** 데이터 포인트 기준 Y 비율 (0~100, pointer가 없을 때 폴백) */
  anchorYPct?: number;
}

function FloatingChartTooltip({
  pointer,
  anchorXPct,
  anchorYPct = 18,
  className,
  style,
  ...props
}: FloatingChartTooltipProps) {
  const useAnchorX = anchorXPct !== undefined;
  const xRatio = useAnchorX
    ? anchorXPct / 100
    : pointer && pointer.width > 0
      ? pointer.x / pointer.width
      : 0.5;
  const flipLeft = xRatio > 0.54;

  const yRatio =
    pointer && pointer.height > 0 ? pointer.y / pointer.height : anchorYPct / 100;
  const flipUp = yRatio > 0.72;

  const leftVal = useAnchorX
    ? `${anchorXPct.toFixed(2)}%`
    : pointer
      ? `${Math.round(pointer.x)}px`
      : "50%";

  const topVal = pointer
    ? `${Math.max(8, Math.min(Math.round(pointer.y), Math.max(24, pointer.height - 16)))}px`
    : `${Math.max(6, Math.min(anchorYPct, 78)).toFixed(1)}%`;

  const tx = flipLeft ? "calc(-100% - 14px)" : "14px";
  const ty = flipUp ? "calc(-100% - 10px)" : "-10px";

  return (
    <ChartTooltip
      {...props}
      style={{
        left: leftVal,
        top: topVal,
        transform: `translate(${tx}, ${ty})`,
        ...style,
      }}
      className={cn(
        "pointer-events-none absolute z-20 will-change-transform transition-[left,top,transform] duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
        className
      )}
    />
  );
}

// ================= ChartContainer =================
export interface ChartContainerProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  /** `default`: 일반 카드 패딩 / `bordered`: Figma Examples 상단 구분선 헤더 바 */
  headerVariant?: "default" | "bordered";
  series?: ChartSeriesConfig[];
  headerAction?: React.ReactNode;
  /** Figma Examples 스타일의 하단 요약/트렌드 푸터 */
  footerTitle?: React.ReactNode;
  footerDescription?: React.ReactNode;
}

export const ChartContainer = React.forwardRef<HTMLDivElement, ChartContainerProps>(
  (
    {
      title,
      description,
      icon,
      headerVariant = "default",
      series,
      headerAction,
      footerTitle,
      footerDescription,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const isBordered = headerVariant === "bordered";

    return (
      <div
        ref={ref}
        data-node-id="1999:12540"
        className={cn(
          "flex w-full flex-col overflow-hidden rounded-radius-xl border border-border bg-card text-card-foreground",
          !isBordered && "gap-md p-lg",
          className
        )}
        {...props}
      >
        {(title || description || headerAction) &&
          (isBordered ? (
            <div className="flex items-center justify-between gap-sm border-b border-border px-md py-sm">
              <div className="flex items-center gap-xs text-xs text-muted-foreground">
                {icon && <span className="inline-flex size-sm shrink-0 items-center justify-center">{icon}</span>}
                {title && <span className="font-normal">{title}</span>}
              </div>
              {headerAction}
            </div>
          ) : (
            <div className="flex items-start justify-between gap-sm">
              <div className="flex flex-col gap-3xs">
                {title && (
                  <h3 className="flex items-center gap-xs text-base font-semibold text-card-foreground">
                    {icon && <span className="inline-flex size-md shrink-0 items-center justify-center text-muted-foreground">{icon}</span>}
                    <span>{title}</span>
                  </h3>
                )}
                {description && (
                  <p className="text-sm text-muted-foreground">{description}</p>
                )}
              </div>
              {headerAction}
            </div>
          ))}

        <div className={cn("flex w-full flex-col", isBordered ? "gap-xl p-xl" : "gap-md")}>
          <div className="w-full">{children}</div>

          {series && series.length > 0 && <ChartLegend series={series} />}

          {(footerTitle || footerDescription) && (
            <div className="flex flex-col items-center gap-xs text-center">
              {footerTitle && (
                <div className="flex items-center gap-xs text-sm font-medium text-foreground">
                  {footerTitle}
                </div>
              )}
              {footerDescription && (
                <div className="text-sm text-muted-foreground">{footerDescription}</div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }
);
ChartContainer.displayName = "ChartContainer";

// ================= ChartLegend (Figma Node 1999:13022) =================
export function ChartLegend({
  series,
  className,
}: {
  series: ChartSeriesConfig[];
  className?: string;
}) {
  return (
    <div
      data-node-id="1999:13022"
      className={cn(
        "flex flex-wrap items-center justify-center gap-md",
        className
      )}
    >
      {series.map((s, idx) => (
        <div
          key={s.key}
          className="flex items-center gap-2xs text-xs text-foreground"
        >
          <span
            className="size-xs shrink-0 rounded-radius-full"
            style={{ backgroundColor: getSeriesColor(s, idx) }}
          />
          <span>{s.label}</span>
        </div>
      ))}
    </div>
  );
}

// ================= Curve Path Helpers =================
export type ChartCurveType = "smooth" | "linear" | "step";

function buildLinePath(
  pts: { x: number; y: number }[],
  curve: ChartCurveType = "smooth"
): string {
  if (pts.length === 0) return "";
  if (pts.length === 1) return `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;

  const d: string[] = [`M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`];

  if (curve === "linear") {
    for (let i = 1; i < pts.length; i++) {
      d.push(`L ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)}`);
    }
    return d.join(" ");
  }

  if (curve === "step") {
    for (let i = 1; i < pts.length; i++) {
      d.push(`H ${pts[i].x.toFixed(1)} V ${pts[i].y.toFixed(1)}`);
    }
    return d.join(" ");
  }

  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d.push(
      `C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`
    );
  }
  return d.join(" ");
}

/** 누적 영역(Stacked Area)의 하단 경계를 역방향으로 닫기 위한 경로 생성기 */
function buildReverseBoundarySegment(
  pts: { x: number; y: number }[],
  curve: ChartCurveType = "smooth"
): string {
  if (pts.length === 0) return "";
  const rev = [...pts].reverse();
  if (rev.length === 1) return `L ${rev[0].x.toFixed(1)} ${rev[0].y.toFixed(1)}`;

  if (curve === "step") {
    const segs: string[] = [`L ${rev[0].x.toFixed(1)} ${rev[0].y.toFixed(1)}`];
    for (let i = 1; i < rev.length; i++) {
      segs.push(`V ${rev[i].y.toFixed(1)} H ${rev[i].x.toFixed(1)}`);
    }
    return segs.join(" ");
  }

  const path = buildLinePath(rev, curve);
  return path.replace(/^M\s+/, "L ");
}

// ================= LineChart (Figma .Line Chart & Area Chart) =================
export interface LineChartProps {
  data: Record<string, string | number>[];
  xKey: string;
  series: ChartSeriesConfig[];
  height?: number;
  /** 면적 채우기(Area Chart) 여부 */
  area?: boolean;
  /** 누적 영역(Area Chart - Stacked) 여부 (`area`와 함께 사용) */
  stacked?: boolean;
  /** 100% 비율 누적 영역(Area Chart - Stacked Expanded) 여부 */
  expanded?: boolean;
  /** 면적 채우기에 세로 그라데이션 적용 여부 (기본: `true`, `false`면 단색 반투명) */
  gradient?: boolean;
  /** 선형 보간 방식: `smooth`(곡선) · `linear`(직선) · `step`(계단형) */
  curve?: ChartCurveType;
  /** 가로 그리드선 표시 여부 (기본: `true`) */
  showGrid?: boolean;
  /** X축 라벨 표시 여부 (기본: `true`) */
  showXAxis?: boolean;
  /** Y축 눈금 표시 여부 (기본: `false`) */
  showYAxis?: boolean;
  /** 데이터 포인트 원형 마커 상시 표시 여부 (Figma 기본: `false`, 호버 시 노출) */
  showDots?: boolean;
  /** 데이터 포인트별 개별 색상 배열 (`Line Chart - Dots Colors`) */
  dotColors?: string[];
  /** 포인트 상단 수치 라벨 표시 여부 (`Line Chart - Label`) */
  showLabels?: boolean;
  /** X축 라벨 표시 간격 (데이터가 많을 때 자동 간격 계산) */
  xTickInterval?: number;
  /** SVG 내부 좌표계 너비 (기본: `520`, 풀폭 대시보드 카드는 `960` 권장) */
  viewBoxWidth?: number;
  /** 마운트·데이터 전환 시 모션 활성화 여부 (기본: `true`) */
  animated?: boolean;
  /** 툴팁 인디케이터 형태 */
  tooltipIndicator?: ChartTooltipIndicator;
  valueFormatter?: (value: number) => string;
  className?: string;
}

export function LineChart({
  data,
  xKey,
  series,
  height = 200,
  area = false,
  stacked = false,
  expanded = false,
  gradient = true,
  curve = "smooth",
  showGrid = true,
  showXAxis = true,
  showYAxis = false,
  showDots = false,
  dotColors,
  showLabels = false,
  xTickInterval,
  viewBoxWidth = 520,
  animated = true,
  tooltipIndicator = "dot",
  valueFormatter = (v) => v.toLocaleString("ko-KR"),
  className,
}: LineChartProps) {
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);
  const { pointer, onMouseMove, onMouseLeave } = useChartPointer();
  const { ref: containerRef, revealed } = useInViewReveal(animated);
  const uid = React.useId();
  const isStacked = stacked || expanded;

  const { maxVal, seriesBounds } = React.useMemo(() => {
    if (!isStacked) {
      let max = 0;
      const bounds = series.map((s) =>
        data.map((row) => {
          const val = Number(row[s.key] ?? 0);
          if (val > max) max = val;
          return { low: 0, high: val };
        })
      );
      return {
        maxVal: max === 0 ? 100 : Math.ceil(max * 1.15),
        seriesBounds: bounds,
      };
    }

    let max = 0;
    const running = data.map(() => 0);
    const rowTotals = data.map((row) =>
      series.reduce((sum, s) => sum + Math.max(0, Number(row[s.key] ?? 0)), 0) || 1
    );

    const bounds = series.map((s) =>
      data.map((row, idx) => {
        const raw = Math.max(0, Number(row[s.key] ?? 0));
        const val = expanded ? (raw / rowTotals[idx]) * 100 : raw;
        const low = running[idx];
        const high = low + val;
        running[idx] = high;
        if (high > max) max = high;
        return { low, high };
      })
    );

    return {
      maxVal: expanded ? 100 : max === 0 ? 100 : Math.ceil(max * 1.15),
      seriesBounds: bounds,
    };
  }, [data, series, isStacked, expanded]);

  const chartW = viewBoxWidth;
  const chartH = height;
  const padL = showYAxis ? 40 : 16;
  const padR = 16;
  const padT = showLabels ? 24 : 16;
  const padB = showXAxis ? 28 : 12;
  const innerW = chartW - padL - padR;
  const innerH = chartH - padT - padB;
  const stepX = innerW / Math.max(1, data.length - 1);
  const gridLines = [0, 0.25, 0.5, 0.75, 1];
  const tickStep =
    xTickInterval ?? (data.length > 12 ? Math.max(1, Math.ceil(data.length / 7)) : 1);
  const animKey = `${data.length}-${series.map((s) => s.key).join(",")}-${curve}-${stacked}-${expanded}`;

  const getPoint = (idx: number, val: number) => ({
    x: padL + idx * stepX,
    y: padT + innerH - (val / maxVal) * innerH,
  });

  return (
    <div
      ref={containerRef}
      className={cn("relative w-full", className)}
      data-node-id="1999:12545"
      onMouseMove={onMouseMove}
      onMouseLeave={() => {
        onMouseLeave();
        setHoveredIdx(null);
      }}
    >
      <svg
        viewBox={`0 0 ${chartW} ${chartH}`}
        className="w-full overflow-visible"
        role="img"
        aria-label={area ? "영역 차트" : "선형 차트"}
      >
        <defs>
          {series.map((s, sIdx) => {
            const color = getSeriesColor(s, sIdx);
            return (
              <linearGradient
                key={s.key}
                id={`pv-area-${uid}-${s.key}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor={color} stopOpacity={isStacked ? 0.52 : 0.32} />
                <stop offset="100%" stopColor={color} stopOpacity={0.04} />
              </linearGradient>
            );
          })}
          {area && (
            <mask
              id={`pv-area-mask-${uid}`}
              maskUnits="userSpaceOnUse"
              x={0}
              y={0}
              width={chartW}
              height={chartH}
            >
              <line
                key={animKey}
                x1={padL - 8}
                y1={chartH / 2}
                x2={chartW - padR + 8}
                y2={chartH / 2}
                stroke="white"
                strokeWidth={chartH + 24}
                pathLength={100}
                strokeDasharray="101"
                strokeDashoffset={revealed ? 0 : 101}
                className={animated && revealed ? "animate-chart-draw" : undefined}
              />
            </mask>
          )}
        </defs>

        {/* 가로 실선 그리드 (+ 옵션 Y축 눈금) */}
        {(showGrid || showYAxis) &&
          gridLines.map((ratio) => {
            const y = padT + innerH * (1 - ratio);
            const tickVal = Math.round(maxVal * ratio);
            return (
              <g key={ratio}>
                {showGrid && (
                  <line
                    x1={padL}
                    y1={y}
                    x2={chartW - padR}
                    y2={y}
                    stroke="currentColor"
                    className="text-border"
                    strokeWidth={1}
                    opacity={0.7}
                  />
                )}
                {showYAxis && (
                  <text
                    x={padL - 8}
                    y={y + 4}
                    textAnchor="end"
                    className="fill-muted-foreground text-xs"
                  >
                    {expanded ? `${tickVal}%` : tickVal}
                  </text>
                )}
              </g>
            );
          })}

        {/* 시리즈 곡선 / 직선 / 계단 (좌→우 stroke-dashoffset 드로잉 + 면적 동기화 스위프) */}
        {series.map((s, sIdx) => {
          const color = getSeriesColor(s, sIdx);
          const bounds = seriesBounds[sIdx];
          if (!bounds || bounds.length === 0) return null;
          const pts = bounds.map((b, idx) => getPoint(idx, b.high));
          const lowPts = bounds.map((b, idx) => getPoint(idx, b.low));
          const curvePath = buildLinePath(pts, curve);
          const areaPath = isStacked
            ? `${curvePath} ${buildReverseBoundarySegment(lowPts, curve)} Z`
            : `${curvePath} L ${pts[pts.length - 1].x.toFixed(1)} ${(padT + innerH).toFixed(1)} L ${pts[0].x.toFixed(1)} ${(padT + innerH).toFixed(1)} Z`;

          return (
            <g key={s.key}>
              {area && (
                <path
                  d={areaPath}
                  fill={gradient ? `url(#pv-area-${uid}-${s.key})` : color}
                  fillOpacity={gradient ? 1 : 0.38}
                  mask={animated ? `url(#pv-area-mask-${uid})` : undefined}
                />
              )}
              <path
                key={`${s.key}-${animKey}`}
                d={curvePath}
                fill="none"
                stroke={color}
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={100}
                strokeDasharray="101"
                strokeDashoffset={revealed ? 0 : 101}
                className={animated && revealed ? "animate-chart-draw" : undefined}
                style={
                  animated && revealed && !area && sIdx > 0
                    ? { animationDelay: `${sIdx * 120}ms` }
                    : undefined
                }
              />
              {pts.map((p, i) => {
                const visible = showDots || hoveredIdx === i;
                const dotFill = dotColors ? dotColors[i % dotColors.length] : color;
                const rawVal = Number(data[i]?.[s.key] ?? 0);
                const pointDelay = Math.min(280 + i * 45, 760);
                return (
                  <g key={i}>
                    {visible && (
                      <circle
                        key={`dot-${animKey}-${i}`}
                        cx={p.x}
                        cy={p.y}
                        r={hoveredIdx === i ? 4.5 : dotColors ? 4 : 3}
                        fill={dotFill}
                        stroke="rgb(var(--card))"
                        strokeWidth={2}
                        className={cn(
                          "transition-all duration-150",
                          animated && revealed && hoveredIdx !== i && "animate-chart-fade"
                        )}
                        style={
                          hoveredIdx === i
                            ? undefined
                            : !revealed
                              ? { opacity: 0 }
                              : animated
                                ? { animationDelay: `${pointDelay}ms` }
                                : undefined
                        }
                      />
                    )}
                    {showLabels && (
                      <text
                        key={`lbl-${animKey}-${i}`}
                        x={p.x}
                        y={p.y - 8}
                        textAnchor="middle"
                        className={cn(
                          "fill-foreground font-mono text-[10px] font-medium tabular-nums",
                          animated && revealed && "animate-chart-fade"
                        )}
                        style={
                          !revealed
                            ? { opacity: 0 }
                            : animated
                              ? { animationDelay: `${pointDelay + 80}ms` }
                              : undefined
                        }
                      >
                        {valueFormatter(rawVal)}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* 부드럽게 이동하는 호버 크로스헤어 */}
        {hoveredIdx !== null && data[hoveredIdx] && (
          <line
            x1={0}
            y1={padT}
            x2={0}
            y2={padT + innerH}
            stroke="currentColor"
            className="pointer-events-none text-border transition-transform duration-150 ease-[cubic-bezier(0.2,0,0,1)]"
            strokeWidth={1}
            style={{ transform: `translateX(${(padL + hoveredIdx * stepX).toFixed(2)}px)` }}
          />
        )}

        {/* 투명 히트영역 & X축 눈금 */}
        {data.map((row, idx) => {
          const x = padL + idx * stepX;
          const hitW = Math.max(12, stepX);
          const showTick =
            showXAxis && (idx % tickStep === 0 || (tickStep > 1 && idx === data.length - 1));
          return (
            <g
              key={idx}
              onMouseEnter={() => setHoveredIdx(idx)}
              className="cursor-pointer"
            >
              <rect
                x={x - hitW / 2}
                y={padT}
                width={hitW}
                height={innerH}
                fill="transparent"
              />
              {showTick && (
                <text
                  x={x}
                  y={chartH - 6}
                  textAnchor="middle"
                  className="fill-muted-foreground text-xs"
                >
                  {String(row[xKey])}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {hoveredIdx !== null && data[hoveredIdx] && (
        <FloatingChartTooltip
          pointer={pointer}
          anchorXPct={((padL + hoveredIdx * stepX) / chartW) * 100}
          anchorYPct={20}
          label={String(data[hoveredIdx][xKey])}
          indicator={tooltipIndicator}
          rows={series.map((s, sIdx) => {
            const rawVal = Number(data[hoveredIdx][s.key] ?? 0);
            if (expanded) {
              const total =
                series.reduce(
                  (sum, item) => sum + Math.max(0, Number(data[hoveredIdx][item.key] ?? 0)),
                  0
                ) || 1;
              const pct = Math.round((Math.max(0, rawVal) / total) * 100);
              return {
                label: s.label,
                value: `${pct}%`,
                unit: `(${valueFormatter(rawVal)})`,
                color: getSeriesColor(s, sIdx),
                icon: s.icon,
              };
            }
            return {
              label: s.label,
              value: valueFormatter(rawVal),
              unit: s.unit,
              color: getSeriesColor(s, sIdx),
              icon: s.icon,
            };
          })}
        />
      )}
    </div>
  );
}

// ================= BarChart (Figma .Vertical Bar Chart 1 & 2 / Stacked) =================
export interface BarChartProps {
  data: Record<string, string | number>[];
  xKey: string;
  series: ChartSeriesConfig[];
  height?: number;
  /** 누적 막대(Bar Chart - Stacked) 여부 (기본: `false`) */
  stacked?: boolean;
  /** Y축 눈금 표시 여부 (기본: `false`) */
  showYAxis?: boolean;
  /** 막대 상단(또는 음수 하단) 수치 라벨 표시 여부 (`Bar Chart - Label`) */
  showLabels?: boolean;
  /** 강조할 막대 인덱스 (`Bar Chart - Active`) */
  activeIndex?: number;
  /** 음수 막대(0 기준선 양방향) 지원 여부 (`Bar Chart - Negative`, 음수 데이터 감지 시 자동 활성) */
  allowNegative?: boolean;
  /** 음수 막대 색상 (기본: `rgb(var(--destructive))`) */
  negativeColor?: string;
  /** 단일 시리즈일 때 막대별 개별 색상 배열 (`Bar Chart - Mixed`) */
  barColors?: string[];
  /** 막대 모서리 반경 (기본: `6`) */
  barRadius?: number;
  /** X축 라벨 표시 간격 (데이터가 많을 때 자동 계산) */
  xTickInterval?: number;
  /** SVG 내부 좌표계 너비 (기본: `520`, 풀폭 대시보드 카드는 `960` 권장) */
  viewBoxWidth?: number;
  /** 마운트·데이터 전환 시 모션 활성화 여부 (기본: `true`) */
  animated?: boolean;
  tooltipIndicator?: ChartTooltipIndicator;
  valueFormatter?: (value: number) => string;
  className?: string;
}

export function BarChart({
  data,
  xKey,
  series,
  height = 200,
  stacked = false,
  showYAxis = false,
  showLabels = false,
  activeIndex,
  allowNegative = false,
  negativeColor = "rgb(var(--destructive))",
  barColors,
  barRadius = 6,
  xTickInterval,
  viewBoxWidth = 520,
  animated = true,
  tooltipIndicator = "dot",
  valueFormatter = (v) => v.toLocaleString("ko-KR"),
  className,
}: BarChartProps) {
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);
  const { pointer, onMouseMove, onMouseLeave } = useChartPointer();
  const { ref: containerRef, revealed } = useInViewReveal(animated);

  const { minVal, maxVal, hasNegative } = React.useMemo(() => {
    let max = 0;
    let min = 0;
    data.forEach((row) => {
      if (stacked) {
        const sum = series.reduce((acc, s) => acc + Number(row[s.key] ?? 0), 0);
        if (sum > max) max = sum;
        if (sum < min) min = sum;
      } else {
        series.forEach((s) => {
          const val = Number(row[s.key] ?? 0);
          if (val > max) max = val;
          if (val < min) min = val;
        });
      }
    });
    const neg = allowNegative || min < 0;
    const paddedMax = max === 0 && !neg ? 100 : Math.ceil(max * 1.15);
    const paddedMin = neg ? Math.floor(min * 1.15) : 0;
    return {
      minVal: paddedMin,
      maxVal: paddedMax === paddedMin ? paddedMax + 100 : paddedMax,
      hasNegative: neg,
    };
  }, [data, series, stacked, allowNegative]);

  const range = Math.max(1, maxVal - minVal);
  const chartW = viewBoxWidth;
  const chartH = height;
  const padL = showYAxis ? 44 : 12;
  const padR = 12;
  const padT = showLabels ? 22 : 12;
  const padB = showLabels && hasNegative ? 36 : 28;
  const innerW = chartW - padL - padR;
  const innerH = chartH - padT - padB;
  const zeroY = padT + (maxVal / range) * innerH;
  const groupW = innerW / Math.max(1, data.length);
  const barGap = 5;
  const maxBarW = stacked || series.length === 1 ? 48 : 22;
  const barW = stacked
    ? Math.min(maxBarW, Math.max(4, groupW - (data.length > 14 ? 4 : 18)))
    : Math.min(
        maxBarW,
        Math.max(4, (groupW - (data.length > 14 ? 4 : 18) - barGap * (series.length - 1)) / Math.max(1, series.length))
      );
  const gridLines = [0, 0.25, 0.5, 0.75, 1];
  const tickStep =
    xTickInterval ?? (data.length > 12 ? Math.max(1, Math.ceil(data.length / 7)) : 1);

  return (
    <div
      ref={containerRef}
      className={cn("relative w-full", className)}
      data-node-id="1999:12561"
      onMouseMove={onMouseMove}
      onMouseLeave={() => {
        onMouseLeave();
        setHoveredIdx(null);
      }}
    >
      <svg
        viewBox={`0 0 ${chartW} ${chartH}`}
        className="w-full overflow-visible"
        role="img"
        aria-label="수직 막대 차트"
      >
        {/* 가로 실선 그리드 (+ 옵션 Y축 눈금) */}
        {gridLines.map((ratio) => {
          const y = padT + innerH * (1 - ratio);
          const tickVal = Math.round(minVal + range * ratio);
          return (
            <g key={ratio}>
              <line
                x1={padL}
                y1={y}
                x2={chartW - padR}
                y2={y}
                stroke="currentColor"
                className="text-border"
                strokeWidth={1}
                opacity={0.7}
              />
              {showYAxis && (
                <text
                  x={padL - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-muted-foreground text-xs"
                >
                  {tickVal}
                </text>
              )}
            </g>
          );
        })}

        {/* 음수 차트 0 기준선 */}
        {hasNegative && (
          <line
            x1={padL}
            y1={zeroY}
            x2={chartW - padR}
            y2={zeroY}
            stroke="currentColor"
            className="text-muted-foreground"
            strokeWidth={1}
            strokeDasharray="3 3"
            opacity={0.7}
          />
        )}

        {data.map((row, idx) => {
          const groupCenter = padL + groupW * idx + groupW / 2;
          const totalBarsW = stacked
            ? barW
            : series.length * barW + (series.length - 1) * barGap;
          const startX = groupCenter - totalBarsW / 2;
          const isHovered = hoveredIdx === idx;
          const isActive = activeIndex === idx;
          const showTick =
            idx % tickStep === 0 || (tickStep > 1 && idx === data.length - 1);
          let stackedBottomY = zeroY;
          const stackedTotal = stacked
            ? series.reduce((acc, s) => acc + Number(row[s.key] ?? 0), 0)
            : 0;

          const baseOpacity =
            hoveredIdx !== null
              ? isHovered
                ? 1
                : 0.55
              : activeIndex !== undefined
                ? isActive
                  ? 1
                  : 0.45
                : 1;

          const colDelay = data.length > 12 ? Math.min(idx * 20, 520) : idx * 55;

          return (
            <g
              key={idx}
              onMouseEnter={() => setHoveredIdx(idx)}
              className="cursor-pointer"
            >
              <rect
                x={padL + groupW * idx + 2}
                y={padT}
                width={Math.max(0, groupW - 4)}
                height={innerH}
                rx={6}
                className={cn(
                  "fill-muted transition-opacity duration-150",
                  isHovered ? "opacity-75" : "opacity-0"
                )}
              />

              {series.map((s, sIdx) => {
                const val = Number(row[s.key] ?? 0);
                const isNeg = val < 0;
                const rawH = (Math.abs(val) / range) * innerH;
                const h = Math.max(val === 0 ? 2 : 4, rawH);
                const x = stacked ? startX : startX + sIdx * (barW + barGap);
                const y = stacked
                  ? stackedBottomY - h
                  : isNeg
                    ? zeroY
                    : zeroY - h;
                if (stacked) stackedBottomY = y;

                const fill = isNeg
                  ? negativeColor
                  : barColors && series.length === 1
                    ? barColors[idx % barColors.length]
                    : getSeriesColor(s, sIdx);
                const barDelay = colDelay + sIdx * 45;

                return (
                  <g
                    key={s.key}
                    className={animated && revealed ? "animate-chart-bar-y" : undefined}
                    style={
                      !revealed
                        ? {
                            transformOrigin: `0px ${zeroY}px`,
                            transformBox: "view-box",
                            transform: "scaleY(0)",
                            opacity: 0,
                          }
                        : animated
                          ? {
                              transformOrigin: `0px ${zeroY}px`,
                              transformBox: "view-box",
                              animationDelay: `${barDelay}ms`,
                            }
                          : undefined
                    }
                  >
                    <rect
                      x={x}
                      y={y}
                      width={Math.max(4, barW)}
                      height={h}
                      rx={stacked && sIdx < series.length - 1 ? 0 : barRadius}
                      fill={fill}
                      stroke={isActive ? "rgb(var(--foreground))" : "none"}
                      strokeWidth={isActive ? 1.5 : 0}
                      strokeDasharray={isActive ? "4 2" : undefined}
                      className="transition-[y,height,opacity,fill] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      opacity={baseOpacity}
                    />
                    {showLabels && !stacked && (
                      <text
                        x={x + Math.max(4, barW) / 2}
                        y={isNeg ? y + h + 12 : y - 5}
                        textAnchor="middle"
                        className="fill-foreground font-mono text-[10px] font-medium tabular-nums"
                      >
                        {valueFormatter(val)}
                      </text>
                    )}
                  </g>
                );
              })}

              {showLabels && stacked && (
                <text
                  x={groupCenter}
                  y={stackedBottomY - 5}
                  textAnchor="middle"
                  className={cn(
                    "fill-foreground font-mono text-[10px] font-medium tabular-nums",
                    animated && revealed && "animate-chart-fade"
                  )}
                  style={
                    !revealed
                      ? { opacity: 0 }
                      : animated
                        ? { animationDelay: `${colDelay + 360}ms` }
                        : undefined
                  }
                >
                  {valueFormatter(stackedTotal)}
                </text>
              )}

              {showTick && (
                <text
                  x={groupCenter}
                  y={chartH - 6}
                  textAnchor="middle"
                  className="fill-muted-foreground text-xs"
                >
                  {String(row[xKey])}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {hoveredIdx !== null && data[hoveredIdx] && (
        <FloatingChartTooltip
          pointer={pointer}
          anchorXPct={((padL + groupW * hoveredIdx + groupW / 2) / chartW) * 100}
          anchorYPct={20}
          label={String(data[hoveredIdx][xKey])}
          indicator={tooltipIndicator}
          rows={series.map((s, sIdx) => {
            const val = Number(data[hoveredIdx][s.key] ?? 0);
            const rowColor =
              val < 0
                ? negativeColor
                : barColors && series.length === 1
                  ? barColors[hoveredIdx % barColors.length]
                  : getSeriesColor(s, sIdx);
            return {
              label: s.label,
              value: valueFormatter(val),
              unit: s.unit,
              color: rowColor,
              icon: s.icon,
            };
          })}
        />
      )}
    </div>
  );
}

// ================= HorizontalBarChart (Figma .Horizontal Bar Chart 1999:12621) =================
export interface HorizontalBarItem {
  label: string;
  value: number;
  color?: string;
}

export interface HorizontalBarChartProps {
  data: HorizontalBarItem[];
  unit?: string;
  /** 막대 우측에 수치 라벨 상시 표시 여부 (`Bar Chart - Label / Custom Label`) */
  showValues?: boolean;
  /** 카테고리 라벨을 막대 안쪽에 배치 (`Bar Chart - Custom Label`) */
  labelInside?: boolean;
  /** 마운트·데이터 전환 시 모션 활성화 여부 (기본: `true`) */
  animated?: boolean;
  valueFormatter?: (value: number) => string;
  className?: string;
}

export function HorizontalBarChart({
  data,
  unit,
  showValues = false,
  labelInside = false,
  animated = true,
  valueFormatter = (v) => v.toLocaleString("ko-KR"),
  className,
}: HorizontalBarChartProps) {
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);
  const { pointer, onMouseMove, onMouseLeave } = useChartPointer();
  const { ref: containerRef, revealed } = useInViewReveal(animated);
  const maxVal = Math.max(1, ...data.map((d) => d.value));

  return (
    <div
      ref={containerRef}
      className={cn("relative flex w-full flex-col gap-xs", className)}
      data-node-id="1999:12621"
      onMouseMove={onMouseMove}
      onMouseLeave={() => {
        onMouseLeave();
        setHoveredIdx(null);
      }}
    >
      {data.map((item, idx) => {
        const pct = Math.max(labelInside ? 18 : 4, (item.value / maxVal) * 100);
        const color = item.color ?? PV_CHART_COLORS[idx % PV_CHART_COLORS.length];
        const isHovered = hoveredIdx === idx;
        return (
          <div
            key={item.label}
            onMouseEnter={() => setHoveredIdx(idx)}
            className={cn(
              "grid cursor-pointer items-center gap-sm",
              labelInside
                ? "grid-cols-[1fr_auto]"
                : showValues
                  ? "grid-cols-[56px_1fr_44px]"
                  : "grid-cols-[56px_1fr]"
            )}
          >
            {!labelInside && (
              <span className="truncate text-right text-xs text-muted-foreground">
                {item.label}
              </span>
            )}
            <div className="flex h-[34px] w-full items-center gap-xs">
              <div
                className={cn(
                  "flex h-full items-center overflow-hidden rounded-radius-sm",
                  labelInside && "px-sm"
                )}
                style={{
                  width: revealed ? `${pct}%` : "0%",
                  backgroundColor: color,
                  opacity: hoveredIdx === null || isHovered ? 1 : 0.6,
                  transitionProperty: "width, opacity",
                  transitionDuration: animated ? "820ms, 150ms" : "0ms, 150ms",
                  transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1), ease",
                  transitionDelay: animated ? `${Math.min(idx * 75, 420)}ms, 0ms` : "0ms, 0ms",
                }}
              >
                {labelInside && (
                  <span className="truncate text-xs font-medium text-primary-foreground">
                    {item.label}
                  </span>
                )}
              </div>
            </div>
            {(showValues || labelInside) && (
              <span className="text-right font-mono text-xs font-medium tabular-nums text-foreground">
                {valueFormatter(item.value)}
                {unit ? ` ${unit}` : ""}
              </span>
            )}
          </div>
        );
      })}

      {hoveredIdx !== null && data[hoveredIdx] && (
        <FloatingChartTooltip
          pointer={pointer}
          anchorYPct={((hoveredIdx + 0.5) / Math.max(1, data.length)) * 100}
          rows={[
            {
              label: data[hoveredIdx].label,
              value: valueFormatter(data[hoveredIdx].value),
              unit,
              color:
                data[hoveredIdx].color ??
                PV_CHART_COLORS[hoveredIdx % PV_CHART_COLORS.length],
            },
          ]}
        />
      )}
    </div>
  );
}

// ================= PieChart / DonutChart (Figma .Pie Chart 1999:12634 & .Donut Chart 1999:12642) =================
export interface PieChartSlice {
  name: string;
  value: number;
  color?: string;
}

export type PieLabelType = "value" | "name" | "percent";

export interface PieChartProps {
  data: PieChartSlice[];
  /** 바깥쪽 이중 링 데이터 (`Pie Chart - Stacked`) */
  outerRing?: PieChartSlice[];
  size?: number;
  /** 도넛 내부 구멍 비율 (`0` = Pie Chart, `0.62` = Donut Chart) */
  innerRadiusRatio?: number;
  /** 중앙 큰 숫자 (Donut Chart Label 변형 — Figma `text-h2` 26/26 w500 ls=-1px) */
  centerValue?: React.ReactNode;
  /** 중앙 보조 라벨 (예: `Visitors`) */
  centerLabel?: React.ReactNode;
  /** 우측 범례 표시 여부 (Figma 기본: `false`, 하단 또는 호버 툴팁) */
  showLegend?: boolean;
  /** 슬라이스 경계선 표시 여부 (Figma 기본: `false`) */
  separator?: boolean;
  /** 슬라이스 라벨 표시 여부 (`Pie Chart - Label`) */
  showLabels?: boolean;
  /** 슬라이스 라벨 형식 (기본: `"value"`) */
  labelType?: PieLabelType;
  /** 외부에서 고정 강조할 슬라이스 인덱스 (`Pie Chart - Donut Active / Interactive`) */
  activeIndex?: number;
  /** 호버 또는 `activeIndex` 슬라이스를 바깥으로 돌출 강조 (`Pie Chart - Donut Active`) */
  expandOnHover?: boolean;
  /** 마운트·상태 전환 시 모션 활성화 여부 (기본: `true`) */
  animated?: boolean;
  tooltipIndicator?: ChartTooltipIndicator;
  valueFormatter?: (value: number) => string;
  className?: string;
}

function buildPieSlicePath(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  startAngle: number,
  endAngle: number
): string {
  const angle = endAngle - startAngle;
  // 단일 100% 슬라이스 방어 (시작/끝점이 같아 SVG arc가 사라지는 현상 방지)
  const clampedEnd = angle >= Math.PI * 2 - 0.0001 ? startAngle + Math.PI * 2 - 0.001 : endAngle;
  const largeArc = clampedEnd - startAngle > Math.PI ? 1 : 0;
  const x1 = cx + outerR * Math.cos(startAngle);
  const y1 = cy + outerR * Math.sin(startAngle);
  const x2 = cx + outerR * Math.cos(clampedEnd);
  const y2 = cy + outerR * Math.sin(clampedEnd);

  if (innerR > 0) {
    const ix1 = cx + innerR * Math.cos(clampedEnd);
    const iy1 = cy + innerR * Math.sin(clampedEnd);
    const ix2 = cx + innerR * Math.cos(startAngle);
    const iy2 = cy + innerR * Math.sin(startAngle);
    return `M ${x1} ${y1} A ${outerR} ${outerR} 0 ${largeArc} 1 ${x2} ${y2} L ${ix1} ${iy1} A ${innerR} ${innerR} 0 ${largeArc} 0 ${ix2} ${iy2} Z`;
  }
  return `M ${cx} ${cy} L ${x1} ${y1} A ${outerR} ${outerR} 0 ${largeArc} 1 ${x2} ${y2} Z`;
}

export function PieChart({
  data,
  outerRing,
  size = 188,
  innerRadiusRatio = 0.62,
  centerValue,
  centerLabel,
  showLegend = false,
  separator = false,
  showLabels = false,
  labelType = "value",
  activeIndex,
  expandOnHover = false,
  animated = true,
  tooltipIndicator = "dot",
  valueFormatter = (v) => v.toLocaleString("ko-KR"),
  className,
}: PieChartProps) {
  const [hoveredTarget, setHoveredTarget] = React.useState<{
    ring: "primary" | "outer";
    idx: number;
  } | null>(null);
  const { pointer, onMouseMove, onMouseLeave } = useChartPointer();
  const { ref: containerRef, revealed } = useInViewReveal(animated);
  const uid = React.useId();

  const hoveredIdx = hoveredTarget?.ring === "primary" ? hoveredTarget.idx : null;
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1;
  const cx = size / 2;
  const cy = size / 2;
  const pad = expandOnHover || activeIndex !== undefined ? 8 : 4;
  const baseR = size / 2 - pad;
  const primaryOuterR = outerRing ? baseR * 0.62 : baseR;
  const innerR = outerRing ? 0 : primaryOuterR * innerRadiusRatio;
  const maskR = (baseR + 16) / 2;
  const maskStrokeW = baseR + 16;

  const effectiveActiveIdx = hoveredIdx ?? activeIndex ?? null;

  let cumulativeAngle = -Math.PI / 2;
  const slices = data.map((item, idx) => {
    const angle = (item.value / total) * Math.PI * 2;
    const startAngle = cumulativeAngle;
    const endAngle = cumulativeAngle + angle;
    const midAngle = (startAngle + endAngle) / 2;
    cumulativeAngle = endAngle;

    const isExpanded =
      (expandOnHover || activeIndex !== undefined) && effectiveActiveIdx === idx;
    const d = buildPieSlicePath(cx, cy, primaryOuterR, innerR, startAngle, endAngle);

    const labelRadius =
      labelType === "name"
        ? primaryOuterR + 14
        : innerR > 0
          ? (primaryOuterR + innerR) / 2
          : primaryOuterR * 0.64;

    const anchorR = innerR > 0 ? (primaryOuterR + innerR) / 2 : primaryOuterR * 0.6;

    return {
      ...item,
      color: item.color ?? PV_CHART_COLORS[idx % PV_CHART_COLORS.length],
      idx,
      d,
      isExpanded,
      midAngle,
      labelX: cx + labelRadius * Math.cos(midAngle),
      labelY: cy + labelRadius * Math.sin(midAngle),
      anchorX: cx + anchorR * Math.cos(midAngle),
      anchorY: cy + anchorR * Math.sin(midAngle),
      pct: Math.round((item.value / total) * 100),
    };
  });

  const outerSlices = React.useMemo(() => {
    if (!outerRing || outerRing.length === 0) return [];
    const outerTotal = outerRing.reduce((sum, d) => sum + d.value, 0) || 1;
    const ringInnerR = baseR * 0.7;
    const outerAnchorR = (baseR + ringInnerR) / 2;
    let angleAcc = -Math.PI / 2;
    return outerRing.map((item, idx) => {
      const angle = (item.value / outerTotal) * Math.PI * 2;
      const startAngle = angleAcc;
      const endAngle = angleAcc + angle;
      const midAngle = (startAngle + endAngle) / 2;
      angleAcc = endAngle;
      return {
        ...item,
        color: item.color ?? PV_CHART_COLORS[(idx + 1) % PV_CHART_COLORS.length],
        idx,
        d: buildPieSlicePath(cx, cy, baseR, ringInnerR, startAngle, endAngle),
        anchorX: cx + outerAnchorR * Math.cos(midAngle),
        anchorY: cy + outerAnchorR * Math.sin(midAngle),
        pct: Math.round((item.value / outerTotal) * 100),
      };
    });
  }, [outerRing, baseR, cx, cy]);

  const activeSlice =
    hoveredTarget?.ring === "outer"
      ? outerSlices[hoveredTarget.idx] ?? null
      : effectiveActiveIdx !== null
        ? slices[effectiveActiveIdx] ?? null
        : null;

  const hoverOnlySlice =
    hoveredTarget?.ring === "outer"
      ? outerSlices[hoveredTarget.idx] ?? null
      : hoveredIdx !== null
        ? slices[hoveredIdx] ?? null
        : null;

  const formatSliceLabel = (s: (typeof slices)[number]) => {
    if (labelType === "name") return s.name;
    if (labelType === "percent") return `${s.pct}%`;
    return valueFormatter(s.value);
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative flex flex-col items-center justify-center gap-md",
        showLegend && "sm:flex-row",
        className
      )}
      data-node-id="1999:13457"
    >
      <div
        className="relative"
        style={{ width: size, height: size }}
        onMouseMove={onMouseMove}
        onMouseLeave={() => {
          onMouseLeave();
          setHoveredTarget(null);
        }}
      >
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="overflow-visible"
          role="img"
          aria-label={innerRadiusRatio > 0 && !outerRing ? "도넛 차트" : "파이 차트"}
        >
          <defs>
            <mask
              id={`pv-pie-mask-${uid}`}
              maskUnits="userSpaceOnUse"
              x={-20}
              y={-20}
              width={size + 40}
              height={size + 40}
            >
              <circle
                cx={cx}
                cy={cy}
                r={maskR}
                fill="none"
                stroke="white"
                strokeWidth={maskStrokeW}
                pathLength={100}
                strokeDasharray="101"
                strokeDashoffset={revealed ? 0 : 101}
                transform={`rotate(-90 ${cx} ${cy})`}
                className={animated && revealed ? "animate-chart-draw" : undefined}
              />
            </mask>
          </defs>

          {/* 12시 방향부터 시계방향 360° 스위프 리빌 */}
          <g mask={animated ? `url(#pv-pie-mask-${uid})` : undefined}>
            {slices.map((s) => {
              const dimmed =
                hoveredTarget !== null
                  ? !(hoveredTarget.ring === "primary" && hoveredTarget.idx === s.idx)
                  : activeIndex !== undefined && activeIndex !== s.idx;
              return (
                <g
                  key={s.name}
                  className="transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)]"
                  style={{
                    transformOrigin: `${cx}px ${cy}px`,
                    transformBox: "view-box",
                    transform: s.isExpanded ? "scale(1.06)" : "scale(1)",
                  }}
                >
                  <path
                    d={s.d}
                    fill={s.color}
                    stroke={separator || outerRing ? "rgb(var(--card))" : "none"}
                    strokeWidth={separator || outerRing ? 2 : 0}
                    onMouseEnter={() => setHoveredTarget({ ring: "primary", idx: s.idx })}
                    onMouseLeave={() => setHoveredTarget(null)}
                    className="cursor-pointer transition-opacity duration-150"
                    opacity={dimmed ? 0.55 : 1}
                  />
                </g>
              );
            })}

            {outerSlices.map((s) => {
              const dimmed =
                hoveredTarget !== null &&
                !(hoveredTarget.ring === "outer" && hoveredTarget.idx === s.idx);
              return (
                <path
                  key={`outer-${s.name}`}
                  d={s.d}
                  fill={s.color}
                  stroke="rgb(var(--card))"
                  strokeWidth={2}
                  onMouseEnter={() => setHoveredTarget({ ring: "outer", idx: s.idx })}
                  onMouseLeave={() => setHoveredTarget(null)}
                  className="cursor-pointer transition-opacity duration-150"
                  opacity={dimmed ? 0.55 : 1}
                />
              );
            })}
          </g>

          {showLabels &&
            slices.map((s) =>
              s.pct >= 7 ? (
                <text
                  key={`lbl-${s.name}`}
                  x={s.labelX}
                  y={s.labelY + 3}
                  textAnchor={
                    labelType === "name"
                      ? Math.cos(s.midAngle) >= 0.1
                        ? "start"
                        : Math.cos(s.midAngle) <= -0.1
                          ? "end"
                          : "middle"
                      : "middle"
                  }
                  className={cn(
                    "pointer-events-none font-mono text-[10px] font-medium tabular-nums",
                    labelType === "name"
                      ? "fill-muted-foreground font-sans"
                      : "fill-primary-foreground",
                    animated && revealed && "animate-chart-fade"
                  )}
                  style={
                    !revealed
                      ? { opacity: 0 }
                      : animated
                        ? { animationDelay: "520ms" }
                        : undefined
                  }
                >
                  {formatSliceLabel(s)}
                </text>
              ) : null
            )}
        </svg>

        {!outerRing && innerRadiusRatio > 0 && (centerValue !== undefined || centerLabel !== undefined) && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3xs text-center">
            <span className="text-h2 tabular-nums text-foreground">
              {activeSlice
                ? valueFormatter(activeSlice.value)
                : centerValue ?? total.toLocaleString("ko-KR")}
            </span>
            <span className="text-xs text-muted-foreground">
              {activeSlice ? activeSlice.name : centerLabel}
            </span>
          </div>
        )}

        {!showLegend && hoverOnlySlice && (
          <FloatingChartTooltip
            pointer={pointer}
            anchorXPct={pointer ? undefined : (hoverOnlySlice.anchorX / size) * 100}
            anchorYPct={(hoverOnlySlice.anchorY / size) * 100}
            indicator={tooltipIndicator}
            rows={[
              {
                label: hoverOnlySlice.name,
                value: valueFormatter(hoverOnlySlice.value),
                unit: `(${hoverOnlySlice.pct}%)`,
                color: hoverOnlySlice.color,
              },
            ]}
          />
        )}
      </div>

      {showLegend && (
        <div className="flex flex-col gap-2xs text-xs">
          {slices.map((s) => (
            <div
              key={s.name}
              onMouseEnter={() => setHoveredTarget({ ring: "primary", idx: s.idx })}
              onMouseLeave={() => setHoveredTarget(null)}
              className={cn(
                "flex cursor-pointer items-center justify-between gap-md rounded-radius-sm px-xs py-2xs transition-colors",
                effectiveActiveIdx === s.idx && "bg-muted"
              )}
            >
              <span className="flex items-center gap-xs text-foreground">
                <span
                  className="size-xs shrink-0 rounded-radius-full"
                  style={{ backgroundColor: s.color }}
                />
                {s.name}
              </span>
              <span className="font-mono font-medium tabular-nums text-muted-foreground">
                {s.pct}%
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ================= RadialChart (Figma .Radial Chart 1999:12662 & 1999:13634) =================
export interface RadialChartItem {
  label: string;
  value: number;
  max?: number;
  color?: string;
}

export interface RadialChartProps {
  /** 단일 게이지(1개) 또는 동심원 멀티 링(여러 개) */
  data: RadialChartItem[];
  size?: number;
  /** `stacked` = 반원 180도 게이지, `full` = 360도 원형 */
  variant?: "full" | "stacked";
  /** 방사형 극좌표 그리드 표시 여부 (`Radial Chart - Grid` 변형) */
  showGrid?: boolean;
  /** 각 링 시작점 좌측에 라벨 표시 여부 (`Radial Chart - Label` 변형) */
  showLabels?: boolean;
  /** 마운트·데이터 전환 시 모션 활성화 여부 (기본: `true`) */
  animated?: boolean;
  centerValue?: React.ReactNode;
  centerLabel?: React.ReactNode;
  valueFormatter?: (value: number) => string;
  className?: string;
}

export function RadialChart({
  data,
  size = 200,
  variant = "full",
  showGrid = false,
  showLabels = false,
  animated = true,
  centerValue,
  centerLabel,
  valueFormatter = (v) => v.toLocaleString("ko-KR"),
  className,
}: RadialChartProps) {
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);
  const { pointer, onMouseMove, onMouseLeave } = useChartPointer();
  const { ref: containerRef, revealed } = useInViewReveal(animated);
  const uid = React.useId();
  const cx = size / 2;
  const cy = variant === "stacked" ? size * 0.62 : size / 2;
  const strokeW = data.length === 1 ? 14 : Math.max(8, Math.floor(44 / data.length));
  const gap = 4;

  if (variant === "stacked") {
    const r = size * 0.38;
    const total = data.reduce((sum, d) => sum + d.value, 0) || 1;
    let startDeg = 180;
    const arc = (startA: number, endA: number) => {
      const rad = (deg: number) => (deg * Math.PI) / 180;
      const x1 = cx + r * Math.cos(rad(startA));
      const y1 = cy + r * Math.sin(rad(startA));
      const x2 = cx + r * Math.cos(rad(endA));
      const y2 = cy + r * Math.sin(rad(endA));
      return `M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`;
    };

    return (
      <div
        ref={containerRef}
        className={cn("relative flex items-center justify-center", className)}
        data-node-id="1999:13634"
      >
        <div
          className="relative"
          style={{ width: size, height: size * 0.72 }}
          onMouseMove={onMouseMove}
          onMouseLeave={() => {
            onMouseLeave();
            setHoveredIdx(null);
          }}
        >
          <svg width={size} height={size * 0.72} role="img" aria-label="방사형 스택 차트">
            <defs>
              <mask
                id={`pv-radial-mask-${uid}`}
                maskUnits="userSpaceOnUse"
                x={0}
                y={0}
                width={size}
                height={size * 0.72}
              >
                <path
                  d={arc(180, 360)}
                  fill="none"
                  stroke="white"
                  strokeWidth={24}
                  strokeLinecap="round"
                  pathLength={100}
                  strokeDasharray="101"
                  strokeDashoffset={revealed ? 0 : 101}
                  className={animated && revealed ? "animate-chart-draw" : undefined}
                />
              </mask>
            </defs>
            <path
              d={arc(180, 360)}
              fill="none"
              stroke="rgb(var(--border))"
              strokeWidth={14}
              strokeLinecap="round"
            />
            <g mask={animated ? `url(#pv-radial-mask-${uid})` : undefined}>
              {data.map((item, idx) => {
                const span = (item.value / total) * 180;
                const endDeg = startDeg + span;
                const pathD = arc(startDeg, endDeg);
                startDeg = endDeg;
                const color = item.color ?? PV_CHART_COLORS[idx % PV_CHART_COLORS.length];
                return (
                  <path
                    key={item.label}
                    d={pathD}
                    fill="none"
                    stroke={color}
                    strokeWidth={14}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    className="cursor-pointer transition-opacity duration-150"
                    opacity={hoveredIdx === null || hoveredIdx === idx ? 1 : 0.5}
                  />
                );
              })}
            </g>
          </svg>
          <div className="pointer-events-none absolute inset-x-0 bottom-sm flex flex-col items-center gap-3xs text-center">
            <span className="text-h2 tabular-nums text-foreground">
              {hoveredIdx !== null
                ? valueFormatter(data[hoveredIdx].value)
                : centerValue ?? valueFormatter(total)}
            </span>
            <span className="text-xs text-muted-foreground">
              {hoveredIdx !== null ? data[hoveredIdx].label : centerLabel}
            </span>
          </div>

          {hoveredIdx !== null && data[hoveredIdx] && (
            <FloatingChartTooltip
              pointer={pointer}
              anchorYPct={24}
              rows={[
                {
                  label: data[hoveredIdx].label,
                  value: valueFormatter(data[hoveredIdx].value),
                  color:
                    data[hoveredIdx].color ??
                    PV_CHART_COLORS[hoveredIdx % PV_CHART_COLORS.length],
                },
              ]}
            />
          )}
        </div>
      </div>
    );
  }

  // Full 360도 (단일 Shape 또는 동심원 멀티 링)
  const outerR = size / 2 - strokeW / 2 - 6;

  return (
    <div
      ref={containerRef}
      className={cn("relative flex items-center justify-center", className)}
      data-node-id="1999:13634"
    >
      <div
        className="relative"
        style={{ width: size, height: size }}
        onMouseMove={onMouseMove}
        onMouseLeave={() => {
          onMouseLeave();
          setHoveredIdx(null);
        }}
      >
        <svg
          width={size}
          height={size}
          className="overflow-visible"
          role="img"
          aria-label="방사형 차트"
        >
          {showGrid && (
            <g className="text-border" opacity={0.8}>
              {[0, 45, 90, 135].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                const gridR = outerR + strokeW / 2;
                return (
                  <line
                    key={deg}
                    x1={cx - gridR * Math.cos(rad)}
                    y1={cy - gridR * Math.sin(rad)}
                    x2={cx + gridR * Math.cos(rad)}
                    y2={cy + gridR * Math.sin(rad)}
                    stroke="currentColor"
                    strokeWidth={1}
                  />
                );
              })}
            </g>
          )}
          {data.map((item, idx) => {
            // 바깥쪽부터 안쪽으로 배치 (단일이면 outerR)
            const r = Math.max(22, outerR - idx * (strokeW + gap));
            const circ = 2 * Math.PI * r;
            const ratio = Math.min(1, Math.max(0, item.value / (item.max ?? 100)));
            const dashOffset = circ * (1 - ratio);
            const color =
              item.color ??
              PV_CHART_COLORS[(data.length === 1 ? 1 : idx) % PV_CHART_COLORS.length];

            return (
              <g
                key={item.label}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="cursor-pointer"
              >
                <g transform={`rotate(-90 ${cx} ${cy})`}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={r}
                    fill="none"
                    stroke="rgb(var(--border))"
                    strokeWidth={showGrid ? 1 : strokeW}
                  />
                  <circle
                    cx={cx}
                    cy={cy}
                    r={r}
                    fill="none"
                    stroke={color}
                    strokeWidth={strokeW}
                    strokeDasharray={circ}
                    strokeDashoffset={revealed ? dashOffset : circ}
                    strokeLinecap="butt"
                    opacity={hoveredIdx === null || hoveredIdx === idx ? 1 : 0.45}
                    style={{
                      transitionProperty: "stroke-dashoffset, opacity",
                      transitionDuration: animated ? "1000ms, 150ms" : "0ms, 150ms",
                      transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1), ease",
                      transitionDelay: animated ? `${Math.min(idx * 100, 420)}ms, 0ms` : "0ms, 0ms",
                    }}
                  />
                </g>
                {showLabels && (
                  <text
                    x={cx - 6}
                    y={cy - r + 3}
                    textAnchor="end"
                    className="pointer-events-none fill-muted-foreground text-[10px] font-medium"
                  >
                    {item.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {(centerValue !== undefined || centerLabel !== undefined) && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3xs text-center">
            <span className="text-h2 tabular-nums text-foreground">
              {hoveredIdx !== null
                ? valueFormatter(data[hoveredIdx].value)
                : centerValue}
            </span>
            <span className="text-xs text-muted-foreground">
              {hoveredIdx !== null ? data[hoveredIdx].label : centerLabel}
            </span>
          </div>
        )}

        {centerValue === undefined && hoveredIdx !== null && data[hoveredIdx] && (
          <FloatingChartTooltip
            pointer={pointer}
            anchorYPct={20}
            rows={[
              {
                label: data[hoveredIdx].label,
                value: valueFormatter(data[hoveredIdx].value),
                unit: data[hoveredIdx].max ? `/ ${data[hoveredIdx].max}` : undefined,
                color:
                  data[hoveredIdx].color ??
                  PV_CHART_COLORS[hoveredIdx % PV_CHART_COLORS.length],
              },
            ]}
          />
        )}
      </div>
    </div>
  );
}

// ================= RadarChart (Figma .Radar Chart 1999:12670) =================
export type RadarGridType = "polygon" | "circle" | "none";

export interface RadarChartProps {
  data: Record<string, string | number>[];
  axisKey: string;
  series: ChartSeriesConfig[];
  size?: number;
  /** 그리드 형태: `polygon`(다각형 기본) · `circle`(원형) · `none`(없음) */
  gridType?: RadarGridType;
  /** 그리드 내부 배경 채우기 여부 (`Radar Chart - Grid Filled / Grid Circle Filled`) */
  gridFilled?: boolean;
  /** 폴리곤 내부를 채우지 않고 외곽선만 표시 (`Radar Chart - Lines Only`) */
  linesOnly?: boolean;
  /** 각 꼭짓점에 원형 도트 표시 여부 (`Radar Chart - Dots`) */
  showDots?: boolean;
  /** 호버 시 축별 툴팁 표시 여부 (기본: `true`) */
  showTooltip?: boolean;
  /** 마운트 시 모션 활성화 여부 (기본: `true`) */
  animated?: boolean;
  tooltipIndicator?: ChartTooltipIndicator;
  valueFormatter?: (value: number) => string;
  className?: string;
}

export function RadarChart({
  data,
  axisKey,
  series,
  size = 240,
  gridType = "polygon",
  gridFilled = false,
  linesOnly = false,
  showDots = false,
  showTooltip = true,
  animated = true,
  tooltipIndicator = "dot",
  valueFormatter = (v) => v.toLocaleString("ko-KR"),
  className,
}: RadarChartProps) {
  const [hoveredAxis, setHoveredAxis] = React.useState<number | null>(null);
  const { pointer, onMouseMove, onMouseLeave } = useChartPointer();
  const { ref: containerRef, revealed } = useInViewReveal(animated);
  const cx = size / 2;
  const cy = size / 2;
  const maxR = size / 2 - 34;
  const count = Math.max(3, data.length);
  const levels = [0.35, 0.68, 1];

  const maxVal = React.useMemo(() => {
    let m = 0;
    data.forEach((row) => {
      series.forEach((s) => {
        const v = Number(row[s.key] ?? 0);
        if (v > m) m = v;
      });
    });
    return m || 100;
  }, [data, series]);

  const pointAt = (idx: number, radius: number) => {
    const angle = (Math.PI * 2 * idx) / count - Math.PI / 2;
    return {
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle),
    };
  };

  const hoveredHit = hoveredAxis !== null ? pointAt(hoveredAxis, maxR * 0.75) : null;

  return (
    <div
      ref={containerRef}
      className={cn("relative flex items-center justify-center", className)}
      data-node-id="1999:12670"
    >
      <div
        className="relative"
        style={{ width: size, height: size }}
        onMouseMove={onMouseMove}
        onMouseLeave={() => {
          onMouseLeave();
          setHoveredAxis(null);
        }}
      >
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="overflow-visible"
          role="img"
          aria-label="레이더 차트"
        >
          {/* 그리드 (다각형 / 원형 / 채움 / 없음) */}
          {gridType === "polygon" &&
            levels.map((lv) => {
              const poly = data
                .map((_, i) => {
                  const p = pointAt(i, maxR * lv);
                  return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
                })
                .join(" ");
              return (
                <polygon
                  key={lv}
                  points={poly}
                  fill={gridFilled && lv === 1 ? "rgb(var(--primary))" : "none"}
                  fillOpacity={gridFilled && lv === 1 ? 0.08 : 0}
                  stroke="currentColor"
                  className="text-border"
                  strokeWidth={1}
                />
              );
            })}

          {gridType === "circle" &&
            levels.map((lv) => (
              <circle
                key={lv}
                cx={cx}
                cy={cy}
                r={maxR * lv}
                fill={gridFilled && lv === 1 ? "rgb(var(--primary))" : "none"}
                fillOpacity={gridFilled && lv === 1 ? 0.08 : 0}
                stroke="currentColor"
                className="text-border"
                strokeWidth={1}
              />
            ))}

          {/* 방사 축선 + 축 라벨 */}
          {data.map((row, i) => {
            const edge = pointAt(i, maxR);
            const lbl = pointAt(i, maxR + 18);
            return (
              <g key={i}>
                {gridType !== "none" && (
                  <line
                    x1={cx}
                    y1={cy}
                    x2={edge.x}
                    y2={edge.y}
                    stroke="currentColor"
                    className={cn(
                      "transition-colors",
                      hoveredAxis === i ? "text-primary" : "text-border"
                    )}
                    strokeWidth={hoveredAxis === i ? 1.5 : 1}
                  />
                )}
                <text
                  x={lbl.x}
                  y={lbl.y + 4}
                  textAnchor="middle"
                  className={cn(
                    "text-xs transition-colors",
                    hoveredAxis === i ? "fill-foreground font-medium" : "fill-muted-foreground"
                  )}
                >
                  {String(row[axisKey])}
                </text>
              </g>
            );
          })}

          {/* 시리즈 폴리곤 + 옵션 꼭짓점 도트 (중심→꼭짓점 확장 모션) */}
          {series.map((s, sIdx) => {
            const color = getSeriesColor(s, sIdx);
            const pts = data.map((row, i) => {
              const v = Number(row[s.key] ?? 0);
              return pointAt(i, (v / maxVal) * maxR);
            });
            const poly = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
            return (
              <g
                key={s.key}
                className={animated && revealed ? "animate-chart-radar" : undefined}
                style={
                  !revealed
                    ? {
                        transformOrigin: `${cx}px ${cy}px`,
                        transformBox: "view-box",
                        transform: "scale(0.04)",
                        opacity: 0,
                      }
                    : animated
                      ? {
                          transformOrigin: `${cx}px ${cy}px`,
                          transformBox: "view-box",
                          animationDelay: `${sIdx * 140}ms`,
                        }
                      : undefined
                }
              >
                <polygon
                  points={poly}
                  fill={linesOnly ? "none" : color}
                  fillOpacity={linesOnly ? 0 : sIdx === 0 ? 0.55 : 0.75}
                  stroke={color}
                  strokeWidth={linesOnly ? 2 : 1.5}
                />
                {pts.map((p, i) => {
                  if (!showDots && hoveredAxis !== i) return null;
                  return (
                    <circle
                      key={i}
                      cx={p.x}
                      cy={p.y}
                      r={hoveredAxis === i ? 4.5 : 3.5}
                      fill={color}
                      stroke="rgb(var(--card))"
                      strokeWidth={1.5}
                      className="transition-all duration-150"
                    />
                  );
                })}
              </g>
            );
          })}

          {/* 축별 투명 호버 히트 영역 */}
          {showTooltip &&
            data.map((_, i) => {
              const hit = pointAt(i, maxR * 0.75);
              return (
                <circle
                  key={`hit-${i}`}
                  cx={hit.x}
                  cy={hit.y}
                  r={22}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredAxis(i)}
                  onMouseLeave={() => setHoveredAxis(null)}
                />
              );
            })}
        </svg>

        {showTooltip && hoveredAxis !== null && data[hoveredAxis] && hoveredHit && (
          <FloatingChartTooltip
            pointer={pointer}
            anchorXPct={(hoveredHit.x / size) * 100}
            anchorYPct={(hoveredHit.y / size) * 100}
            label={String(data[hoveredAxis][axisKey])}
            indicator={tooltipIndicator}
            rows={series.map((s, sIdx) => ({
              label: s.label,
              value: valueFormatter(Number(data[hoveredAxis][s.key] ?? 0)),
              unit: s.unit,
              color: getSeriesColor(s, sIdx),
              icon: s.icon,
            }))}
          />
        )}
      </div>
    </div>
  );
}
