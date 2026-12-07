import * as React from "react";
import {
  BarChart,
  ChartContainer,
  ChartTooltip,
  HorizontalBarChart,
  LineChart,
  PieChart,
  PV_CHART_COLORS,
  RadarChart,
  RadialChart,
  type ChartCurveType,
  type ChartSeriesConfig,
  type HorizontalBarItem,
  type PieChartSlice,
  type RadialChartItem,
} from "../components/ui/chart";
import { ActivityIcon, CreditCardIcon } from "../components/ui/icons";
import {
  BarChart3,
  ChartArea,
  ChartLine,
  ChartPie,
  Radar,
  RotateCcw,
  TrendingUp,
} from "lucide-react";
import type { Story } from "../playground/types";

const MONTHLY_DATA = [
  { month: "Jan", desktop: 186, mobile: 80 },
  { month: "Feb", desktop: 305, mobile: 200 },
  { month: "Mar", desktop: 237, mobile: 120 },
  { month: "Apr", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "Jun", desktop: 214, mobile: 140 },
];

const EXPANDED_DATA = [
  { month: "Jan", desktop: 186, mobile: 80, tablet: 45 },
  { month: "Feb", desktop: 305, mobile: 200, tablet: 100 },
  { month: "Mar", desktop: 237, mobile: 120, tablet: 150 },
  { month: "Apr", desktop: 73, mobile: 190, tablet: 50 },
  { month: "May", desktop: 209, mobile: 130, tablet: 100 },
  { month: "Jun", desktop: 214, mobile: 140, tablet: 160 },
];

const NEGATIVE_DATA = [
  { month: "Jan", visitors: 186 },
  { month: "Feb", visitors: 205 },
  { month: "Mar", visitors: -207 },
  { month: "Apr", visitors: 173 },
  { month: "May", visitors: -130 },
  { month: "Jun", visitors: 214 },
];

/** 30일 시계열 (Interactive Area / Bar / Line 데모용) */
const DAILY_30D_DATA = [
  { date: "Apr 1", desktop: 222, mobile: 150 },
  { date: "Apr 3", desktop: 167, mobile: 120 },
  { date: "Apr 5", desktop: 373, mobile: 290 },
  { date: "Apr 7", desktop: 245, mobile: 180 },
  { date: "Apr 9", desktop: 97, mobile: 110 },
  { date: "Apr 11", desktop: 327, mobile: 350 },
  { date: "Apr 13", desktop: 342, mobile: 380 },
  { date: "Apr 15", desktop: 120, mobile: 170 },
  { date: "Apr 17", desktop: 446, mobile: 360 },
  { date: "Apr 19", desktop: 243, mobile: 180 },
  { date: "Apr 21", desktop: 137, mobile: 200 },
  { date: "Apr 23", desktop: 138, mobile: 230 },
  { date: "Apr 25", desktop: 215, mobile: 250 },
  { date: "Apr 27", desktop: 383, mobile: 420 },
  { date: "Apr 29", desktop: 315, mobile: 240 },
  { date: "May 1", desktop: 165, mobile: 220 },
  { date: "May 3", desktop: 247, mobile: 190 },
  { date: "May 5", desktop: 481, mobile: 390 },
  { date: "May 7", desktop: 388, mobile: 300 },
  { date: "May 9", desktop: 227, mobile: 180 },
  { date: "May 11", desktop: 335, mobile: 270 },
  { date: "May 13", desktop: 197, mobile: 160 },
  { date: "May 15", desktop: 473, mobile: 380 },
  { date: "May 17", desktop: 499, mobile: 420 },
  { date: "May 19", desktop: 235, mobile: 180 },
  { date: "May 21", desktop: 82, mobile: 140 },
  { date: "May 23", desktop: 252, mobile: 290 },
  { date: "May 25", desktop: 201, mobile: 250 },
  { date: "May 27", desktop: 420, mobile: 460 },
  { date: "May 30", desktop: 340, mobile: 280 },
];

const SINGLE_SERIES: ChartSeriesConfig[] = [
  { key: "desktop", label: "Desktop", color: PV_CHART_COLORS[1] },
];

const DUAL_SERIES: ChartSeriesConfig[] = [
  { key: "desktop", label: "Desktop", color: PV_CHART_COLORS[0] },
  { key: "mobile", label: "Mobile", color: PV_CHART_COLORS[2] },
];

const TRIPLE_SERIES: ChartSeriesConfig[] = [
  { key: "desktop", label: "Desktop", color: PV_CHART_COLORS[0] },
  { key: "mobile", label: "Mobile", color: PV_CHART_COLORS[2] },
  { key: "tablet", label: "Tablet", color: PV_CHART_COLORS[4] },
];

const NEGATIVE_SERIES: ChartSeriesConfig[] = [
  { key: "visitors", label: "Net Change", color: PV_CHART_COLORS[1] },
];

const BROWSER_BARS: HorizontalBarItem[] = [
  { label: "Chrome", value: 275 },
  { label: "Safari", value: 200 },
  { label: "Firefox", value: 187 },
  { label: "Edge", value: 173 },
  { label: "Other", value: 90 },
];

const BROWSER_SLICES: PieChartSlice[] = [
  { name: "Chrome", value: 275 },
  { name: "Safari", value: 200 },
  { name: "Firefox", value: 187 },
  { name: "Edge", value: 173 },
  { name: "Other", value: 90 },
];

const STACKED_PIE_INNER: PieChartSlice[] = [
  { name: "Desktop", value: 1224, color: PV_CHART_COLORS[1] },
  { name: "Mobile", value: 860, color: PV_CHART_COLORS[3] },
];

const STACKED_PIE_OUTER: PieChartSlice[] = [
  { name: "Chrome", value: 640, color: PV_CHART_COLORS[0] },
  { name: "Safari", value: 420, color: PV_CHART_COLORS[1] },
  { name: "Firefox", value: 310, color: PV_CHART_COLORS[2] },
  { name: "Edge", value: 280, color: PV_CHART_COLORS[3] },
  { name: "Other", value: 190, color: PV_CHART_COLORS[4] },
];

