import * as React from "react";
import { CircleDashed, Mail } from "lucide-react";
import { Input, InputDecoration } from "../components/ui/input";
import type {
  InputDecorationTone,
  InputPosition,
  InputProps,
  InputSize,
} from "../components/ui/input";
import {
  InputGroup,
  InputGroupAttached,
  InputGroupKbd,
} from "../components/ui/input-group";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import {
  SearchIcon,
  InfoIcon,
  CloseIcon,
  PlusIcon,
  MinusIcon,
} from "../components/ui/icons";
import type { Story } from "../playground/types";

const SIZES: InputSize[] = ["xs", "sm", "regular", "lg"];
const POSITIONS: InputPosition[] = ["default", "left", "middle", "right"];
const DECO_TONES: InputDecorationTone[] = ["default", "muted"];

const ADDITIONALS = [
  "Default",
  "EndIcon",
  "StartAndEndText",
  "Button",
  "Badge",
  "KeyboardShortcut",
  "LoadingSpinner",
  "InnerLabel",
] as const;
type Additional = (typeof ADDITIONALS)[number];

function renderInputGroupVariant(
  additional: Additional,
  opts?: { invalid?: boolean; disabled?: boolean }
) {
  const common = { invalid: opts?.invalid, disabled: opts?.disabled };
  switch (additional) {
    case "Default":
      return (
        <InputGroup
          placeholder="검색어 입력"
          leftIcon={<SearchIcon />}
          {...common}
        />
      );
    case "EndIcon":
      return (
        <InputGroup
          placeholder="클리어 가능"
          rightIcon={<CloseIcon />}
          {...common}
        />
      );
    case "StartAndEndText":
      return (
        <InputGroup
          placeholder="pv-ui-kit"
          prefix="https://"
          suffix=".com"
          {...common}
        />
      );
    case "Button":
      return (
        <InputGroup
          placeholder="검색어 입력"
          button={
            <Button variant="primary" size="xs">
              검색
            </Button>
          }
          {...common}
        />
      );
    case "Badge":
      return (
        <InputGroup
          placeholder="태그 입력"
          badge={
            <Badge variant="secondary" size="sm">
              신규
            </Badge>
          }
          {...common}
        />
      );
    case "KeyboardShortcut":
      return (
        <InputGroup
          placeholder="단축키 검색"
          kbd={<InputGroupKbd>⌘K</InputGroupKbd>}
          {...common}
        />
      );
    case "LoadingSpinner":
      return <InputGroup placeholder="조회 중..." loading {...common} />;
    case "InnerLabel":
      return (
        <InputGroup
          innerLabel="이메일 주소"
          rightIcon={<InfoIcon />}
          placeholder="user@example.com"
          {...common}
        />
      );
  }
}

