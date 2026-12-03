import * as React from "react";
import {
  ComboBox,
  MultiComboBox,
  MultiComboBoxTag,
} from "../components/ui/combobox";
import type {
  ComboBoxLines,
  ComboBoxOption,
  ComboBoxOptionGroup,
} from "../components/ui/combobox";
import type { Story } from "../playground/types";

const GROUPED: (ComboBoxOption | ComboBoxOptionGroup)[] = [
  {
    label: "Fruits",
    options: [
      { value: "apple", label: "Apple", description: "Fresh orchard fruit" },
      { value: "banana", label: "Banana", description: "Tropical sweet fruit" },
      { value: "cherry", label: "Cherry", description: "Seasonal red berry" },
      { value: "durian", label: "Durian (품절)", disabled: true },
    ],
  },
  {
    label: "Vegetables",
    options: [
      { value: "carrot", label: "Carrot", description: "Root vegetable" },
      { value: "onion", label: "Onion", description: "Aromatic bulb" },
      { value: "spinach", label: "Spinach", description: "Leafy green" },
    ],
  },
];

const FLAT: ComboBoxOption[] = [
  { value: "next", label: "Next.js", description: "React framework" },
  { value: "vite", label: "Vite", description: "Frontend build tool" },
  { value: "remix", label: "Remix", description: "Full stack web framework" },
  { value: "astro", label: "Astro", description: "Content-driven framework" },
];

export const comboboxStory: Story = {
  name: "Combobox",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-9034",
  controls: [
    {
      type: "select",
      name: "value",
      label: "value",
      options: ["", "apple", "banana", "cherry", "carrot", "onion", "spinach"],
      default: "banana",
    },
    {
      type: "select",
      name: "inputSize",
      label: "size",
      options: ["xs", "sm", "default", "lg"],
      default: "default",
    },
    {
      type: "select",
      name: "lines",
      label: "lines",
      options: ["single", "two-line", "two-line-alt"],
      default: "single",
    },
    {
      type: "boolean",
      name: "showInsideInput",
      label: "showInsideInput",
      default: true,
    },
    { type: "boolean", name: "fadeBottom", label: "fadeBottom", default: true },
    { type: "boolean", name: "invalid", label: "invalid (error)", default: false },
    { type: "boolean", name: "focused", label: "focused (preview)", default: false },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
  ],
  code: (args) => {
    const props = [
      `options={options}`,
      args.value ? `value="${String(args.value)}"` : `placeholder="Select an item"`,
      args.inputSize && args.inputSize !== "default"
        ? `inputSize="${String(args.inputSize)}"`
        : "",
      args.lines && args.lines !== "single" ? `lines="${String(args.lines)}"` : "",
      !args.showInsideInput ? "showInsideInput={false}" : "",
      !args.fadeBottom ? "fadeBottom={false}" : "",
      args.invalid ? "invalid" : "",
      args.focused ? "focused" : "",
      args.disabled ? "disabled" : "",
    ]
      .filter(Boolean)
      .join("\n  ");

    return `import { ComboBox } from "pv-ui-kit";\n\n<ComboBox\n  ${props}\n/>`;
  },
  render: (args, setArg) => (
    <div className="min-h-[340px] w-[320px] pt-xs">
      <ComboBox
        options={GROUPED}
        placeholder="Select an item"
        sublabel="Text"
        searchPlaceholder="검색…"
        inputSize={args.inputSize as "xs" | "sm" | "default" | "lg"}
        lines={args.lines as ComboBoxLines}
        showInsideInput={Boolean(args.showInsideInput)}
        fadeBottom={Boolean(args.fadeBottom)}
        invalid={Boolean(args.invalid)}
        focused={Boolean(args.focused)}
        disabled={Boolean(args.disabled)}
        value={String(args.value)}
        onValueChange={(v) => setArg("value", v)}
      />
    </div>
  ),
  gallery: <ComboBoxGallery />,
};

