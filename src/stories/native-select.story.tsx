import * as React from "react";
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
  type NativeSelectSize,
} from "../components/ui/native-select";
import { Field } from "../components/ui/field";
import type { Story } from "../playground/types";

function InteractiveNativeSelect({
  selectSize,
  invalid,
  disabled,
  fullWidth,
}: {
  selectSize: NativeSelectSize;
  invalid: boolean;
  disabled: boolean;
  fullWidth: boolean;
}) {
  const [value, setValue] = React.useState("apple");

  return (
    <div className="flex w-full max-w-[320px] flex-col items-center gap-sm">
      <NativeSelect
        selectSize={selectSize}
        invalid={invalid}
        disabled={disabled}
        fullWidth={fullWidth}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-label="Select a fruit"
      >
        <NativeSelectOption value="">Select a fruit</NativeSelectOption>
        <NativeSelectOption value="apple">Apple</NativeSelectOption>
        <NativeSelectOption value="banana">Banana</NativeSelectOption>
        <NativeSelectOption value="blueberry">Blueberry</NativeSelectOption>
        <NativeSelectOption value="pineapple">Pineapple</NativeSelectOption>
      </NativeSelect>
      <span className="font-mono text-xs text-muted-foreground">
        value: {value || "(empty)"}
      </span>
    </div>
  );
}

export const nativeSelectStory: Story = {
  name: "Native Select",
  externalDocs: {
    label: "shadcn/ui 문서",
    url: "https://ui.shadcn.com/docs/components/base/native-select",
  },
  controls: [
    {
      type: "select",
      name: "selectSize",
      label: "selectSize",
      options: ["xs", "sm", "default", "lg"],
      default: "default",
    },
    { type: "boolean", name: "invalid", label: "invalid", default: false },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
    { type: "boolean", name: "fullWidth", label: "fullWidth", default: false },
  ],
  render: (args) => (
    <InteractiveNativeSelect
      selectSize={args.selectSize as NativeSelectSize}
      invalid={Boolean(args.invalid)}
      disabled={Boolean(args.disabled)}
      fullWidth={Boolean(args.fullWidth)}
    />
  ),
  code: (args) => {
    const props = [
      args.selectSize !== "default" ? `selectSize="${args.selectSize}"` : "",
      args.invalid ? "invalid" : "",
      args.disabled ? "disabled" : "",
      args.fullWidth ? "fullWidth" : "",
    ]
      .filter(Boolean)
      .join(" ");

    return [
      `import {`,
      `  NativeSelect,`,
      `  NativeSelectOption,`,
      `} from "pv-ui-kit";`,
      ``,
      `export function NativeSelectDemo() {`,
      `  return (`,
      `    <NativeSelect${props ? ` ${props}` : ""}>`,
      `      <NativeSelectOption value="">Select a fruit</NativeSelectOption>`,
      `      <NativeSelectOption value="apple">Apple</NativeSelectOption>`,
      `      <NativeSelectOption value="banana">Banana</NativeSelectOption>`,
      `      <NativeSelectOption value="blueberry">Blueberry</NativeSelectOption>`,
      `      <NativeSelectOption value="pineapple">Pineapple</NativeSelectOption>`,
      `    </NativeSelect>`,
      `  );`,
      `}`,
    ].join("\n");
  },
  gallery: (
    <div className="flex flex-col gap-2xl">
      {/* 1. Sizes (P.V UI Kit 4단계 스케일) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold text-muted-foreground">
          Sizes (xs 22px · sm 28px · default 32px · lg 36px)
        </span>
        <div className="flex flex-wrap items-end gap-md">
          {(["xs", "sm", "default", "lg"] as const).map((sz) => (
            <div key={sz} className="flex flex-col gap-2xs">
              <span className="font-mono text-xs text-muted-foreground">{sz}</span>
              <NativeSelect selectSize={sz} defaultValue="todo" aria-label={`Status ${sz}`}>
                <NativeSelectOption value="todo">Todo</NativeSelectOption>
                <NativeSelectOption value="in-progress">In Progress</NativeSelectOption>
                <NativeSelectOption value="done">Done</NativeSelectOption>
              </NativeSelect>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Groups & Field Integration (Invalid / Disabled) */}
      <div className="grid gap-lg lg:grid-cols-3">
        <div className="flex flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            With Groups (NativeSelectOptGroup)
          </span>
          <NativeSelect fullWidth defaultValue="frontend" aria-label="Department">
            <NativeSelectOption value="">Select department</NativeSelectOption>
            <NativeSelectOptGroup label="Engineering">
              <NativeSelectOption value="frontend">Frontend</NativeSelectOption>
              <NativeSelectOption value="backend">Backend</NativeSelectOption>
              <NativeSelectOption value="devops">DevOps</NativeSelectOption>
            </NativeSelectOptGroup>
            <NativeSelectOptGroup label="Design">
              <NativeSelectOption value="product">Product Design</NativeSelectOption>
              <NativeSelectOption value="system">Design System</NativeSelectOption>
            </NativeSelectOptGroup>
          </NativeSelect>
        </div>

        <div className="flex flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            Invalid (Field Integration)
          </span>
          <Field label="결제 수단" error="결제 수단을 선택해 주세요." required>
            <NativeSelect fullWidth invalid defaultValue="" aria-label="결제 수단">
              <NativeSelectOption value="">선택하세요</NativeSelectOption>
              <NativeSelectOption value="card">신용/체크카드</NativeSelectOption>
              <NativeSelectOption value="bank">계좌이체</NativeSelectOption>
            </NativeSelect>
          </Field>
        </div>

        <div className="flex flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">Disabled</span>
          <NativeSelect fullWidth disabled defaultValue="kr" aria-label="국가">
            <NativeSelectOption value="kr">대한민국 (KRW)</NativeSelectOption>
            <NativeSelectOption value="us">United States (USD)</NativeSelectOption>
          </NativeSelect>
        </div>
      </div>

      {/* 3. RTL */}
      <div className="flex flex-col gap-xs" dir="rtl">
        <span className="text-xs font-semibold text-muted-foreground">
          RTL (아이콘 좌측 배치)
        </span>
        <NativeSelect className="w-[240px]" defaultValue="apple" aria-label="اختر فاكهة">
          <NativeSelectOption value="apple">تفاحة</NativeSelectOption>
          <NativeSelectOption value="banana">موز</NativeSelectOption>
          <NativeSelectOption value="orange">برتقال</NativeSelectOption>
        </NativeSelect>
      </div>
    </div>
  ),
};
