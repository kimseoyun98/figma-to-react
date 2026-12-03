import type * as React from "react";
import { Kbd, KbdCombo } from "../components/ui/kbd";
import { ReturnIcon } from "../components/ui/icons";
import type { Story } from "../playground/types";

export const kbdStory: Story = {
  name: "Kbd",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-9020",
  controls: [
    { type: "text", name: "label", label: "label", default: "K" },
    {
      type: "select",
      name: "variant",
      label: "Style (Figma)",
      options: ["default", "alt", "ghost"],
      default: "default",
    },
    { type: "boolean", name: "isIcon", label: "isIcon", default: false },
  ],
  code: (args) =>
    args.isIcon
      ? `<Kbd variant="${String(args.variant)}" isIcon><ReturnIcon /></Kbd>`
      : `<Kbd variant="${String(args.variant)}">${String(args.label)}</Kbd>`,
  render: (args) => (
    <Kbd
      variant={args.variant as "default" | "alt" | "ghost"}
      isIcon={Boolean(args.isIcon)}
    >
      {args.isIcon ? <ReturnIcon /> : String(args.label)}
    </Kbd>
  ),
  gallery: <KbdExamples />,
};

function KbdExamples() {
  return (
    <div className="flex flex-col gap-xl p-2">
      {/* 1. Figma Kbd Styles (2255:18110) */}
      <section className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Kbd Styles (2255:18110) — Default · Alt
        </span>
        <div className="flex flex-wrap items-center gap-xl">
          <Labeled label="Style: Default (bg-muted)">
            <Kbd variant="default">K</Kbd>
          </Labeled>
          <Labeled label="Style: Alt (border + bg-card)">
            <Kbd variant="alt">K</Kbd>
          </Labeled>
          <Labeled label="Ghost (확장)">
            <Kbd variant="ghost">ESC</Kbd>
          </Labeled>
        </div>
      </section>

      {/* 2. Figma Kbd Combo (1957:52466) & Examples (1953:18547) */}
      <section className="flex flex-col gap-sm border-t border-border pt-lg">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Kbd Combo (1957:52466) & Figma Examples (1953:18547)
        </span>
        <div className="flex flex-wrap items-center gap-lg">
          <KbdCombo keys={["Ctrl", "B"]} />
          <Kbd>⇧</Kbd>
          <Kbd>⌥</Kbd>
          <Kbd>⌃</Kbd>
          <Kbd isIcon>
            <ReturnIcon />
          </Kbd>
          <KbdCombo variant="alt" keys={["⌘", "Shift", "P"]} />
        </div>
      </section>
    </div>
  );
}

function Labeled({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-xs">
      {children}
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}
