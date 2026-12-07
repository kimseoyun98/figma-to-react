import { Separator } from "../components/ui/separator";
import type { SeparatorProps } from "../components/ui/separator";
import type { Story } from "../playground/types";

export const separatorStory: Story = {
  name: "Separator",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-14894",
  controls: [
    {
      type: "select",
      name: "orientation",
      label: "orientation",
      options: ["horizontal", "vertical"],
      default: "horizontal",
    },
    {
      type: "select",
      name: "spacing",
      label: "spacing",
      options: ["none", "regular", "spacious"],
      default: "regular",
    },
  ],
  code: (args) => {
    const spacingProp =
      args.spacing !== "regular" ? ` spacing="${String(args.spacing)}"` : "";
    if (args.orientation === "vertical") {
      return `import { Separator } from "pv-ui-kit";

export function SeparatorDemo() {
  return (
    <div className="flex h-lg items-center text-sm">
      <span>Blog</span>
      <Separator orientation="vertical"${spacingProp} />
      <span>Docs</span>
      <Separator orientation="vertical"${spacingProp} />
      <span>Source</span>
    </div>
  );
}`;
    }
    return `import { Separator } from "pv-ui-kit";

export function SeparatorDemo() {
  return (
    <div className="w-[280px] text-sm">
      <p className="font-medium">P.V UI Kit</p>
      <p className="text-xs text-muted-foreground">Design system primitives.</p>
      <Separator${spacingProp} />
      <div className="flex h-lg items-center text-xs">
        <span>Blog</span>
        <Separator orientation="vertical" spacing="spacious" />
        <span>Docs</span>
      </div>
    </div>
  );
}`;
  },
  render: (args) =>
    args.orientation === "vertical" ? (
      <div className="flex h-lg items-center text-sm leading-5 text-foreground">
        <span>Blog</span>
        <Separator
          orientation="vertical"
          spacing={args.spacing as SeparatorProps["spacing"]}
        />
        <span>Docs</span>
        <Separator
          orientation="vertical"
          spacing={args.spacing as SeparatorProps["spacing"]}
        />
        <span>Source</span>
      </div>
    ) : (
      <div className="w-[280px] text-sm leading-5 text-foreground">
        <p className="font-medium">Radix Primitives</p>
        <p className="text-xs text-muted-foreground">
          An open-source UI component library.
        </p>
        <Separator spacing={args.spacing as SeparatorProps["spacing"]} />
        <div className="flex h-lg items-center text-xs text-foreground">
          <span>Blog</span>
          <Separator orientation="vertical" spacing="spacious" />
          <span>Docs</span>
          <Separator orientation="vertical" spacing="spacious" />
          <span>Source</span>
        </div>
      </div>
    ),
  gallery: (
    <div className="flex flex-col gap-xl">
      {/* 1. Figma 6-variant 매트릭스 (Direction × Spacing) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold text-muted-foreground">
          Horizontal (None 1px / Regular 9px / Spacious 17px)
        </span>
        <div className="flex max-w-[320px] flex-col gap-md">
          {(
            [
              { spacing: "none", label: "None (my-0 · 1px)" },
              { spacing: "regular", label: "Regular (my-2xs · 9px)" },
              { spacing: "spacious", label: "Spacious (my-xs · 17px)" },
            ] as const
          ).map((item) => (
            <div key={item.spacing} className="rounded-radius-md border border-border p-sm">
              <span className="text-xs text-muted-foreground">{item.label}</span>
              <Separator spacing={item.spacing} />
              <span className="text-xs text-foreground">Next section</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold text-muted-foreground">
          Vertical (None 1px / Regular 5px / Spacious 17px)
        </span>
        <div className="flex flex-wrap items-center gap-xl">
          {(
            [
              { spacing: "none", label: "None (mx-0)" },
              { spacing: "regular", label: "Regular (mx-3xs)" },
              { spacing: "spacious", label: "Spacious (mx-xs)" },
            ] as const
          ).map((item) => (
            <div
              key={item.spacing}
              className="flex flex-col gap-2xs rounded-radius-md border border-border p-sm"
            >
              <span className="text-xs text-muted-foreground">{item.label}</span>
              <div className="flex h-lg items-center text-sm text-foreground">
                <span>Blog</span>
                <Separator orientation="vertical" spacing={item.spacing} />
                <span>Docs</span>
                <Separator orientation="vertical" spacing={item.spacing} />
                <span>Source</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
};
