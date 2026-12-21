import * as React from "react";
import {
  Calendar,
  CalendarDateCell,
  type CalendarDayPosition,
  type CalendarDayState,
  type CalendarMonthYearControl,
  type DateRange,
} from "../components/ui/calendar";
import type { Story } from "../playground/types";

// Figma 기준 장면: May 2025 (1999:6912)
const FIGMA_TODAY = new Date(2025, 4, 9);
const KO_WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];
const KO_MONTHS = [
  "1월", "2월", "3월", "4월", "5월", "6월",
  "7월", "8월", "9월", "10월", "11월", "12월",
];

const DAY_POSITIONS: CalendarDayPosition[] = ["middle", "left", "right", "single"];
const DAY_STATES: CalendarDayState[] = ["default", "selected", "active", "disabled"];

export const calendarStory: Story = {
  name: "Calendar",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1999-6911",
  controls: [
    {
      type: "select",
      name: "numberOfMonths",
      label: "Months",
      options: ["1", "2", "3"],
      default: "1",
    },
    {
      type: "select",
      name: "monthYearControl",
      label: "Header Type",
      options: ["string", "inputs", "month", "year"],
      default: "string",
    },
    {
      type: "select",
      name: "mode",
      label: "mode",
      options: ["single", "range"],
      default: "single",
    },
    { type: "boolean", name: "withPresets", label: "With Presets", default: false },
  ],
  code: (args) => {
    const monthsProp =
      args.numberOfMonths !== "1" ? `\n  numberOfMonths={${args.numberOfMonths}}` : "";
    const ctrlProp =
      args.monthYearControl !== "string"
        ? `\n  monthYearControl="${String(args.monthYearControl)}"`
        : "";
    const modeProp = args.mode === "range" ? '\n  mode="range"' : "";
    const presetsProp = args.withPresets ? "\n  withPresets" : "";
    return `import { Calendar } from "pv-ui-kit";

<Calendar${modeProp}${monthsProp}${ctrlProp}${presetsProp}
  defaultValue={new Date(2025, 4, 9)}
/>`;
  },
  render: (args) => (
    <CalendarDemo
      numberOfMonths={Number(args.numberOfMonths) as 1 | 2 | 3}
      monthYearControl={args.monthYearControl as CalendarMonthYearControl}
      mode={args.mode as "single" | "range"}
      withPresets={Boolean(args.withPresets)}
    />
  ),
  gallery: <CalendarGallery />,
};

function CalendarDemo({
  numberOfMonths,
  monthYearControl,
  mode,
  withPresets,
}: {
  numberOfMonths: 1 | 2 | 3;
  monthYearControl: CalendarMonthYearControl;
  mode: "single" | "range";
  withPresets: boolean;
}) {
  const [singleDate, setSingleDate] = React.useState<Date | null>(FIGMA_TODAY);
  const [range, setRange] = React.useState<DateRange>({
    from: new Date(2025, 4, 7),
    to: new Date(2025, 4, 14),
  });

  return (
    <div className="flex justify-center overflow-x-auto p-md">
      {mode === "range" ? (
        <Calendar
          mode="range"
          numberOfMonths={numberOfMonths}
          rangeValue={range}
          onRangeChange={setRange}
          withPresets={withPresets}
          monthYearControl={monthYearControl}
          today={FIGMA_TODAY}
        />
      ) : (
        <Calendar
          mode="single"
          numberOfMonths={numberOfMonths}
          value={singleDate}
          onValueChange={setSingleDate}
          withPresets={withPresets}
          monthYearControl={monthYearControl}
          today={FIGMA_TODAY}
        />
      )}
    </div>
  );
}

