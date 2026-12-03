import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * Chart — P.V UI Kit Chart 컴포넌트 세트 (Page 1999:12481)
 *
 * Figma P.V UI Kit의 블루 5단계 테마 팔레트(--chart-1 ~ --chart-5) 및 차트 전종을
 * 외부 의존성 없는 반응형 SVG로 1:1 재현:
 * - PV_CHART_COLORS: P.V UI Kit 공식 블루 5색 토큰 (#93c5fd → #3b82f6 → #2563eb → #1d4ed8 → #1e40af)
 * - ChartContainer: 카드 래퍼(헤더, 차트 영역, 범례, 하단 트렌드 푸터)
 * - ChartTooltip: Figma 6종 툴팁(default, noLabel, line, unit, icon, total footer)
 * - ChartLegend: 도트 기반 범례
 * - LineChart: 부드러운 Catmull-Rom 베지어 곡선(Line / Area), 연한 가로 실선 그리드
 * - BarChart: Vertical Bar 1(단일) / Vertical Bar 2(멀티 그룹) — 둥근 모서리 & 미니멀 그리드
 * - HorizontalBarChart: 가로 막대 차트 (카테고리별 블루 5단계 그라데이션)
 * - PieChart: Pie & Donut (경계선 없는 깔끔한 블루 5색, 중앙 대형 수치 슬롯, 외곽/내부 라벨 옵션)
 * - RadialChart: 단일 게이지(Shape), 멀티 링(Multi-ring), 반원 스택(Stacked)
 * - RadarChart: 다각형 거미줄 그리드 + 반투명 블루 레이어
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
  /** 인디케이터 형태: dot(사각 도트), line(세로 라인 바), none */
  indicator?: ChartTooltipIndicator;
  /** Advanced 변형: 하단 구분선 아래 합계(Total) 행 */
  footer?: {
    label: React.ReactNode;
    value: string | number;
    unit?: string;
  };
}

