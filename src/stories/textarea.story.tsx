import { Textarea } from "../components/ui/textarea";
import type { TextareaProps } from "../components/ui/textarea";
import type { Story } from "../playground/types";

const SIZES: NonNullable<TextareaProps["size"]>[] = ["sm", "md", "lg"];

export const textareaStory: Story = {
  name: "Textarea",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-11724",
  controls: [
    { type: "select", name: "size", label: "size", options: SIZES, default: "md" },
    { type: "text", name: "placeholder", label: "placeholder", default: "Type your message here." },
    { type: "boolean", name: "error", label: "error", default: false },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
    { type: "boolean", name: "resizable", label: "resizable", default: true },
  ],
  render: (args) => (
    <div className="w-[320px]">
      <Textarea
        size={args.size as TextareaProps["size"]}
        placeholder={String(args.placeholder)}
        error={Boolean(args.error)}
        disabled={Boolean(args.disabled)}
        resizable={Boolean(args.resizable)}
      />
    </div>
  ),
  gallery: (
    <div className="flex flex-col gap-2xl">
      {/* 1. Figma 7 States Matrix */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          7 States (Empty / Placeholder / Value / Focus / Error / Error Focus / Disabled)
        </span>
        <div className="grid grid-cols-1 gap-md sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Empty</span>
            <Textarea aria-label="Empty textarea" />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Placeholder</span>
            <Textarea placeholder="Type your message here." />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Value</span>
            <Textarea defaultValue="Value" />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Focus</span>
            <Textarea defaultValue="Value" visualState="focus" />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Error</span>
            <Textarea defaultValue="Value" visualState="error" />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Error Focus</span>
            <Textarea defaultValue="Value" visualState="error-focus" />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Disabled</span>
            <Textarea defaultValue="Value" visualState="disabled" />
          </div>
        </div>
      </div>

      {/* 2. Size Comparison */}
      <div className="flex max-w-[360px] flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Size Scale (Small 64px / Default 76px / Large 104px)
        </span>
        <div className="flex flex-col gap-sm">
          <Textarea size="sm" placeholder="Small (min-h 64px)" />
          <Textarea size="md" placeholder="Default (min-h 76px — Figma 기본 규격)" />
          <Textarea size="lg" placeholder="Large (min-h 104px)" />
        </div>
      </div>
    </div>
  ),
};
