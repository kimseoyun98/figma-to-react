import { Label } from "../components/ui/label";
import { Input } from "../components/ui/input";
import type { Story } from "../playground/types";

export const labelStory: Story = {
  name: "Label",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-9021",
  controls: [
    { type: "text", name: "text", label: "text", default: "Label" },
    {
      type: "select",
      name: "layout",
      label: "Layout (Figma)",
      options: ["inline", "block"],
      default: "inline",
    },
    {
      type: "select",
      name: "weight",
      label: "Weight (Figma)",
      options: ["medium", "normal"],
      default: "medium",
    },
    {
      type: "select",
      name: "state",
      label: "State (Figma)",
      options: ["default", "error"],
      default: "default",
    },
    { type: "boolean", name: "withInput", label: "연결된 Input 보기", default: true },
  ],
  code: (args) =>
    `<Label htmlFor="field-id" layout="${String(args.layout)}" weight="${String(args.weight)}" state="${String(args.state)}">\n` +
    `  ${String(args.text)}\n` +
    `</Label>`,
  render: (args) => (
    <div className="flex w-[280px] flex-col gap-xs">
      <Label
        htmlFor="label-demo"
        layout={args.layout as "inline" | "block"}
        weight={args.weight as "medium" | "normal"}
        state={args.state as "default" | "error"}
      >
        {String(args.text)}
      </Label>
      {args.withInput ? (
        <Input
          id="label-demo"
          invalid={args.state === "error"}
          placeholder="값을 입력하세요..."
        />
      ) : null}
    </div>
  ),
  gallery: <LabelExamples />,
};

function LabelExamples() {
  return (
    <div className="flex flex-col gap-xl p-2">
      {/* Figma 8종 매트릭스 (1953:18500) */}
      <section className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Figma Matrix (1953:18500) — Layout (Inline / Block) × State (Default / Error) × Weight (Medium / Normal)
        </span>
        <div className="grid max-w-[560px] grid-cols-[150px_120px_1fr] items-center gap-sm rounded-radius border border-border bg-card p-md">
          <div />
          <span className="text-xs font-medium text-muted-foreground">Layout: Inline</span>
          <span className="text-xs font-medium text-muted-foreground">Layout: Block</span>

          {(
            [
              ["default", "medium", "Default · Medium"],
              ["default", "normal", "Default · Normal"],
              ["error", "medium", "Error · Medium"],
              ["error", "normal", "Error · Normal"],
            ] as const
          ).map(([state, weight, caption]) => (
            <div key={caption} className="contents">
              <span className="text-xs text-muted-foreground">{caption}</span>
              <div>
                <Label layout="inline" state={state} weight={weight}>
                  Label
                </Label>
              </div>
              <div>
                <Label layout="block" state={state} weight={weight}>
                  Label
                </Label>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
