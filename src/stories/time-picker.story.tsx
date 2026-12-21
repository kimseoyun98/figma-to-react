import * as React from "react";
import { TimePicker } from "../components/ui/time-picker";
import type { InputSize } from "../components/ui/input";
import type { Story } from "../playground/types";

function formatKoreanTime(value: string): string {
  const [hStr, mStr] = value.split(":");
  const h = Number(hStr);
  const period = h < 12 ? "오전" : "오후";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${period} ${h12}:${mStr}`;
}

export const timePickerStory: Story = {
  name: "Time Picker",
  controls: [
    {
      type: "select",
      name: "minuteStep",
      label: "minuteStep",
      options: ["1", "5", "10", "15", "30"],
      default: "5",
    },
    {
      type: "select",
      name: "inputSize",
      label: "inputSize",
      options: ["small", "regular", "large"],
      default: "small",
    },
    { type: "text", name: "placeholder", label: "placeholder", default: "Pick a time" },
    { type: "boolean", name: "showChevron", label: "Show Chevron", default: false },
    { type: "boolean", name: "invalid", label: "invalid", default: false },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
  ],
  code: (args) => {
    const stepProp =
      args.minuteStep !== "5" ? `\n  minuteStep={${args.minuteStep}}` : "";
    const sizeProp =
      args.inputSize !== "small" ? `\n  inputSize="${String(args.inputSize)}"` : "";
    const chevronProp = args.showChevron ? "\n  showChevron" : "";
    const invalidProp = args.invalid ? "\n  invalid" : "";
    const disabledProp = args.disabled ? "\n  disabled" : "";
    return `import { TimePicker } from "pv-ui-kit";

<TimePicker
  placeholder="${String(args.placeholder)}"
  defaultValue="09:30"${stepProp}${sizeProp}${chevronProp}${invalidProp}${disabledProp}
/>`;
  },
  render: (args) => (
    <TimePickerDemo
      minuteStep={Number(args.minuteStep)}
      inputSize={args.inputSize as InputSize}
      placeholder={String(args.placeholder)}
      showChevron={Boolean(args.showChevron)}
      invalid={Boolean(args.invalid)}
      disabled={Boolean(args.disabled)}
    />
  ),
  gallery: <TimePickerGallery />,
};

function TimePickerDemo({
  minuteStep,
  inputSize,
  placeholder,
  showChevron,
  invalid,
  disabled,
}: {
  minuteStep: number;
  inputSize: InputSize;
  placeholder: string;
  showChevron: boolean;
  invalid: boolean;
  disabled: boolean;
}) {
  const [value, setValue] = React.useState<string | null>("09:30");

  return (
    <div className="flex h-[320px] w-full max-w-md justify-center pt-xs">
      <div className="w-[200px]">
        <TimePicker
          value={value}
          onValueChange={setValue}
          minuteStep={minuteStep}
          inputSize={inputSize}
          placeholder={placeholder}
          showChevron={showChevron}
          invalid={invalid}
          disabled={disabled}
        />
      </div>
    </div>
  );
}

function TimePickerGallery() {
  return (
    <div className="flex w-full max-w-4xl flex-col gap-xl">
      {/* 1. Trigger States */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          1. Time Picker Trigger States (Placeholder / Value / Focus / Invalid / Disabled)
        </h4>
        <div className="grid grid-cols-1 gap-md sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Placeholder</span>
            <TimePicker placeholder="Pick a time" />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Value (Default 5m step)</span>
            <TimePicker defaultValue="09:30" />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Focus</span>
            <TimePicker defaultValue="09:30" focused />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Invalid</span>
            <TimePicker defaultValue="09:30" invalid />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Disabled</span>
            <TimePicker defaultValue="09:30" disabled />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">
              Korean Format (15m step)
            </span>
            <TimePicker
              defaultValue="14:30"
              minuteStep={15}
              placeholder="시간 선택"
              hourLabel="시"
              minuteLabel="분"
              formatTime={formatKoreanTime}
            />
          </div>
        </div>
      </section>

      {/* 2. Input Sizes & Minute Steps */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          2. Input Sizes &amp; Minute Steps
        </h4>
        <div className="grid grid-cols-1 gap-md sm:grid-cols-3">
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Small (1m step)</span>
            <TimePicker inputSize="small" minuteStep={1} defaultValue="08:42" />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Regular (10m step)</span>
            <TimePicker inputSize="regular" minuteStep={10} defaultValue="13:20" />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Large (30m step)</span>
            <TimePicker inputSize="large" minuteStep={30} defaultValue="18:00" />
          </div>
        </div>
      </section>
    </div>
  );
}
