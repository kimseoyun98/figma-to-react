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
import { Button } from "../components/ui/button";
import { ButtonGroup, ButtonGroupItem } from "../components/ui/button-group";
import { ActivityIcon, CreditCardIcon } from "../components/ui/icons";
import { Select } from "../components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  BarChart3,
  ChartArea,
  ChartLine,
  ChartPie,
  GitCommitVertical,
  Radar,
  RotateCcw,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import type { Story } from "../playground/types";

// ================= Datasets (shadcn/ui Charts 1:1 Parity) =================

const MONTHLY_DATA = [
  { month: "Jan", desktop: 186, mobile: 80 },
  { month: "Feb", desktop: 305, mobile: 200 },
  { month: "Mar", desktop: 237, mobile: 120 },
  { month: "Apr", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "Jun", desktop: 214, mobile: 140 },
];

const EXPANDED_DATA = [
  { month: "Jan", desktop: 186, mobile: 80, other: 45 },
  { month: "Feb", desktop: 305, mobile: 200, other: 100 },
  { month: "Mar", desktop: 237, mobile: 120, other: 150 },
  { month: "Apr", desktop: 73, mobile: 190, other: 50 },
  { month: "May", desktop: 209, mobile: 130, other: 100 },
  { month: "Jun", desktop: 214, mobile: 140, other: 160 },
];

const NEGATIVE_DATA = [
  { month: "January", visitors: 186 },
  { month: "February", visitors: 205 },
  { month: "March", visitors: -207 },
  { month: "April", visitors: 173 },
  { month: "May", visitors: -130 },
  { month: "June", visitors: 214 },
];

/** 90일 시계열 (shadcn/ui Interactive Area / Bar / Line 1:1 데이터) */
const RAW_90D: [string, number, number][] = [
  ["2024-04-01", 222, 150], ["2024-04-02", 97, 180], ["2024-04-03", 167, 120],
  ["2024-04-04", 242, 260], ["2024-04-05", 373, 290], ["2024-04-06", 301, 340],
  ["2024-04-07", 245, 180], ["2024-04-08", 409, 320], ["2024-04-09", 59, 110],
  ["2024-04-10", 261, 190], ["2024-04-11", 327, 350], ["2024-04-12", 292, 210],
  ["2024-04-13", 342, 380], ["2024-04-14", 137, 220], ["2024-04-15", 120, 170],
  ["2024-04-16", 138, 190], ["2024-04-17", 446, 360], ["2024-04-18", 364, 410],
  ["2024-04-19", 243, 180], ["2024-04-20", 89, 150], ["2024-04-21", 137, 200],
  ["2024-04-22", 224, 170], ["2024-04-23", 138, 230], ["2024-04-24", 387, 290],
  ["2024-04-25", 215, 250], ["2024-04-26", 75, 130], ["2024-04-27", 383, 420],
  ["2024-04-28", 122, 180], ["2024-04-29", 315, 240], ["2024-04-30", 454, 380],
  ["2024-05-01", 165, 220], ["2024-05-02", 293, 310], ["2024-05-03", 247, 190],
  ["2024-05-04", 385, 420], ["2024-05-05", 481, 390], ["2024-05-06", 498, 520],
  ["2024-05-07", 388, 300], ["2024-05-08", 149, 210], ["2024-05-09", 227, 180],
  ["2024-05-10", 293, 330], ["2024-05-11", 335, 270], ["2024-05-12", 197, 240],
  ["2024-05-13", 197, 160], ["2024-05-14", 448, 490], ["2024-05-15", 473, 380],
  ["2024-05-16", 338, 400], ["2024-05-17", 499, 420], ["2024-05-18", 315, 350],
  ["2024-05-19", 235, 180], ["2024-05-20", 177, 230], ["2024-05-21", 82, 140],
  ["2024-05-22", 81, 120], ["2024-05-23", 252, 290], ["2024-05-24", 294, 220],
  ["2024-05-25", 201, 250], ["2024-05-26", 213, 170], ["2024-05-27", 420, 460],
  ["2024-05-28", 233, 190], ["2024-05-29", 78, 130], ["2024-05-30", 340, 280],
  ["2024-05-31", 178, 230], ["2024-06-01", 178, 200], ["2024-06-02", 470, 410],
  ["2024-06-03", 103, 160], ["2024-06-04", 439, 380], ["2024-06-05", 88, 140],
  ["2024-06-06", 294, 250], ["2024-06-07", 323, 370], ["2024-06-08", 385, 320],
  ["2024-06-09", 438, 480], ["2024-06-10", 155, 200], ["2024-06-11", 92, 150],
  ["2024-06-12", 492, 420], ["2024-06-13", 81, 130], ["2024-06-14", 426, 380],
  ["2024-06-15", 307, 350], ["2024-06-16", 371, 310], ["2024-06-17", 475, 520],
  ["2024-06-18", 107, 170], ["2024-06-19", 341, 290], ["2024-06-20", 408, 450],
  ["2024-06-21", 169, 210], ["2024-06-22", 317, 270], ["2024-06-23", 480, 530],
  ["2024-06-24", 132, 180], ["2024-06-25", 141, 190], ["2024-06-26", 434, 380],
  ["2024-06-27", 448, 490], ["2024-06-28", 149, 200], ["2024-06-29", 103, 160],
  ["2024-06-30", 446, 400],
];

const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatTickDate(iso: string): string {
  const [, m, d] = iso.split("-").map(Number);
  return `${MONTHS_SHORT[(m || 1) - 1]} ${d}`;
}

function formatFullDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS_SHORT[(m || 1) - 1]} ${d}, ${y}`;
}

const DAILY_90D_DATA = RAW_90D.map(([iso, desktop, mobile]) => ({
  iso,
  date: formatTickDate(iso),
  desktop,
  mobile,
}));

const SINGLE_SERIES: ChartSeriesConfig[] = [
  { key: "desktop", label: "Desktop", color: PV_CHART_COLORS[1] },
];

const DUAL_SERIES: ChartSeriesConfig[] = [
  { key: "desktop", label: "Desktop", color: PV_CHART_COLORS[0] },
  { key: "mobile", label: "Mobile", color: PV_CHART_COLORS[2] },
];

const DUAL_ICON_SERIES: ChartSeriesConfig[] = [
  { key: "desktop", label: "Desktop", color: PV_CHART_COLORS[0], icon: <TrendingDown className="size-3.5" /> },
  { key: "mobile", label: "Mobile", color: PV_CHART_COLORS[2], icon: <TrendingUp className="size-3.5" /> },
];

const TRIPLE_SERIES: ChartSeriesConfig[] = [
  { key: "desktop", label: "Desktop", color: PV_CHART_COLORS[0] },
  { key: "mobile", label: "Mobile", color: PV_CHART_COLORS[2] },
  { key: "other", label: "Other", color: PV_CHART_COLORS[4] },
];

const NEGATIVE_SERIES: ChartSeriesConfig[] = [
  { key: "visitors", label: "Visitors", color: PV_CHART_COLORS[0] },
];

const BROWSER_RECORDS = [
  { browser: "Chrome", visitors: 275 },
  { browser: "Safari", visitors: 200 },
  { browser: "Firefox", visitors: 187 },
  { browser: "Edge", visitors: 173 },
  { browser: "Other", visitors: 90 },
];

const BROWSER_SERIES: ChartSeriesConfig[] = [
  { key: "visitors", label: "Visitors", color: PV_CHART_COLORS[1] },
];

const BROWSER_HORIZONTAL_SINGLE: HorizontalBarItem[] = [
  { label: "Jan", value: 186, color: PV_CHART_COLORS[1] },
  { label: "Feb", value: 305, color: PV_CHART_COLORS[1] },
  { label: "Mar", value: 237, color: PV_CHART_COLORS[1] },
  { label: "Apr", value: 73, color: PV_CHART_COLORS[1] },
  { label: "May", value: 209, color: PV_CHART_COLORS[1] },
  { label: "Jun", value: 214, color: PV_CHART_COLORS[1] },
];

const BROWSER_HORIZONTAL_MIXED: HorizontalBarItem[] = [
  { label: "Chrome", value: 275, color: PV_CHART_COLORS[0] },
  { label: "Safari", value: 200, color: PV_CHART_COLORS[1] },
  { label: "Firefox", value: 187, color: PV_CHART_COLORS[2] },
  { label: "Edge", value: 173, color: PV_CHART_COLORS[3] },
  { label: "Other", value: 90, color: PV_CHART_COLORS[4] },
];

const BROWSER_SLICES: PieChartSlice[] = [
  { name: "Chrome", value: 275, color: PV_CHART_COLORS[0] },
  { name: "Safari", value: 200, color: PV_CHART_COLORS[1] },
  { name: "Firefox", value: 187, color: PV_CHART_COLORS[2] },
  { name: "Edge", value: 173, color: PV_CHART_COLORS[3] },
  { name: "Other", value: 90, color: PV_CHART_COLORS[4] },
];

const BROWSER_LEGEND_SERIES: ChartSeriesConfig[] = BROWSER_SLICES.map((s) => ({
  key: s.name.toLowerCase(),
  label: s.name,
  color: s.color,
}));

const PIE_MONTHLY_DATA: PieChartSlice[] = [
  { name: "January", value: 186, color: PV_CHART_COLORS[0] },
  { name: "February", value: 305, color: PV_CHART_COLORS[1] },
  { name: "March", value: 237, color: PV_CHART_COLORS[2] },
  { name: "April", value: 173, color: PV_CHART_COLORS[3] },
  { name: "May", value: 209, color: PV_CHART_COLORS[4] },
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
  { label: "Other", value: 90, max: 300, color: PV_CHART_COLORS[4] },
  { label: "Edge", value: 173, max: 300, color: PV_CHART_COLORS[3] },
  { label: "Firefox", value: 187, max: 300, color: PV_CHART_COLORS[2] },
  { label: "Safari", value: 200, max: 300, color: PV_CHART_COLORS[1] },
  { label: "Chrome", value: 275, max: 300, color: PV_CHART_COLORS[0] },
];

const RADAR_DATA = [
  { metric: "January", desktop: 186, mobile: 80 },
  { metric: "February", desktop: 305, mobile: 200 },
  { metric: "March", desktop: 237, mobile: 120 },
  { metric: "April", desktop: 73, mobile: 190 },
  { metric: "May", desktop: 209, mobile: 130 },
  { metric: "June", desktop: 214, mobile: 140 },
];

const ACTIVITY_DATA = [
  { day: "Mon", fullDate: "July 15, 2024", running: 450, swimming: 300 },
  { day: "Tue", fullDate: "July 16, 2024", running: 380, swimming: 420 },
  { day: "Wed", fullDate: "July 17, 2024", running: 520, swimming: 120 },
  { day: "Thu", fullDate: "July 18, 2024", running: 140, swimming: 550 },
  { day: "Fri", fullDate: "July 19, 2024", running: 600, swimming: 350 },
  { day: "Sat", fullDate: "July 20, 2024", running: 480, swimming: 400 },
];

const ACTIVITY_SERIES: ChartSeriesConfig[] = [
  { key: "running", label: "Running", color: PV_CHART_COLORS[0] },
  { key: "swimming", label: "Swimming", color: PV_CHART_COLORS[2] },
];

const ACTIVITY_UNIT_SERIES: ChartSeriesConfig[] = [
  { key: "running", label: "Running", color: PV_CHART_COLORS[0], unit: "kcal" },
  { key: "swimming", label: "Swimming", color: PV_CHART_COLORS[2], unit: "kcal" },
];

const ACTIVITY_ICON_SERIES: ChartSeriesConfig[] = [
  { key: "running", label: "Running", color: PV_CHART_COLORS[0], icon: <ActivityIcon className="size-sm" /> },
  { key: "swimming", label: "Swimming", color: PV_CHART_COLORS[2], icon: <CreditCardIcon className="size-sm" /> },
];

const TREND_TITLE = (
  <>
    <span>Trending up by 5.2% this month</span>
    <TrendingUp className="size-md" />
  </>
);

const PERIOD_FOOTER = "Showing total visitors for the last 6 months";

// ================= Interactive Showcase Cards (shadcn/ui 1:1) =================

function InteractiveAreaCard() {
  const [range, setRange] = React.useState<"90d" | "30d" | "7d">("90d");
  const filtered = React.useMemo(() => {
    const count = range === "7d" ? 7 : range === "30d" ? 30 : DAILY_90D_DATA.length;
    return DAILY_90D_DATA.slice(-count);
  }, [range]);

  return (
    <ChartContainer
      title="Area Chart - Interactive"
      description="Showing total visitors for the last 3 months"
      headerBorder
      series={DUAL_SERIES}
      headerAction={
        <div className="w-[160px] shrink-0">
          <Select
            aria-label="조회 기간 선택"
            inputSize="small"
            value={range}
            onValueChange={(v) => setRange(v as "90d" | "30d" | "7d")}
            options={[
              { value: "90d", label: "Last 3 months" },
              { value: "30d", label: "Last 30 days" },
              { value: "7d", label: "Last 7 days" },
            ]}
          />
        </div>
      }
    >
      <LineChart
        data={filtered}
        xKey="date"
        series={DUAL_SERIES}
        area
        stacked
        gradient
        showYAxis={false}
        viewBoxWidth={960}
        height={250}
        tooltipLabelFormatter={(row) => formatFullDate(String(row.iso))}
      />
    </ChartContainer>
  );
}

function InteractiveMetricCard({ mode }: { mode: "bar" | "line" }) {
  const [activeKey, setActiveKey] = React.useState<"desktop" | "mobile">("desktop");
  const totals = React.useMemo(
    () => ({
      desktop: DAILY_90D_DATA.reduce((sum, r) => sum + r.desktop, 0),
      mobile: DAILY_90D_DATA.reduce((sum, r) => sum + r.mobile, 0),
    }),
    []
  );
  const selectedSeries: ChartSeriesConfig[] = [
    {
      key: activeKey,
      label: activeKey === "desktop" ? "Desktop" : "Mobile",
      color: activeKey === "desktop" ? PV_CHART_COLORS[0] : PV_CHART_COLORS[2],
    },
  ];

  return (
    <ChartContainer
      title={`${mode === "bar" ? "Bar" : "Line"} Chart - Interactive`}
      description="Showing total visitors for the last 3 months"
      flushHeader
      headerAction={
        <ButtonGroup
          variant="ghost"
          size="lg"
          aria-label="지표 선택"
          className="w-full divide-x divide-border [&>*:not(:first-child)]:ml-0 sm:w-auto"
        >
          {(["desktop", "mobile"] as const).map((k) => (
            <ButtonGroupItem
              key={k}
              active={activeKey === k}
              onClick={() => setActiveKey(k)}
              className="h-auto flex-1 flex-col items-start justify-center gap-3xs rounded-none border-0 px-xl py-md text-left data-[active=true]:bg-muted/50 sm:min-w-[144px] sm:px-2xl sm:py-lg"
            >
              <span className="text-xs font-normal capitalize text-muted-foreground">
                {k}
              </span>
              <span className="text-h2 font-bold leading-none tabular-nums text-foreground">
                {totals[k].toLocaleString("en-US")}
              </span>
            </ButtonGroupItem>
          ))}
        </ButtonGroup>
      }
    >
      {mode === "bar" ? (
        <BarChart
          data={DAILY_90D_DATA}
          xKey="date"
          series={selectedSeries}
          showYAxis={false}
          barRadius={2}
          viewBoxWidth={960}
          height={250}
          tooltipLabelFormatter={(row) => formatFullDate(String(row.iso))}
        />
      ) : (
        <LineChart
          data={DAILY_90D_DATA}
          xKey="date"
          series={selectedSeries}
          showYAxis={false}
          viewBoxWidth={960}
          height={250}
          tooltipLabelFormatter={(row) => formatFullDate(String(row.iso))}
        />
      )}
    </ChartContainer>
  );
}

function InteractivePieCard() {
  const [selectedIdx, setSelectedIdx] = React.useState(0);
  const active = PIE_MONTHLY_DATA[selectedIdx];

  return (
    <ChartContainer
      title="Pie Chart - Interactive"
      description="January - June 2024"
      headerAction={
        <div className="w-[140px] shrink-0">
          <Select
            aria-label="월 선택"
            inputSize="small"
            value={String(selectedIdx)}
            onValueChange={(v) => setSelectedIdx(Number(v))}
            options={PIE_MONTHLY_DATA.map((m, idx) => ({
              value: String(idx),
              label: m.name,
              icon: (
                <span
                  className="inline-block size-3 rounded-sm"
                  style={{ backgroundColor: m.color }}
                />
              ),
            }))}
          />
        </div>
      }
    >
      <PieChart
        data={PIE_MONTHLY_DATA}
        innerRadiusRatio={0.58}
        size={224}
        activeIndex={selectedIdx}
        activeShape="halo"
        expandOnHover
        separator
        strokeWidth={4}
        centerValue={active.value.toLocaleString("en-US")}
        centerLabel="Visitors"
      />
    </ChartContainer>
  );
}

// ================= Categorized Showcase Gallery =================

type GalleryTab = "overview" | "area" | "bar" | "line" | "pie" | "radar" | "radial" | "tooltip";

const GALLERY_TABS: { id: GalleryTab; label: string; count?: number }[] = [
  { id: "overview", label: "Overview" },
  { id: "area", label: "Area", count: 10 },
  { id: "bar", label: "Bar", count: 10 },
  { id: "line", label: "Line", count: 10 },
  { id: "pie", label: "Pie & Donut", count: 10 },
  { id: "radar", label: "Radar", count: 10 },
  { id: "radial", label: "Radial", count: 6 },
  { id: "tooltip", label: "Tooltips", count: 9 },
];

function ChartGallery() {
  const [tab, setTab] = React.useState<GalleryTab>("overview");
  const [replayKey, setReplayKey] = React.useState(0);

  return (
    <Tabs
      value={tab}
      onValueChange={(v) => setTab(v as GalleryTab)}
      size="default"
      className="gap-xl p-2xs"
    >
      {/* P.V UI Kit Tabs + Button 조합 카테고리 헤더 */}
      <div className="flex flex-wrap items-center justify-between gap-sm">
        <TabsList aria-label="차트 카테고리" className="h-auto flex-wrap gap-3xs">
          {GALLERY_TABS.map((item) => (
            <TabsTrigger key={item.id} value={item.id} count={item.count}>
              {item.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <Button
          variant="outline"
          size="sm"
          icon={<RotateCcw />}
          onClick={() => setReplayKey((k) => k + 1)}
        >
          모션 다시 보기
        </Button>
      </div>

      <div key={`${tab}-${replayKey}`} className="flex flex-col gap-xl">
        {/* 1. OVERVIEW — shadcn/ui Charts 대표 쇼케이스 */}
        {tab === "overview" && (
          <div className="flex flex-col gap-lg">
            <InteractiveAreaCard />
            <InteractiveMetricCard mode="bar" />

            <div className="grid grid-cols-1 gap-md md:grid-cols-2">
              <InteractivePieCard />
              <ChartContainer
                title="Radar Chart - Grid Circle Filled"
                description="Showing total visitors for the last 6 months"
                headerAlign="center"
                footerTitle={TREND_TITLE}
                footerDescription="January - June 2024"
              >
                <RadarChart
                  data={RADAR_DATA}
                  axisKey="metric"
                  series={SINGLE_SERIES}
                  gridType="circle"
                  gridFilled
                  size={236}
                />
              </ChartContainer>
              <ChartContainer
                title="Radial Chart - Stacked"
                description="January - June 2024"
                headerAlign="center"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <RadialChart
                  variant="stacked"
                  size={212}
                  data={[
                    { label: "Desktop", value: 1260, color: PV_CHART_COLORS[0] },
                    { label: "Mobile", value: 570, color: PV_CHART_COLORS[2] },
                  ]}
                  centerValue="1,830"
                  centerLabel="Visitors"
                />
              </ChartContainer>
              <ChartContainer
                title="Bar Chart - Multiple"
                description="January - June 2024"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <BarChart
                  data={MONTHLY_DATA}
                  xKey="month"
                  series={DUAL_SERIES}
                  barRadius={4}
                  height={200}
                />
              </ChartContainer>
              <ChartContainer
                title="Line Chart - Dots Colors"
                description="January - June 2024"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <LineChart
                  data={BROWSER_RECORDS}
                  xKey="browser"
                  series={BROWSER_SERIES}
                  showDots
                  dotColors={[...PV_CHART_COLORS]}
                  height={200}
                />
              </ChartContainer>
              <ChartContainer
                title="Pie Chart - Stacked"
                description="January - June 2024"
                headerAlign="center"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <PieChart
                  data={STACKED_PIE_INNER}
                  outerRing={STACKED_PIE_OUTER}
                  size={212}
                />
              </ChartContainer>
            </div>
          </div>
        )}

        {/* 2. AREA CHARTS (10) */}
        {tab === "area" && (
          <div className="flex flex-col gap-md">
            <InteractiveAreaCard />
            <div className="grid grid-cols-1 gap-md md:grid-cols-2">
              <ChartContainer
                title="Area Chart"
                description="Showing total visitors for the last 6 months"
                footerTitle={TREND_TITLE}
                footerDescription="January - June 2024"
              >
                <LineChart
                  data={MONTHLY_DATA}
                  xKey="month"
                  series={SINGLE_SERIES}
                  area
                  gradient={false}
                  height={190}
                />
              </ChartContainer>
              <ChartContainer
                title="Area Chart - Linear"
                description="Showing total visitors for the last 6 months"
                footerTitle={TREND_TITLE}
                footerDescription="January - June 2024"
              >
                <LineChart
                  data={MONTHLY_DATA}
                  xKey="month"
                  series={SINGLE_SERIES}
                  area
                  gradient={false}
                  curve="linear"
                  height={190}
                />
              </ChartContainer>
              <ChartContainer
                title="Area Chart - Step"
                description="Showing total visitors for the last 6 months"
                footerTitle={TREND_TITLE}
                footerDescription="January - June 2024"
              >
                <LineChart
                  data={MONTHLY_DATA}
                  xKey="month"
                  series={SINGLE_SERIES}
                  area
                  gradient={false}
                  curve="step"
                  height={190}
                />
              </ChartContainer>
              <ChartContainer
                title="Area Chart - Stacked"
                description="Showing total visitors for the last 6 months"
                footerTitle={TREND_TITLE}
                footerDescription="January - June 2024"
              >
                <LineChart
                  data={MONTHLY_DATA}
                  xKey="month"
                  series={DUAL_SERIES}
                  area
                  stacked
                  gradient={false}
                  height={190}
                />
              </ChartContainer>
              <ChartContainer
                title="Area Chart - Stacked Expanded"
                description="Showing total visitors for the last 6 months"
                footerTitle={TREND_TITLE}
                footerDescription="January - June 2024"
              >
                <LineChart
                  data={EXPANDED_DATA}
                  xKey="month"
                  series={TRIPLE_SERIES}
                  area
                  expanded
                  gradient={false}
                  height={190}
                />
              </ChartContainer>
              <ChartContainer
                title="Area Chart - Legend"
                description="Showing total visitors for the last 6 months"
                series={DUAL_SERIES}
                footerTitle={TREND_TITLE}
                footerDescription="January - June 2024"
              >
                <LineChart
                  data={MONTHLY_DATA}
                  xKey="month"
                  series={DUAL_SERIES}
                  area
                  stacked
                  gradient={false}
                  height={190}
                />
              </ChartContainer>
              <ChartContainer
                title="Area Chart - Icons"
                description="Showing total visitors for the last 6 months"
                series={DUAL_ICON_SERIES}
                footerTitle={TREND_TITLE}
                footerDescription="January - June 2024"
              >
                <LineChart
                  data={MONTHLY_DATA}
                  xKey="month"
                  series={DUAL_ICON_SERIES}
                  area
                  stacked
                  gradient={false}
                  height={190}
                />
              </ChartContainer>
              <ChartContainer
                title="Area Chart - Gradient"
                description="Showing total visitors for the last 6 months"
                footerTitle={TREND_TITLE}
                footerDescription="January - June 2024"
              >
                <LineChart
                  data={MONTHLY_DATA}
                  xKey="month"
                  series={DUAL_SERIES}
                  area
                  stacked
                  gradient
                  height={190}
                />
              </ChartContainer>
              <ChartContainer
                title="Area Chart - Axes"
                description="Showing total visitors for the last 6 months"
                footerTitle={TREND_TITLE}
                footerDescription="January - June 2024"
              >
                <LineChart
                  data={MONTHLY_DATA}
                  xKey="month"
                  series={DUAL_SERIES}
                  area
                  stacked
                  gradient={false}
                  showYAxis
                  height={190}
                />
              </ChartContainer>
            </div>
          </div>
        )}

        {/* 3. BAR CHARTS (10) */}
        {tab === "bar" && (
          <div className="flex flex-col gap-md">
            <InteractiveMetricCard mode="bar" />
            <div className="grid grid-cols-1 gap-md md:grid-cols-2">
              <ChartContainer
                title="Bar Chart"
                description="January - June 2024"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <BarChart
                  data={MONTHLY_DATA}
                  xKey="month"
                  series={SINGLE_SERIES}
                  barRadius={8}
                  height={190}
                />
              </ChartContainer>
              <ChartContainer
                title="Bar Chart - Horizontal"
                description="January - June 2024"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <HorizontalBarChart data={BROWSER_HORIZONTAL_SINGLE} />
              </ChartContainer>
              <ChartContainer
                title="Bar Chart - Multiple"
                description="January - June 2024"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <BarChart
                  data={MONTHLY_DATA}
                  xKey="month"
                  series={DUAL_SERIES}
                  barRadius={4}
                  height={190}
                />
              </ChartContainer>
              <ChartContainer
                title="Bar Chart - Stacked + Legend"
                description="January - June 2024"
                series={DUAL_SERIES}
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <BarChart
                  data={MONTHLY_DATA}
                  xKey="month"
                  series={DUAL_SERIES}
                  stacked
                  barRadius={4}
                  height={190}
                />
              </ChartContainer>
              <ChartContainer
                title="Bar Chart - Label"
                description="January - June 2024"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <BarChart
                  data={MONTHLY_DATA}
                  xKey="month"
                  series={SINGLE_SERIES}
                  showLabels
                  barRadius={8}
                  height={190}
                />
              </ChartContainer>
              <ChartContainer
                title="Bar Chart - Custom Label"
                description="January - June 2024"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <HorizontalBarChart
                  data={BROWSER_HORIZONTAL_SINGLE}
                  labelInside
                  showValues
                  showVerticalGrid
                />
              </ChartContainer>
              <ChartContainer
                title="Bar Chart - Mixed"
                description="January - June 2024"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <HorizontalBarChart data={BROWSER_HORIZONTAL_MIXED} />
              </ChartContainer>
              <ChartContainer
                title="Bar Chart - Active"
                description="January - June 2024"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <BarChart
                  data={BROWSER_RECORDS}
                  xKey="browser"
                  series={BROWSER_SERIES}
                  activeIndex={2}
                  barColors={[...PV_CHART_COLORS]}
                  barRadius={8}
                  height={190}
                />
              </ChartContainer>
              <ChartContainer
                title="Bar Chart - Negative"
                description="January - June 2024"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <BarChart
                  data={NEGATIVE_DATA}
                  xKey="month"
                  series={NEGATIVE_SERIES}
                  allowNegative
                  negativeColor={PV_CHART_COLORS[2]}
                  showXAxis={false}
                  showLabels
                  labelKey="month"
                  barRadius={4}
                  height={190}
                />
              </ChartContainer>
            </div>
          </div>
        )}

        {/* 4. LINE CHARTS (10) */}
        {tab === "line" && (
          <div className="flex flex-col gap-md">
            <InteractiveMetricCard mode="line" />
            <div className="grid grid-cols-1 gap-md md:grid-cols-2">
              <ChartContainer
                title="Line Chart"
                description="January - June 2024"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <LineChart
                  data={MONTHLY_DATA}
                  xKey="month"
                  series={SINGLE_SERIES}
                  height={190}
                />
              </ChartContainer>
              <ChartContainer
                title="Line Chart - Linear"
                description="January - June 2024"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <LineChart
                  data={MONTHLY_DATA}
                  xKey="month"
                  series={SINGLE_SERIES}
                  curve="linear"
                  height={190}
                />
              </ChartContainer>
              <ChartContainer
                title="Line Chart - Step"
                description="January - June 2024"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <LineChart
                  data={MONTHLY_DATA}
                  xKey="month"
                  series={SINGLE_SERIES}
                  curve="step"
                  height={190}
                />
              </ChartContainer>
              <ChartContainer
                title="Line Chart - Multiple"
                description="January - June 2024"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <LineChart
                  data={MONTHLY_DATA}
                  xKey="month"
                  series={DUAL_SERIES}
                  height={190}
                />
              </ChartContainer>
              <ChartContainer
                title="Line Chart - Dots"
                description="January - June 2024"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <LineChart
                  data={MONTHLY_DATA}
                  xKey="month"
                  series={SINGLE_SERIES}
                  showDots
                  height={190}
                />
              </ChartContainer>
              <ChartContainer
                title="Line Chart - Custom Dots"
                description="January - June 2024"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <LineChart
                  data={MONTHLY_DATA}
                  xKey="month"
                  series={SINGLE_SERIES}
                  showDots
                  customDot={(pt) => (
                    <GitCommitVertical
                      key={pt.idx}
                      x={pt.x - 10}
                      y={pt.y - 10}
                      width={20}
                      height={20}
                      fill="rgb(var(--card))"
                      stroke={pt.color}
                    />
                  )}
                  height={190}
                />
              </ChartContainer>
              <ChartContainer
                title="Line Chart - Dots Colors"
                description="January - June 2024"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <LineChart
                  data={BROWSER_RECORDS}
                  xKey="browser"
                  series={BROWSER_SERIES}
                  showDots
                  dotColors={[...PV_CHART_COLORS]}
                  height={190}
                />
              </ChartContainer>
              <ChartContainer
                title="Line Chart - Label"
                description="January - June 2024"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <LineChart
                  data={MONTHLY_DATA}
                  xKey="month"
                  series={SINGLE_SERIES}
                  showDots
                  showLabels
                  height={190}
                />
              </ChartContainer>
              <ChartContainer
                title="Line Chart - Custom Label"
                description="January - June 2024"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <LineChart
                  data={BROWSER_RECORDS}
                  xKey="browser"
                  series={BROWSER_SERIES}
                  showDots
                  dotColors={[...PV_CHART_COLORS]}
                  showLabels
                  labelKey="browser"
                  showXAxis={false}
                  height={190}
                />
              </ChartContainer>
            </div>
          </div>
        )}

        {/* 5. PIE & DONUT CHARTS (10) */}
        {tab === "pie" && (
          <div className="flex flex-col gap-md">
            <InteractivePieCard />
            <div className="grid grid-cols-1 gap-md md:grid-cols-2">
              <ChartContainer
                title="Pie Chart"
                description="January - June 2024"
                headerAlign="center"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <PieChart data={BROWSER_SLICES} innerRadiusRatio={0} separator size={204} />
              </ChartContainer>
              <ChartContainer
                title="Pie Chart - Separator None"
                description="January - June 2024"
                headerAlign="center"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <PieChart data={BROWSER_SLICES} innerRadiusRatio={0} separator={false} size={204} />
              </ChartContainer>
              <ChartContainer
                title="Pie Chart - Label"
                description="January - June 2024"
                headerAlign="center"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <PieChart
                  data={BROWSER_SLICES}
                  innerRadiusRatio={0}
                  separator
                  showLabels
                  labelType="value"
                  labelPosition="outside"
                  size={188}
                />
              </ChartContainer>
              <ChartContainer
                title="Pie Chart - Label List"
                description="January - June 2024"
                headerAlign="center"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <PieChart
                  data={BROWSER_SLICES}
                  innerRadiusRatio={0}
                  separator
                  showLabels
                  labelType="name"
                  labelPosition="inside"
                  size={204}
                />
              </ChartContainer>
              <ChartContainer
                title="Pie Chart - Legend"
                description="January - June 2024"
                headerAlign="center"
                series={BROWSER_LEGEND_SERIES}
              >
                <PieChart data={BROWSER_SLICES} innerRadiusRatio={0} separator size={196} />
              </ChartContainer>
              <ChartContainer
                title="Pie Chart - Donut"
                description="January - June 2024"
                headerAlign="center"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <PieChart data={BROWSER_SLICES} innerRadiusRatio={0.58} separator size={204} />
              </ChartContainer>
              <ChartContainer
                title="Pie Chart - Donut Active"
                description="January - June 2024"
                headerAlign="center"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <PieChart
                  data={BROWSER_SLICES}
                  innerRadiusRatio={0.58}
                  activeIndex={0}
                  activeShape="expand"
                  expandOnHover
                  separator
                  strokeWidth={4}
                  size={204}
                />
              </ChartContainer>
              <ChartContainer
                title="Pie Chart - Donut with Text"
                description="January - June 2024"
                headerAlign="center"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <PieChart
                  data={BROWSER_SLICES}
                  innerRadiusRatio={0.58}
                  separator
                  strokeWidth={4}
                  size={204}
                  centerValue="1,125"
                  centerLabel="Visitors"
                />
              </ChartContainer>
              <ChartContainer
                title="Pie Chart - Stacked"
                description="January - June 2024"
                headerAlign="center"
                footerTitle={TREND_TITLE}
                footerDescription={PERIOD_FOOTER}
              >
                <PieChart data={STACKED_PIE_INNER} outerRing={STACKED_PIE_OUTER} size={208} />
              </ChartContainer>
            </div>
          </div>
        )}

        {/* 6. RADAR CHARTS (10) */}
        {tab === "radar" && (
          <div className="grid grid-cols-1 gap-md md:grid-cols-2">
            <ChartContainer
              title="Radar Chart"
              description="Showing total visitors for the last 6 months"
              headerAlign="center"
              footerTitle={TREND_TITLE}
              footerDescription="January - June 2024"
            >
              <RadarChart data={RADAR_DATA} axisKey="metric" series={SINGLE_SERIES} size={236} />
            </ChartContainer>
            <ChartContainer
              title="Radar Chart - Dots"
              description="Showing total visitors for the last 6 months"
              headerAlign="center"
              footerTitle={TREND_TITLE}
              footerDescription="January - June 2024"
            >
              <RadarChart data={RADAR_DATA} axisKey="metric" series={SINGLE_SERIES} showDots size={236} />
            </ChartContainer>
            <ChartContainer
              title="Radar Chart - Multiple"
              description="Showing total visitors for the last 6 months"
              headerAlign="center"
              series={DUAL_SERIES}
              footerTitle={TREND_TITLE}
              footerDescription="January - June 2024"
            >
              <RadarChart data={RADAR_DATA} axisKey="metric" series={DUAL_SERIES} size={236} />
            </ChartContainer>
            <ChartContainer
              title="Radar Chart - Lines Only"
              description="Showing total visitors for the last 6 months"
              headerAlign="center"
              footerTitle={TREND_TITLE}
              footerDescription="January - June 2024"
            >
              <RadarChart data={RADAR_DATA} axisKey="metric" series={DUAL_SERIES} linesOnly size={236} />
            </ChartContainer>
            <ChartContainer
              title="Radar Chart - Custom Label"
              description="Showing total visitors for the last 6 months"
              headerAlign="center"
              footerTitle={TREND_TITLE}
              footerDescription="January - June 2024"
            >
              <RadarChart
                data={RADAR_DATA}
                axisKey="metric"
                series={DUAL_SERIES}
                size={248}
                customAxisLabel={(row) => ({
                  top: `${row.desktop} / ${row.mobile}`,
                  bottom: String(row.metric).slice(0, 3),
                })}
              />
            </ChartContainer>
            <ChartContainer
              title="Radar Chart - Radius Axis"
              description="Showing total visitors for the last 6 months"
              headerAlign="center"
              footerTitle={TREND_TITLE}
              footerDescription="January - June 2024"
            >
              <RadarChart
                data={RADAR_DATA}
                axisKey="metric"
                series={DUAL_SERIES}
                showRadiusAxis
                size={236}
              />
            </ChartContainer>
            <ChartContainer
              title="Radar Chart - Grid None"
              description="Showing total visitors for the last 6 months"
              headerAlign="center"
              footerTitle={TREND_TITLE}
              footerDescription="January - June 2024"
            >
              <RadarChart
                data={RADAR_DATA}
                axisKey="metric"
                series={SINGLE_SERIES}
                gridType="none"
                size={236}
              />
            </ChartContainer>
            <ChartContainer
              title="Radar Chart - Grid Circle"
              description="Showing total visitors for the last 6 months"
              headerAlign="center"
              footerTitle={TREND_TITLE}
              footerDescription="January - June 2024"
            >
              <RadarChart
                data={RADAR_DATA}
                axisKey="metric"
                series={SINGLE_SERIES}
                gridType="circle"
                size={236}
              />
            </ChartContainer>
            <ChartContainer
              title="Radar Chart - Grid Circle - No lines"
              description="Showing total visitors for the last 6 months"
              headerAlign="center"
              footerTitle={TREND_TITLE}
              footerDescription="January - June 2024"
            >
              <RadarChart
                data={RADAR_DATA}
                axisKey="metric"
                series={SINGLE_SERIES}
                gridType="circle"
                radialLines={false}
                size={236}
              />
            </ChartContainer>
            <ChartContainer
              title="Radar Chart - Grid Circle Filled"
              description="Showing total visitors for the last 6 months"
              headerAlign="center"
              footerTitle={TREND_TITLE}
              footerDescription="January - June 2024"
            >
              <RadarChart
                data={RADAR_DATA}
                axisKey="metric"
                series={SINGLE_SERIES}
                gridType="circle"
                gridFilled
                size={236}
              />
            </ChartContainer>
          </div>
        )}

        {/* 7. RADIAL CHARTS (6) */}
        {tab === "radial" && (
          <div className="grid grid-cols-1 gap-md md:grid-cols-2">
            <ChartContainer
              title="Radial Chart"
              description="January - June 2024"
              headerAlign="center"
              footerTitle={TREND_TITLE}
              footerDescription={PERIOD_FOOTER}
            >
              <RadialChart data={RADIAL_MULTI} size={212} />
            </ChartContainer>
            <ChartContainer
              title="Radial Chart - Label"
              description="January - June 2024"
              headerAlign="center"
              footerTitle={TREND_TITLE}
              footerDescription={PERIOD_FOOTER}
            >
              <RadialChart data={RADIAL_MULTI} size={220} showLabels />
            </ChartContainer>
            <ChartContainer
              title="Radial Chart - Grid"
              description="January - June 2024"
              headerAlign="center"
              footerTitle={TREND_TITLE}
              footerDescription={PERIOD_FOOTER}
            >
              <RadialChart data={RADIAL_MULTI} size={212} showGrid />
            </ChartContainer>
            <ChartContainer
              title="Radial Chart - Text"
              description="January - June 2024"
              headerAlign="center"
              footerTitle={TREND_TITLE}
              footerDescription={PERIOD_FOOTER}
            >
              <RadialChart
                shape="text"
                data={[{ label: "Visitors", value: 200, max: 280, color: PV_CHART_COLORS[1] }]}
                size={212}
                centerValue="200"
                centerLabel="Visitors"
              />
            </ChartContainer>
            <ChartContainer
              title="Radial Chart - Shape"
              description="January - June 2024"
              headerAlign="center"
              footerTitle={TREND_TITLE}
              footerDescription={PERIOD_FOOTER}
            >
              <RadialChart
                shape="shape"
                data={[{ label: "Visitors", value: 1260, max: 1850, color: PV_CHART_COLORS[1] }]}
                size={212}
                centerValue="1,260"
                centerLabel="Visitors"
              />
            </ChartContainer>
            <ChartContainer
              title="Radial Chart - Stacked"
              description="January - June 2024"
              headerAlign="center"
              footerTitle={TREND_TITLE}
              footerDescription={PERIOD_FOOTER}
            >
              <RadialChart
                variant="stacked"
                size={216}
                data={[
                  { label: "Desktop", value: 1260, color: PV_CHART_COLORS[0] },
                  { label: "Mobile", value: 570, color: PV_CHART_COLORS[2] },
                ]}
                centerValue="1,830"
                centerLabel="Visitors"
              />
            </ChartContainer>
          </div>
        )}

        {/* 8. CHART TOOLTIPS (9 Interactive Cards + Figma Standalone Specimens) */}
        {tab === "tooltip" && (
          <div className="flex flex-col gap-2xl">
            <div className="grid grid-cols-1 gap-md md:grid-cols-2 lg:grid-cols-3">
              <ChartContainer
                title="Tooltip - Default"
                description="Default tooltip with ChartTooltipContent."
              >
                <BarChart
                  data={ACTIVITY_DATA}
                  xKey="day"
                  series={ACTIVITY_SERIES}
                  stacked
                  showGrid={false}
                  barRadius={4}
                  tooltipIndicator="dot"
                  tooltipHideLabel
                  defaultActiveIdx={1}
                  height={180}
                />
              </ChartContainer>

              <ChartContainer
                title="Tooltip - Line Indicator"
                description="Tooltip with line indicator."
              >
                <BarChart
                  data={ACTIVITY_DATA}
                  xKey="day"
                  series={ACTIVITY_SERIES}
                  stacked
                  showGrid={false}
                  barRadius={4}
                  tooltipIndicator="line"
                  tooltipHideLabel
                  defaultActiveIdx={1}
                  height={180}
                />
              </ChartContainer>

              <ChartContainer
                title="Tooltip - No Indicator"
                description="Tooltip with no indicator."
              >
                <BarChart
                  data={ACTIVITY_DATA}
                  xKey="day"
                  series={ACTIVITY_SERIES}
                  stacked
                  showGrid={false}
                  barRadius={4}
                  tooltipIndicator="none"
                  tooltipHideLabel
                  defaultActiveIdx={1}
                  height={180}
                />
              </ChartContainer>

              <ChartContainer
                title="Tooltip - Custom Label"
                description="Tooltip with custom label from chartConfig."
              >
                <BarChart
                  data={ACTIVITY_DATA}
                  xKey="day"
                  series={ACTIVITY_SERIES}
                  stacked
                  showGrid={false}
                  barRadius={4}
                  tooltipIndicator="dot"
                  tooltipLabel="Activities"
                  defaultActiveIdx={1}
                  height={180}
                />
              </ChartContainer>

              <ChartContainer
                title="Tooltip - Label Formatter"
                description="Tooltip with label formatter."
              >
                <BarChart
                  data={ACTIVITY_DATA}
                  xKey="day"
                  series={ACTIVITY_SERIES}
                  stacked
                  showGrid={false}
                  barRadius={4}
                  tooltipIndicator="dot"
                  tooltipLabelFormatter={(row) => String(row.fullDate)}
                  defaultActiveIdx={1}
                  height={180}
                />
              </ChartContainer>

              <ChartContainer
                title="Tooltip - No Label"
                description="Tooltip with dashed indicator and no label."
              >
                <BarChart
                  data={ACTIVITY_DATA}
                  xKey="day"
                  series={ACTIVITY_SERIES}
                  stacked
                  showGrid={false}
                  barRadius={4}
                  tooltipIndicator="dashed"
                  tooltipHideLabel
                  defaultActiveIdx={1}
                  height={180}
                />
              </ChartContainer>

              <ChartContainer
                title="Tooltip - Formatter"
                description="Tooltip with custom value formatter."
              >
                <BarChart
                  data={ACTIVITY_DATA}
                  xKey="day"
                  series={ACTIVITY_UNIT_SERIES}
                  stacked
                  showGrid={false}
                  barRadius={4}
                  tooltipIndicator="none"
                  tooltipHideLabel
                  defaultActiveIdx={1}
                  height={180}
                />
              </ChartContainer>

              <ChartContainer
                title="Tooltip - Icons"
                description="Tooltip with icons."
              >
                <BarChart
                  data={ACTIVITY_DATA}
                  xKey="day"
                  series={ACTIVITY_ICON_SERIES}
                  stacked
                  showGrid={false}
                  barRadius={4}
                  tooltipIndicator="none"
                  tooltipHideLabel
                  defaultActiveIdx={1}
                  height={180}
                />
              </ChartContainer>

              <ChartContainer
                title="Tooltip - Advanced"
                description="Tooltip with custom formatter and total."
              >
                <BarChart
                  data={ACTIVITY_DATA}
                  xKey="day"
                  series={ACTIVITY_UNIT_SERIES}
                  stacked
                  showGrid={false}
                  barRadius={4}
                  tooltipIndicator="dot"
                  tooltipHideLabel
                  tooltipFooterTotal={{ label: "Total", unit: "kcal" }}
                  defaultActiveIdx={1}
                  height={180}
                />
              </ChartContainer>
            </div>

            <div>
              <h4 className="mb-sm text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Standalone ChartTooltip Specimens (Figma Node 1999:12689)
              </h4>
              <div className="flex flex-wrap items-start gap-md">
                <ChartTooltip
                  label="July 15, 2024"
                  indicator="dot"
                  labelTone="default"
                  rows={[
                    { label: "Running", value: 380, color: PV_CHART_COLORS[0] },
                    { label: "Swimming", value: 420, color: PV_CHART_COLORS[2] },
                  ]}
                />
                <ChartTooltip
                  label="2024-07-17"
                  indicator="line"
                  rows={[
                    { label: "Running", value: 480, color: PV_CHART_COLORS[0] },
                    { label: "Swimming", value: 400, color: PV_CHART_COLORS[2] },
                  ]}
                />
                <ChartTooltip
                  label="2024-07-18"
                  indicator="dashed"
                  rows={[
                    { label: "Running", value: 140, color: PV_CHART_COLORS[0] },
                    { label: "Swimming", value: 550, color: PV_CHART_COLORS[2] },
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
                    { label: "Swimming", value: 420, unit: "kcal", color: PV_CHART_COLORS[2] },
                  ]}
                  footer={{ label: "Total", value: 800, unit: "kcal" }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </Tabs>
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
        "area",
        "area-stacked",
        "area-expanded",
        "vertical-bar-1",
        "vertical-bar-2",
        "vertical-bar-stacked",
        "vertical-bar-negative",
        "horizontal-bar",
        "horizontal-bar-inside",
        "line",
        "line-dots",
        "pie",
        "pie-stacked",
        "donut",
        "donut-active",
        "radial-shape",
        "radial-text",
        "radial-multi",
        "radial-label",
        "radial-grid",
        "radial-stacked",
        "radar",
        "radar-circle-filled",
        "radar-lines",
      ],
      default: "area-stacked",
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
      options: ["default", "bordered"],
      default: "default",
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
    const isBordered = headerVariant === "bordered";
    const showYAxis = Boolean(args.showYAxis);
    const showLabels = Boolean(args.showLabels);

    return (
      <div className="flex w-full max-w-xl items-center justify-center p-md">
        {(type === "line" || type === "line-dots") && (
          <ChartContainer
            title={type === "line-dots" ? "Line Chart - Dots" : "Line Chart"}
            description="January - June 2024"
            icon={isBordered ? <ChartLine className="size-sm" /> : undefined}
            headerVariant={headerVariant}
            series={DUAL_SERIES}
            footerTitle={TREND_TITLE}
            footerDescription={PERIOD_FOOTER}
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
                ? "Area Chart - Stacked Expanded"
                : type === "area-stacked"
                  ? "Area Chart - Stacked"
                  : "Area Chart"
            }
            description="Showing total visitors for the last 6 months"
            icon={isBordered ? <ChartArea className="size-sm" /> : undefined}
            headerVariant={headerVariant}
            series={type === "area-expanded" ? TRIPLE_SERIES : DUAL_SERIES}
            footerTitle={TREND_TITLE}
            footerDescription="January - June 2024"
          >
            <LineChart
              data={type === "area-expanded" ? EXPANDED_DATA : MONTHLY_DATA}
              xKey="month"
              series={type === "area-expanded" ? TRIPLE_SERIES : DUAL_SERIES}
              area
              stacked={type === "area-stacked"}
              expanded={type === "area-expanded"}
              gradient={type === "area-stacked"}
              curve={curve}
              showYAxis={showYAxis}
              showLabels={showLabels}
            />
          </ChartContainer>
        )}

        {type === "vertical-bar-1" && (
          <ChartContainer
            title="Bar Chart"
            description="January - June 2024"
            icon={isBordered ? <BarChart3 className="size-sm" /> : undefined}
            headerVariant={headerVariant}
            footerTitle={TREND_TITLE}
            footerDescription={PERIOD_FOOTER}
          >
            <BarChart
              data={MONTHLY_DATA}
              xKey="month"
              series={SINGLE_SERIES}
              barRadius={8}
              showYAxis={showYAxis}
              showLabels={showLabels}
            />
          </ChartContainer>
        )}

        {type === "vertical-bar-2" && (
          <ChartContainer
            title="Bar Chart - Multiple"
            description="January - June 2024"
            icon={isBordered ? <BarChart3 className="size-sm" /> : undefined}
            headerVariant={headerVariant}
            series={DUAL_SERIES}
            footerTitle={TREND_TITLE}
            footerDescription={PERIOD_FOOTER}
          >
            <BarChart
              data={MONTHLY_DATA}
              xKey="month"
              series={DUAL_SERIES}
              barRadius={4}
              showYAxis={showYAxis}
              showLabels={showLabels}
            />
          </ChartContainer>
        )}

        {type === "vertical-bar-stacked" && (
          <ChartContainer
            title="Bar Chart - Stacked + Legend"
            description="January - June 2024"
            icon={isBordered ? <BarChart3 className="size-sm" /> : undefined}
            headerVariant={headerVariant}
            series={DUAL_SERIES}
            footerTitle={TREND_TITLE}
            footerDescription={PERIOD_FOOTER}
          >
            <BarChart
              data={MONTHLY_DATA}
              xKey="month"
              series={DUAL_SERIES}
              stacked
              barRadius={4}
              showYAxis={showYAxis}
              showLabels={showLabels}
            />
          </ChartContainer>
        )}

        {type === "vertical-bar-negative" && (
          <ChartContainer
            title="Bar Chart - Negative"
            description="January - June 2024"
            icon={isBordered ? <BarChart3 className="size-sm" /> : undefined}
            headerVariant={headerVariant}
            footerTitle={TREND_TITLE}
            footerDescription={PERIOD_FOOTER}
          >
            <BarChart
              data={NEGATIVE_DATA}
              xKey="month"
              series={NEGATIVE_SERIES}
              allowNegative
              negativeColor={PV_CHART_COLORS[2]}
              showXAxis={false}
              showYAxis={showYAxis}
              showLabels
              labelKey="month"
              barRadius={4}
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
            description="January - June 2024"
            icon={isBordered ? <BarChart3 className="size-sm" /> : undefined}
            headerVariant={headerVariant}
            footerTitle={TREND_TITLE}
            footerDescription={PERIOD_FOOTER}
          >
            <HorizontalBarChart
              data={BROWSER_HORIZONTAL_SINGLE}
              labelInside={type === "horizontal-bar-inside"}
              showValues={showLabels || type === "horizontal-bar-inside"}
              showVerticalGrid={type === "horizontal-bar-inside"}
            />
          </ChartContainer>
        )}

        {type === "pie" && (
          <ChartContainer
            title="Pie Chart"
            description="January - June 2024"
            icon={isBordered ? <ChartPie className="size-sm" /> : undefined}
            headerVariant={headerVariant}
            headerAlign="center"
            footerTitle={TREND_TITLE}
            footerDescription={PERIOD_FOOTER}
          >
            <PieChart
              data={BROWSER_SLICES}
              innerRadiusRatio={0}
              showLabels={showLabels}
              separator
              size={204}
            />
          </ChartContainer>
        )}

        {type === "pie-stacked" && (
          <ChartContainer
            title="Pie Chart - Stacked"
            description="January - June 2024"
            icon={isBordered ? <ChartPie className="size-sm" /> : undefined}
            headerVariant={headerVariant}
            headerAlign="center"
            footerTitle={TREND_TITLE}
            footerDescription={PERIOD_FOOTER}
          >
            <PieChart data={STACKED_PIE_INNER} outerRing={STACKED_PIE_OUTER} size={208} />
          </ChartContainer>
        )}

        {(type === "donut" || type === "donut-active") && (
          <ChartContainer
            title={
              type === "donut-active"
                ? "Pie Chart - Donut Active"
                : "Pie Chart - Donut with Text"
            }
            description="January - June 2024"
            icon={isBordered ? <ChartPie className="size-sm" /> : undefined}
            headerVariant={headerVariant}
            headerAlign="center"
            footerTitle={TREND_TITLE}
            footerDescription={PERIOD_FOOTER}
          >
            <PieChart
              data={BROWSER_SLICES}
              innerRadiusRatio={0.58}
              expandOnHover={type === "donut-active"}
              activeIndex={type === "donut-active" ? 0 : undefined}
              activeShape={type === "donut-active" ? "expand" : undefined}
              separator
              strokeWidth={4}
              showLabels={showLabels}
              centerValue={type === "donut" ? "1,125" : undefined}
              centerLabel={type === "donut" ? "Visitors" : undefined}
              size={204}
            />
          </ChartContainer>
        )}

        {(type === "radial-shape" || type === "radial-text") && (
          <ChartContainer
            title={type === "radial-text" ? "Radial Chart - Text" : "Radial Chart - Shape"}
            description="January - June 2024"
            icon={isBordered ? <ChartPie className="size-sm" /> : undefined}
            headerVariant={headerVariant}
            headerAlign="center"
            footerTitle={TREND_TITLE}
            footerDescription={PERIOD_FOOTER}
          >
            <RadialChart
              shape={type === "radial-text" ? "text" : "shape"}
              data={[
                {
                  label: "Visitors",
                  value: type === "radial-text" ? 200 : 1260,
                  max: type === "radial-text" ? 280 : 1850,
                  color: PV_CHART_COLORS[1],
                },
              ]}
              centerValue={type === "radial-text" ? "200" : "1,260"}
              centerLabel="Visitors"
              size={212}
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
            description="January - June 2024"
            icon={isBordered ? <ChartPie className="size-sm" /> : undefined}
            headerVariant={headerVariant}
            headerAlign="center"
            footerTitle={TREND_TITLE}
            footerDescription={PERIOD_FOOTER}
          >
            <RadialChart
              data={RADIAL_MULTI}
              showGrid={type === "radial-grid"}
              showLabels={type === "radial-label" || showLabels}
              size={212}
            />
          </ChartContainer>
        )}

        {type === "radial-stacked" && (
          <ChartContainer
            title="Radial Chart - Stacked"
            description="January - June 2024"
            icon={isBordered ? <ChartPie className="size-sm" /> : undefined}
            headerVariant={headerVariant}
            headerAlign="center"
            footerTitle={TREND_TITLE}
            footerDescription={PERIOD_FOOTER}
          >
            <RadialChart
              variant="stacked"
              data={[
                { label: "Desktop", value: 1260, color: PV_CHART_COLORS[0] },
                { label: "Mobile", value: 570, color: PV_CHART_COLORS[2] },
              ]}
              centerValue="1,830"
              centerLabel="Visitors"
              size={216}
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
            description="Showing total visitors for the last 6 months"
            icon={isBordered ? <Radar className="size-sm" /> : undefined}
            headerVariant={headerVariant}
            headerAlign="center"
            series={type === "radar-lines" ? DUAL_SERIES : undefined}
            footerTitle={TREND_TITLE}
            footerDescription="January - June 2024"
          >
            <RadarChart
              data={RADAR_DATA}
              axisKey="metric"
              series={type === "radar-lines" ? DUAL_SERIES : SINGLE_SERIES}
              gridType={type === "radar-circle-filled" ? "circle" : "polygon"}
              gridFilled={type === "radar-circle-filled"}
              linesOnly={type === "radar-lines"}
              showDots={showLabels}
              size={236}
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

<ChartContainer title="Line Chart" description="January - June 2024"${headerProp} series={series}>
  <LineChart data={data} xKey="month" series={series}${curveProp}${dotsProp}${yAxisProp}${labelsProp} />
</ChartContainer>`;
    }
    if (type.startsWith("area")) {
      const modeProp =
        type === "area-expanded" ? " expanded" : type === "area-stacked" ? " stacked gradient" : " gradient={false}";
      return `import { ChartContainer, LineChart } from "pv-ui-kit";

<ChartContainer title="Area Chart" description="Showing total visitors for the last 6 months"${headerProp} series={series}>
  <LineChart data={data} xKey="month" series={series} area${modeProp}${curveProp}${yAxisProp}${labelsProp} />
</ChartContainer>`;
    }
    if (type.startsWith("vertical-bar")) {
      const stackedProp = type === "vertical-bar-stacked" ? " stacked" : "";
      const negProp = type === "vertical-bar-negative" ? ` allowNegative showXAxis={false} labelKey="month"` : "";
      return `import { ChartContainer, BarChart } from "pv-ui-kit";

<ChartContainer title="Bar Chart" description="January - June 2024"${headerProp} series={series}>
  <BarChart data={data} xKey="month" series={series}${stackedProp}${negProp}${yAxisProp}${labelsProp} />
</ChartContainer>`;
    }
    if (type.startsWith("horizontal-bar")) {
      const insideProp =
        type === "horizontal-bar-inside"
          ? " labelInside showValues showVerticalGrid"
          : args.showLabels
            ? " showValues"
            : "";
      return `import { ChartContainer, HorizontalBarChart } from "pv-ui-kit";

<ChartContainer title="Bar Chart - Horizontal" description="January - June 2024"${headerProp}>
  <HorizontalBarChart data={data}${insideProp} />
</ChartContainer>`;
    }
    if (type === "pie-stacked") {
      return `import { ChartContainer, PieChart } from "pv-ui-kit";

<ChartContainer title="Pie Chart - Stacked" description="January - June 2024" headerAlign="center"${headerProp}>
  <PieChart data={innerData} outerRing={outerData} />
</ChartContainer>`;
    }
    if (type === "pie" || type.startsWith("donut")) {
      const isDonut = type.startsWith("donut");
      const activeProp =
        type === "donut-active" ? ` expandOnHover activeIndex={0} activeShape="expand"` : "";
      return `import { ChartContainer, PieChart } from "pv-ui-kit";

<ChartContainer title="${isDonut ? "Pie Chart - Donut" : "Pie Chart"}" description="January - June 2024" headerAlign="center"${headerProp}>
  <PieChart data={data} innerRadiusRatio={${isDonut ? "0.58" : "0"}} separator${activeProp}${labelsProp}${type === "donut" ? ` centerValue="1,125" centerLabel="Visitors"` : ""} />
</ChartContainer>`;
    }
    if (type.startsWith("radial")) {
      const variantProp = type === "radial-stacked" ? ` variant="stacked"` : "";
      const shapeProp =
        type === "radial-text"
          ? ` shape="text"`
          : type === "radial-shape"
            ? ` shape="shape"`
            : "";
      const gridProp = type === "radial-grid" ? " showGrid" : "";
      const labelProp = type === "radial-label" || args.showLabels ? " showLabels" : "";
      return `import { ChartContainer, RadialChart } from "pv-ui-kit";

<ChartContainer title="Radial Chart" description="January - June 2024" headerAlign="center"${headerProp}>
  <RadialChart data={data}${variantProp}${shapeProp}${gridProp}${labelProp} centerValue="1,260" centerLabel="Visitors" />
</ChartContainer>`;
    }
    const gridProp = type === "radar-circle-filled" ? ` gridType="circle" gridFilled` : "";
    const linesProp = type === "radar-lines" ? " linesOnly" : "";
    return `import { ChartContainer, RadarChart } from "pv-ui-kit";

<ChartContainer title="Radar Chart" description="Showing total visitors for the last 6 months" headerAlign="center"${headerProp}>
  <RadarChart data={data} axisKey="metric" series={series}${gridProp}${linesProp} />
</ChartContainer>`;
  },
  gallery: <ChartGallery />,
};
