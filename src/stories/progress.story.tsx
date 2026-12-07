import { Progress } from "../components/ui/progress";
import type { Story } from "../playground/types";

const FIGMA_STEPS = [0, 10, 20, 25, 33, 40, 50, 60, 66, 75, 80, 90, 100] as const;

export const progressStory: Story = {
  name: "Progress",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-9023",
  controls: [
    {
      type: "select",
      name: "value",
      label: "value",
      options: FIGMA_STEPS.map(String),
      default: "50",
    },
    { type: "boolean", name: "showPercentage", label: "showPercentage", default: true },
    { type: "text", name: "label", label: "label (선택)", default: "" },
  ],
  code: (args) => {
    const v = Number(args.value);
    const labelText = String(args.label).trim();
    const props = [
      `value={${Number.isFinite(v) ? v : 0}}`,
      args.showPercentage ? "showPercentage" : "",
      labelText ? `label="${labelText}"` : "",
    ]
      .filter(Boolean)
      .join(" ");

    return `import { Progress } from "pv-ui-kit";

export function ProgressDemo() {
  return <Progress ${props} />;
}`;
  },
  render: (args) => {
    const v = Number(args.value);
    const labelText = String(args.label).trim();
    return (
      <div className="w-[342px] max-w-full">
        <Progress
          value={Number.isFinite(v) ? v : 0}
          showPercentage={Boolean(args.showPercentage)}
          label={labelText === "" ? undefined : labelText}
        />
      </div>
    );
  },
  gallery: <ProgressGallery />,
};

function ProgressGallery() {
  return (
    <div className="grid max-w-[780px] grid-cols-1 gap-2xl md:grid-cols-2">
      <div className="flex flex-col gap-md">
        <span className="text-xs font-medium text-muted-foreground">Show %: Off</span>
        {FIGMA_STEPS.map((step) => (
          <div key={`off-${step}`} className="flex items-center gap-sm">
            <span className="w-[36px] shrink-0 text-xs text-muted-foreground tabular-nums">
              {step}
            </span>
            <Progress value={step} />
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-md">
        <span className="text-xs font-medium text-muted-foreground">Show %: On</span>
        {FIGMA_STEPS.map((step) => (
          <Progress key={`on-${step}`} value={step} showPercentage />
        ))}
      </div>
    </div>
  );
}
