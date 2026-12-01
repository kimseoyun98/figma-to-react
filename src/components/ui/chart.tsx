import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * Chart — P.V UI Kit Chart 컴포넌트 (Page 1999:12481, Node 1999:12540)
 *
 * 제로 의존성(Zero-dependency) SVG 데이터 시각화 컴포넌트 세트:
 * - ChartContainer: 타이틀, 설명, 범례(Legend)를 포함하는 카드 컨테이너
 * - BarChart: 그룹/단일 수직 막대 차트 + 호버 툴팁
 * - LineChart: 부드러운 선/영역(area) 차트 + 호버 데이터 포인트 & 툴팁
 * - PieChart: 파이/도넛 차트 + 중앙 요약 슬롯 + 호버 하이라이트
 */

export interface ChartSeriesConfig {
  key: string;
  label: string;
  color: string;
}

export interface ChartContainerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  series?: ChartSeriesConfig[];
  headerAction?: React.ReactNode;
}

export const ChartContainer = React.forwardRef<
  HTMLDivElement,
  ChartContainerProps
>(({ title, description, series, headerAction, className, children, ...props }, ref) => (
  <div
    ref={ref}
    data-node-id="1999:12540"
    className={cn(
      "flex w-full flex-col gap-4 rounded-xl border border-border bg-card p-5 text-card-foreground shadow-xs",
      className
    )}
    {...props}
  >
    {(title || description || headerAction) && (
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          {title && <h3 className="text-sm font-semibold text-foreground">{title}</h3>}
          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}
        </div>
        {headerAction}
      </div>
    )}

    <div className="w-full">{children}</div>

    {series && series.length > 0 && <ChartLegend series={series} />}
  </div>
));
ChartContainer.displayName = "ChartContainer";

export function ChartLegend({
  series,
  className,
}: {
  series: ChartSeriesConfig[];
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-center justify-center gap-4 pt-1", className)}>
      {series.map((s) => (
        <div key={s.key} className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span
            className="size-2.5 rounded-[3px] shrink-0"
            style={{ backgroundColor: s.color }}
          />
          <span>{s.label}</span>
        </div>
      ))}
    </div>
  );
}

// ================= BarChart =================
export interface BarChartProps {
  data: Record<string, string | number>[];
  xKey: string;
  series: ChartSeriesConfig[];
  height?: number;
  valueFormatter?: (value: number) => string;
  className?: string;
}

