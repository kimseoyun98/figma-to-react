import { FileInput } from "../components/ui/file-input";
import type { InputVisualState } from "../components/ui/input";
import type { Story } from "../playground/types";

const SIZES = ["xs", "sm", "default", "lg"] as const;
const STATES: InputVisualState[] = ["default", "focus", "error", "error-focus"];

const SIZE_LABELS: Record<(typeof SIZES)[number], string> = {
  xs: "Extra small (22px)",
  sm: "Small (28px)",
  default: "Default (32px)",
  lg: "Large (36px)",
};

const STATE_LABELS: Record<InputVisualState, string> = {
  default: "Default",
  focus: "Focus",
  error: "Error",
  "error-focus": "Error Focus",
  disabled: "Disabled",
};

export const fileInputStory: Story = {
  name: "Input File",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-9019",
  controls: [
    {
      type: "select",
      name: "inputSize",
      label: "Size (Figma)",
      options: [...SIZES],
      default: "default",
    },
    {
      type: "select",
      name: "state",
      label: "State (Figma)",
      options: [...STATES],
      default: "default",
    },
    { type: "boolean", name: "fileChosen", label: "File Chosen (Preview)", default: false },
    { type: "text", name: "chooseLabel", label: "chooseLabel", default: "Choose File" },
    { type: "text", name: "placeholder", label: "placeholder", default: "No file chosen" },
    { type: "boolean", name: "multiple", label: "multiple", default: false },
    { type: "boolean", name: "invalid", label: "invalid", default: false },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
  ],
  code: (args) => {
    const props: string[] = [];
    if (args.inputSize && args.inputSize !== "default") {
      props.push(`inputSize="${String(args.inputSize)}"`);
    }
    if (args.chooseLabel && args.chooseLabel !== "Choose File") {
      props.push(`chooseLabel="${String(args.chooseLabel)}"`);
    }
    if (args.placeholder && args.placeholder !== "No file chosen") {
      props.push(`placeholder="${String(args.placeholder)}"`);
    }
    if (args.fileChosen) props.push(`defaultFileName="Filename.pdf"`);
    if (args.multiple) props.push("multiple");
    if (args.invalid || args.state === "error" || args.state === "error-focus") {
      props.push("invalid");
    }
    if (args.disabled) props.push("disabled");
    return `<FileInput${props.length ? " " + props.join(" ") : ""} />`;
  },
  render: (args) => (
    <div className="w-[320px]">
      <FileInput
        inputSize={args.inputSize as (typeof SIZES)[number]}
        state={args.state as InputVisualState}
        chooseLabel={String(args.chooseLabel)}
        placeholder={String(args.placeholder)}
        defaultFileName={args.fileChosen ? "Filename.pdf" : undefined}
        multiple={Boolean(args.multiple)}
        invalid={Boolean(args.invalid)}
        disabled={Boolean(args.disabled)}
      />
    </div>
  ),
  gallery: <FileInputExamples />,
};

function FileInputExamples() {
  return (
    <div className="flex flex-col gap-2xl p-2">
      {/* 1. Figma Matrix — File Chosen: False (4 Sizes × 4 States) */}
      <section className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Figma Matrix — File Chosen: False (4 Sizes × 4 States)
        </span>
        <div className="overflow-x-auto">
          <div className="grid min-w-[760px] grid-cols-[110px_repeat(4,minmax(160px,1fr))] items-center gap-sm">
            <div />
            {(["default", "lg", "sm", "xs"] as const).map((sz) => (
              <div key={sz} className="text-xs font-medium text-muted-foreground">
                {SIZE_LABELS[sz]}
              </div>
            ))}

            {STATES.map((st) => (
              <div key={st} className="contents">
                <span className="text-xs text-muted-foreground">
                  {STATE_LABELS[st]}
                </span>
                {(["default", "lg", "sm", "xs"] as const).map((sz) => (
                  <FileInput
                    key={`${st}-${sz}`}
                    inputSize={sz}
                    state={st}
                    aria-label={`file ${st} ${sz}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Figma Matrix — File Chosen: True (Filename.pdf, 4 Sizes × 4 States) */}
      <section className="flex flex-col gap-sm border-t border-border pt-lg">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Figma Matrix — File Chosen: True (Filename.pdf · 4 Sizes × 4 States)
        </span>
        <div className="overflow-x-auto">
          <div className="grid min-w-[760px] grid-cols-[110px_repeat(4,minmax(160px,1fr))] items-center gap-sm">
            <div />
            {(["default", "lg", "sm", "xs"] as const).map((sz) => (
              <div key={sz} className="text-xs font-medium text-muted-foreground">
                {SIZE_LABELS[sz]}
              </div>
            ))}

            {STATES.map((st) => (
              <div key={st} className="contents">
                <span className="text-xs text-muted-foreground">
                  {STATE_LABELS[st]}
                </span>
                {(["default", "lg", "sm", "xs"] as const).map((sz) => (
                  <FileInput
                    key={`chosen-${st}-${sz}`}
                    inputSize={sz}
                    state={st}
                    defaultFileName="Filename.pdf"
                    aria-label={`file chosen ${st} ${sz}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 확장 예시 (Disabled · 한국어 라벨 · Multiple) */}
      <section className="flex flex-col gap-sm border-t border-border pt-lg">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          확장 예시 — Disabled · 한국어 커스터마이즈 · Multiple
        </span>
        <div className="flex max-w-[320px] flex-col gap-sm">
          <FileInput disabled aria-label="file disabled" />
          <FileInput
            chooseLabel="파일 선택"
            placeholder="선택된 파일 없음"
            aria-label="file ko"
          />
          <FileInput
            multiple
            placeholder="No files chosen"
            aria-label="file multiple"
          />
        </div>
      </section>
    </div>
  );
}
