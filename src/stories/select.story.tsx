import * as React from "react";
import { Select } from "../components/ui/select";
import type { SelectProps, SelectOption } from "../components/ui/select";
import type { Story } from "../playground/types";

const SIZES: NonNullable<SelectProps["inputSize"]>[] = [
  "xsmall",
  "small",
  "medium",
  "large",
];

const LINES: NonNullable<SelectProps["lines"]>[] = ["1", "2", "2-alt"];

const OPTIONS: SelectOption[] = [
  { value: "apple", label: "Apple", description: "신선한 청송 사과" },
  { value: "banana", label: "Banana", description: "달콤한 유기농 바나나" },
  { value: "cherry", label: "Cherry", description: "미국산 체리" },
  { value: "durian", label: "Durian", description: "열대 과일의 왕 (품절)", disabled: true },
  { value: "elderberry", label: "Elderberry", description: "항산화 엘더베리" },
  { value: "grape", label: "Grape", description: "샤인머스캣 포도" },
];

export const selectStory: Story = {
  name: "Select & Combobox",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-13582",
  controls: [
    {
      type: "select",
      name: "inputSize",
      label: "size",
      options: SIZES,
      default: "medium",
    },
    {
      type: "select",
      name: "lines",
      label: "lines (1 / 2 / 2-alt)",
      options: LINES,
      default: "1",
    },
    { type: "text", name: "placeholder", label: "placeholder", default: "Select an item" },
    { type: "boolean", name: "searchable", label: "searchable (Combobox 모드)", default: false },
    { type: "boolean", name: "clearable", label: "clearable (선택 해제)", default: false },
    { type: "boolean", name: "invalid", label: "invalid (error)", default: false },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
  ],
  code: (args) => {
    const props = [
      args.inputSize !== "medium" ? `inputSize="${String(args.inputSize)}"` : "",
      args.lines !== "1" ? `lines="${String(args.lines)}"` : "",
      `placeholder="${String(args.placeholder ?? "Select an item")}"`,
      args.searchable ? "searchable" : "",
      args.clearable ? "clearable" : "",
      args.invalid ? "invalid" : "",
      args.disabled ? "disabled" : "",
      `defaultValue="banana"`,
    ]
      .filter(Boolean)
      .join("\n      ");

    return `import { Select, type SelectOption } from "pv-ui-kit";

const OPTIONS: SelectOption[] = [
  { value: "apple", label: "Apple", description: "신선한 청송 사과" },
  { value: "banana", label: "Banana", description: "달콤한 유기농 바나나" },
  { value: "cherry", label: "Cherry", description: "미국산 체리" },
];

export function SelectDemo() {
  return (
    <Select
      options={OPTIONS}
      ${props}
    />
  );
}`;
  },
  render: (args) => (
    <div className="w-[300px]">
      <Select
        inputSize={args.inputSize as SelectProps["inputSize"]}
        lines={args.lines as SelectProps["lines"]}
        placeholder={String(args.placeholder ?? "Select an item")}
        searchable={Boolean(args.searchable)}
        clearable={Boolean(args.clearable)}
        invalid={Boolean(args.invalid)}
        disabled={Boolean(args.disabled)}
        options={OPTIONS}
        defaultValue="banana"
      />
    </div>
  ),
  gallery: <SelectGallery />,
};

function SelectGallery() {
  const [valSelect, setValSelect] = React.useState("apple");
  const [valCombo, setValCombo] = React.useState("banana");

  return (
    <div className="flex flex-col gap-xl">
      {/* 1. 4가지 Figma 규격 사이즈 × 1 Line / 2 Lines / 2 Lines Alt */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold text-muted-foreground">
          Sizes × Lines (xsmall 22px · small 28px · medium 32px · large 36px)
        </span>
        <div className="grid max-w-[780px] grid-cols-1 gap-md md:grid-cols-3">
          {(
            [
              { lines: "1", title: "1 Line" },
              { lines: "2", title: "2 Lines (Caption Top)" },
              { lines: "2-alt", title: "2 Lines Alt (Value Top)" },
            ] as const
          ).map((col) => (
            <div key={col.lines} className="flex flex-col gap-xs">
              <span className="text-xs text-muted-foreground">{col.title}</span>
              {SIZES.map((sz) => (
                <Select
                  key={`${col.lines}-${sz}`}
                  options={OPTIONS}
                  inputSize={sz}
                  lines={col.lines}
                  caption="Fruit Category"
                  defaultValue="apple"
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 2. 6가지 상태 (Placeholder / Default / Focus / Error Focus / Error / Disabled) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold text-muted-foreground">
          States (Placeholder / Default / Focus / Error Focus / Error / Disabled)
        </span>
        <div className="grid max-w-[780px] grid-cols-1 gap-md sm:grid-cols-2 md:grid-cols-3">
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Placeholder</span>
            <Select options={OPTIONS} placeholder="Select an item" />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Default</span>
            <Select options={OPTIONS} defaultValue="apple" />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Focus</span>
            <Select options={OPTIONS} defaultValue="apple" visualState="focus" />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Error Focus</span>
            <Select options={OPTIONS} defaultValue="apple" visualState="error-focus" />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Error</span>
            <Select options={OPTIONS} defaultValue="apple" invalid />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Disabled</span>
            <Select options={OPTIONS} defaultValue="apple" disabled />
          </div>
        </div>
      </div>

      {/* 3. Select vs Combobox Right Decoration (1953:14073) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold text-muted-foreground">
          Select (ChevronDown) vs Combobox (ChevronsUpDown + Search)
        </span>
        <div className="grid max-w-[560px] grid-cols-1 gap-md sm:grid-cols-2">
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Standard Select</span>
            <Select
              options={OPTIONS}
              value={valSelect}
              onValueChange={setValSelect}
              clearable
            />
          </div>
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Combobox (searchable)</span>
            <Select
              options={OPTIONS}
              value={valCombo}
              onValueChange={setValCombo}
              searchable
              clearable
              placeholder="과일 검색 및 선택..."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