export function BarChart({
  data,
  xKey,
  series,
  height = 220,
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

  const gridLines = [0, 0.25, 0.5, 0.75, 1];
  const chartW = 520;
  const chartH = height;
  const padL = 40;
  const padR = 12;
  const padT = 12;
  const padB = 26;
  const innerW = chartW - padL - padR;
  const innerH = chartH - padT - padB;
  const groupW = innerW / Math.max(1, data.length);
  const barGap = 4;
  const barW = Math.min(28, (groupW - 16 - barGap * (series.length - 1)) / Math.max(1, series.length));

  return (
    <div className={cn("relative w-full", className)} data-node-id="1999:12561">
      <svg
        viewBox={`0 0 ${chartW} ${chartH}`}
        className="w-full overflow-visible"
        role="img"
        aria-label="막대 차트"
      >
        {/* Y축 그리드 라인 */}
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
                strokeDasharray={ratio === 0 ? undefined : "3 3"}
              />
              <text
                x={padL - 8}
                y={y + 3}
                textAnchor="end"
                className="fill-muted-foreground text-[10px]"
              >
                {tickVal}
              </text>
            </g>
          );
        })}

        {/* 막대 그룹 */}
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
              {/* 호버 배경 밴드 */}
              <rect
                x={padL + groupW * idx + 4}
                y={padT}
                width={Math.max(0, groupW - 8)}
                height={innerH}
                rx={6}
                className={cn(
                  "fill-secondary transition-opacity duration-150",
                  isHovered ? "opacity-60" : "opacity-0"
                )}
              />

              {series.map((s, sIdx) => {
                const val = Number(row[s.key] ?? 0);
                const h = Math.max(2, (val / maxVal) * innerH);
                const x = startX + sIdx * (barW + barGap);
                const y = padT + innerH - h;
                return (
                  <rect
                    key={s.key}
                    x={x}
                    y={y}
                    width={Math.max(4, barW)}
                    height={h}
                    rx={4}
                    fill={s.color}
                    className="transition-opacity duration-150"
                    opacity={hoveredIdx === null || isHovered ? 1 : 0.55}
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

      {/* 호버 툴팁 */}
      {hoveredIdx !== null && data[hoveredIdx] && (
        <div
          className="pointer-events-none absolute top-2 right-2 z-10 min-w-[140px] rounded-[10px] border border-border bg-popover p-2.5 text-xs shadow-overlay animate-in fade-in-0 duration-100"
          data-node-id="1999:12689"
        >
          <div className="mb-1.5 font-semibold text-foreground">
            {String(data[hoveredIdx][xKey])}
          </div>
          <div className="flex flex-col gap-1">
            {series.map((s) => (
              <div key={s.key} className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <span
                    className="size-2 rounded-[2px]"
                    style={{ backgroundColor: s.color }}
                  />
                  {s.label}
                </span>
                <span className="font-mono font-semibold text-foreground">
                  {valueFormatter(Number(data[hoveredIdx][s.key] ?? 0))}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ================= LineChart (Line / Area) =================
export interface LineChartProps {
  data: Record<string, string | number>[];
  xKey: string;
  series: ChartSeriesConfig[];
  height?: number;
  /** 면적 채우기(Area Chart) 여부 */
  area?: boolean;
  valueFormatter?: (value: number) => string;
  className?: string;
}

export function LineChart({
  data,
  xKey,
  series,
  height = 220,
  area = false,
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
  const padL = 40;
  const padR = 16;
  const padT = 14;
  const padB = 26;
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
          {series.map((s) => (
            <linearGradient
              key={s.key}
              id={`area-${uid}-${s.key}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor={s.color} stopOpacity={0.28} />
              <stop offset="100%" stopColor={s.color} stopOpacity={0.02} />
            </linearGradient>
          ))}
        </defs>

        {/* 그리드 라인 */}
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
                strokeDasharray={ratio === 0 ? undefined : "3 3"}
              />
              <text
                x={padL - 8}
                y={y + 3}
                textAnchor="end"
                className="fill-muted-foreground text-[10px]"
              >
                {tickVal}
              </text>
            </g>
          );
        })}

        {/* 시리즈 선 / 면적 */}
        {series.map((s) => {
          const pts = data.map((row, idx) =>
            getPoint(idx, Number(row[s.key] ?? 0))
          );
          if (pts.length === 0) return null;
          const linePath = pts
            .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
            .join(" ");
          const areaPath = `${linePath} L ${pts[pts.length - 1].x.toFixed(1)} ${(padT + innerH).toFixed(1)} L ${pts[0].x.toFixed(1)} ${(padT + innerH).toFixed(1)} Z`;

          return (
            <g key={s.key}>
              {area && <path d={areaPath} fill={`url(#area-${uid}-${s.key})`} />}
              <path
                d={linePath}
                fill="none"
                stroke={s.color}
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {pts.map((p, i) => (
                <circle
                  key={i}
                  cx={p.x}
                  cy={p.y}
                  r={hoveredIdx === i ? 4.5 : 2.5}
                  fill={s.color}
                  stroke="rgb(var(--card))"
                  strokeWidth={1.5}
                  className="transition-all duration-150"
                />
              ))}
            </g>
          );
        })}

        {/* 호버 크로스헤어 & 투명 히트영역 */}
        {data.map((row, idx) => {
          const x = padL + idx * stepX;
          const hitW = Math.max(20, stepX);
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
                  className="text-muted-foreground/40"
                  strokeWidth={1}
                  strokeDasharray="3 3"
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
        <div
          className="pointer-events-none absolute top-2 right-2 z-10 min-w-[140px] rounded-[10px] border border-border bg-popover p-2.5 text-xs shadow-overlay animate-in fade-in-0 duration-100"
          data-node-id="1999:12689"
        >
          <div className="mb-1.5 font-semibold text-foreground">
            {String(data[hoveredIdx][xKey])}
          </div>
          <div className="flex flex-col gap-1">
            {series.map((s) => (
              <div key={s.key} className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <span
                    className="size-2 rounded-full"
                    style={{ backgroundColor: s.color }}
                  />
                  {s.label}
                </span>
                <span className="font-mono font-semibold text-foreground">
                  {valueFormatter(Number(data[hoveredIdx][s.key] ?? 0))}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ================= PieChart / DonutChart =================
export interface PieChartSlice {
  name: string;
  value: number;
  color: string;
}

export interface PieChartProps {
  data: PieChartSlice[];
  size?: number;
  /** 도넛 내부 구멍 반지름 비율 (0 = 파이, 0.62 = 도넛) */
  innerRadiusRatio?: number;
  centerLabel?: React.ReactNode;
  centerValue?: React.ReactNode;
  className?: string;
}

export function PieChart({
  data,
  size = 190,
  innerRadiusRatio = 0.62,
  centerLabel,
  centerValue,
  className,
}: PieChartProps) {
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 8;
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
      idx,
      d,
      pct: Math.round((item.value / total) * 100),
    };
  });

  const activeSlice = hoveredIdx !== null ? slices[hoveredIdx] : null;

  return (
    <div
      className={cn("flex flex-col items-center gap-4 sm:flex-row sm:justify-center", className)}
      data-node-id="1999:13457"
    >
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label="원형 차트">
          {slices.map((s) => (
            <path
              key={s.name}
              d={s.d}
              fill={s.color}
              stroke="rgb(var(--card))"
              strokeWidth={2}
              onMouseEnter={() => setHoveredIdx(s.idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="cursor-pointer transition-opacity duration-150"
              opacity={hoveredIdx === null || hoveredIdx === s.idx ? 1 : 0.45}
            />
          ))}
        </svg>

        {innerRadiusRatio > 0 && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-lg font-bold text-foreground">
              {activeSlice ? `${activeSlice.pct}%` : centerValue ?? total.toLocaleString("ko-KR")}
            </span>
            <span className="text-[11px] text-muted-foreground">
              {activeSlice ? activeSlice.name : centerLabel ?? "전체"}
            </span>
          </div>
        )}
      </div>

      {/* 우측 범례 목록 */}
      <div className="flex flex-col gap-2 text-xs">
        {slices.map((s) => (
          <div
            key={s.name}
            onMouseEnter={() => setHoveredIdx(s.idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            className={cn(
              "flex cursor-pointer items-center justify-between gap-4 rounded-md px-2 py-1 transition-colors",
              hoveredIdx === s.idx && "bg-secondary"
            )}
          >
            <span className="flex items-center gap-2 text-foreground">
              <span
                className="size-2.5 rounded-[3px] shrink-0"
                style={{ backgroundColor: s.color }}
              />
              {s.name}
            </span>
            <span className="font-mono font-medium text-muted-foreground">
              {s.pct}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