export const ChartTooltip = React.forwardRef<HTMLDivElement, ChartTooltipProps>(
  ({ label, rows, indicator = "dot", footer, className, ...props }, ref) => (
    <div
      ref={ref}
      data-node-id="1999:12689"
      className={cn(
        "min-w-[148px] rounded-radius-md border border-border bg-popover px-2.5 py-2 text-xs text-popover-foreground shadow-overlay",
        className
      )}
      {...props}
    >
      {label !== undefined && label !== null && (
        <div className="mb-1.5 font-medium text-foreground">{label}</div>
      )}
      <div className="flex flex-col gap-1">
        {rows.map((row, idx) => (
          <div key={idx} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5 text-muted-foreground">
              {row.icon ? (
                <span className="inline-flex size-3.5 shrink-0 items-center justify-center text-muted-foreground">
                  {row.icon}
                </span>
              ) : indicator === "dot" && row.color ? (
                <span
                  className="size-2 shrink-0 rounded-sm"
                  style={{ backgroundColor: row.color }}
                />
              ) : indicator === "line" && row.color ? (
                <span
                  className="h-3 w-0.5 shrink-0 rounded-full"
                  style={{ backgroundColor: row.color }}
                />
              ) : null}
              <span>{row.label}</span>
            </span>
            <span className="font-mono font-semibold tabular-nums text-foreground">
              {row.value}
              {row.unit && (
                <span className="ml-0.5 font-sans text-[11px] font-normal text-muted-foreground">
                  {row.unit}
                </span>
              )}
            </span>
          </div>
        ))}
      </div>
      {footer && (
        <div className="mt-1.5 flex items-center justify-between gap-4 border-t border-border pt-1.5">
          <span className="text-muted-foreground">{footer.label}</span>
          <span className="font-mono font-semibold tabular-nums text-foreground">
            {footer.value}
            {footer.unit && (
              <span className="ml-0.5 font-sans text-[11px] font-normal text-muted-foreground">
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
      series,
      headerAction,
      footerTitle,
      footerDescription,
      className,
      children,
      ...props
    },
    ref
  ) => (
    <div
      ref={ref}
      data-node-id="1999:12540"
      className={cn(
        "flex w-full flex-col gap-4 rounded-radius-xl border border-border bg-card p-5 text-card-foreground shadow-xs",
        className
      )}
      {...props}
    >
      {(title || description || headerAction) && (
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            {title && (
              <h3 className="text-sm font-semibold text-foreground">{title}</h3>
            )}
            {description && (
              <p className="text-xs text-muted-foreground">{description}</p>
            )}
          </div>
          {headerAction}
        </div>
      )}

      <div className="w-full">{children}</div>

      {series && series.length > 0 && <ChartLegend series={series} />}

      {(footerTitle || footerDescription) && (
        <div className="flex flex-col items-center gap-0.5 pt-1 text-center">
          {footerTitle && (
            <div className="text-xs font-medium text-foreground">{footerTitle}</div>
          )}
          {footerDescription && (
            <div className="text-xs text-muted-foreground">{footerDescription}</div>
          )}
        </div>
      )}
    </div>
  )
);
ChartContainer.displayName = "ChartContainer";

// ================= ChartLegend =================
export function ChartLegend({
  series,
  className,
}: {
  series: ChartSeriesConfig[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-center gap-4 pt-1",
        className
      )}
    >
      {series.map((s, idx) => (
        <div
          key={s.key}
          className="flex items-center gap-1.5 text-xs text-muted-foreground"
        >
          <span
            className="size-2 shrink-0 rounded-full"
            style={{ backgroundColor: getSeriesColor(s, idx) }}
          />
          <span>{s.label}</span>
        </div>
      ))}
    </div>
  );
}

// ================= Smooth Monotone Curve Helper =================
function buildSmoothPath(pts: { x: number; y: number }[]): string {
  if (pts.length === 0) return "";
  if (pts.length === 1) return `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  const d: string[] = [`M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`];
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
  /** 데이터 포인트 원형 마커 상시 표시 여부 (Figma 기본: false, 호버 시에만 노출) */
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
  const padL = 16;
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
                <stop offset="100%" stopColor={color} stopOpacity={0.02} />
              </linearGradient>
            );
          })}
        </defs>

        {/* Figma 스타일: Y축 숫자 없이 아주 연한 가로 실선 그리드 */}
        {gridLines.map((ratio) => {
          const y = padT + innerH * (1 - ratio);
          return (
            <line
              key={ratio}
              x1={padL}
              y1={y}
              x2={chartW - padR}
              y2={y}
              stroke="currentColor"
              className="text-border"
              strokeWidth={1}
              opacity={0.7}
            />
          );
        })}

        {/* 부드러운 베지어 곡선 시리즈 */}
        {series.map((s, sIdx) => {
          const color = getSeriesColor(s, sIdx);
          const pts = data.map((row, idx) =>
            getPoint(idx, Number(row[s.key] ?? 0))
          );
          if (pts.length === 0) return null;
          const curvePath = buildSmoothPath(pts);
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
                className="fill-muted-foreground text-[11px]"
              >
                {String(row[xKey])}
              </text>
            </g>
          );
        })}
      </svg>

      {hoveredIdx !== null && data[hoveredIdx] && (
        <ChartTooltip
          className="pointer-events-none absolute top-2 right-2 z-10 animate-in fade-in-0 duration-100"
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

// ================= BarChart (Figma .Vertical Bar Chart 1 & 2) =================
export interface BarChartProps {
  data: Record<string, string | number>[];
  xKey: string;
  series: ChartSeriesConfig[];
  height?: number;
  tooltipIndicator?: ChartTooltipIndicator;
  valueFormatter?: (value: number) => string;
  className?: string;
}

export function BarChart({
  data,
  xKey,
  series,
  height = 200,
  tooltipIndicator = "dot",
  valueFormatter = (v) => v.toLocaleString("ko-KR"),
  className,
}: BarChartProps) {
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);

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
  const padL = 12;
  const padR = 12;
  const padT = 12;
  const padB = 28;
  const innerW = chartW - padL - padR;
  const innerH = chartH - padT - padB;
  const groupW = innerW / Math.max(1, data.length);
  const barGap = 5;
  const maxBarW = series.length === 1 ? 48 : 22;
  const barW = Math.min(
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
        {/* Figma 스타일: 연한 가로 실선 그리드 */}
        {gridLines.map((ratio) => {
          const y = padT + innerH * (1 - ratio);
          return (
            <line
              key={ratio}
              x1={padL}
              y1={y}
              x2={chartW - padR}
              y2={y}
              stroke="currentColor"
              className="text-border"
              strokeWidth={1}
              opacity={0.7}
            />
          );
        })}

        {data.map((row, idx) => {
          const groupCenter = padL + groupW * idx + groupW / 2;
          const totalBarsW = series.length * barW + (series.length - 1) * barGap;
          const startX = groupCenter - totalBarsW / 2;
          const isHovered = hoveredIdx === idx;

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
                const x = startX + sIdx * (barW + barGap);
                const y = padT + innerH - h;
                return (
                  <rect
                    key={s.key}
                    x={x}
                    y={y}
                    width={Math.max(6, barW)}
                    height={h}
                    rx={6}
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
                className="fill-muted-foreground text-[11px]"
              >
                {String(row[xKey])}
              </text>
            </g>
          );
        })}
      </svg>

      {hoveredIdx !== null && data[hoveredIdx] && (
        <ChartTooltip
          className="pointer-events-none absolute top-2 right-2 z-10 animate-in fade-in-0 duration-100"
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

// ================= HorizontalBarChart (Figma .Horizontal Bar Chart) =================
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
      className={cn("relative flex w-full flex-col gap-2.5", className)}
      data-node-id="1999:12582"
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
            className="grid cursor-pointer grid-cols-[64px_1fr] items-center gap-3"
          >
            <span className="truncate text-right text-xs text-muted-foreground">
              {item.label}
            </span>
            <div className="h-7 w-full">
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
          className="pointer-events-none absolute top-0 right-0 z-10 animate-in fade-in-0 duration-100"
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

// ================= PieChart / DonutChart (Figma .Pie Chart & .Donut Chart) =================
export interface PieChartSlice {
  name: string;
  value: number;
  color?: string;
}

export interface PieChartProps {
  data: PieChartSlice[];
  size?: number;
  /** 도넛 내부 구멍 비율 (0 = Pie Chart, 0.6 = Donut Chart) */
  innerRadiusRatio?: number;
  /** 중앙 큰 숫자 (Donut Chart Label 변형) */
  centerValue?: React.ReactNode;
  /** 중앙 보조 라벨 (예: Visitors) */
  centerLabel?: React.ReactNode;
  /** 우측 범례 표시 여부 (Figma 기본: false, 하단 또는 호버 툴팁) */
  showLegend?: boolean;
  /** 슬라이스 경계선 표시 여부 (Figma 기본: false) */
  separator?: boolean;
  valueFormatter?: (value: number) => string;
  className?: string;
}

export function PieChart({
  data,
  size = 200,
  innerRadiusRatio = 0.6,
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
        "relative flex flex-col items-center justify-center gap-4",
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
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-2xl font-bold tracking-tight tabular-nums text-foreground">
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
          className="pointer-events-none absolute top-0 right-0 z-10 animate-in fade-in-0 duration-100"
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
        <div className="flex flex-col gap-1.5 text-xs">
          {slices.map((s) => (
            <div
              key={s.name}
              onMouseEnter={() => setHoveredIdx(s.idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className={cn(
                "flex cursor-pointer items-center justify-between gap-4 rounded-md px-2 py-1 transition-colors",
                hoveredIdx === s.idx && "bg-muted"
              )}
            >
              <span className="flex items-center gap-2 text-foreground">
                <span
                  className="size-2 shrink-0 rounded-full"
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

// ================= RadialChart (Figma .Radial Chart — Shape / Multi / Stacked) =================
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
  /** stacked = 반원 180도 게이지, full = 360도 원형 */
  variant?: "full" | "stacked";
  centerValue?: React.ReactNode;
  centerLabel?: React.ReactNode;
  className?: string;
}

export function RadialChart({
  data,
  size = 200,
  variant = "full",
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
          <div className="pointer-events-none absolute inset-x-0 bottom-3 flex flex-col items-center text-center">
            <span className="text-2xl font-bold tracking-tight tabular-nums text-foreground">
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
                  strokeWidth={strokeW}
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
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-2xl font-bold tracking-tight tabular-nums text-foreground">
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

// ================= RadarChart (Figma .Radar Chart) =================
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
  const levels = [0.25, 0.5, 0.75, 1];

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
      data-node-id="1999:12650"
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
                y={lbl.y + 3}
                textAnchor="middle"
                className="fill-muted-foreground text-[11px]"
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
