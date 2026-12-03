import * as React from "react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
  type OtpSize,
} from "../components/ui/input-otp";
import type { Story } from "../playground/types";

function InteractiveOtpDemo({
  size,
  showTitle,
  title,
  showBelowText,
  belowText,
  invalid,
  disabled,
  separatorVariant,
}: {
  size: OtpSize;
  showTitle: boolean;
  title: string;
  showBelowText: boolean;
  belowText: string;
  invalid: boolean;
  disabled: boolean;
  separatorVariant: "dash" | "dot";
}) {
  const [code, setCode] = React.useState("148");
  const [focused, setFocused] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  const chars = Array.from({ length: 6 }, (_, i) => code[i] ?? "");
  const activeIdx = focused ? Math.min(code.length, 5) : -1;

  return (
    <div
      className="relative cursor-text"
      onClick={() => !disabled && inputRef.current?.focus()}
    >
      <input
        ref={inputRef}
        type="text"
        inputMode="numeric"
        maxLength={6}
        disabled={disabled}
        value={code}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
        aria-label="6자리 인증번호 입력"
        className="sr-only"
      />
      <InputOTP
        size={size}
        showTitle={showTitle}
        title={title}
        showBelowText={showBelowText}
        belowText={belowText}
        invalid={invalid}
        disabled={disabled}
      >
        <InputOTPGroup>
          <InputOTPSlot position="left" char={chars[0]} placeholder="0" active={activeIdx === 0} />
          <InputOTPSlot position="middle" char={chars[1]} placeholder="0" active={activeIdx === 1} />
          <InputOTPSlot position="right" char={chars[2]} placeholder="0" active={activeIdx === 2} />
        </InputOTPGroup>
        <InputOTPSeparator variant={separatorVariant} />
        <InputOTPGroup>
          <InputOTPSlot position="left" char={chars[3]} placeholder="0" active={activeIdx === 3} />
          <InputOTPSlot position="middle" char={chars[4]} placeholder="0" active={activeIdx === 4} />
          <InputOTPSlot position="right" char={chars[5]} placeholder="0" active={activeIdx === 5} />
        </InputOTPGroup>
      </InputOTP>
    </div>
  );
}

export const inputOtpStory: Story = {
  name: "Input OTP",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1999-15927",
  controls: [
    {
      type: "select",
      name: "size",
      label: "Size (Figma)",
      options: ["xs", "sm", "default", "lg"],
      default: "default",
    },
    {
      type: "select",
      name: "separator",
      label: "Separator",
      options: ["dash", "dot"],
      default: "dot",
    },
    { type: "boolean", name: "showTitle", label: "showTitle", default: true },
    { type: "text", name: "title", label: "title", default: "Verification code" },
    { type: "boolean", name: "showBelowText", label: "showBelowText", default: true },
    {
      type: "text",
      name: "belowText",
      label: "belowText",
      default: "클릭해서 숫자를 직접 입력해 보세요.",
    },
    { type: "boolean", name: "invalid", label: "invalid (Error)", default: false },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
  ],
  code: (args) =>
    `<InputOTP size="${String(args.size)}"${args.invalid ? " invalid" : ""}${args.disabled ? " disabled" : ""}>\n` +
    `  <InputOTPGroup>\n` +
    `    <InputOTPSlot position="left" char="1" />\n` +
    `    <InputOTPSlot position="middle" char="4" />\n` +
    `    <InputOTPSlot position="right" char="8" />\n` +
    `  </InputOTPGroup>\n` +
    `  <InputOTPSeparator variant="${String(args.separator)}" />\n` +
    `  <InputOTPGroup>\n` +
    `    <InputOTPSlot position="left" char="2" />\n` +
    `    <InputOTPSlot position="middle" char="1" />\n` +
    `    <InputOTPSlot position="right" char="0" />\n` +
    `  </InputOTPGroup>\n` +
    `</InputOTP>`,
  render: (args) => (
    <InteractiveOtpDemo
      size={args.size as OtpSize}
      showTitle={Boolean(args.showTitle)}
      title={String(args.title)}
      showBelowText={Boolean(args.showBelowText)}
      belowText={String(args.belowText)}
      invalid={Boolean(args.invalid)}
      disabled={Boolean(args.disabled)}
      separatorVariant={args.separator as "dash" | "dot"}
    />
  ),
  gallery: <InputOtpExamples />,
};