export const inputStory: Story = {
  name: "Input & Input Group",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-9018",
  controls: [
    { type: "text", name: "value", label: "value", default: "Hello world" },
    {
      type: "select",
      name: "inputSize",
      label: "Size (Figma)",
      options: SIZES,
      default: "regular",
    },
    {
      type: "select",
      name: "position",
      label: "Position (Figma)",
      options: POSITIONS,
      default: "default",
    },
    {
      type: "select",
      name: "decorationTone",
      label: "Decoration Tone",
      options: DECO_TONES,
      default: "default",
    },
    { type: "text", name: "placeholder", label: "placeholder", default: "Placeholder" },
    { type: "text", name: "prefix", label: "prefix (Prepend)", default: "" },
    { type: "text", name: "suffix", label: "suffix (Append)", default: "" },
    { type: "boolean", name: "leftIcon", label: "Decoration Left", default: false },
    { type: "boolean", name: "rightIcon", label: "Decoration Right", default: false },
    { type: "boolean", name: "clearable", label: "clearable", default: false },
    { type: "boolean", name: "invalid", label: "invalid (Error)", default: false },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
  ],
  code: (args) => {
    const props: string[] = [];
    if (args.inputSize && args.inputSize !== "regular") {
      props.push(`inputSize="${String(args.inputSize)}"`);
    }
    if (args.position && args.position !== "default") {
      props.push(`position="${String(args.position)}"`);
    }
    if (args.decorationTone && args.decorationTone !== "default") {
      props.push(`decorationTone="${String(args.decorationTone)}"`);
    }
    if (args.placeholder) props.push(`placeholder="${String(args.placeholder)}"`);
    if (args.prefix) props.push(`prefix="${String(args.prefix)}"`);
    if (args.suffix) props.push(`suffix="${String(args.suffix)}"`);
    if (args.leftIcon) props.push(`leftIcon={<SearchIcon />}`);
    if (args.rightIcon) props.push(`rightIcon={<InfoIcon />}`);
    if (args.clearable) props.push("clearable");
    if (args.invalid) props.push("invalid");
    if (args.disabled) props.push("disabled");
    return `<Input${props.length ? " " + props.join(" ") : ""} />`;
  },
  render: (args, setArg) => (
    <div className="w-[320px]">
      <Input
        inputSize={args.inputSize as InputProps["inputSize"]}
        position={args.position as InputProps["position"]}
        decorationTone={args.decorationTone as InputDecorationTone}
        placeholder={String(args.placeholder)}
        clearable={Boolean(args.clearable)}
        invalid={Boolean(args.invalid)}
        disabled={Boolean(args.disabled)}
        leftIcon={args.leftIcon ? <SearchIcon /> : undefined}
        rightIcon={args.rightIcon ? <InfoIcon /> : undefined}
        prefix={args.prefix ? String(args.prefix) : undefined}
        suffix={args.suffix ? String(args.suffix) : undefined}
        value={String(args.value)}
        onChange={(e) => setArg("value", e.target.value)}
        onClear={() => setArg("value", "")}
      />
    </div>
  ),
  gallery: <InputCombinedGallery />,
};

