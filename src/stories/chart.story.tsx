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
import { BarChart3, ChartLine, ChartPie, TrendingUp } from "lucide-react";
import type { Story } from "../playground/types";

const MONTHLY_DATA = [
  { month: "Jan", desktop: 186, mobile: 80 },
  { month: "Feb", desktop: 305, mobile: 200 },
  { month: "Mar", desktop: 237, mobile: 120 },
  { month: "Apr", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "Jun", desktop: 214, mobile: 140 },
];

const SINGLE_SERIES: ChartSeriesConfig[] = [
  { key: "desktop", label: "value 1", color: PV_CHART_COLORS[0] },
];

const DUAL_SERIES: ChartSeriesConfig[] = [
  { key: "desktop", label: "value 1", color: PV_CHART_COLORS[0] },
  { key: "mobile", label: "value 2", color: PV_CHART_COLORS[1] },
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

export const chartStory: Story = {
  name: "Chart",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1999-12481",
  controls: [
    {
      type: "select",
      name: "type",
      label: "Chart Type",
      options: [
        "line",
        "area",
        "vertical-bar-1",
        "vertical-bar-2",
        "vertical-bar-stacked",
        "horizontal-bar",
        "pie",
        "donut",
        "radial-shape",
        "radial-multi",
        "radial-grid",
        "radial-stacked",
        "radar",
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
  ],
  render: (args) => {
    const type = String(args.type);
    const curve = args.curve as ChartCurveType;
    const headerVariant = args.headerVariant as "default" | "bordered";
    const showYAxis = Boolean(args.showYAxis);

    return (
      <div className="flex w-full max-w-xl items-center justify-center p-md">
        {type === "line" && (
          <ChartContainer
            title="Line Chart - Default"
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
            />
          </ChartContainer>
        )}

        {type === "area" && (
          <ChartContainer
            title="Area Chart - Default"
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
              area
              curve={curve}
              showYAxis={showYAxis}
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
            />
          </ChartContainer>
        )}

        {type === "horizontal-bar" && (
          <ChartContainer
            title="Bar Chart - Horizontal"
            description="Browser distribution"
            icon={<BarChart3 className="size-sm" />}
            headerVariant={headerVariant}
            footerTitle={TREND_TITLE}
            footerDescription="Showing total visitors for the last 6 months"
          >
            <HorizontalBarChart data={BROWSER_BARS} />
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
            <PieChart data={BROWSER_SLICES} innerRadiusRatio={0} />
          </ChartContainer>
        )}

        {type === "donut" && (
          <ChartContainer
            title="Pie Chart - Donut with Text"
            description="January - June 2026"
            icon={<ChartPie className="size-sm" />}
            headerVariant={headerVariant}
            footerTitle={TREND_TITLE}
            footerDescription="Showing total visitors for the last 6 months"
          >
            <PieChart
              data={BROWSER_SLICES}
              innerRadiusRatio={0.62}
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
              data={[{ label: "Visitors", value: 32, max: 100 }]}
              centerValue="1,260"
              centerLabel="Visitors"
            />
          </ChartContainer>
        )}

        {type === "radial-multi" && (
          <ChartContainer
            title="Radial Chart"
            description="January - June 2026"
            icon={<ChartPie className="size-sm" />}
            headerVariant={headerVariant}
            footerTitle={TREND_TITLE}
            footerDescription="Showing total visitors for the last 6 months"
          >
            <RadialChart data={RADIAL_MULTI} />
          </ChartContainer>
        )}

        {type === "radial-grid" && (
          <ChartContainer
            title="Radial Chart - Grid"
            description="January - June 2026"
            icon={<ChartPie className="size-sm" />}
            headerVariant={headerVariant}
            footerTitle={TREND_TITLE}
            footerDescription="Showing total visitors for the last 6 months"
          >
            <RadialChart data={RADIAL_MULTI} showGrid />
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

        {type === "radar" && (
          <ChartContainer
            title="Radar Chart"
            description="January - June 2026"
            icon={<ChartPie className="size-sm" />}
            headerVariant={headerVariant}
            series={DUAL_SERIES}
            footerTitle={TREND_TITLE}
            footerDescription="Showing total visitors for the last 6 months"
          >
            <RadarChart data={RADAR_DATA} axisKey="metric" series={DUAL_SERIES} />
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

    if (type === "line" || type === "area") {
      return `import { ChartContainer, LineChart } from "pv-ui-kit";

<ChartContainer title="${type === "area" ? "Area" : "Line"} Chart"${headerProp} series={series}>
  <LineChart data={data} xKey="month" series={series}${type === "area" ? " area" : ""}${curveProp}${yAxisProp} />
</ChartContainer>`;
    }
    if (type.startsWith("vertical-bar")) {
      const stackedProp = type === "vertical-bar-stacked" ? " stacked" : "";
      return `import { ChartContainer, BarChart } from "pv-ui-kit";

<ChartContainer title="Bar Chart"${headerProp} series={series}>
  <BarChart data={data} xKey="month" series={series}${stackedProp}${yAxisProp} />
</ChartContainer>`;
    }
    if (type === "horizontal-bar") {
      return `import { ChartContainer, HorizontalBarChart } from "pv-ui-kit";

<ChartContainer title="Horizontal Bar Chart"${headerProp}>
  <HorizontalBarChart data={data} />
</ChartContainer>`;
    }
    if (type === "pie" || type === "donut") {
      return `import { ChartContainer, PieChart } from "pv-ui-kit";

<ChartContainer title="${type === "donut" ? "Donut" : "Pie"} Chart"${headerProp}>
  <PieChart data={data} innerRadiusRatio={${type === "donut" ? "0.62" : "0"}}${type === "donut" ? ` centerValue="1,125" centerLabel="Visitors"` : ""} />
</ChartContainer>`;
    }
    if (type.startsWith("radial")) {
      const variantProp = type === "radial-stacked" ? ` variant="stacked"` : "";
      const gridProp = type === "radial-grid" ? " showGrid" : "";
      return `import { ChartContainer, RadialChart } from "pv-ui-kit";

<ChartContainer title="Radial Chart"${headerProp}>
  <RadialChart data={data}${variantProp}${gridProp} centerValue="1,260" centerLabel="Visitors" />
</ChartContainer>`;
    }
    return `import { ChartContainer, RadarChart } from "pv-ui-kit";

<ChartContainer title="Radar Chart"${headerProp} series={series}>
  <RadarChart data={data} axisKey="metric" series={series} />
</ChartContainer>`;
  },
  gallery: (
    <div className="flex flex-col gap-2xl p-2xs">
      {/* 1. P.V UI Kit Charts (Theme Colors, Node 1999:12540) */}
      <div>
        <h4 className="mb-sm text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Charts — Theme Colors (Node 1999:12540)
        </h4>
        <div className="grid grid-cols-1 gap-md md:grid-cols-2">
          <ChartContainer title=".Line Chart" icon={<ChartLine className="size-sm" />} headerVariant="bordered">
            <LineChart data={MONTHLY_DATA} xKey="month" series={DUAL_SERIES} height={170} />
          </ChartContainer>
          <ChartContainer title=".Vertical Bar Chart 1" icon={<BarChart3 className="size-sm" />} headerVariant="bordered">
            <BarChart data={MONTHLY_DATA} xKey="month" series={SINGLE_SERIES} height={170} />
          </ChartContainer>
          <ChartContainer title=".Vertical Bar Chart 2" icon={<BarChart3 className="size-sm" />} headerVariant="bordered">
            <BarChart data={MONTHLY_DATA} xKey="month" series={DUAL_SERIES} height={170} />
          </ChartContainer>
          <ChartContainer title=".Horizontal Bar Chart" icon={<BarChart3 className="size-sm" />} headerVariant="bordered">
            <HorizontalBarChart data={BROWSER_BARS} />
          </ChartContainer>
          <ChartContainer
            title=".Pie Chart"
            icon={<ChartPie className="size-sm" />}
            headerVariant="bordered"
            footerTitle={TREND_TITLE}
            footerDescription="Showing total visitors for the last 6 months"
          >
            <PieChart data={BROWSER_SLICES} innerRadiusRatio={0} size={188} />
          </ChartContainer>
          <ChartContainer
            title=".Donut Chart Label"
            icon={<ChartPie className="size-sm" />}
            headerVariant="bordered"
            footerTitle={TREND_TITLE}
            footerDescription="Showing total visitors for the last 6 months"
          >
            <PieChart
              data={BROWSER_SLICES}
              innerRadiusRatio={0.62}
              size={188}
              centerValue="1,125"
              centerLabel="Visitors"
            />
          </ChartContainer>
          <ChartContainer
            title=".Radial Chart - Shape"
            icon={<ChartPie className="size-sm" />}
            headerVariant="bordered"
            footerTitle={TREND_TITLE}
            footerDescription="Showing total visitors for the last 6 months"
          >
            <RadialChart
              data={[{ label: "Visitors", value: 32, max: 100 }]}
              size={188}
              centerValue="1,125"
              centerLabel="Visitors"
            />
          </ChartContainer>
          <ChartContainer title=".Radar Chart" icon={<ChartPie className="size-sm" />} headerVariant="bordered">
            <RadarChart data={RADAR_DATA} axisKey="metric" series={DUAL_SERIES} size={210} />
          </ChartContainer>
        </div>
      </div>

      {/* 2. Figma Examples (Linear / Step / Stacked / Radial Grid & Stacked) */}
      <div>
        <h4 className="mb-sm text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Examples — Linear · Step · Stacked · Radial (Nodes 1999:13340 · 1999:13634)
        </h4>
        <div className="grid grid-cols-1 gap-md md:grid-cols-2">
          <ChartContainer
            title="Area Chart - Step"
            icon={<ChartLine className="size-sm" />}
            headerVariant="bordered"
            series={SINGLE_SERIES}
          >
            <LineChart data={MONTHLY_DATA} xKey="month" series={SINGLE_SERIES} area curve="step" showYAxis height={170} />
          </ChartContainer>
          <ChartContainer
            title="Bar Chart - Stacked"
            icon={<BarChart3 className="size-sm" />}
            headerVariant="bordered"
            series={DUAL_SERIES}
          >
            <BarChart data={MONTHLY_DATA} xKey="month" series={DUAL_SERIES} stacked showYAxis height={170} />
          </ChartContainer>
          <ChartContainer
            title="Radial Chart - Grid"
            icon={<ChartPie className="size-sm" />}
            headerVariant="bordered"
            footerTitle={TREND_TITLE}
            footerDescription="Showing total visitors for the last 6 months"
          >
            <RadialChart data={RADIAL_MULTI} size={188} showGrid />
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
        </div>
      </div>

      {/* 3. Figma Chart Tooltips 6종 + Custom (Node 1999:12689) */}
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
            footer={{ label: "$Methods$", value: "3.1%", color: PV_CHART_COLORS[2] }}
          />
        </div>
      </div>
    </div>
  ),
};
