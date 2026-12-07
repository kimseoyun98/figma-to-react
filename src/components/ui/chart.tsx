import * as React from "react";
import { cn } from "../../lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card";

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
export type ChartTooltipIndicator = "dot" | "line" | "dashed" | "none";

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
  /** 인디케이터 형태: `dot`(10×10 r=2 사각 도트), `line`(2×12 세로 라인 바), `dashed`(점선 세로 바), `none` */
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
            indicator === "line" || indicator === "dashed" ? "mb-2xs" : "mb-xs"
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
                indicator === "line" || indicator === "dashed" ? "gap-2xs" : "gap-xs",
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
              ) : indicator === "dashed" && row.color ? (
                <span
                  className="h-3 w-0 shrink-0 border-l-[1.5px] border-dashed"
                  style={{ borderColor: row.color }}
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
  /** `default`: shadcn/ui 표준 카드 헤더 / `bordered`: Figma Examples 상단 구분선 바 */
  headerVariant?: "default" | "bordered";
  /** 기본 헤더 하단에 구분선 표시 (`Area Chart - Interactive` 등) */
  headerBorder?: boolean;
  /** 헤더 전체를 패딩 없이 좌(타이틀)·우(플러시 액션)로 분할 (`Bar/Line Chart - Interactive`) */
  flushHeader?: boolean;
  /** 헤더 정렬 (`left`: Area/Bar/Line 기본, `center`: Pie/Radar/Radial) */
  headerAlign?: "left" | "center";
  /** 푸터 정렬 (`left`: Area/Bar/Line 기본, `center`: Pie/Radar/Radial) */
  footerAlign?: "left" | "center";
  series?: ChartSeriesConfig[];
  headerAction?: React.ReactNode;
  /** 하단 요약/트렌드 푸터 제목 */
  footerTitle?: React.ReactNode;
  /** 하단 요약/트렌드 푸터 보조 설명 */
  footerDescription?: React.ReactNode;
  contentClassName?: string;
}