function InputCombinedGallery() {
  const [count, setCount] = React.useState(0);

  return (
    <div className="flex flex-col gap-2xl p-2">
      {/* 1. Figma Examples (1953:19936) — 1:1 재현 */}
      <section className="flex flex-col gap-md">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Figma Examples (1953:19936) — Single & Attached Input Group
        </span>
        <div className="grid grid-cols-1 gap-xl lg:grid-cols-2">
          {/* 좌측 컬럼: 8종 인풋 예시 */}
          <div className="flex w-full max-w-[320px] flex-col gap-md">
            <Input placeholder="Placeholder" />
            <Input defaultValue="Hello world" />
            <Input defaultValue="I am typing" />
            <Input
              prefix="https://"
              defaultValue="example.com"
              rightIcon={<InfoIcon />}
            />
            <Input prefix="$" defaultValue="23" suffix="USD" />
            <Input
              leftIcon={<SearchIcon />}
              placeholder="Search..."
              suffix="12 results"
            />
            <Input leftIcon={<SearchIcon />} placeholder="Search..." />
            <Input leftIcon={<Mail />} placeholder="Enter your email" />
          </div>

          {/* 우측 컬럼: 연결형 Input Group 3종 (2212:14212) */}
          <div className="flex w-full max-w-[405px] flex-col gap-md">
            {/* Stepper: 32 + 64 + 32 = 128×32 */}
            <InputGroupAttached className="w-[128px]">
              <Button
                variant="outline"
                size="default"
                className="w-2xl rounded-l-radius rounded-r-none px-0"
                aria-label="감소"
                onClick={() => setCount((c) => c - 1)}
              >
                <MinusIcon className="size-md" />
              </Button>
              <Input
                position="middle"
                value={String(count)}
                onChange={(e) => {
                  const n = Number(e.target.value);
                  if (!Number.isNaN(n)) setCount(n);
                }}
                containerClassName="w-16"
                aria-label="수량"
              />
              <Button
                variant="outline"
                size="default"
                className="w-2xl rounded-l-none rounded-r-radius px-0"
                aria-label="증가"
                onClick={() => setCount((c) => c + 1)}
              >
                <PlusIcon className="size-md" />
              </Button>
            </InputGroupAttached>

            {/* Input Left + Subscribe Secondary Button (405×32) */}
            <InputGroupAttached>
              <Input position="left" placeholder="Email address" />
              <Button
                variant="secondary"
                size="default"
                className="rounded-l-none rounded-r-radius"
              >
                Subscribe
              </Button>
            </InputGroupAttached>

            {/* Search Secondary Button + Input Right (385×32) */}
            <InputGroupAttached className="max-w-[385px]">
              <Button
                variant="secondary"
                size="default"
                className="rounded-l-radius rounded-r-none"
              >
                Search
              </Button>
              <Input position="right" placeholder="Search..." />
            </InputGroupAttached>
          </div>
        </div>
      </section>

      {/* 2. Sizes 4종 (Figma 1953:18886) */}
      <section className="flex flex-col gap-sm border-t border-border pt-lg">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Sizes — Extra small (22px) · Small (28px) · Regular (32px) · Large (36px)
        </span>
        <div className="grid max-w-[680px] grid-cols-1 gap-sm sm:grid-cols-2">
          {(
            [
              ["xs", "Extra small (22px · r=8)"],
              ["sm", "Small (28px · r=8)"],
              ["regular", "Regular (32px · r=10)"],
              ["lg", "Large (36px · r=10)"],
            ] as const
          ).map(([sz, label]) => (
            <label key={sz} className="flex flex-col gap-2xs">
              <span className="text-xs text-muted-foreground">{label}</span>
              <Input
                inputSize={sz}
                prefix="Prepend"
                defaultValue="Value"
                suffix="Append"
              />
            </label>
          ))}
        </div>
      </section>

      {/* 3. States 7종 (Figma 1953:18886) */}
      <section className="flex flex-col gap-sm border-t border-border pt-lg">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          States — Empty · Placeholder · Value · Focus · Error · Error Focus · Disabled
        </span>
        <div className="grid max-w-[680px] grid-cols-1 gap-sm sm:grid-cols-2">
          <label className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Empty</span>
            <Input aria-label="Empty" />
          </label>
          <label className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Placeholder</span>
            <Input placeholder="Value" />
          </label>
          <label className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Value</span>
            <Input defaultValue="Value" />
          </label>
          <label className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Focus</span>
            <Input state="focus" defaultValue="Value" />
          </label>
          <label className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Error</span>
            <Input invalid defaultValue="Value" />
          </label>
          <label className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Error Focus</span>
            <Input state="error-focus" defaultValue="Value" />
          </label>
          <label className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Disabled</span>
            <Input disabled defaultValue="Value" />
          </label>
          <label className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">Clearable (확장)</span>
            <Input defaultValue="원터치 지우기 지원" clearable />
          </label>
        </div>
      </section>

      {/* 4. Positions 4종 */}
      <section className="flex flex-col gap-sm border-t border-border pt-lg">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Positions — Default · Left · Middle · Right
        </span>
        <div className="flex max-w-[480px] flex-col gap-sm">
          <Input position="default" placeholder="Position: Default" />
          <InputGroupAttached className="[&>*+*]:border-l">
            <Input position="left" placeholder="Left" />
            <Input position="middle" placeholder="Middle" />
            <Input position="right" placeholder="Right" />
          </InputGroupAttached>
        </div>
      </section>

      {/* 5. .Input Decoration (Figma 1953:19926) */}
      <section className="flex flex-col gap-sm border-t border-border pt-lg">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          .Input Decoration (1953:19926) — Icon / Icon muted × Default (20px) / Large (40px)
        </span>
        <div className="flex flex-wrap items-center gap-lg">
          {(["default", "large"] as const).map((sz) =>
            (["default", "muted"] as const).map((tone) => (
              <div key={`${sz}-${tone}`} className="flex flex-col items-center gap-2xs">
                <div className="flex items-center justify-center rounded-radius-md border border-dashed border-border p-xs">
                  <InputDecoration size={sz} tone={tone}>
                    <CircleDashed />
                  </InputDecoration>
                </div>
                <span className="text-xs text-muted-foreground">
                  {tone === "default" ? "Icon" : "Icon muted"} · {sz}
                </span>
              </div>
            ))
          )}
        </div>
      </section>

      {/* 6. Input Group 복합 애드온 */}
      <section className="flex flex-col gap-sm border-t border-border pt-lg">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Input Group Addons (확장)
        </span>
        <div className="grid max-w-[680px] grid-cols-1 gap-sm sm:grid-cols-2">
          {ADDITIONALS.map((a) => (
            <label key={a} className="flex flex-col gap-2xs">
              <span className="text-xs text-muted-foreground">{a}</span>
              {renderInputGroupVariant(a)}
            </label>
          ))}
        </div>
      </section>
    </div>
  );
}
