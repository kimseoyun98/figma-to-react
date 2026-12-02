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
  type ChartSeriesConfig,
  type HorizontalBarItem,
  type PieChartSlice,
  type RadialChartItem,
} from "../components/ui/chart";
import { ActivityIcon, CreditCardIcon } from "../components/ui/icons";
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
  { key: "desktop", label: "Desktop", color: PV_CHART_COLORS[0] },
];

const DUAL_SERIES: ChartSeriesConfig[] = [
  { key: "desktop", label: "Desktop", color: PV_CHART_COLORS[0] },
  { key: "mobile", label: "Mobile", color: PV_CHART_COLORS[1] },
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

export const chartStory: Story = {
  name: "Chart",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1999-12481",
  controls: [
    {
      type: "select",
      name: "type",
      label: "chart type",
      options: [
        "line",
        "area",
        "vertical-bar-1",
        "vertical-bar-2",
        "horizontal-bar",
        "pie",
        "donut",
        "radial-shape",
        "radial-multi",
        "radial-stacked",
        "radar",
      ],
      default: "line",
    },
  ],
  render: (args) => {
    const type = String(args.type);

    return (
      <div className="flex w-full max-w-xl items-center justify-center p-4">
        {type === "line" && (
          <ChartContainer
            title="Line Chart"
            description="January - June 2026"
            series={DUAL_SERIES}
            footerTitle="Trending up by 5.2% this month ↗"
            footerDescription="Showing total visitors for the last 6 months"
          >
            <LineChart data={MONTHLY_DATA} xKey="month" series={DUAL_SERIES} />
          </ChartContainer>
        )}

        {type === "area" && (
          <ChartContainer
            title="Area Chart"
            description="January - June 2026"
            series={DUAL_SERIES}
            footerTitle="Trending up by 5.2% this month ↗"
            footerDescription="Showing total visitors for the last 6 months"
          >
            <LineChart data={MONTHLY_DATA} xKey="month" series={DUAL_SERIES} area />
          </ChartContainer>
        )}

        {type === "vertical-bar-1" && (
          <ChartContainer
            title="Vertical Bar Chart 1"
            description="January - June 2026"
            footerTitle="Trending up by 5.2% this month ↗"
            footerDescription="Showing total visitors for the last 6 months"
          >
            <BarChart data={MONTHLY_DATA} xKey="month" series={SINGLE_SERIES} />
          </ChartContainer>
        )}

        {type === "vertical-bar-2" && (
          <ChartContainer
            title="Vertical Bar Chart 2"
            description="January - June 2026"
            series={DUAL_SERIES}
            footerTitle="Trending up by 5.2% this month ↗"
            footerDescription="Showing total visitors for the last 6 months"
          >
            <BarChart data={MONTHLY_DATA} xKey="month" series={DUAL_SERIES} />
          </ChartContainer>
        )}

        {type === "horizontal-bar" && (
          <ChartContainer
            title="Horizontal Bar Chart"
            description="Browser distribution"
            footerTitle="Trending up by 5.2% this month ↗"
            footerDescription="Showing total visitors for the last 6 months"
          >
            <HorizontalBarChart data={BROWSER_BARS} />
          </ChartContainer>
        )}

        {type === "pie" && (
          <ChartContainer
            title="Pie Chart"
            description="January - June 2026"
            footerTitle="Trending up by 5.2% this month ↗"
            footerDescription="Showing total visitors for the last 6 months"
          >
            <PieChart data={BROWSER_SLICES} innerRadiusRatio={0} />
          </ChartContainer>
        )}

        {type === "donut" && (
          <ChartContainer
            title="Donut Chart - Label"
            description="January - June 2026"
            footerTitle="Trending up by 5.2% this month ↗"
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
            footerTitle="Trending up by 5.2% this month ↗"
            footerDescription="Showing total visitors for the last 6 months"
          >
            <RadialChart
              data={[{ label: "Visitors", value: 32, max: 100 }]}
              centerValue="1,125"
              centerLabel="Visitors"
            />
          </ChartContainer>
        )}

        {type === "radial-multi" && (
          <ChartContainer
            title="Radial Chart - Multi Ring"
            description="January - June 2026"
            footerTitle="Trending up by 5.2% this month ↗"
            footerDescription="Showing total visitors for the last 6 months"
          >
            <RadialChart data={RADIAL_MULTI} />
          </ChartContainer>
        )}

        {type === "radial-stacked" && (
          <ChartContainer
            title="Radial Chart - Stacked"
            description="January - June 2026"
            footerTitle="Trending up by 5.2% this month ↗"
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
            series={DUAL_SERIES}
            footerTitle="Trending up by 5.2% this month ↗"
            footerDescription="Showing total visitors for the last 6 months"
          >
            <RadarChart data={RADAR_DATA} axisKey="metric" series={DUAL_SERIES} />
          </ChartContainer>
        )}
      </div>
    );
  },
  gallery: (
    <div className="flex flex-col gap-8 p-2">
      {/* 1. P.V UI Kit Charts (Theme Colors) 전종 */}
      <div>
        <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Charts (P.V Blue 5-Step Theme)
        </h4>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <ChartContainer title=".Line Chart">
            <LineChart data={MONTHLY_DATA} xKey="month" series={DUAL_SERIES} height={170} />
          </ChartContainer>
          <ChartContainer title=".Vertical Bar Chart 1">
            <BarChart data={MONTHLY_DATA} xKey="month" series={SINGLE_SERIES} height={170} />
          </ChartContainer>
          <ChartContainer title=".Vertical Bar Chart 2">
            <BarChart data={MONTHLY_DATA} xKey="month" series={DUAL_SERIES} height={170} />
          </ChartContainer>
          <ChartContainer title=".Horizontal Bar Chart">
            <HorizontalBarChart data={BROWSER_BARS} />
          </ChartContainer>
          <ChartContainer
            title=".Pie Chart"
            footerTitle="Trending up by 5.2% this month ↗"
            footerDescription="Showing total visitors for the last 6 months"
          >
            <PieChart data={BROWSER_SLICES} innerRadiusRatio={0} size={180} />
          </ChartContainer>
          <ChartContainer
            title=".Donut Chart Label"
            footerTitle="Trending up by 5.2% this month ↗"
            footerDescription="Showing total visitors for the last 6 months"
          >
            <PieChart
              data={BROWSER_SLICES}
              innerRadiusRatio={0.62}
              size={180}
              centerValue="1,125"
              centerLabel="Visitors"
            />
          </ChartContainer>
          <ChartContainer
            title=".Radial Chart - Shape"
            footerTitle="Trending up by 5.2% this month ↗"
            footerDescription="Showing total visitors for the last 6 months"
          >
            <RadialChart
              data={[{ label: "Visitors", value: 32, max: 100 }]}
              size={180}
              centerValue="1,125"
              centerLabel="Visitors"
            />
          </ChartContainer>
          <ChartContainer title=".Radar Chart">
            <RadarChart data={RADAR_DATA} axisKey="metric" series={DUAL_SERIES} size={210} />
          </ChartContainer>
        </div>
      </div>

      {/* 2. Figma Chart Tooltips 6종 */}
      <div>
        <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Chart Tooltips (Node 1999:12689)
        </h4>
        <div className="flex flex-wrap items-start gap-4">
          <ChartTooltip
            label="July 15, 2024"
            indicator="dot"
            rows={[
              { label: "Running", value: 380, color: PV_CHART_COLORS[0] },
              { label: "Swimming", value: 420, color: PV_CHART_COLORS[1] },
            ]}
          />
          <ChartTooltip
            indicator="none"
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
              { label: "Swimming", value: 480, color: PV_CHART_COLORS[1] },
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
              { label: "Running", value: 380, icon: <ActivityIcon className="size-3.5" /> },
              { label: "Payments", value: 420, icon: <CreditCardIcon className="size-3.5" /> },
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
        </div>
      </div>
    </div>
  ),
};
