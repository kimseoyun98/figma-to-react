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

// ================= LineChart (Figma .Line Chart & Area Chart) =================
export interface LineChartProps {
  data: Record<string, string | number>[];
  xKey: string;
  series: ChartSeriesConfig[];
  height?: number;
  /** 면적 채우기(Area Chart) 여부 */
  area?: boolean;
  /** 선형 보간 방식: `smooth`(곡선) · `linear`(직선) · `step`(계단형) */
  curve?: ChartCurveType;
  /** Y축 눈금 표시 여부 (기본: `false`) */
  showYAxis?: boolean;
  /** 데이터 포인트 원형 마커 상시 표시 여부 (Figma 기본: `false`, 호버 시 노출) */
  showDots?: boolean;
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
  curve = "smooth",
  showYAxis = false,
  showDots = false,
  tooltipIndicator = "dot",
  valueFormatter = (v) => v.toLocaleString("ko-KR"),
  className,
}: LineChartProps) {
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);
  const uid = React.useId();

  const maxVal = React.useMemo(() => {
    let max = 0;
    data.forEach((row) => {
      series.forEach((s) => {
        const val = Number(row[s.key] ?? 0);
        if (val > max) max = val;
      });
    });
    return max === 0 ? 100 : Math.ceil(max * 1.15);
  }, [data, series]);

  const chartW = 520;
  const chartH = height;
  const padL = showYAxis ? 40 : 16;
  const padR = 16;
  const padT = 16;
  const padB = 28;
  const innerW = chartW - padL - padR;
  const innerH = chartH - padT - padB;
  const stepX = innerW / Math.max(1, data.length - 1);
  const gridLines = [0, 0.25, 0.5, 0.75, 1];

  const getPoint = (idx: number, val: number) => ({
    x: padL + idx * stepX,
    y: padT + innerH - (val / maxVal) * innerH,
  });

  return (
    <div className={cn("relative w-full", className)} data-node-id="1999:12545">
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
                <stop offset="0%" stopColor={color} stopOpacity={0.32} />
                <stop offset="100%" stopColor={color} stopOpacity={0.04} />
              </linearGradient>
            );
          })}
        </defs>

        {/* 가로 실선 그리드 (+ 옵션 Y축 눈금) */}
        {gridLines.map((ratio) => {
          const y = padT + innerH * (1 - ratio);
          const tickVal = Math.round(maxVal * ratio);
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

        {/* 시리즈 곡선 / 직선 / 계단 */}
        {series.map((s, sIdx) => {
          const color = getSeriesColor(s, sIdx);
          const pts = data.map((row, idx) =>
            getPoint(idx, Number(row[s.key] ?? 0))
          );
          if (pts.length === 0) return null;
          const curvePath = buildLinePath(pts, curve);
          const areaPath = `${curvePath} L ${pts[pts.length - 1].x.toFixed(1)} ${(padT + innerH).toFixed(1)} L ${pts[0].x.toFixed(1)} ${(padT + innerH).toFixed(1)} Z`;

          return (
            <g key={s.key}>
              {area && (
                <path d={areaPath} fill={`url(#pv-area-${uid}-${s.key})`} />
              )}
              <path
                d={curvePath}
                fill="none"
                stroke={color}
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {pts.map((p, i) => {
                const visible = showDots || hoveredIdx === i;
                if (!visible) return null;
                return (
                  <circle
                    key={i}
                    cx={p.x}
                    cy={p.y}
                    r={hoveredIdx === i ? 4.5 : 3}
                    fill={color}
                    stroke="rgb(var(--card))"
                    strokeWidth={2}
                    className="transition-all duration-150"
                  />
                );
              })}
            </g>
          );
        })}

        {/* 호버 크로스헤어 & 투명 히트영역 */}
        {data.map((row, idx) => {
          const x = padL + idx * stepX;
          const hitW = Math.max(24, stepX);
          return (
            <g
              key={idx}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="cursor-pointer"
            >
              {hoveredIdx === idx && (
                <line
                  x1={x}
                  y1={padT}
                  x2={x}
                  y2={padT + innerH}
                  stroke="currentColor"
                  className="text-border"
                  strokeWidth={1}
                />
              )}
              <rect
                x={x - hitW / 2}
                y={padT}
                width={hitW}
                height={innerH}
                fill="transparent"
              />
              <text
                x={x}
                y={chartH - 6}
                textAnchor="middle"
                className="fill-muted-foreground text-xs"
              >
                {String(row[xKey])}
              </text>
            </g>
          );
        })}
      </svg>

      {hoveredIdx !== null && data[hoveredIdx] && (
        <ChartTooltip
          className="pointer-events-none absolute right-xs top-xs z-10 animate-in fade-in-0 duration-100"
          label={String(data[hoveredIdx][xKey])}
          indicator={tooltipIndicator}
          rows={series.map((s, sIdx) => ({
            label: s.label,
            value: valueFormatter(Number(data[hoveredIdx][s.key] ?? 0)),
            unit: s.unit,
            color: getSeriesColor(s, sIdx),
            icon: s.icon,
          }))}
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
  tooltipIndicator = "dot",
  valueFormatter = (v) => v.toLocaleString("ko-KR"),
  className,
}: BarChartProps) {
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);

  const maxVal = React.useMemo(() => {
    let max = 0;
    data.forEach((row) => {
      if (stacked) {
        const sum = series.reduce((acc, s) => acc + Number(row[s.key] ?? 0), 0);
        if (sum > max) max = sum;
      } else {
        series.forEach((s) => {
          const val = Number(row[s.key] ?? 0);
          if (val > max) max = val;
        });
      }
    });
    return max === 0 ? 100 : Math.ceil(max * 1.15);
  }, [data, series, stacked]);

  const chartW = 520;
  const chartH = height;
  const padL = showYAxis ? 40 : 12;
  const padR = 12;
  const padT = 12;
  const padB = 28;
  const innerW = chartW - padL - padR;
  const innerH = chartH - padT - padB;
  const groupW = innerW / Math.max(1, data.length);
  const barGap = 5;
  const maxBarW = stacked || series.length === 1 ? 48 : 22;
  const barW = stacked
    ? Math.min(maxBarW, groupW - 18)
    : Math.min(
        maxBarW,
        (groupW - 18 - barGap * (series.length - 1)) / Math.max(1, series.length)
      );
  const gridLines = [0, 0.25, 0.5, 0.75, 1];

  return (
    <div className={cn("relative w-full", className)} data-node-id="1999:12561">
      <svg
        viewBox={`0 0 ${chartW} ${chartH}`}
        className="w-full overflow-visible"
        role="img"
        aria-label="수직 막대 차트"
      >
        {/* 가로 실선 그리드 (+ 옵션 Y축 눈금) */}
        {gridLines.map((ratio) => {
          const y = padT + innerH * (1 - ratio);
          const tickVal = Math.round(maxVal * ratio);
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

        {data.map((row, idx) => {
          const groupCenter = padL + groupW * idx + groupW / 2;
          const totalBarsW = stacked
            ? barW
            : series.length * barW + (series.length - 1) * barGap;
          const startX = groupCenter - totalBarsW / 2;
          const isHovered = hoveredIdx === idx;
          let stackedBottomY = padT + innerH;

          return (
            <g
              key={idx}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="cursor-pointer"
            >
              <rect
                x={padL + groupW * idx + 4}
                y={padT}
                width={Math.max(0, groupW - 8)}
                height={innerH}
                rx={6}
                className={cn(
                  "fill-muted transition-opacity duration-150",
                  isHovered ? "opacity-75" : "opacity-0"
                )}
              />

              {series.map((s, sIdx) => {
                const val = Number(row[s.key] ?? 0);
                const h = Math.max(4, (val / maxVal) * innerH);
                const x = stacked ? startX : startX + sIdx * (barW + barGap);
                const y = stacked ? stackedBottomY - h : padT + innerH - h;
                if (stacked) stackedBottomY = y;
                return (
                  <rect
                    key={s.key}
                    x={x}
                    y={y}
                    width={Math.max(6, barW)}
                    height={h}
                    rx={stacked && sIdx < series.length - 1 ? 0 : 6}
                    fill={getSeriesColor(s, sIdx)}
                    className="transition-opacity duration-150"
                    opacity={hoveredIdx === null || isHovered ? 1 : 0.6}
                  />
                );
              })}

              <text
                x={groupCenter}
                y={chartH - 6}
                textAnchor="middle"
                className="fill-muted-foreground text-xs"
              >
                {String(row[xKey])}
              </text>
            </g>
          );
        })}
      </svg>

      {hoveredIdx !== null && data[hoveredIdx] && (
        <ChartTooltip
          className="pointer-events-none absolute right-xs top-xs z-10 animate-in fade-in-0 duration-100"
          label={String(data[hoveredIdx][xKey])}
          indicator={tooltipIndicator}
          rows={series.map((s, sIdx) => ({
            label: s.label,
            value: valueFormatter(Number(data[hoveredIdx][s.key] ?? 0)),
            unit: s.unit,
            color: getSeriesColor(s, sIdx),
            icon: s.icon,
          }))}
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
  valueFormatter?: (value: number) => string;
  className?: string;
}

export function HorizontalBarChart({
  data,
  unit,
  valueFormatter = (v) => v.toLocaleString("ko-KR"),
  className,
}: HorizontalBarChartProps) {
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);
  const maxVal = Math.max(1, ...data.map((d) => d.value));

  return (
    <div
      className={cn("relative flex w-full flex-col gap-xs", className)}
      data-node-id="1999:12621"
    >
      {data.map((item, idx) => {
        const pct = Math.max(4, (item.value / maxVal) * 100);
        const color = item.color ?? PV_CHART_COLORS[idx % PV_CHART_COLORS.length];
        const isHovered = hoveredIdx === idx;
        return (
          <div
            key={item.label}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            className="grid cursor-pointer grid-cols-[56px_1fr] items-center gap-sm"
          >
            <span className="truncate text-right text-xs text-muted-foreground">
              {item.label}
            </span>
            <div className="h-[34px] w-full">
              <div
                className="h-full rounded-radius-sm transition-all duration-200 ease-[cubic-bezier(0.2,0,0,1)]"
                style={{
                  width: `${pct}%`,
                  backgroundColor: color,
                  opacity: hoveredIdx === null || isHovered ? 1 : 0.6,
                }}
              />
            </div>
          </div>
        );
      })}

      {hoveredIdx !== null && data[hoveredIdx] && (
        <ChartTooltip
          className="pointer-events-none absolute right-0 top-0 z-10 animate-in fade-in-0 duration-100"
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

export interface PieChartProps {
  data: PieChartSlice[];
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
  valueFormatter?: (value: number) => string;
  className?: string;
}

export function PieChart({
  data,
  size = 188,
  innerRadiusRatio = 0.62,
  centerValue,
  centerLabel,
  showLegend = false,
  separator = false,
  valueFormatter = (v) => v.toLocaleString("ko-KR"),
  className,
}: PieChartProps) {
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 4;
  const innerR = r * innerRadiusRatio;

  let cumulativeAngle = -Math.PI / 2;

  const slices = data.map((item, idx) => {
    const angle = (item.value / total) * Math.PI * 2;
    const startAngle = cumulativeAngle;
    const endAngle = cumulativeAngle + angle;
    cumulativeAngle = endAngle;

    const largeArc = angle > Math.PI ? 1 : 0;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);

    let d: string;
    if (innerR > 0) {
      const ix1 = cx + innerR * Math.cos(endAngle);
      const iy1 = cy + innerR * Math.sin(endAngle);
      const ix2 = cx + innerR * Math.cos(startAngle);
      const iy2 = cy + innerR * Math.sin(startAngle);
      d = `M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} L ${ix1} ${iy1} A ${innerR} ${innerR} 0 ${largeArc} 0 ${ix2} ${iy2} Z`;
    } else {
      d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
    }

    return {
      ...item,
      color: item.color ?? PV_CHART_COLORS[idx % PV_CHART_COLORS.length],
      idx,
      d,
      pct: Math.round((item.value / total) * 100),
    };
  });

  const activeSlice = hoveredIdx !== null ? slices[hoveredIdx] : null;

  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center gap-md",
        showLegend && "sm:flex-row",
        className
      )}
      data-node-id="1999:13457"
    >
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          role="img"
          aria-label={innerRadiusRatio > 0 ? "도넛 차트" : "파이 차트"}
        >
          {slices.map((s) => (
            <path
              key={s.name}
              d={s.d}
              fill={s.color}
              stroke={separator ? "rgb(var(--card))" : "none"}
              strokeWidth={separator ? 2 : 0}
              onMouseEnter={() => setHoveredIdx(s.idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="cursor-pointer transition-opacity duration-150"
              opacity={hoveredIdx === null || hoveredIdx === s.idx ? 1 : 0.55}
            />
          ))}
        </svg>

        {innerRadiusRatio > 0 && (centerValue !== undefined || centerLabel !== undefined) && (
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
      </div>

      {!showLegend && activeSlice && (
        <ChartTooltip
          className="pointer-events-none absolute right-0 top-0 z-10 animate-in fade-in-0 duration-100"
          rows={[
            {
              label: activeSlice.name,
              value: valueFormatter(activeSlice.value),
              unit: `(${activeSlice.pct}%)`,
              color: activeSlice.color,
            },
          ]}
        />
      )}

      {showLegend && (
        <div className="flex flex-col gap-2xs text-xs">
          {slices.map((s) => (
            <div
              key={s.name}
              onMouseEnter={() => setHoveredIdx(s.idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className={cn(
                "flex cursor-pointer items-center justify-between gap-md rounded-radius-sm px-xs py-2xs transition-colors",
                hoveredIdx === s.idx && "bg-muted"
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
  centerValue?: React.ReactNode;
  centerLabel?: React.ReactNode;
  className?: string;
}

export function RadialChart({
  data,
  size = 200,
  variant = "full",
  showGrid = false,
  centerValue,
  centerLabel,
  className,
}: RadialChartProps) {
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);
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
        className={cn("relative flex items-center justify-center", className)}
        data-node-id="1999:13634"
      >
        <div className="relative" style={{ width: size, height: size * 0.72 }}>
          <svg width={size} height={size * 0.72} role="img" aria-label="방사형 스택 차트">
            <path
              d={arc(180, 360)}
              fill="none"
              stroke="rgb(var(--border))"
              strokeWidth={14}
              strokeLinecap="round"
            />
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
          </svg>
          <div className="pointer-events-none absolute inset-x-0 bottom-sm flex flex-col items-center gap-3xs text-center">
            <span className="text-h2 tabular-nums text-foreground">
              {hoveredIdx !== null
                ? data[hoveredIdx].value.toLocaleString("ko-KR")
                : centerValue ?? total.toLocaleString("ko-KR")}
            </span>
            <span className="text-xs text-muted-foreground">
              {hoveredIdx !== null ? data[hoveredIdx].label : centerLabel}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Full 360도 (단일 Shape 또는 동심원 멀티 링)
  const outerR = size / 2 - strokeW / 2 - 6;

  return (
    <div
      className={cn("relative flex items-center justify-center", className)}
      data-node-id="1999:13634"
    >
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} role="img" aria-label="방사형 차트">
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
                transform={`rotate(-90 ${cx} ${cy})`}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="cursor-pointer"
              >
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
                  strokeDashoffset={dashOffset}
                  strokeLinecap="butt"
                  className="transition-all duration-300"
                  opacity={hoveredIdx === null || hoveredIdx === idx ? 1 : 0.45}
                />
              </g>
            );
          })}
        </svg>

        {(centerValue !== undefined || centerLabel !== undefined) && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3xs text-center">
            <span className="text-h2 tabular-nums text-foreground">
              {hoveredIdx !== null
                ? data[hoveredIdx].value.toLocaleString("ko-KR")
                : centerValue}
            </span>
            <span className="text-xs text-muted-foreground">
              {hoveredIdx !== null ? data[hoveredIdx].label : centerLabel}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

// ================= RadarChart (Figma .Radar Chart 1999:12670) =================
export interface RadarChartProps {
  data: Record<string, string | number>[];
  axisKey: string;
  series: ChartSeriesConfig[];
  size?: number;
  className?: string;
}

export function RadarChart({
  data,
  axisKey,
  series,
  size = 240,
  className,
}: RadarChartProps) {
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

  return (
    <div
      className={cn("flex items-center justify-center", className)}
      data-node-id="1999:12670"
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="overflow-visible"
        role="img"
        aria-label="레이더 차트"
      >
        {/* 다각형 그리드 */}
        {levels.map((lv) => {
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
              fill="none"
              stroke="currentColor"
              className="text-border"
              strokeWidth={1}
            />
          );
        })}

        {/* 방사 축선 + 축 라벨 */}
        {data.map((row, i) => {
          const edge = pointAt(i, maxR);
          const lbl = pointAt(i, maxR + 18);
          return (
            <g key={i}>
              <line
                x1={cx}
                y1={cy}
                x2={edge.x}
                y2={edge.y}
                stroke="currentColor"
                className="text-border"
                strokeWidth={1}
              />
              <text
                x={lbl.x}
                y={lbl.y + 4}
                textAnchor="middle"
                className="fill-muted-foreground text-xs"
              >
                {String(row[axisKey])}
              </text>
            </g>
          );
        })}

        {/* 시리즈 폴리곤 */}
        {series.map((s, sIdx) => {
          const color = getSeriesColor(s, sIdx);
          const poly = data
            .map((row, i) => {
              const v = Number(row[s.key] ?? 0);
              const p = pointAt(i, (v / maxVal) * maxR);
              return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
            })
            .join(" ");
          return (
            <polygon
              key={s.key}
              points={poly}
              fill={color}
              fillOpacity={sIdx === 0 ? 0.55 : 0.75}
              stroke={color}
              strokeWidth={1.5}
            />
          );
        })}
      </svg>
    </div>
  );
}