export const ChartContainer = React.forwardRef<HTMLDivElement, ChartContainerProps>(
  (
    {
      title,
      description,
      icon,
      headerVariant = "default",
      headerBorder = false,
      flushHeader = false,
      headerAlign = "left",
      footerAlign,
      series,
      headerAction,
      footerTitle,
      footerDescription,
      contentClassName,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const isBordered = headerVariant === "bordered";
    const resolvedFooterAlign = footerAlign ?? (isBordered ? "center" : headerAlign);
    const hasHeader = Boolean(title || description || headerAction);
    const hasFooter = Boolean(footerTitle || footerDescription);

    return (
      <Card
        ref={ref}
        data-node-id="1999:12540"
        spacing="none"
        className={cn("overflow-visible", className)}
        {...props}
      >
        {hasHeader &&
          (isBordered ? (
            <CardHeader
              divider
              className="flex-row items-center justify-between gap-sm px-md py-sm"
            >
              <div className="flex items-center gap-xs text-xs text-muted-foreground">
                {icon && (
                  <span className="inline-flex size-sm shrink-0 items-center justify-center">
                    {icon}
                  </span>
                )}
                {title && <span className="font-normal">{title}</span>}
              </div>
              {headerAction}
            </CardHeader>
          ) : flushHeader ? (
            <CardHeader
              divider
              className="flex-col items-stretch gap-0 overflow-hidden rounded-t-radius-xl p-0 sm:flex-row"
            >
              <div className="flex flex-1 flex-col justify-center gap-3xs px-xl py-md sm:py-lg">
                {title && <CardTitle>{title}</CardTitle>}
                {description && <CardDescription>{description}</CardDescription>}
              </div>
              {headerAction && (
                <div className="flex shrink-0 items-stretch border-t border-border sm:border-l sm:border-t-0">
                  {headerAction}
                </div>
              )}
            </CardHeader>
          ) : (
            <CardHeader
              divider={headerBorder}
              className={cn(
                headerBorder
                  ? "flex-col gap-sm px-xl py-lg sm:flex-row sm:items-center sm:justify-between"
                  : headerAlign === "center"
                    ? "items-center gap-3xs px-xl pb-0 pt-xl text-center"
                    : "flex-row items-start justify-between gap-sm px-xl pb-0 pt-xl"
              )}
            >
              <div
                className={cn(
                  "flex flex-col gap-3xs",
                  headerAlign === "center" && !headerAction && "items-center text-center"
                )}
              >
                {title && (
                  <CardTitle className="flex items-center gap-xs">
                    {icon && (
                      <span className="inline-flex size-md shrink-0 items-center justify-center text-muted-foreground">
                        {icon}
                      </span>
                    )}
                    <span>{title}</span>
                  </CardTitle>
                )}
                {description && <CardDescription>{description}</CardDescription>}
              </div>
              {headerAction}
            </CardHeader>
          ))}

        <CardContent
          className={cn(
            "w-full flex-1",
            isBordered
              ? "gap-xl p-xl"
              : headerBorder || flushHeader
                ? "gap-md px-md py-lg sm:px-xl sm:py-xl"
                : hasFooter
                  ? "gap-md px-xl py-lg"
                  : "gap-md p-xl",
            contentClassName
          )}
        >
          <div className="w-full">{children}</div>

          {series && series.length > 0 && <ChartLegend series={series} />}
        </CardContent>

        {hasFooter && (
          <CardFooter
            className={cn(
              "flex-col gap-2xs text-sm",
              isBordered ? "px-xl pb-xl pt-0" : "px-xl pb-xl pt-0",
              resolvedFooterAlign === "center"
                ? "items-center text-center"
                : "items-start text-left"
            )}
          >
            {footerTitle && (
              <div className="flex items-center gap-xs font-medium leading-none text-foreground">
                {footerTitle}
              </div>
            )}
            {footerDescription && (
              <div className="leading-none text-muted-foreground">
                {footerDescription}
              </div>
            )}
          </CardFooter>
        )}
      </Card>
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
        "flex flex-wrap items-center justify-center gap-md pt-2xs",
        className
      )}
    >
      {series.map((s, idx) => (
        <div
          key={s.key}
          className="flex items-center gap-1.5 text-xs text-foreground"
        >
          {s.icon ? (
            <span className="inline-flex size-3.5 shrink-0 items-center justify-center text-muted-foreground">
              {s.icon}
            </span>
          ) : (
            <span
              className="size-xs shrink-0 rounded-sm"
              style={{ backgroundColor: getSeriesColor(s, idx) }}
            />
          )}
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
  /** 면적 채우기에 세로 그라데이션 적용 여부 (기본: `true`, `false`면 단색 반투명 0.4) */
  gradient?: boolean;
  /** 선형 보간 방식: `smooth`(곡선) · `linear`(직선) · `step`(계단형) */
  curve?: ChartCurveType;
  /** 가로 그리드선 표시 여부 (기본: `true`) */
  showGrid?: boolean;
  /** X축 라벨 표시 여부 (기본: `true`) */
  showXAxis?: boolean;
  /** Y축 눈금 표시 여부 (기본: `false`) */
  showYAxis?: boolean;
  /** 데이터 포인트 원형 마커 상시 표시 여부 (기본: `false`, 호버 시 노출) */
  showDots?: boolean;
  /** 데이터 포인트별 개별 색상 배열 (`Line Chart - Dots Colors`) */
  dotColors?: string[];
  /** 커스텀 도트 SVG 렌더러 (`Line Chart - Custom Dots`) */
  customDot?: (pt: {
    x: number;
    y: number;
    idx: number;
    value: number;
    color: string;
    row: Record<string, string | number>;
  }) => React.ReactNode;
  /** 포인트 상단 수치/텍스트 라벨 표시 여부 (`Line Chart - Label`) */
  showLabels?: boolean;
  /** 포인트 상단 라벨에 사용할 데이터 키 (미지정 시 수치 표시) */
  labelKey?: string;
  /** 호버 수직 가이드선 표시 여부 (기본: `true`) */
  showCursor?: boolean;
  /** X축 라벨 표시 간격 (데이터가 많을 때 자동 간격 계산) */
  xTickInterval?: number;
  /** SVG 내부 좌표계 너비 (기본: `520`, 풀폭 대시보드 카드는 `960` 권장) */
  viewBoxWidth?: number;
  /** 마운트·데이터 전환 시 모션 활성화 여부 (기본: `true`) */
  animated?: boolean;
  /** 툴팁 인디케이터 형태 */
  tooltipIndicator?: ChartTooltipIndicator;
  /** 툴팁 상단 라벨 숨김 여부 */
  tooltipHideLabel?: boolean;
  /** 툴팁 상단 라벨 포매터 */
  tooltipLabelFormatter?: (row: Record<string, string | number>) => React.ReactNode;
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
  customDot,
  showLabels = false,
  labelKey,
  showCursor = true,
  xTickInterval,
  viewBoxWidth = 520,
  animated = true,
  tooltipIndicator = "dot",
  tooltipHideLabel = false,
  tooltipLabelFormatter,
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
                <stop offset="5%" stopColor={color} stopOpacity={0.8} />
                <stop offset="95%" stopColor={color} stopOpacity={0.1} />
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
                  fillOpacity={gradient ? 1 : 0.4}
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
                const visible = showDots || Boolean(customDot) || hoveredIdx === i;
                const dotFill = dotColors ? dotColors[i % dotColors.length] : color;
                const rawVal = Number(data[i]?.[s.key] ?? 0);
                const pointDelay = Math.min(280 + i * 45, 760);
                const labelText =
                  labelKey && data[i]?.[labelKey] !== undefined
                    ? String(data[i][labelKey])
                    : valueFormatter(rawVal);

                return (
                  <g key={i}>
                    {visible &&
                      (customDot ? (
                        <g
                          key={`cdot-${animKey}-${i}`}
                          className={cn(
                            animated && revealed && "animate-chart-fade"
                          )}
                          style={
                            !revealed
                              ? { opacity: 0 }
                              : animated
                                ? { animationDelay: `${pointDelay}ms` }
                                : undefined
                          }
                        >
                          {customDot({
                            x: p.x,
                            y: p.y,
                            idx: i,
                            value: rawVal,
                            color: dotFill,
                            row: data[i],
                          })}
                        </g>
                      ) : (
                        <circle
                          key={`dot-${animKey}-${i}`}
                          cx={p.x}
                          cy={p.y}
                          r={hoveredIdx === i ? 5 : dotColors ? 4 : 3.5}
                          fill={dotFill}
                          stroke="rgb(var(--card))"
                          strokeWidth={dotColors ? 1.5 : 2}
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
                      ))}
                    {showLabels && (
                      <text
                        key={`lbl-${animKey}-${i}`}
                        x={p.x}
                        y={p.y - 10}
                        textAnchor="middle"
                        className={cn(
                          "fill-foreground text-[11px] font-medium",
                          !labelKey && "font-mono tabular-nums",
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
                        {labelText}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* 부드럽게 이동하는 호버 크로스헤어 */}
        {showCursor && hoveredIdx !== null && data[hoveredIdx] && (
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
          label={
            tooltipHideLabel
              ? undefined
              : tooltipLabelFormatter
                ? tooltipLabelFormatter(data[hoveredIdx])
                : String(data[hoveredIdx][xKey])
          }
          indicator={tooltipIndicator}
          rows={series.map((s, sIdx) => {
            const rawVal = Number(data[hoveredIdx][s.key] ?? 0);
            const rowColor =
              dotColors && series.length === 1
                ? dotColors[hoveredIdx % dotColors.length]
                : getSeriesColor(s, sIdx);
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
                color: rowColor,
                icon: s.icon,
              };
            }
            return {
              label: s.label,
              value: valueFormatter(rawVal),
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

// ================= BarChart (Figma .Vertical Bar Chart 1 & 2 / Stacked) =================
function buildRoundedRectPath(
  x: number,
  y: number,
  w: number,
  h: number,
  radii: [number, number, number, number]
): string {
  const maxR = Math.min(w / 2, h / 2);
  const [tl, tr, br, bl] = radii.map((r) => Math.max(0, Math.min(r, maxR)));
  return [
    `M ${(x + tl).toFixed(2)} ${y.toFixed(2)}`,
    `H ${(x + w - tr).toFixed(2)}`,
    tr > 0 ? `Q ${(x + w).toFixed(2)} ${y.toFixed(2)} ${(x + w).toFixed(2)} ${(y + tr).toFixed(2)}` : "",
    `V ${(y + h - br).toFixed(2)}`,
    br > 0 ? `Q ${(x + w).toFixed(2)} ${(y + h).toFixed(2)} ${(x + w - br).toFixed(2)} ${(y + h).toFixed(2)}` : "",
    `H ${(x + bl).toFixed(2)}`,
    bl > 0 ? `Q ${x.toFixed(2)} ${(y + h).toFixed(2)} ${x.toFixed(2)} ${(y + h - bl).toFixed(2)}` : "",
    `V ${(y + tl).toFixed(2)}`,
    tl > 0 ? `Q ${x.toFixed(2)} ${y.toFixed(2)} ${(x + tl).toFixed(2)} ${y.toFixed(2)}` : "",
    "Z",
  ]
    .filter(Boolean)
    .join(" ");
}

export interface BarChartProps {
  data: Record<string, string | number>[];
  xKey: string;
  series: ChartSeriesConfig[];
  height?: number;
  /** 누적 막대(Bar Chart - Stacked) 여부 (기본: `false`) */
  stacked?: boolean;
  /** 가로 그리드선 표시 여부 (기본: `true`) */
  showGrid?: boolean;
  /** X축 라벨 표시 여부 (기본: `true`) */
  showXAxis?: boolean;
  /** Y축 눈금 표시 여부 (기본: `false`) */
  showYAxis?: boolean;
  /** 막대 상단(또는 음수 하단) 수치/텍스트 라벨 표시 여부 (`Bar Chart - Label`) */
  showLabels?: boolean;
  /** 막대 라벨에 사용할 데이터 키 (예: `Bar Chart - Negative`의 `"month"`) */
  labelKey?: string;
  /** 강조할 막대 인덱스 (`Bar Chart - Active`) */
  activeIndex?: number;
  /** 음수 막대(0 기준선 양방향) 지원 여부 (`Bar Chart - Negative`, 음수 데이터 감지 시 자동 활성) */
  allowNegative?: boolean;
  /** 음수 막대 색상 (기본: `rgb(var(--destructive))`) */
  negativeColor?: string;
  /** 단일 시리즈일 때 막대별 개별 색상 배열 (`Bar Chart - Mixed / Active`) */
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
  /** 툴팁 상단 라벨 숨김 여부 */
  tooltipHideLabel?: boolean;
  /** 고정 커스텀 툴팁 헤더 라벨 (`Tooltip - Custom Label`) */
  tooltipLabel?: React.ReactNode;
  /** 툴팁 헤더 라벨 포매터 (`Tooltip - Label Formatter`) */
  tooltipLabelFormatter?: (row: Record<string, string | number>) => React.ReactNode;
  /** 툴팁 행 라벨 색상 톤 */
  tooltipLabelTone?: "default" | "muted";
  /** 툴팁 하단 합계 푸터 (`Tooltip - Advanced`) */
  tooltipFooterTotal?: { label: React.ReactNode; unit?: string };
  /** 호버 전 기본으로 표시해 둘 툴팁 막대 인덱스 (Tooltip 쇼케이스 카드용) */
  defaultActiveIdx?: number;
  valueFormatter?: (value: number) => string;
  className?: string;
}

export function BarChart({
  data,
  xKey,
  series,
  height = 200,
  stacked = false,
  showGrid = true,
  showXAxis = true,
  showYAxis = false,
  showLabels = false,
  labelKey,
  activeIndex,
  allowNegative = false,
  negativeColor = "rgb(var(--destructive))",
  barColors,
  barRadius = 6,
  xTickInterval,
  viewBoxWidth = 520,
  animated = true,
  tooltipIndicator = "dot",
  tooltipHideLabel = false,
  tooltipLabel,
  tooltipLabelFormatter,
  tooltipLabelTone = "muted",
  tooltipFooterTotal,
  defaultActiveIdx,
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
  const padB = showXAxis ? (showLabels && hasNegative ? 36 : 28) : showLabels && hasNegative ? 20 : 12;
  const innerW = chartW - padL - padR;
  const innerH = chartH - padT - padB;
  const zeroY = padT + (maxVal / range) * innerH;
  const groupW = innerW / Math.max(1, data.length);
  const barGap = 5;
  const maxBarW = stacked || series.length === 1 ? 52 : 24;
  const barW = stacked
    ? Math.min(maxBarW, Math.max(3, groupW - (data.length > 20 ? 3 : data.length > 12 ? 4 : 16)))
    : Math.min(
        maxBarW,
        Math.max(
          3,
          (groupW - (data.length > 20 ? 3 : data.length > 12 ? 4 : 16) - barGap * (series.length - 1)) /
            Math.max(1, series.length)
        )
      );
  const gridLines = [0, 0.25, 0.5, 0.75, 1];
  const tickStep =
    xTickInterval ?? (data.length > 12 ? Math.max(1, Math.ceil(data.length / 7)) : 1);

  const tooltipIdx = hoveredIdx ?? (defaultActiveIdx !== undefined ? defaultActiveIdx : null);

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
        {(showGrid || showYAxis) &&
          gridLines.map((ratio) => {
            const y = padT + innerH * (1 - ratio);
            const tickVal = Math.round(minVal + range * ratio);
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
            className="text-border"
            strokeWidth={1}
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
            showXAxis && (idx % tickStep === 0 || (tickStep > 1 && idx === data.length - 1));
          let stackedBottomY = zeroY;
          const stackedTotal = stacked
            ? series.reduce((acc, s) => acc + Number(row[s.key] ?? 0), 0)
            : 0;

          const baseOpacity =
            hoveredIdx !== null
              ? isHovered
                ? 1
                : 0.65
              : 1;

          const colDelay = data.length > 12 ? Math.min(idx * 10, 520) : idx * 55;

          return (
            <g
              key={idx}
              onMouseEnter={() => setHoveredIdx(idx)}
              className="cursor-pointer"
            >
              <rect
                x={padL + groupW * idx + 1}
                y={padT}
                width={Math.max(2, groupW - 2)}
                height={innerH}
                rx={4}
                className={cn(
                  "fill-muted transition-opacity duration-150",
                  isHovered ? "opacity-60" : "opacity-0"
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
                const w = Math.max(3, barW);

                const radii: [number, number, number, number] = stacked
                  ? series.length === 1
                    ? [barRadius, barRadius, barRadius, barRadius]
                    : sIdx === 0
                      ? [0, 0, barRadius, barRadius]
                      : sIdx === series.length - 1
                        ? [barRadius, barRadius, 0, 0]
                        : [0, 0, 0, 0]
                  : [barRadius, barRadius, barRadius, barRadius];

                const barLabel =
                  labelKey && row[labelKey] !== undefined
                    ? String(row[labelKey])
                    : valueFormatter(val);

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
                    <path
                      d={buildRoundedRectPath(x, y, w, h, radii)}
                      fill={fill}
                      fillOpacity={isActive ? 0.8 : 1}
                      stroke={isActive ? fill : "none"}
                      strokeWidth={isActive ? 2 : 0}
                      strokeDasharray={isActive ? "4 4" : undefined}
                      strokeDashoffset={isActive ? 4 : undefined}
                      className="transition-[opacity,fill] duration-200"
                      opacity={baseOpacity}
                    />
                    {showLabels && !stacked && (
                      <text
                        x={x + w / 2}
                        y={isNeg ? y + h + 13 : y - 6}
                        textAnchor="middle"
                        className={cn(
                          "fill-foreground text-[11px] font-medium",
                          !labelKey && "font-mono tabular-nums"
                        )}
                      >
                        {barLabel}
                      </text>
                    )}
                  </g>
                );
              })}

              {showLabels && stacked && (
                <text
                  x={groupCenter}
                  y={stackedBottomY - 6}
                  textAnchor="middle"
                  className={cn(
                    "fill-foreground font-mono text-[11px] font-medium tabular-nums",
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

      {tooltipIdx !== null && data[tooltipIdx] && (
        <FloatingChartTooltip
          pointer={hoveredIdx !== null ? pointer : null}
          anchorXPct={((padL + groupW * tooltipIdx + groupW / 2) / chartW) * 100}
          anchorYPct={28}
          label={
            tooltipHideLabel
              ? undefined
              : tooltipLabel !== undefined
                ? tooltipLabel
                : tooltipLabelFormatter
                  ? tooltipLabelFormatter(data[tooltipIdx])
                  : String(data[tooltipIdx][xKey])
          }
          indicator={tooltipIndicator}
          labelTone={tooltipLabelTone}
          rows={series.map((s, sIdx) => {
            const val = Number(data[tooltipIdx][s.key] ?? 0);
            const rowColor =
              val < 0
                ? negativeColor
                : barColors && series.length === 1
                  ? barColors[tooltipIdx % barColors.length]
                  : getSeriesColor(s, sIdx);
            return {
              label: s.label,
              value: valueFormatter(val),
              unit: s.unit,
              color: rowColor,
              icon: s.icon,
            };
          })}
          footer={
            tooltipFooterTotal
              ? {
                  label: tooltipFooterTotal.label,
                  value: valueFormatter(
                    series.reduce((sum, s) => sum + Number(data[tooltipIdx][s.key] ?? 0), 0)
                  ),
                  unit: tooltipFooterTotal.unit,
                }
              : undefined
          }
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
  /** 세로 그리드선 표시 여부 (`Bar Chart - Custom Label`) */
  showVerticalGrid?: boolean;
  /** 마운트·데이터 전환 시 모션 활성화 여부 (기본: `true`) */
  animated?: boolean;
  tooltipIndicator?: ChartTooltipIndicator;
  valueFormatter?: (value: number) => string;
  className?: string;
}

export function HorizontalBarChart({
  data,
  unit,
  showValues = false,
  labelInside = false,
  showVerticalGrid = false,
  animated = true,
  tooltipIndicator = "dot",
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
      {showVerticalGrid && (
        <div className="pointer-events-none absolute inset-y-0 left-0 right-0 flex justify-between">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="h-full w-px bg-border/60" />
          ))}
        </div>
      )}

      {data.map((item, idx) => {
        const pct = Math.max(labelInside ? 24 : 4, (item.value / maxVal) * (labelInside ? 86 : 100));
        const color = item.color ?? PV_CHART_COLORS[idx % PV_CHART_COLORS.length];
        const isHovered = hoveredIdx === idx;
        return (
          <div
            key={item.label}
            onMouseEnter={() => setHoveredIdx(idx)}
            className={cn(
              "relative z-10 grid cursor-pointer items-center gap-sm",
              labelInside
                ? "grid-cols-1"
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
            <div className="flex h-[32px] w-full items-center gap-xs">
              <div
                className={cn(
                  "flex h-full items-center overflow-hidden rounded-radius-sm",
                  labelInside && "px-sm"
                )}
                style={{
                  width: revealed ? `${pct}%` : "0%",
                  backgroundColor: color,
                  opacity: hoveredIdx === null || isHovered ? 1 : 0.65,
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
              {labelInside && showValues && (
                <span className="shrink-0 font-mono text-xs font-medium tabular-nums text-foreground">
                  {valueFormatter(item.value)}
                  {unit ? ` ${unit}` : ""}
                </span>
              )}
            </div>
            {!labelInside && showValues && (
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
          indicator={tooltipIndicator}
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
  /** 슬라이스 경계선 표시 여부 (기본: `false`) */
  separator?: boolean;
  /** 슬라이스 경계선 두께 (기본: `separator` 활성 시 `2`) */
  strokeWidth?: number;
  /** 슬라이스 라벨 표시 여부 (`Pie Chart - Label`) */
  showLabels?: boolean;
  /** 슬라이스 라벨 형식 (기본: `"value"`) */
  labelType?: PieLabelType;
  /** 슬라이스 라벨 위치 (`inside`: 조각 안쪽, `outside`: 조각 바깥쪽) */
  labelPosition?: "inside" | "outside";
  /** 외부에서 고정 강조할 슬라이스 인덱스 (`Pie Chart - Donut Active / Interactive`) */
  activeIndex?: number;
  /** 호버 또는 `activeIndex` 슬라이스를 바깥으로 돌출 강조 (`Pie Chart - Donut Active`) */
  expandOnHover?: boolean;
  /** 활성 슬라이스 강조 형태: `expand`(단일 돌출) · `halo`(돌출 + 외곽 이중 아크, `Pie Chart - Interactive`) */
  activeShape?: "expand" | "halo";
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
  strokeWidth,
  showLabels = false,
  labelType = "value",
  labelPosition,
  activeIndex,
  expandOnHover = false,
  activeShape = "expand",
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

  const resolvedLabelPos = labelPosition ?? (labelType === "name" ? "outside" : "inside");
  const hoveredIdx = hoveredTarget?.ring === "primary" ? hoveredTarget.idx : null;
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1;
  const cx = size / 2;
  const cy = size / 2;
  const pad =
    activeShape === "halo"
      ? 22
      : expandOnHover || activeIndex !== undefined
        ? 12
        : showLabels && resolvedLabelPos === "outside"
          ? 24
          : 4;
  const baseR = size / 2 - pad;
  const primaryOuterR = outerRing ? baseR * 0.62 : baseR;
  const innerR = outerRing ? 0 : primaryOuterR * innerRadiusRatio;
  const maskR = (baseR + 28) / 2;
  const maskStrokeW = baseR + 28;
  const effectiveStrokeW = strokeWidth ?? (separator || outerRing ? 2 : 0);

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
    const sliceOuterR = isExpanded ? primaryOuterR + 8 : primaryOuterR;
    const d = buildPieSlicePath(cx, cy, sliceOuterR, innerR, startAngle, endAngle);
    const haloD =
      isExpanded && activeShape === "halo"
        ? buildPieSlicePath(
            cx,
            cy,
            primaryOuterR + 19,
            primaryOuterR + 11,
            startAngle,
            endAngle
          )
        : null;

    const labelRadius =
      resolvedLabelPos === "outside"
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
      haloD,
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
              x={-28}
              y={-28}
              width={size + 56}
              height={size + 56}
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
                hoveredTarget !== null &&
                !(hoveredTarget.ring === "primary" && hoveredTarget.idx === s.idx);
              return (
                <g key={s.name}>
                  <path
                    d={s.d}
                    fill={s.color}
                    stroke={effectiveStrokeW > 0 ? "rgb(var(--card))" : "none"}
                    strokeWidth={effectiveStrokeW}
                    onMouseEnter={() => setHoveredTarget({ ring: "primary", idx: s.idx })}
                    onMouseLeave={() => setHoveredTarget(null)}
                    className="cursor-pointer transition-opacity duration-150"
                    opacity={dimmed ? 0.6 : 1}
                  />
                  {s.haloD && (
                    <path
                      d={s.haloD}
                      fill={s.color}
                      stroke={effectiveStrokeW > 0 ? "rgb(var(--card))" : "none"}
                      strokeWidth={Math.min(effectiveStrokeW, 2)}
                      className="pointer-events-none transition-opacity duration-150"
                      opacity={dimmed ? 0.6 : 1}
                    />
                  )}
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
                  opacity={dimmed ? 0.6 : 1}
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
                    resolvedLabelPos === "outside"
                      ? Math.cos(s.midAngle) >= 0.1
                        ? "start"
                        : Math.cos(s.midAngle) <= -0.1
                          ? "end"
                          : "middle"
                      : "middle"
                  }
                  className={cn(
                    "pointer-events-none text-[11px] font-medium",
                    labelType !== "name" && "font-mono tabular-nums",
                    resolvedLabelPos === "outside"
                      ? "fill-foreground"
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
            <span className="text-h2 font-bold tabular-nums text-foreground">
              {hoverOnlySlice
                ? valueFormatter(hoverOnlySlice.value)
                : centerValue ?? (activeSlice ? valueFormatter(activeSlice.value) : total.toLocaleString("ko-KR"))}
            </span>
            <span className="text-xs text-muted-foreground">
              {hoverOnlySlice ? hoverOnlySlice.name : centerLabel ?? activeSlice?.name}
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
                  className="size-xs shrink-0 rounded-sm"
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
  /** 단일 링 외형: `default`(기본), `shape`(두꺼운 직각 아크 + 내부 단차 원), `text`(둥근 끝선 + 뮤트 링) */
  shape?: "default" | "shape" | "text";
  /** 방사형 극좌표 그리드 표시 여부 (`Radial Chart - Grid` 변형) */
  showGrid?: boolean;
  /** 각 링 시작점에 라벨 표시 여부 (`Radial Chart - Label` 변형) */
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
  shape = "default",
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
  const cy = variant === "stacked" ? size * 0.64 : size / 2;
  const isSingle = data.length === 1;
  const strokeW = isSingle
    ? shape === "shape"
      ? 24
      : 14
    : Math.max(10, Math.floor(58 / data.length));
  const gap = 4;

  if (variant === "stacked") {
    const r = size * 0.39;
    const stackedStrokeW = 22;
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
          <svg
            width={size}
            height={size * 0.72}
            className="overflow-visible"
            role="img"
            aria-label="방사형 스택 차트"
          >
            <defs>
              <mask
                id={`pv-radial-mask-${uid}`}
                maskUnits="userSpaceOnUse"
                x={-16}
                y={-16}
                width={size + 32}
                height={size * 0.72 + 32}
              >
                <path
                  d={arc(180, 360)}
                  fill="none"
                  stroke="white"
                  strokeWidth={stackedStrokeW + 14}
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
              stroke="rgb(var(--muted))"
              strokeWidth={stackedStrokeW}
              strokeLinecap="round"
            />
            <g mask={animated ? `url(#pv-radial-mask-${uid})` : undefined}>
              {data.map((item, idx) => {
                const span = (item.value / total) * 180;
                const gapDeg = data.length > 1 ? 1.5 : 0;
                const segStart = startDeg + (idx > 0 ? gapDeg : 0);
                const segEnd = startDeg + span - (idx < data.length - 1 ? gapDeg : 0);
                startDeg += span;
                const pathD = arc(segStart, Math.max(segStart + 1, segEnd));
                const color = item.color ?? PV_CHART_COLORS[idx % PV_CHART_COLORS.length];
                return (
                  <path
                    key={item.label}
                    d={pathD}
                    fill="none"
                    stroke={color}
                    strokeWidth={stackedStrokeW}
                    strokeLinecap="round"
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    className="cursor-pointer transition-opacity duration-150"
                    opacity={hoveredIdx === null || hoveredIdx === idx ? 1 : 0.55}
                  />
                );
              })}
            </g>
          </svg>
          <div className="pointer-events-none absolute inset-x-0 bottom-sm flex flex-col items-center gap-3xs text-center">
            <span className="text-h2 font-bold tabular-nums text-foreground">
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

  // Full 360도 (단일 Shape / Text 또는 동심원 멀티 링)
  const outerR = size / 2 - strokeW / 2 - 8;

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
          {showLabels && (
            <defs>
              {data.map((item, idx) => {
                const r = Math.max(22, outerR - idx * (strokeW + gap));
                return (
                  <path
                    key={`label-arc-${item.label}`}
                    id={`pv-radial-lbl-${uid}-${idx}`}
                    d={`M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${(cx - 0.01).toFixed(2)} ${cy - r}`}
                    fill="none"
                  />
                );
              })}
            </defs>
          )}
          {/* shadcn Shape / Text 단일 링 배경 디스크 (`PolarGrid first:fill-muted last:fill-card`) */}
          {isSingle && (shape === "shape" || shape === "text") && (
            <g>
              <circle
                cx={cx}
                cy={cy}
                r={shape === "shape" ? outerR + 4 : outerR + strokeW / 2}
                className="fill-muted"
              />
              <circle
                cx={cx}
                cy={cy}
                r={shape === "shape" ? outerR - 8 : outerR - strokeW / 2}
                className="fill-card"
              />
            </g>
          )}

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
            const r = Math.max(22, outerR - idx * (strokeW + gap));
            const circ = 2 * Math.PI * r;
            const ratio = Math.min(1, Math.max(0, item.value / (item.max ?? 100)));
            const dashOffset = circ * (1 - ratio);
            const color =
              item.color ??
              PV_CHART_COLORS[(isSingle ? 1 : idx) % PV_CHART_COLORS.length];
            const showTrack = !(isSingle && (shape === "shape" || shape === "text"));

            return (
              <g
                key={item.label}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="cursor-pointer"
              >
                <g transform={`rotate(-90 ${cx} ${cy})`}>
                  {showTrack && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r={r}
                      fill="none"
                      stroke={showGrid ? "rgb(var(--border))" : "rgb(var(--muted))"}
                      strokeWidth={showGrid ? 1 : strokeW}
                    />
                  )}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={r}
                    fill="none"
                    stroke={color}
                    strokeWidth={strokeW}
                    strokeDasharray={circ}
                    strokeDashoffset={revealed ? dashOffset : circ}
                    strokeLinecap={shape === "text" ? "round" : "butt"}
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
                    dominantBaseline="central"
                    className="pointer-events-none fill-primary-foreground text-[9px] font-medium"
                  >
                    <textPath href={`#pv-radial-lbl-${uid}-${idx}`} startOffset="6">
                      {item.label}
                    </textPath>
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {(centerValue !== undefined || centerLabel !== undefined) && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3xs text-center">
            <span className="text-h2 font-bold tabular-nums text-foreground">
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
  /** 중심에서 꼭짓점으로 뻗는 방사선 표시 여부 (기본: `true`, `Grid Circle - No lines`는 `false`) */
  radialLines?: boolean;
  /** 그리드 내부 배경 채우기 여부 (`Radar Chart - Grid Filled / Grid Circle Filled`) */
  gridFilled?: boolean;
  /** 반지름 축 눈금 표시 여부 (`Radar Chart - Radius Axis`) */
  showRadiusAxis?: boolean;
  /** 커스텀 2줄 축 라벨 렌더러 (`Radar Chart - Custom Label`) */
  customAxisLabel?: (
    row: Record<string, string | number>,
    idx: number
  ) => { top: string; bottom?: string };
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
  radialLines = true,
  gridFilled = false,
  showRadiusAxis = false,
  customAxisLabel,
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
  const maxR = size / 2 - (customAxisLabel ? 42 : 34);
  const count = Math.max(3, data.length);
  const levels = [0.25, 0.5, 0.75, 1];
  const gridFillColor = series[0] ? getSeriesColor(series[0], 0) : PV_CHART_COLORS[1];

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
                  fill={gridFilled && lv === 1 ? gridFillColor : "none"}
                  fillOpacity={gridFilled && lv === 1 ? 0.16 : 0}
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
                fill={gridFilled && lv === 1 ? gridFillColor : "none"}
                fillOpacity={gridFilled && lv === 1 ? 0.16 : 0}
                stroke="currentColor"
                className="text-border"
                strokeWidth={1}
              />
            ))}

          {/* 방사 축선 + 축 라벨 */}
          {data.map((row, i) => {
            const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
            const cosA = Math.cos(angle);
            const anchor: "start" | "middle" | "end" =
              cosA > 0.25 ? "start" : cosA < -0.25 ? "end" : "middle";
            const edge = pointAt(i, maxR);
            const lblOffset =
              anchor === "middle"
                ? customAxisLabel
                  ? 20
                  : 15
                : customAxisLabel
                  ? 12
                  : 10;
            const lbl = pointAt(i, maxR + lblOffset);
            const customLbl = customAxisLabel ? customAxisLabel(row, i) : null;
            return (
              <g key={i}>
                {gridType !== "none" && radialLines && (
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
                {customLbl ? (
                  <text
                    x={lbl.x}
                    y={lbl.y}
                    textAnchor={anchor}
                    className="text-[11px]"
                  >
                    <tspan
                      x={lbl.x}
                      dy="-0.2em"
                      className="fill-foreground font-mono font-medium tabular-nums"
                    >
                      {customLbl.top}
                    </tspan>
                    {customLbl.bottom && (
                      <tspan
                        x={lbl.x}
                        dy="1.25em"
                        className="fill-muted-foreground font-sans text-[10px]"
                      >
                        {customLbl.bottom}
                      </tspan>
                    )}
                  </text>
                ) : (
                  <text
                    x={lbl.x}
                    y={lbl.y + 4}
                    textAnchor={anchor}
                    className={cn(
                      "text-xs transition-colors",
                      hoveredAxis === i ? "fill-foreground font-medium" : "fill-muted-foreground"
                    )}
                  >
                    {String(row[axisKey])}
                  </text>
                )}
              </g>
            );
          })}

          {/* 옵션 반지름 축 눈금 (`Radar Chart - Radius Axis`) */}
          {showRadiusAxis &&
            levels.map((lv) => (
              <text
                key={`rad-${lv}`}
                x={cx + 4}
                y={cy - maxR * lv + 3}
                textAnchor="start"
                className="pointer-events-none fill-muted-foreground font-mono text-[9.5px] tabular-nums"
              >
                {Math.round(maxVal * lv)}
              </text>
            ))}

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
                  fillOpacity={linesOnly ? 0 : sIdx === 0 ? 0.55 : 0.7}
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
