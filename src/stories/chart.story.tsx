import {
  BarChart,
  ChartContainer,
  LineChart,
  PieChart,
  type ChartSeriesConfig,
  type PieChartSlice,
} from "../components/ui/chart";
import { Badge } from "../components/ui/badge";
import type { Story } from "../playground/types";

const MONTHLY_DATA = [
  { month: "1월", card: 420, transfer: 260 },
  { month: "2월", card: 510, transfer: 310 },
  { month: "3월", card: 480, transfer: 295 },
  { month: "4월", card: 640, transfer: 380 },
  { month: "5월", card: 720, transfer: 430 },
  { month: "6월", card: 690, transfer: 465 },
];

const PAYMENT_SERIES: ChartSeriesConfig[] = [
  { key: "card", label: "신용카드", color: "#1e3a8a" },
  { key: "transfer", label: "계좌이체", color: "#00bba7" },
];

const METHOD_SLICES: PieChartSlice[] = [
  { name: "신용카드", value: 52, color: "#1e3a8a" },
  { name: "간편결제", value: 26, color: "#00bba7" },
  { name: "계좌이체", value: 15, color: "#ffba00" },
  { name: "가상계좌", value: 7, color: "#dc2626" },
];

export const chartStory: Story = {
  name: "Chart",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1999-12481",
  controls: [
    {
      type: "select",
      name: "type",
      label: "chart type",
      options: ["bar", "line", "area", "donut", "pie"],
      default: "bar",
    },
  ],
  render: (args) => {
    const type = args.type as "bar" | "line" | "area" | "donut" | "pie";

    return (
      <div className="flex w-full max-w-2xl items-center justify-center p-4">
        {type === "bar" && (
          <ChartContainer
            title="월별 결제 수단별 거래액"
            description="2026년 상반기 승인 거래 기준 (단위: 백만원)"
            series={PAYMENT_SERIES}
            headerAction={
              <Badge variant="secondary" size="sm">
                +16.2% YoY
              </Badge>
            }
          >
            <BarChart
              data={MONTHLY_DATA}
              xKey="month"
              series={PAYMENT_SERIES}
              valueFormatter={(v) => `₩${v.toLocaleString("ko-KR")}M`}
            />
          </ChartContainer>
        )}

        {(type === "line" || type === "area") && (
          <ChartContainer
            title={type === "area" ? "누적 거래 추이 (Area)" : "월별 거래 추이 (Line)"}
            description="각 데이터 포인트에 마우스를 올려 상세 수치를 확인하세요."
            series={PAYMENT_SERIES}
          >
            <LineChart
              data={MONTHLY_DATA}
              xKey="month"
              series={PAYMENT_SERIES}
              area={type === "area"}
              valueFormatter={(v) => `₩${v.toLocaleString("ko-KR")}M`}
            />
          </ChartContainer>
        )}

        {(type === "donut" || type === "pie") && (
          <ChartContainer
            title="결제 수단 점유율"
            description="최근 30일 전체 결제 건수 비중"
          >
            <PieChart
              data={METHOD_SLICES}
              innerRadiusRatio={type === "donut" ? 0.62 : 0}
              centerValue="100%"
              centerLabel="전체 결제"
            />
          </ChartContainer>
        )}
      </div>
    );
  },
  gallery: (
    <div className="grid grid-cols-1 gap-5 p-4 lg:grid-cols-2">
      <ChartContainer
        title="막대 차트 (BarChart)"
        description="그룹형 비교 막대 및 호버 툴팁"
        series={PAYMENT_SERIES}
      >
        <BarChart data={MONTHLY_DATA} xKey="month" series={PAYMENT_SERIES} height={190} />
      </ChartContainer>

      <ChartContainer
        title="영역 차트 (LineChart · area)"
        description="그라데이션 면적 채우기 & 크로스헤어"
        series={PAYMENT_SERIES}
      >
        <LineChart
          data={MONTHLY_DATA}
          xKey="month"
          series={PAYMENT_SERIES}
          area
          height={190}
        />
      </ChartContainer>

      <ChartContainer
        title="도넛 차트 (PieChart)"
        description="중앙 KPI 요약 슬롯 + 인터랙티브 범례"
        className="lg:col-span-2"
      >
        <PieChart
          data={METHOD_SLICES}
          innerRadiusRatio={0.62}
          centerValue="₩34.6억"
          centerLabel="월 거래액"
        />
      </ChartContainer>
    </div>
  ),
};
