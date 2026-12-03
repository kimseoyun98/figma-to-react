import { GitBranch, Package, Search } from "lucide-react";
import {
  Marker,
  MarkerBorder,
  MarkerSeparator,
  MarkerAccordion,
  type MarkerVariant,
  type MarkerState,
} from "../components/ui/marker";
import type { Story } from "../playground/types";

export const markerStory: Story = {
  name: "Marker",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=2228-14120",
  controls: [
    {
      type: "select",
      name: "variant",
      label: "Variant (Figma)",
      options: ["horizontal", "vertical", "button", "link", "spinner"],
      default: "button",
    },
    {
      type: "select",
      name: "state",
      label: "State (Figma)",
      options: ["default", "hover", "focus"],
      default: "default",
    },
    { type: "text", name: "text", label: "Text", default: "Marker text" },
    { type: "boolean", name: "showIcon", label: "Show Icon", default: true },
  ],
  code: (args) =>
    `<Marker variant="${String(args.variant)}" state="${String(args.state)}"${args.showIcon ? "" : " showIcon={false}"} text="${String(args.text)}" />`,
  render: (args) => (
    <div className="w-[320px] p-md">
      <Marker
        variant={args.variant as MarkerVariant}
        state={args.state as MarkerState}
        text={String(args.text)}
        showIcon={Boolean(args.showIcon)}
      />
    </div>
  ),
  gallery: <MarkerExamples />,
};

function MarkerExamples() {
  return (
    <div className="flex flex-col gap-2xl p-2">
      {/* 1. Figma Examples (2229:16097) */}
      <section className="flex flex-col gap-md">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Figma Examples (2229:16097)
        </span>
        <div className="flex max-w-[360px] flex-col gap-md">
          <Marker
            variant="horizontal"
            icon={<GitBranch className="size-md" />}
            text="Switched to a new branch"
          />
          <Marker variant="spinner" text="Thinking..." />
          <MarkerSeparator
            icon={<Package className="size-md" />}
            text="Conversation compacted"
          />
          <Marker
            variant="horizontal"
            icon={<Search className="size-md" />}
            text="Explored 4 files"
          />
        </div>
      </section>

      {/* 2. Marker Default (5 Variants × States) */}
      <section className="flex flex-col gap-md border-t border-border pt-lg">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Marker Default (2229:15915) — Horizontal · Vertical · Button · Link · Spinner
        </span>
        <div className="grid max-w-[780px] grid-cols-1 gap-md sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col gap-xs rounded-radius border border-border p-sm">
            <span className="text-xs text-muted-foreground">Horizontal / Spinner / Vertical</span>
            <Marker variant="horizontal" text="Marker text" />
            <Marker variant="spinner" text="Thinking..." />
            <div className="pt-xs">
              <Marker variant="vertical" text="Marker text" />
            </div>
          </div>
          <div className="flex flex-col gap-xs rounded-radius border border-border p-sm">
            <span className="text-xs text-muted-foreground">Button (Default / Hover / Focus)</span>
            <Marker variant="button" state="default" text="Marker text" />
            <Marker variant="button" state="hover" text="Marker text" />
            <Marker variant="button" state="focus" text="Marker text" />
          </div>
          <div className="flex flex-col gap-xs rounded-radius border border-border p-sm">
            <span className="text-xs text-muted-foreground">Link (Default / Hover / Focus)</span>
            <Marker variant="link" state="default" text="Marker text" />
            <Marker variant="link" state="hover" text="Marker text" />
            <Marker variant="link" state="focus" text="Marker text" />
          </div>
        </div>
      </section>

      {/* 3. Marker Border & Marker Separator */}
      <section className="flex flex-col gap-md border-t border-border pt-lg">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Marker Border (2294:12183) & Marker Separator (2229:16016)
        </span>
        <div className="flex max-w-[420px] flex-col gap-md">
          <MarkerBorder text="Marker text" />
          <MarkerSeparator variant="default" text="Border text" />
          <MarkerSeparator variant="button" text="Label" />
          <MarkerSeparator variant="link" text="Marker text" />
        </div>
      </section>

      {/* 4. Marker Accordion (2229:16066) */}
      <section className="flex flex-col gap-md border-t border-border pt-lg">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Marker Accordion (2229:16066) — Closed / Open (클릭 토글)
        </span>
        <div className="flex max-w-[480px] flex-col divide-y divide-border rounded-radius border border-border px-md">
          <MarkerAccordion text="Explored 4 files">
            src/components/ui/marker.tsx 외 3개 파일을 검토했습니다.
          </MarkerAccordion>
          <MarkerAccordion defaultOpen text="Ran verification checks">
            TypeScript 타입 검사 및 빌드가 성공적으로 완료되었습니다.
          </MarkerAccordion>
        </div>
      </section>
    </div>
  );
}