function InputOtpExamples() {
  return (
    <div className="flex flex-col gap-2xl p-2">
      {/* 1. Figma Examples (1999:16205) */}
      <section className="flex flex-col gap-md">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Figma Examples (1999:16205) — 3-3 (Dot / Dash) & 6-Digit Sizes
        </span>
        <div className="flex flex-col items-start gap-md">
          {/* 1 4 8 · 2 1 0 */}
          <InputOTP size="default" showTitle={false} showBelowText={false}>
            <InputOTPGroup>
              <InputOTPSlot position="left" char="1" />
              <InputOTPSlot position="middle" char="4" />
              <InputOTPSlot position="right" char="8" />
            </InputOTPGroup>
            <InputOTPSeparator variant="dot" />
            <InputOTPGroup>
              <InputOTPSlot position="left" char="2" />
              <InputOTPSlot position="middle" char="1" />
              <InputOTPSlot position="right" char="0" />
            </InputOTPGroup>
          </InputOTP>

          {/* 1 4 8 — 2 1 0 */}
          <InputOTP size="default" showTitle={false} showBelowText={false}>
            <InputOTPGroup>
              <InputOTPSlot position="left" char="1" />
              <InputOTPSlot position="middle" char="4" />
              <InputOTPSlot position="right" char="8" />
            </InputOTPGroup>
            <InputOTPSeparator variant="dash" />
            <InputOTPGroup>
              <InputOTPSlot position="left" char="2" />
              <InputOTPSlot position="middle" char="1" />
              <InputOTPSlot position="right" char="0" />
            </InputOTPGroup>
          </InputOTP>

          {/* 6-digit Large / Default / Small / Extra small */}
          {(
            [
              ["lg", "Large (36px)"],
              ["default", "Default (32px)"],
              ["sm", "Small (28px)"],
              ["xs", "Extra small (22px)"],
            ] as const
          ).map(([sz, label]) => (
            <div key={sz} className="flex items-center gap-md">
              <InputOTP size={sz} showTitle={false} showBelowText={false}>
                <InputOTPGroup>
                  <InputOTPSlot position="left" char="1" />
                  <InputOTPSlot position="middle" char="4" />
                  <InputOTPSlot position="middle" char="8" />
                  <InputOTPSlot position="middle" char="2" />
                  <InputOTPSlot position="middle" char="1" />
                  <InputOTPSlot position="right" char="0" />
                </InputOTPGroup>
              </InputOTP>
              <span className="text-xs text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 2. States 7종 (Figma 1999:16048) */}
      <section className="flex flex-col gap-md border-t border-border pt-lg">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          States — Empty · Placeholder · Value · Focus · Error · Error Focus · Disabled
        </span>
        <div className="flex flex-wrap items-center gap-lg">
          <StateSample label="Empty">
            <InputOTPGroup>
              <InputOTPSlot position="left" />
              <InputOTPSlot position="middle" />
              <InputOTPSlot position="right" />
            </InputOTPGroup>
          </StateSample>
          <StateSample label="Placeholder">
            <InputOTPGroup>
              <InputOTPSlot position="left" placeholder="0" />
              <InputOTPSlot position="middle" placeholder="0" />
              <InputOTPSlot position="right" placeholder="0" />
            </InputOTPGroup>
          </StateSample>
          <StateSample label="Value">
            <InputOTPGroup>
              <InputOTPSlot position="left" char="0" />
              <InputOTPSlot position="middle" char="0" />
              <InputOTPSlot position="right" char="0" />
            </InputOTPGroup>
          </StateSample>
          <StateSample label="Focus">
            <InputOTPGroup>
              <InputOTPSlot position="left" char="0" />
              <InputOTPSlot position="middle" char="0" active />
              <InputOTPSlot position="right" char="0" />
            </InputOTPGroup>
          </StateSample>
          <StateSample label="Error">
            <InputOTPGroup>
              <InputOTPSlot position="left" char="0" hasError />
              <InputOTPSlot position="middle" char="0" hasError />
              <InputOTPSlot position="right" char="0" hasError />
            </InputOTPGroup>
          </StateSample>
          <StateSample label="Error Focus">
            <InputOTPGroup>
              <InputOTPSlot position="left" char="0" hasError />
              <InputOTPSlot position="middle" char="0" hasError active />
              <InputOTPSlot position="right" char="0" hasError />
            </InputOTPGroup>
          </StateSample>
          <StateSample label="Disabled">
            <InputOTP disabled showTitle={false} showBelowText={false}>
              <InputOTPGroup>
                <InputOTPSlot position="left" char="0" />
                <InputOTPSlot position="middle" char="0" />
                <InputOTPSlot position="right" char="0" />
              </InputOTPGroup>
            </InputOTP>
          </StateSample>
        </div>
      </section>
    </div>
  );
}

function StateSample({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-start gap-2xs">
      <span className="text-xs text-muted-foreground">{label}</span>
      {children}
    </div>
  );
}
