import * as React from "react";
import { Slider } from "../components/ui/slider";
import type { Story } from "../playground/types";

const PERCENTAGES = [
  "0",
  "10",
  "20",
  "30",
  "40",
  "50",
  "60",
  "70",
  "80",
  "90",
  "100",
];

export const sliderStory: Story = {
  name: "Slider",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-14453",
  controls: [
    {
      type: "select",
      name: "mode",
      label: "type",
      options: ["default", "range"],
      default: "default",
    },
    {
      type: "select",
      name: "orientation",
      label: "orientation",
      options: ["horizontal", "vertical"],
      default: "horizontal",
    },
    {
      type: "select",
      name: "value",
      label: "value (%)",
      options: PERCENTAGES,
      default: "50",
    },
    { type: "boolean", name: "showLabelRow", label: "showLabelRow", default: true },
    { type: "boolean", name: "labelTop", label: "labelTop", default: true },
    { type: "text", name: "label", label: "label", default: "Volume" },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
  ],
  code: (args) => {
    const isRange = args.mode === "range";
    const orientation = String(args.orientation);
    const props = [
      orientation !== "horizontal" ? `orientation="${orientation}"` : "",
      isRange
        ? `defaultRange={[40, 60]}`
        : `defaultValue={${Number(args.value ?? "50")}}`,
      !args.labelTop ? "labelTop={false}" : "",
      orientation === "horizontal" && !args.showLabelRow
        ? "showLabelRow={false}"
        : "",
      args.label ? `label="${String(args.label)}"` : "",
      args.disabled ? "disabled" : "",
    ]
      .filter(Boolean)
      .join("\n      ");

    return `import { Slider } from "pv-ui-kit";

export function SliderDemo() {
  return (
    <Slider
      ${props}
    />
  );
}`;
  },
  render: (args, setArg) => {
    const orientation = args.orientation as "horizontal" | "vertical";
    const isRange = args.mode === "range";

    return (
      <div
        className={
          orientation === "vertical"
            ? "flex h-[260px] items-center justify-center"
            : "w-[280px]"
        }
      >
        {isRange ? (
          <Slider
            key={`range-${orientation}`}
            orientation={orientation}
            defaultRange={[40, 60]}
            labelTop={Boolean(args.labelTop)}
            showLabelRow={orientation === "horizontal" && Boolean(args.showLabelRow)}
            label={String(args.label || "Range")}
            disabled={Boolean(args.disabled)}
          />
        ) : (
          <Slider
            key={`single-${orientation}`}
            orientation={orientation}
            value={Number(args.value ?? "50")}
            onValueChange={(v) => setArg("value", String(Math.round(v / 10) * 10))}
            labelTop={Boolean(args.labelTop)}
            showLabelRow={orientation === "horizontal" && Boolean(args.showLabelRow)}
            label={String(args.label)}
            disabled={Boolean(args.disabled)}
            step={10}
          />
        )}
      </div>
    );
  },
  gallery: <SliderGallery />,
};

function SliderGallery() {
  const [rangeVal, setRangeVal] = React.useState<[number, number]>([40, 60]);

  return (
    <div className="flex flex-col gap-xl">
      {/* 1. Figma Slider Horizontal (1953:14453): Default / Range Narrow / Range Wide × Active / Disabled */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold text-muted-foreground">
          Slider Horizontal (Default / Range Narrow / Range Wide × Active / Disabled)
        </span>
        <div className="grid max-w-[560px] grid-cols-1 gap-lg sm:grid-cols-2">
          <div className="flex flex-col gap-md">
            <span className="text-xs text-muted-foreground">State: Active</span>
            <Slider defaultValue={50} showLabelRow={false} aria-label="Default active" />
            <Slider
              defaultRange={[36, 64]}
              showLabelRow={false}
              aria-label="Range narrow active"
            />
            <Slider
              defaultRange={[22, 82]}
              showLabelRow={false}
              aria-label="Range wide active"
            />
          </div>

          <div className="flex flex-col gap-md">
            <span className="text-xs text-muted-foreground">State: Disabled</span>
            <Slider
              defaultValue={50}
              disabled
              showLabelRow={false}
              aria-label="Default disabled"
            />
            <Slider
              defaultRange={[36, 64]}
              disabled
              showLabelRow={false}
              aria-label="Range narrow disabled"
            />
            <Slider
              defaultRange={[22, 82]}
              disabled
              showLabelRow={false}
              aria-label="Range wide disabled"
            />
          </div>
        </div>
      </div>

      {/* 2. Figma Slider Vertical (1953:14500) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold text-muted-foreground">
          Slider Vertical (Default / Range Narrow / Range Wide × Active / Disabled)
        </span>
        <div className="flex flex-wrap items-end gap-2xl">
          <div className="flex flex-col items-center gap-xs">
            <Slider
              orientation="vertical"
              defaultValue={50}
              className="h-[180px]"
              aria-label="Vertical default active"
            />
            <span className="text-xs text-muted-foreground">Default</span>
          </div>
          <div className="flex flex-col items-center gap-xs">
            <Slider
              orientation="vertical"
              defaultValue={50}
              disabled
              className="h-[180px]"
              aria-label="Vertical default disabled"
            />
            <span className="text-xs text-muted-foreground">Disabled</span>
          </div>
          <div className="flex flex-col items-center gap-xs">
            <Slider
              orientation="vertical"
              defaultRange={[36, 64]}
              className="h-[180px]"
              aria-label="Vertical range narrow"
            />
            <span className="text-xs text-muted-foreground">Range Narrow</span>
          </div>
          <div className="flex flex-col items-center gap-xs">
            <Slider
              orientation="vertical"
              defaultRange={[20, 80]}
              className="h-[180px]"
              aria-label="Vertical range wide"
            />
            <span className="text-xs text-muted-foreground">Range Wide</span>
          </div>
        </div>
      </div>

      {/* 3. Figma Marker State + Examples ("Range 40 - 60") */}
      <div className="flex flex-wrap gap-2xl">
        <div className="flex w-[260px] flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            Marker Focus State
          </span>
          <Slider
            defaultValue={50}
            focused
            showLabelRow={false}
            aria-label="Focused marker"
          />
        </div>

        <div className="flex w-[320px] flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            Interactive Range Example
          </span>
          <Slider
            range={rangeVal}
            onRangeChange={setRangeVal}
            label="Range"
            showLabelRow
          />
        </div>
      </div>
    </div>
  );
}