const RADIAL_MULTI: RadialChartItem[] = [
  { label: "Other", value: 82, max: 100, color: PV_CHART_COLORS[4] },
  { label: "Edge", value: 74, max: 100, color: PV_CHART_COLORS[3] },
  { label: "Firefox", value: 66, max: 100, color: PV_CHART_COLORS[2] },
  { label: "Safari", value: 58, max: 100, color: PV_CHART_COLORS[1] },
  { label: "Chrome", value: 45, max: 100, color: PV_CHART_COLORS[0] },
];

const RADAR_DATA = [
  { metric: "Jan", desktop: 86, mobile: 54 },
  { metric: "Feb", desktop: 95, mobile: 68 },
  { metric: "Mar", desktop: 72, mobile: 48 },
  { metric: "Apr", desktop: 64, mobile: 82 },
  { metric: "May", desktop: 88, mobile: 60 },
  { metric: "Jun", desktop: 78, mobile: 52 },
];

const TREND_TITLE = (
  <>
    <span>Trending up by 5.2% this month</span>
    <TrendingUp className="size-md" />
  </>
);

// ================= Interactive Showcase Cards =================

function InteractiveAreaCard() {
  const [range, setRange] = React.useState<"30d" | "14d" | "7d">("30d");
  const filtered = React.useMemo(() => {
    const count = range === "7d" ? 7 : range === "14d" ? 14 : DAILY_30D_DATA.length;
    return DAILY_30D_DATA.slice(-count);
  }, [range]);

  return (
    <ChartContainer
      title="Area Chart - Interactive"
      description="Showing total visitors for the selected period"
      icon={<ChartArea className="size-sm" />}
      series={DUAL_SERIES}
      headerAction={
        <div className="inline-flex rounded-radius-md border border-border bg-muted p-3xs">
          {(["30d", "14d", "7d"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={`rounded-radius-sm px-xs py-3xs text-xs font-medium transition-colors ${
                range === r
                  ? "bg-card text-foreground shadow-2xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {r === "30d" ? "Last 30 days" : r === "14d" ? "Last 14 days" : "Last 7 days"}
            </button>
          ))}
        </div>
      }
    >
      <LineChart
        data={filtered}
        xKey="date"
        series={DUAL_SERIES}
        area
        stacked
        showYAxis
        viewBoxWidth={960}
        height={240}
      />
    </ChartContainer>
  );
}

function InteractiveMetricCard({ mode }: { mode: "bar" | "line" }) {
  const [activeKey, setActiveKey] = React.useState<"desktop" | "mobile">("desktop");
  const totals = React.useMemo(
    () => ({
      desktop: DAILY_30D_DATA.reduce((sum, r) => sum + r.desktop, 0),
      mobile: DAILY_30D_DATA.reduce((sum, r) => sum + r.mobile, 0),
    }),
    []
  );
  const selectedSeries: ChartSeriesConfig[] = [
    {
      key: activeKey,
      label: activeKey === "desktop" ? "Desktop" : "Mobile",
      color: activeKey === "desktop" ? PV_CHART_COLORS[1] : PV_CHART_COLORS[3],
    },
  ];

  return (
    <ChartContainer
      title={`${mode === "bar" ? "Bar" : "Line"} Chart - Interactive`}
      description="헤더 지표를 클릭해 Desktop / Mobile 시계열을 전환합니다"
      icon={mode === "bar" ? <BarChart3 className="size-sm" /> : <ChartLine className="size-sm" />}
      headerAction={
        <div className="flex overflow-hidden rounded-radius-md border border-border">
          {(["desktop", "mobile"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setActiveKey(k)}
              className={`flex flex-col items-start border-l border-border px-md py-xs text-left transition-colors first:border-l-0 ${
                activeKey === k ? "bg-muted" : "bg-card hover:bg-muted/50"
              }`}
            >
              <span className="text-[11px] capitalize text-muted-foreground">{k}</span>
              <span className="font-mono text-sm font-semibold tabular-nums text-foreground">
                {totals[k].toLocaleString("ko-KR")}
              </span>
            </button>
          ))}
        </div>
      }
    >
      {mode === "bar" ? (
        <BarChart
          data={DAILY_30D_DATA}
          xKey="date"
          series={selectedSeries}
          showYAxis
          barRadius={4}
          viewBoxWidth={960}
          height={230}
        />
      ) : (
        <LineChart
          data={DAILY_30D_DATA}
          xKey="date"
          series={selectedSeries}
          showYAxis
          viewBoxWidth={960}
          height={230}
        />
      )}
    </ChartContainer>
  );
}

function InteractiveDonutCard() {
  const [selectedIdx, setSelectedIdx] = React.useState(0);
  const active = BROWSER_SLICES[selectedIdx];

  return (
    <ChartContainer
      title="Pie Chart - Interactive"
      description="브라우저를 선택하면 해당 슬라이스가 돌출 강조됩니다"
      icon={<ChartPie className="size-sm" />}
      headerAction={
        <select
          aria-label="활성 브라우저 선택"
          value={selectedIdx}
          onChange={(e) => setSelectedIdx(Number(e.target.value))}
          className="h-8 rounded-radius-md border border-input bg-card px-xs text-xs text-foreground outline-none focus:ring-2 focus:ring-ring"
        >
          {BROWSER_SLICES.map((s, idx) => (
            <option key={s.name} value={idx}>
              {s.name} ({s.value})
            </option>
          ))}
        </select>
      }
      footerTitle={TREND_TITLE}
      footerDescription="Select a browser or hover over a slice to inspect"
    >
      <PieChart
        data={BROWSER_SLICES}
        innerRadiusRatio={0.62}
        size={210}
        activeIndex={selectedIdx}
        expandOnHover
        centerValue={active.value.toLocaleString("ko-KR")}
        centerLabel={active.name}
        showLegend
      />
    </ChartContainer>
  );
}

// ================= Categorized Showcase Gallery =================

type GalleryTab = "overview" | "area" | "bar" | "line" | "pie" | "radar" | "radial" | "tooltip";

const GALLERY_TABS: { id: GalleryTab; label: string; count?: number }[] = [
  { id: "overview", label: "Overview" },
  { id: "area", label: "Area", count: 7 },
  { id: "bar", label: "Bar", count: 8 },
  { id: "line", label: "Line", count: 7 },
  { id: "pie", label: "Pie & Donut", count: 7 },
  { id: "radar", label: "Radar", count: 6 },
  { id: "radial", label: "Radial", count: 5 },
  { id: "tooltip", label: "Tooltips", count: 7 },
];

function ChartGallery() {
  const [tab, setTab] = React.useState<GalleryTab>("overview");
  const [replayKey, setReplayKey] = React.useState(0);

  return (
    <div className="flex flex-col gap-xl p-2xs">
      {/* shadcn/ui 스타일 카테고리 탭 바 + 모션 다시 보기 */}
      <div className="flex flex-wrap items-center justify-between gap-xs border-b border-border pb-sm">
        <div
          role="tablist"
          aria-label="차트 카테고리"
          className="flex flex-wrap items-center gap-xs"
        >
          {GALLERY_TABS.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-2xs rounded-radius-md px-sm py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted/70 text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <span>{item.label}</span>
                {item.count !== undefined && (
                  <span
                    className={`font-mono text-[10px] ${
                      active ? "text-primary-foreground/80" : "text-muted-foreground"
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setReplayKey((k) => k + 1)}
          className="inline-flex items-center gap-2xs rounded-radius-md border border-border bg-card px-sm py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <RotateCcw className="size-xs" />
          <span>모션 다시 보기</span>
        </button>
      </div>

      <div key={`${tab}-${replayKey}`} className="flex flex-col gap-xl">
      {/* 1. OVERVIEW — 핵심 Interactive + Figma P.V UI Kit 대표 세트 */}
      {tab === "overview" && (
        <div className="flex flex-col gap-2xl">
          <InteractiveAreaCard />

          <div>
            <h4 className="mb-sm text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              P.V UI Kit Core Charts — Theme Colors (Node 1999:12540)
            </h4>
            <div className="grid grid-cols-1 gap-md md:grid-cols-2">
              <ChartContainer title="Area Chart - Stacked" icon={<ChartArea className="size-sm" />} headerVariant="bordered" series={DUAL_SERIES}>
                <LineChart data={MONTHLY_DATA} xKey="month" series={DUAL_SERIES} area stacked height={170} />
              </ChartContainer>
              <ChartContainer title="Bar Chart - Negative" icon={<BarChart3 className="size-sm" />} headerVariant="bordered">
                <BarChart data={NEGATIVE_DATA} xKey="month" series={NEGATIVE_SERIES} allowNegative showLabels height={170} />
              </ChartContainer>
              <ChartContainer title="Line Chart - Dots & Labels" icon={<ChartLine className="size-sm" />} headerVariant="bordered" series={SINGLE_SERIES}>
                <LineChart data={MONTHLY_DATA} xKey="month" series={SINGLE_SERIES} showDots showLabels height={170} />
              </ChartContainer>
              <ChartContainer title="Bar Chart - Custom Label" icon={<BarChart3 className="size-sm" />} headerVariant="bordered">
                <HorizontalBarChart data={BROWSER_BARS} labelInside showValues />
              </ChartContainer>
              <ChartContainer
                title="Donut Chart - Active"
                icon={<ChartPie className="size-sm" />}
                headerVariant="bordered"
                footerTitle={TREND_TITLE}
                footerDescription="Hover slices to expand & inspect"
              >
                <PieChart
                  data={BROWSER_SLICES}
                  innerRadiusRatio={0.62}
                  size={188}
                  expandOnHover
                  activeIndex={0}
                  centerValue="1,125"
                  centerLabel="Visitors"
                />
              </ChartContainer>
              <ChartContainer
                title="Radar Chart - Circle Filled"
                icon={<Radar className="size-sm" />}
                headerVariant="bordered"
                series={DUAL_SERIES}
              >
                <RadarChart data={RADAR_DATA} axisKey="metric" series={DUAL_SERIES} gridType="circle" gridFilled showDots size={210} />
              </ChartContainer>
              <ChartContainer
                title="Radial Chart - Stacked"
                icon={<ChartPie className="size-sm" />}
                headerVariant="bordered"
                footerTitle={TREND_TITLE}
                footerDescription="Showing total visitors for the last 6 months"
              >
                <RadialChart
                  variant="stacked"
                  size={188}
                  data={[
                    { label: "Mobile", value: 570, color: PV_CHART_COLORS[0] },
                    { label: "Desktop", value: 1260, color: PV_CHART_COLORS[2] },
                  ]}
                  centerValue="1,830"
                  centerLabel="Visitors"
                />
              </ChartContainer>
              <ChartContainer
                title="Pie Chart - Stacked"
                icon={<ChartPie className="size-sm" />}
                headerVariant="bordered"
                footerTitle={TREND_TITLE}
                footerDescription="Device vs Browser breakdown"
              >
                <PieChart
                  data={STACKED_PIE_INNER}
                  outerRing={STACKED_PIE_OUTER}
                  size={196}
                />
              </ChartContainer>
            </div>
          </div>
        </div>
      )}

      {/* 2. AREA CHARTS */}
      {tab === "area" && (
        <div className="flex flex-col gap-md">
          <InteractiveAreaCard />
          <div className="grid grid-cols-1 gap-md md:grid-cols-2">
            <ChartContainer title="Area Chart - Default" icon={<ChartArea className="size-sm" />} headerVariant="bordered" footerTitle={TREND_TITLE} footerDescription="January - June 2026">
              <LineChart data={MONTHLY_DATA} xKey="month" series={SINGLE_SERIES} area height={180} />
            </ChartContainer>
            <ChartContainer title="Area Chart - Linear" icon={<ChartArea className="size-sm" />} headerVariant="bordered" footerTitle={TREND_TITLE} footerDescription="Linear interpolation">
              <LineChart data={MONTHLY_DATA} xKey="month" series={SINGLE_SERIES} area curve="linear" height={180} />
            </ChartContainer>
            <ChartContainer title="Area Chart - Step" icon={<ChartArea className="size-sm" />} headerVariant="bordered" footerTitle={TREND_TITLE} footerDescription="Step interpolation">
              <LineChart data={MONTHLY_DATA} xKey="month" series={SINGLE_SERIES} area curve="step" showYAxis height={180} />
            </ChartContainer>
            <ChartContainer title="Area Chart - Stacked" icon={<ChartArea className="size-sm" />} headerVariant="bordered" series={DUAL_SERIES} footerTitle={TREND_TITLE}>
              <LineChart data={MONTHLY_DATA} xKey="month" series={DUAL_SERIES} area stacked height={180} />
            </ChartContainer>
            <ChartContainer title="Area Chart - Stacked Expanded (100%)" icon={<ChartArea className="size-sm" />} headerVariant="bordered" series={TRIPLE_SERIES} footerDescription="100% normalized share across devices">
              <LineChart data={EXPANDED_DATA} xKey="month" series={TRIPLE_SERIES} area expanded showYAxis height={180} />
            </ChartContainer>
            <ChartContainer title="Area Chart - Flat Fill (No Gradient)" icon={<ChartArea className="size-sm" />} headerVariant="bordered" series={DUAL_SERIES} footerDescription="gradient={false} 단색 반투명 채움">
              <LineChart data={MONTHLY_DATA} xKey="month" series={DUAL_SERIES} area stacked gradient={false} height={180} />
            </ChartContainer>
          </div>
        </div>
      )}

      {/* 3. BAR CHARTS */}
      {tab === "bar" && (
        <div className="flex flex-col gap-md">
          <InteractiveMetricCard mode="bar" />
          <div className="grid grid-cols-1 gap-md md:grid-cols-2">
            <ChartContainer title="Bar Chart - Default" icon={<BarChart3 className="size-sm" />} headerVariant="bordered">
              <BarChart data={MONTHLY_DATA} xKey="month" series={SINGLE_SERIES} height={180} />
            </ChartContainer>
            <ChartContainer title="Bar Chart - Multiple" icon={<BarChart3 className="size-sm" />} headerVariant="bordered" series={DUAL_SERIES}>
              <BarChart data={MONTHLY_DATA} xKey="month" series={DUAL_SERIES} height={180} />
            </ChartContainer>
            <ChartContainer title="Bar Chart - Stacked + Labels" icon={<BarChart3 className="size-sm" />} headerVariant="bordered" series={DUAL_SERIES}>
              <BarChart data={MONTHLY_DATA} xKey="month" series={DUAL_SERIES} stacked showLabels showYAxis height={180} />
            </ChartContainer>
            <ChartContainer title="Bar Chart - Label" icon={<BarChart3 className="size-sm" />} headerVariant="bordered">
              <BarChart data={MONTHLY_DATA} xKey="month" series={SINGLE_SERIES} showLabels height={180} />
            </ChartContainer>
            <ChartContainer title="Bar Chart - Active & Mixed Colors" icon={<BarChart3 className="size-sm" />} headerVariant="bordered">
              <BarChart
                data={MONTHLY_DATA}
                xKey="month"
                series={SINGLE_SERIES}
                activeIndex={1}
                barColors={[...PV_CHART_COLORS]}
                height={180}
              />
            </ChartContainer>
            <ChartContainer title="Bar Chart - Negative" icon={<BarChart3 className="size-sm" />} headerVariant="bordered">
              <BarChart data={NEGATIVE_DATA} xKey="month" series={NEGATIVE_SERIES} allowNegative showLabels showYAxis height={180} />
            </ChartContainer>
            <ChartContainer title="Bar Chart - Horizontal" icon={<BarChart3 className="size-sm" />} headerVariant="bordered">
              <HorizontalBarChart data={BROWSER_BARS} showValues />
            </ChartContainer>
            <ChartContainer title="Bar Chart - Custom Label (Inside)" icon={<BarChart3 className="size-sm" />} headerVariant="bordered">
              <HorizontalBarChart data={BROWSER_BARS} labelInside showValues />
            </ChartContainer>
          </div>
        </div>
      )}

      {/* 4. LINE CHARTS */}
      {tab === "line" && (
        <div className="flex flex-col gap-md">
          <InteractiveMetricCard mode="line" />
          <div className="grid grid-cols-1 gap-md md:grid-cols-2">
            <ChartContainer title="Line Chart - Default" icon={<ChartLine className="size-sm" />} headerVariant="bordered" series={SINGLE_SERIES}>
              <LineChart data={MONTHLY_DATA} xKey="month" series={SINGLE_SERIES} height={180} />
            </ChartContainer>
            <ChartContainer title="Line Chart - Linear" icon={<ChartLine className="size-sm" />} headerVariant="bordered" series={SINGLE_SERIES}>
              <LineChart data={MONTHLY_DATA} xKey="month" series={SINGLE_SERIES} curve="linear" height={180} />
            </ChartContainer>
            <ChartContainer title="Line Chart - Step" icon={<ChartLine className="size-sm" />} headerVariant="bordered" series={SINGLE_SERIES}>
              <LineChart data={MONTHLY_DATA} xKey="month" series={SINGLE_SERIES} curve="step" height={180} />
            </ChartContainer>
            <ChartContainer title="Line Chart - Multiple" icon={<ChartLine className="size-sm" />} headerVariant="bordered" series={DUAL_SERIES}>
              <LineChart data={MONTHLY_DATA} xKey="month" series={DUAL_SERIES} showYAxis height={180} />
            </ChartContainer>
            <ChartContainer title="Line Chart - Dots Colors" icon={<ChartLine className="size-sm" />} headerVariant="bordered">
              <LineChart
                data={MONTHLY_DATA}
                xKey="month"
                series={SINGLE_SERIES}
                showDots
                dotColors={[...PV_CHART_COLORS]}
                height={180}
              />
            </ChartContainer>
            <ChartContainer title="Line Chart - Label" icon={<ChartLine className="size-sm" />} headerVariant="bordered">
              <LineChart data={MONTHLY_DATA} xKey="month" series={SINGLE_SERIES} showDots showLabels height={180} />
            </ChartContainer>
          </div>
        </div>
      )}

      {/* 5. PIE & DONUT CHARTS */}
      {tab === "pie" && (
        <div className="flex flex-col gap-md">
          <InteractiveDonutCard />
          <div className="grid grid-cols-1 gap-md md:grid-cols-2">
            <ChartContainer title="Pie Chart - Default" icon={<ChartPie className="size-sm" />} headerVariant="bordered" footerTitle={TREND_TITLE}>
              <PieChart data={BROWSER_SLICES} innerRadiusRatio={0} size={188} />
            </ChartContainer>
            <ChartContainer title="Pie Chart - Label (Value)" icon={<ChartPie className="size-sm" />} headerVariant="bordered" footerTitle={TREND_TITLE}>
              <PieChart data={BROWSER_SLICES} innerRadiusRatio={0} separator showLabels labelType="value" size={196} />
            </ChartContainer>
            <ChartContainer title="Pie Chart - Outer Name Labels" icon={<ChartPie className="size-sm" />} headerVariant="bordered">
              <PieChart data={BROWSER_SLICES} innerRadiusRatio={0} separator showLabels labelType="name" size={172} />
            </ChartContainer>
            <ChartContainer title="Pie Chart - Legend" icon={<ChartPie className="size-sm" />} headerVariant="bordered">
              <PieChart data={BROWSER_SLICES} innerRadiusRatio={0} showLegend size={172} />
            </ChartContainer>
            <ChartContainer title="Pie Chart - Donut with Text" icon={<ChartPie className="size-sm" />} headerVariant="bordered" footerTitle={TREND_TITLE}>
              <PieChart data={BROWSER_SLICES} innerRadiusRatio={0.62} size={188} centerValue="1,125" centerLabel="Visitors" />
            </ChartContainer>
            <ChartContainer title="Pie Chart - Donut Active & Stacked" icon={<ChartPie className="size-sm" />} headerVariant="bordered" footerDescription="Inner: Device · Outer: Browser">
              <PieChart data={STACKED_PIE_INNER} outerRing={STACKED_PIE_OUTER} size={196} />
            </ChartContainer>
          </div>
        </div>
      )}

      {/* 6. RADAR CHARTS */}
      {tab === "radar" && (
        <div className="grid grid-cols-1 gap-md md:grid-cols-2">
          <ChartContainer title="Radar Chart - Default" icon={<Radar className="size-sm" />} headerVariant="bordered" footerDescription="각 축에 마우스를 올리면 툴팁이 표시됩니다">
            <RadarChart data={RADAR_DATA} axisKey="metric" series={SINGLE_SERIES} size={220} />
          </ChartContainer>
          <ChartContainer title="Radar Chart - Dots" icon={<Radar className="size-sm" />} headerVariant="bordered">
            <RadarChart data={RADAR_DATA} axisKey="metric" series={SINGLE_SERIES} showDots size={220} />
          </ChartContainer>
          <ChartContainer title="Radar Chart - Multiple" icon={<Radar className="size-sm" />} headerVariant="bordered" series={DUAL_SERIES}>
            <RadarChart data={RADAR_DATA} axisKey="metric" series={DUAL_SERIES} size={220} />
          </ChartContainer>
          <ChartContainer title="Radar Chart - Lines Only" icon={<Radar className="size-sm" />} headerVariant="bordered" series={DUAL_SERIES}>
            <RadarChart data={RADAR_DATA} axisKey="metric" series={DUAL_SERIES} linesOnly showDots size={220} />
          </ChartContainer>
          <ChartContainer title="Radar Chart - Grid Circle Filled" icon={<Radar className="size-sm" />} headerVariant="bordered" series={DUAL_SERIES}>
            <RadarChart data={RADAR_DATA} axisKey="metric" series={DUAL_SERIES} gridType="circle" gridFilled size={220} />
          </ChartContainer>
          <ChartContainer title="Radar Chart - Grid None" icon={<Radar className="size-sm" />} headerVariant="bordered">
            <RadarChart data={RADAR_DATA} axisKey="metric" series={SINGLE_SERIES} gridType="none" showDots size={220} />
          </ChartContainer>
        </div>
      )}

      {/* 7. RADIAL CHARTS */}
      {tab === "radial" && (
        <div className="grid grid-cols-1 gap-md md:grid-cols-2">
          <ChartContainer title="Radial Chart - Shape" icon={<ChartPie className="size-sm" />} headerVariant="bordered" footerTitle={TREND_TITLE}>
            <RadialChart data={[{ label: "Visitors", value: 68, max: 100 }]} size={196} centerValue="1,260" centerLabel="Visitors" />
          </ChartContainer>
          <ChartContainer title="Radial Chart - Multi Ring" icon={<ChartPie className="size-sm" />} headerVariant="bordered" footerDescription="Hover any ring to inspect">
            <RadialChart data={RADIAL_MULTI} size={196} />
          </ChartContainer>
          <ChartContainer title="Radial Chart - Label" icon={<ChartPie className="size-sm" />} headerVariant="bordered">
            <RadialChart data={RADIAL_MULTI} size={210} showLabels />
          </ChartContainer>
          <ChartContainer title="Radial Chart - Grid" icon={<ChartPie className="size-sm" />} headerVariant="bordered">
            <RadialChart data={RADIAL_MULTI} size={196} showGrid />
          </ChartContainer>
          <ChartContainer title="Radial Chart - Stacked (180°)" icon={<ChartPie className="size-sm" />} headerVariant="bordered" footerTitle={TREND_TITLE}>
            <RadialChart
              variant="stacked"
              size={200}
              data={[
                { label: "Mobile", value: 570, color: PV_CHART_COLORS[0] },
                { label: "Desktop", value: 1260, color: PV_CHART_COLORS[2] },
              ]}
              centerValue="1,830"
              centerLabel="Visitors"
            />
          </ChartContainer>
        </div>
      )}

      {/* 8. CHART TOOLTIPS */}
      {tab === "tooltip" && (
        <div>
          <h4 className="mb-sm text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Chart Tooltips — 6 Variants + Custom (Node 1999:12689)
          </h4>
          <div className="flex flex-wrap items-start gap-md">
            <ChartTooltip
              label="July 15, 2024"
              indicator="dot"
              labelTone="default"
              rows={[
                { label: "Running", value: 380, color: PV_CHART_COLORS[0] },
                { label: "Swimming", value: 420, color: PV_CHART_COLORS[1] },
              ]}
            />
            <ChartTooltip
              indicator="none"
              labelTone="default"
              rows={[
                { label: "Running", value: 380 },
                { label: "Swimming", value: 420 },
              ]}
            />
            <ChartTooltip
              label="2024-07-17"
              indicator="line"
              rows={[
                { label: "Running", value: 480, color: PV_CHART_COLORS[0] },
                { label: "Swimming", value: 400, color: PV_CHART_COLORS[1] },
              ]}
            />
            <ChartTooltip
              indicator="none"
              rows={[
                { label: "Running", value: 380, unit: "kcal" },
                { label: "Swimming", value: 420, unit: "kcal" },
              ]}
            />
            <ChartTooltip
              indicator="none"
              rows={[
                { label: "Running", value: 380, icon: <ActivityIcon className="size-sm" /> },
                { label: "Swimming", value: 420, icon: <CreditCardIcon className="size-sm" /> },
              ]}
            />
            <ChartTooltip
              indicator="dot"
              rows={[
                { label: "Running", value: 380, unit: "kcal", color: PV_CHART_COLORS[0] },
                { label: "Swimming", value: 420, unit: "kcal", color: PV_CHART_COLORS[1] },
              ]}
              footer={{ label: "Total", value: 800, unit: "kcal" }}
            />
            <ChartTooltip
              indicator="none"
              rows={[
                { label: "Amount", value: "3,600,000", unit: "KRW" },
                { label: "Count", value: "12,000", unit: "TXs" },
              ]}
              footer={{ label: "Fee Rate", value: "3.1%", color: PV_CHART_COLORS[2] }}
            />
          </div>
        </div>
      )}
      </div>
    </div>
  );
}

// ================= Story Definition =================

export const chartStory: Story = {
  name: "Chart",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1999-12481",
  externalDocs: {
    label: "shadcn/ui Charts",
    url: "https://ui.shadcn.com/charts/area",
  },
  controls: [
    {
      type: "select",
      name: "type",
      label: "Chart Type",
      options: [
        "line",
        "line-dots",
        "area",
        "area-stacked",
        "area-expanded",
        "vertical-bar-1",
        "vertical-bar-2",
        "vertical-bar-stacked",
        "vertical-bar-negative",
        "horizontal-bar",
        "horizontal-bar-inside",
        "pie",
        "pie-stacked",
        "donut",
        "donut-active",
        "radial-shape",
        "radial-multi",
        "radial-label",
        "radial-grid",
        "radial-stacked",
        "radar",
        "radar-circle-filled",
        "radar-lines",
      ],
      default: "line",
    },
    {
      type: "select",
      name: "curve",
      label: "Curve (Line/Area)",
      options: ["smooth", "linear", "step"],
      default: "smooth",
    },
    {
      type: "select",
      name: "headerVariant",
      label: "Header Variant",
      options: ["bordered", "default"],
      default: "bordered",
    },
    {
      type: "boolean",
      name: "showYAxis",
      label: "Show Y Axis",
      default: false,
    },
    {
      type: "boolean",
      name: "showLabels",
      label: "Show Labels",
      default: false,
    },
  ],
  render: (args) => {
    const type = String(args.type);
    const curve = args.curve as ChartCurveType;
    const headerVariant = args.headerVariant as "default" | "bordered";
    const showYAxis = Boolean(args.showYAxis);
    const showLabels = Boolean(args.showLabels);

    return (
      <div className="flex w-full max-w-xl items-center justify-center p-md">
        {(type === "line" || type === "line-dots") && (
          <ChartContainer
            title={type === "line-dots" ? "Line Chart - Dots" : "Line Chart - Default"}
            description="January - June 2026"
            icon={<ChartLine className="size-sm" />}
            headerVariant={headerVariant}
            series={DUAL_SERIES}
            footerTitle={TREND_TITLE}
            footerDescription="Showing total visitors for the last 6 months"
          >
            <LineChart
              data={MONTHLY_DATA}
              xKey="month"
              series={DUAL_SERIES}
              curve={curve}
              showYAxis={showYAxis}
              showDots={type === "line-dots"}
              showLabels={showLabels}
            />
          </ChartContainer>
        )}

        {(type === "area" || type === "area-stacked" || type === "area-expanded") && (
          <ChartContainer
            title={
              type === "area-expanded"
                ? "Area Chart - Stacked Expanded (100%)"
                : type === "area-stacked"
                  ? "Area Chart - Stacked"
                  : "Area Chart - Default"
            }
            description="January - June 2026"
            icon={<ChartArea className="size-sm" />}
            headerVariant={headerVariant}
            series={type === "area-expanded" ? TRIPLE_SERIES : DUAL_SERIES}
            footerTitle={TREND_TITLE}
            footerDescription="Showing total visitors for the last 6 months"
          >
            <LineChart
              data={type === "area-expanded" ? EXPANDED_DATA : MONTHLY_DATA}
              xKey="month"
              series={type === "area-expanded" ? TRIPLE_SERIES : DUAL_SERIES}
              area
              stacked={type === "area-stacked"}
              expanded={type === "area-expanded"}
              curve={curve}
              showYAxis={showYAxis || type === "area-expanded"}
              showLabels={showLabels}
            />
          </ChartContainer>
        )}

        {type === "vertical-bar-1" && (
          <ChartContainer
            title="Bar Chart - Default"
            description="January - June 2026"
            icon={<BarChart3 className="size-sm" />}
            headerVariant={headerVariant}
            series={SINGLE_SERIES}
            footerTitle={TREND_TITLE}
            footerDescription="Showing total visitors for the last 6 months"
          >
            <BarChart
              data={MONTHLY_DATA}
              xKey="month"
              series={SINGLE_SERIES}
              showYAxis={showYAxis}
              showLabels={showLabels}
            />
          </ChartContainer>
        )}

        {type === "vertical-bar-2" && (
          <ChartContainer
            title="Bar Chart - Multiple"
            description="January - June 2026"
            icon={<BarChart3 className="size-sm" />}
            headerVariant={headerVariant}
            series={DUAL_SERIES}
            footerTitle={TREND_TITLE}
            footerDescription="Showing total visitors for the last 6 months"
          >
            <BarChart
              data={MONTHLY_DATA}
              xKey="month"
              series={DUAL_SERIES}
              showYAxis={showYAxis}
              showLabels={showLabels}
            />
          </ChartContainer>
        )}

        {type === "vertical-bar-stacked" && (
          <ChartContainer
            title="Bar Chart - Stacked"
            description="January - June 2026"
            icon={<BarChart3 className="size-sm" />}
            headerVariant={headerVariant}
            series={DUAL_SERIES}
            footerTitle={TREND_TITLE}
            footerDescription="Showing total visitors for the last 6 months"
          >
            <BarChart
              data={MONTHLY_DATA}
              xKey="month"
              series={DUAL_SERIES}
              stacked
              showYAxis={showYAxis}
              showLabels={showLabels}
            />
          </ChartContainer>
        )}

        {type === "vertical-bar-negative" && (
          <ChartContainer
            title="Bar Chart - Negative"
            description="January - June 2026"
            icon={<BarChart3 className="size-sm" />}
            headerVariant={headerVariant}
            footerTitle={TREND_TITLE}
            footerDescription="Positive & negative net change"
          >
            <BarChart
              data={NEGATIVE_DATA}
              xKey="month"
              series={NEGATIVE_SERIES}
              allowNegative
              showYAxis={showYAxis}
              showLabels={showLabels}
            />
          </ChartContainer>
        )}

        {(type === "horizontal-bar" || type === "horizontal-bar-inside") && (
          <ChartContainer
            title={
              type === "horizontal-bar-inside"
                ? "Bar Chart - Custom Label"
                : "Bar Chart - Horizontal"
            }
            description="Browser distribution"
            icon={<BarChart3 className="size-sm" />}
            headerVariant={headerVariant}
            footerTitle={TREND_TITLE}
            footerDescription="Showing total visitors for the last 6 months"
          >
            <HorizontalBarChart
              data={BROWSER_BARS}
              labelInside={type === "horizontal-bar-inside"}
              showValues={showLabels || type === "horizontal-bar-inside"}
            />
          </ChartContainer>
        )}

        {type === "pie" && (
          <ChartContainer
            title="Pie Chart"
            description="January - June 2026"
            icon={<ChartPie className="size-sm" />}
            headerVariant={headerVariant}
            footerTitle={TREND_TITLE}
            footerDescription="Showing total visitors for the last 6 months"
          >
            <PieChart
              data={BROWSER_SLICES}
              innerRadiusRatio={0}
              showLabels={showLabels}
              separator={showLabels}
            />
          </ChartContainer>
        )}

        {type === "pie-stacked" && (
          <ChartContainer
            title="Pie Chart - Stacked"
            description="Device vs Browser distribution"
            icon={<ChartPie className="size-sm" />}
            headerVariant={headerVariant}
            footerTitle={TREND_TITLE}
            footerDescription="Inner: Device · Outer: Browser"
          >
            <PieChart
              data={STACKED_PIE_INNER}
              outerRing={STACKED_PIE_OUTER}
              size={200}
            />
          </ChartContainer>
        )}

        {(type === "donut" || type === "donut-active") && (
          <ChartContainer
            title={
              type === "donut-active"
                ? "Pie Chart - Donut Active"
                : "Pie Chart - Donut with Text"
            }
            description="January - June 2026"
            icon={<ChartPie className="size-sm" />}
            headerVariant={headerVariant}
            footerTitle={TREND_TITLE}
            footerDescription="Showing total visitors for the last 6 months"
          >
            <PieChart
              data={BROWSER_SLICES}
              innerRadiusRatio={0.62}
              expandOnHover={type === "donut-active"}
              activeIndex={type === "donut-active" ? 0 : undefined}
              showLabels={showLabels}
              centerValue="1,125"
              centerLabel="Visitors"
            />
          </ChartContainer>
        )}

        {type === "radial-shape" && (
          <ChartContainer
            title="Radial Chart - Shape"
            description="January - June 2026"
            icon={<ChartPie className="size-sm" />}
            headerVariant={headerVariant}
            footerTitle={TREND_TITLE}
            footerDescription="Showing total visitors for the last 6 months"
          >
            <RadialChart
              data={[{ label: "Visitors", value: 68, max: 100 }]}
              centerValue="1,260"
              centerLabel="Visitors"
            />
          </ChartContainer>
        )}

        {(type === "radial-multi" || type === "radial-label" || type === "radial-grid") && (
          <ChartContainer
            title={
              type === "radial-label"
                ? "Radial Chart - Label"
                : type === "radial-grid"
                  ? "Radial Chart - Grid"
                  : "Radial Chart"
            }
            description="January - June 2026"
            icon={<ChartPie className="size-sm" />}
            headerVariant={headerVariant}
            footerTitle={TREND_TITLE}
            footerDescription="Showing total visitors for the last 6 months"
          >
            <RadialChart
              data={RADIAL_MULTI}
              showGrid={type === "radial-grid"}
              showLabels={type === "radial-label" || showLabels}
            />
          </ChartContainer>
        )}

        {type === "radial-stacked" && (
          <ChartContainer
            title="Radial Chart - Stacked"
            description="January - June 2026"
            icon={<ChartPie className="size-sm" />}
            headerVariant={headerVariant}
            footerTitle={TREND_TITLE}
            footerDescription="Showing total visitors for the last 6 months"
          >
            <RadialChart
              variant="stacked"
              data={[
                { label: "Mobile", value: 570, color: PV_CHART_COLORS[0] },
                { label: "Desktop", value: 1260, color: PV_CHART_COLORS[2] },
              ]}
              centerValue="1,830"
              centerLabel="Visitors"
            />
          </ChartContainer>
        )}

        {(type === "radar" || type === "radar-circle-filled" || type === "radar-lines") && (
          <ChartContainer
            title={
              type === "radar-circle-filled"
                ? "Radar Chart - Grid Circle Filled"
                : type === "radar-lines"
                  ? "Radar Chart - Lines Only"
                  : "Radar Chart"
            }
            description="January - June 2026"
            icon={<Radar className="size-sm" />}
            headerVariant={headerVariant}
            series={DUAL_SERIES}
            footerTitle={TREND_TITLE}
            footerDescription="Showing total visitors for the last 6 months"
          >
            <RadarChart
              data={RADAR_DATA}
              axisKey="metric"
              series={DUAL_SERIES}
              gridType={type === "radar-circle-filled" ? "circle" : "polygon"}
              gridFilled={type === "radar-circle-filled"}
              linesOnly={type === "radar-lines"}
              showDots={type === "radar-lines" || showLabels}
            />
          </ChartContainer>
        )}
      </div>
    );
  },
  code: (args) => {
    const type = String(args.type);
    const headerProp = args.headerVariant === "bordered" ? ` headerVariant="bordered"` : "";
    const curveProp = args.curve !== "smooth" ? ` curve="${String(args.curve)}"` : "";
    const yAxisProp = args.showYAxis ? " showYAxis" : "";
    const labelsProp = args.showLabels ? " showLabels" : "";

    if (type === "line" || type === "line-dots") {
      const dotsProp = type === "line-dots" ? " showDots" : "";
      return `import { ChartContainer, LineChart } from "pv-ui-kit";

<ChartContainer title="Line Chart"${headerProp} series={series}>
  <LineChart data={data} xKey="month" series={series}${curveProp}${dotsProp}${yAxisProp}${labelsProp} />
</ChartContainer>`;
    }
    if (type.startsWith("area")) {
      const modeProp =
        type === "area-expanded" ? " expanded" : type === "area-stacked" ? " stacked" : "";
      return `import { ChartContainer, LineChart } from "pv-ui-kit";

<ChartContainer title="Area Chart"${headerProp} series={series}>
  <LineChart data={data} xKey="month" series={series} area${modeProp}${curveProp}${yAxisProp}${labelsProp} />
</ChartContainer>`;
    }
    if (type.startsWith("vertical-bar")) {
      const stackedProp = type === "vertical-bar-stacked" ? " stacked" : "";
      const negProp = type === "vertical-bar-negative" ? " allowNegative" : "";
      return `import { ChartContainer, BarChart } from "pv-ui-kit";

<ChartContainer title="Bar Chart"${headerProp} series={series}>
  <BarChart data={data} xKey="month" series={series}${stackedProp}${negProp}${yAxisProp}${labelsProp} />
</ChartContainer>`;
    }
    if (type.startsWith("horizontal-bar")) {
      const insideProp = type === "horizontal-bar-inside" ? " labelInside showValues" : args.showLabels ? " showValues" : "";
      return `import { ChartContainer, HorizontalBarChart } from "pv-ui-kit";

<ChartContainer title="Horizontal Bar Chart"${headerProp}>
  <HorizontalBarChart data={data}${insideProp} />
</ChartContainer>`;
    }
    if (type === "pie-stacked") {
      return `import { ChartContainer, PieChart } from "pv-ui-kit";

<ChartContainer title="Pie Chart - Stacked"${headerProp}>
  <PieChart data={innerData} outerRing={outerData} />
</ChartContainer>`;
    }
    if (type === "pie" || type.startsWith("donut")) {
      const isDonut = type.startsWith("donut");
      const activeProp = type === "donut-active" ? " expandOnHover activeIndex={0}" : "";
      return `import { ChartContainer, PieChart } from "pv-ui-kit";

<ChartContainer title="${isDonut ? "Donut" : "Pie"} Chart"${headerProp}>
  <PieChart data={data} innerRadiusRatio={${isDonut ? "0.62" : "0"}}${activeProp}${labelsProp}${isDonut ? ` centerValue="1,125" centerLabel="Visitors"` : ""} />
</ChartContainer>`;
    }
    if (type.startsWith("radial")) {
      const variantProp = type === "radial-stacked" ? ` variant="stacked"` : "";
      const gridProp = type === "radial-grid" ? " showGrid" : "";
      const labelProp = type === "radial-label" || args.showLabels ? " showLabels" : "";
      return `import { ChartContainer, RadialChart } from "pv-ui-kit";

<ChartContainer title="Radial Chart"${headerProp}>
  <RadialChart data={data}${variantProp}${gridProp}${labelProp} centerValue="1,260" centerLabel="Visitors" />
</ChartContainer>`;
    }
    const gridProp = type === "radar-circle-filled" ? ` gridType="circle" gridFilled` : "";
    const linesProp = type === "radar-lines" ? " linesOnly showDots" : "";
    return `import { ChartContainer, RadarChart } from "pv-ui-kit";

<ChartContainer title="Radar Chart"${headerProp} series={series}>
  <RadarChart data={data} axisKey="metric" series={series}${gridProp}${linesProp} />
</ChartContainer>`;
  },
  gallery: <ChartGallery />,
};