function CalendarGallery() {
  return (
    <div className="flex w-full max-w-5xl flex-col gap-xl">
      {/* 1. Months: 1 / 2 / 3 (Figma 1999:6911) */}
      <section className="flex flex-col gap-md">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          1. Calendar Months (1999:6911 — 1 Month / 2 Months / 3 Months)
        </h4>
        <div className="flex flex-wrap items-start gap-lg">
          <div className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">1 Month (May 2025)</span>
            <Calendar
              defaultValue={FIGMA_TODAY}
              defaultMonth={new Date(2025, 4, 1)}
              today={FIGMA_TODAY}
            />
          </div>
          <div className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">
              Range + Year &amp; Month Header
            </span>
            <Calendar
              mode="range"
              defaultRangeValue={{
                from: new Date(2025, 4, 7),
                to: new Date(2025, 4, 14),
              }}
              defaultMonth={new Date(2025, 4, 1)}
              monthYearControl="inputs"
              today={FIGMA_TODAY}
            />
          </div>
          <div className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">With Presets</span>
            <Calendar
              defaultValue={FIGMA_TODAY}
              defaultMonth={new Date(2025, 4, 1)}
              withPresets
              today={FIGMA_TODAY}
            />
          </div>
          <div className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">Korean Locale (한글 표기)</span>
            <Calendar
              defaultValue={FIGMA_TODAY}
              defaultMonth={new Date(2025, 4, 1)}
              today={FIGMA_TODAY}
              weekdayLabels={KO_WEEKDAYS}
              monthLabels={KO_MONTHS}
              formatMonthYear={(d) => `${d.getFullYear()}년 ${d.getMonth() + 1}월`}
              formatDayLabel={(d) =>
                `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`
              }
            />
          </div>
          <div className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">
              Korean Locale + Month/Year Inputs
            </span>
            <Calendar
              defaultValue={FIGMA_TODAY}
              defaultMonth={new Date(2025, 4, 1)}
              today={FIGMA_TODAY}
              monthYearControl="inputs"
              weekdayLabels={KO_WEEKDAYS}
              monthLabels={KO_MONTHS}
              formatMonthYear={(d) => `${d.getFullYear()}년 ${d.getMonth() + 1}월`}
              formatDayLabel={(d) =>
                `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`
              }
            />
          </div>
        </div>

        <div className="flex flex-col items-start gap-xs overflow-x-auto">
          <span className="text-xs text-muted-foreground">
            2 Months (January 2025 — February 2025)
          </span>
          <Calendar
            numberOfMonths={2}
            mode="range"
            defaultMonth={new Date(2025, 0, 1)}
            defaultRangeValue={{
              from: new Date(2025, 0, 15),
              to: new Date(2025, 1, 6),
            }}
            today={new Date(2025, 0, 20)}
          />
        </div>

        <div className="flex flex-col items-start gap-xs overflow-x-auto">
          <span className="text-xs text-muted-foreground">
            3 Months (January — March 2025)
          </span>
          <Calendar
            numberOfMonths={3}
            defaultMonth={new Date(2025, 0, 1)}
            defaultValue={new Date(2025, 0, 20)}
            today={new Date(2025, 0, 20)}
          />
        </div>
      </section>

      {/* 2. .Calendar / Day 4×4 Matrix (Figma 1999:7242) */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          2. .Calendar / Day (1999:7242 — Position × State 4×4 Matrix, 28×28)
        </h4>
        <div className="inline-block w-fit rounded-radius-xl border border-border bg-card p-md">
          <div className="grid grid-cols-5 items-center gap-sm text-xs text-muted-foreground">
            <div />
            {DAY_STATES.map((st) => (
              <div key={st} className="text-center font-medium capitalize">
                {st}
              </div>
            ))}
            {DAY_POSITIONS.map((pos) => (
              <React.Fragment key={pos}>
                <div className="pr-sm font-medium capitalize">{pos}</div>
                {DAY_STATES.map((st) => (
                  <div key={`${pos}-${st}`} className="flex justify-center">
                    <CalendarDateCell position={pos} dayState={st}>
                      1
                    </CalendarDateCell>
                  </div>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