function ComboBoxGallery() {
  const [multiVal, setMultiVal] = React.useState<string[]>(["next", "vite"]);

  return (
    <div className="flex max-w-[780px] flex-col gap-2xl p-xs">
      {/* 1. Figma Select & Combobox — 4 Sizes (1953:13582) */}
      <section className="flex flex-col gap-sm">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Combobox Sizes (Extra small 22px · Small 28px · Default 32px · Large 36px · 1953:13582)
        </h3>
        <div className="grid grid-cols-1 gap-sm sm:grid-cols-2">
          {(
            [
              { sz: "xs", label: "Extra small (22px)" },
              { sz: "sm", label: "Small (28px)" },
              { sz: "default", label: "Default (32px)" },
              { sz: "lg", label: "Large (36px)" },
            ] as const
          ).map(({ sz, label }) => (
            <div key={sz} className="flex flex-col gap-2xs">
              <span className="text-xs text-muted-foreground">{label}</span>
              <ComboBox
                options={FLAT}
                inputSize={sz}
                defaultValue="vite"
                placeholder="Select an item"
              />
            </div>
          ))}
        </div>
      </section>

      {/* 2. Figma 6 States Matrix */}
      <section className="flex flex-col gap-sm">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          States (Placeholder · Default · Focus · Error · Error Focus · Disabled)
        </h3>
        <div className="grid grid-cols-1 gap-sm sm:grid-cols-3">
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Placeholder</span>
            <ComboBox options={FLAT} placeholder="Select an item" />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Default</span>
            <ComboBox options={FLAT} defaultValue="next" />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Focus</span>
            <ComboBox options={FLAT} defaultValue="next" focused />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Error</span>
            <ComboBox options={FLAT} defaultValue="next" invalid />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Error Focus</span>
            <ComboBox options={FLAT} defaultValue="next" invalid focused />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Disabled</span>
            <ComboBox options={FLAT} defaultValue="next" disabled />
          </div>
        </div>
      </section>

      {/* 3. Figma Lines Modes (1 Line / 2 Lines / 2 Lines Alt) */}
      <section className="flex flex-col gap-sm">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Lines Variants (1 Line · 2 Lines · 2 Lines Alt)
        </h3>
        <div className="grid grid-cols-1 gap-sm sm:grid-cols-3">
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">1 Line</span>
            <ComboBox options={FLAT} defaultValue="next" lines="single" />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">2 Lines</span>
            <ComboBox
              options={FLAT}
              defaultValue="next"
              lines="two-line"
              sublabel="Framework"
            />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">2 Lines Alt</span>
            <ComboBox
              options={FLAT}
              defaultValue="next"
              lines="two-line-alt"
              sublabel="React framework"
            />
          </div>
        </div>
      </section>

      {/* 4. Interactive Combobox Variations */}
      <section className="flex flex-col gap-sm">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Interactive Patterns (Grouped · No Search · Empty)
        </h3>
        <div className="grid grid-cols-1 gap-sm sm:grid-cols-3">
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Grouped + Search</span>
            <ComboBox options={GROUPED} placeholder="Select an item" />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">No Inside Input</span>
            <ComboBox
              options={FLAT}
              defaultValue="vite"
              showInsideInput={false}
            />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Empty List</span>
            <ComboBox options={[]} placeholder="Nothing to select" />
          </div>
        </div>
      </section>

      {/* 5. Figma Multi Combobox (1953:14098) & Tag (1953:14176) */}
      <section className="flex flex-col gap-sm">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Multi Combobox (1953:14098) &amp; Multi Combobox Tag (1953:14176)
        </h3>
        <div className="grid grid-cols-1 gap-sm sm:grid-cols-2">
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Empty</span>
            <MultiComboBox options={FLAT} placeholder="Select items..." />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Focus</span>
            <MultiComboBox options={FLAT} focused />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Focus Items</span>
            <MultiComboBox options={FLAT} defaultValue={["next"]} focused />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">
              Items (Interactive)
            </span>
            <MultiComboBox
              options={FLAT}
              value={multiVal}
              onValueChange={setMultiVal}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-sm pt-xs sm:grid-cols-4">
          {(["xs", "sm", "default", "lg"] as const).map((sz) => (
            <div key={sz} className="flex flex-col gap-2xs">
              <span className="text-xs text-muted-foreground">Size: {sz}</span>
              <MultiComboBox
                options={FLAT}
                inputSize={sz}
                defaultValue={["next"]}
              />
            </div>
          ))}
        </div>

        <div className="flex items-center gap-md pt-xs">
          <span className="text-xs text-muted-foreground">Tag States:</span>
          <MultiComboBoxTag label="Default" />
          <MultiComboBoxTag label="Hover" hovered />
        </div>
      </section>
    </div>
  );
}
