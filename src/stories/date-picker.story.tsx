import { DatePicker } from "../components/ui/date-picker";
import type { Story } from "../playground/types";

// Figma 기준 장면: Jan 20, 2025 (1999:6894)
const FIGMA_DATE = new Date(2025, 0, 20);
const KO_WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];
const KO_MONTHS = [
  "1월", "2월", "3월", "4월", "5월", "6월",
  "7월", "8월", "9월", "10월", "11월", "12월",
];

export const datePickerStory: Story = {
  name: "Date Picker",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1999-6891",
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
      name: "mode",
      label: "mode",
      options: ["single", "range"],
      default: "single",
    },
    { type: "boolean", name: "withPresets", label: "With Presets", default: false },
    { type: "boolean", name: "showChevron", label: "Show Chevron", default: false },
    { type: "text", name: "placeholder", label: "placeholder", default: "Pick a date" },
    { type: "boolean", name: "invalid", label: "invalid", default: false },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
  ],
  code: (args) => {
    const monthsProp =
      args.numberOfMonths !== "1" ? `\n  numberOfMonths={${args.numberOfMonths}}` : "";
    const modeProp = args.mode === "range" ? '\n  mode="range"' : "";
    const presetsProp = args.withPresets ? "\n  withPresets" : "";
    const chevronProp = args.showChevron ? "\n  showChevron" : "";
    const invalidProp = args.invalid ? "\n  invalid" : "";
    const disabledProp = args.disabled ? "\n  disabled" : "";
    return `import { DatePicker } from "pv-ui-kit";

<DatePicker
  placeholder="${String(args.placeholder)}"
  defaultValue={new Date(2025, 0, 20)}${modeProp}${monthsProp}${presetsProp}${chevronProp}${invalidProp}${disabledProp}
/>`;
  },
  render: (args) => (
    <div className="flex h-[380px] w-full max-w-md justify-center pt-xs">
      <div className="w-[244px]">
        <DatePicker
          mode={args.mode as "single" | "range"}
          numberOfMonths={Number(args.numberOfMonths) as 1 | 2 | 3}
          defaultValue={FIGMA_DATE}
          defaultRangeValue={{
            from: new Date(2025, 0, 15),
            to: new Date(2025, 0, 25),
          }}
          today={FIGMA_DATE}
          withPresets={Boolean(args.withPresets)}
          showChevron={Boolean(args.showChevron)}
          placeholder={String(args.placeholder)}
          invalid={Boolean(args.invalid)}
          disabled={Boolean(args.disabled)}
        />
      </div>
    </div>
  ),
  gallery: <DatePickerGallery />,
};

function DatePickerGallery() {
  return (
    <div className="flex w-full max-w-4xl flex-col gap-xl">
      {/* 1. Figma Date Picker States (1999:6891) */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          1. Date Picker Trigger States (1999:6891 — Placeholder / Value / Focus / Invalid / Disabled)
        </h4>
        <div className="grid grid-cols-1 gap-md sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Placeholder (1999:6892)</span>
            <DatePicker placeholder="Pick a date" />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Value (1999:6894)</span>
            <DatePicker defaultValue={FIGMA_DATE} />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Focus (1999:6896)</span>
            <DatePicker defaultValue={FIGMA_DATE} focused />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Invalid</span>
            <DatePicker defaultValue={FIGMA_DATE} invalid />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Disabled</span>
            <DatePicker defaultValue={FIGMA_DATE} disabled />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Range Mode (2 Months)</span>
            <DatePicker
              mode="range"
              numberOfMonths={2}
              defaultRangeValue={{
                from: new Date(2025, 0, 15),
                to: new Date(2025, 0, 25),
              }}
            />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Korean Locale (한글 표기)</span>
            <DatePicker
              defaultValue={FIGMA_DATE}
              placeholder="날짜 선택"
              weekdayLabels={KO_WEEKDAYS}
              monthLabels={KO_MONTHS}
              formatDate={(d) =>
                `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`
              }
              formatMonthYear={(d) => `${d.getFullYear()}년 ${d.getMonth() + 1}월`}
              formatDayLabel={(d) =>
                `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`
              }
            />
          </div>
        </div>
      </section>
    </div>
  );
}
