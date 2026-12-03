import * as React from "react";
import { Checkbox, RichCheckbox } from "../components/ui/checkbox";
import type {
  CheckboxLabelWeight,
  CheckboxLayout,
} from "../components/ui/checkbox";
import { CheckboxGroup, CheckboxGroupItem } from "../components/ui/checkbox-group";
import { Kbd } from "../components/ui/kbd";
import type { Story } from "../playground/types";

export const checkboxStory: Story = {
  name: "Checkbox & Checkbox Group",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-9009",
  controls: [
    { type: "boolean", name: "checked", label: "checked", default: true },
    { type: "boolean", name: "indeterminate", label: "indeterminate", default: false },
    { type: "boolean", name: "invalid", label: "invalid (error)", default: false },
    { type: "boolean", name: "focused", label: "focused (preview)", default: false },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
    { type: "select", name: "labelWeight", label: "labelWeight", options: ["medium", "normal"], default: "medium" },
    { type: "select", name: "layout", label: "layout", options: ["inline", "block"], default: "inline" },
    { type: "boolean", name: "mobile", label: "mobile (18px)", default: false },
    { type: "text", name: "label", label: "label", default: "Accept terms and conditions" },
    { type: "text", name: "description", label: "description", default: "" },
  ],
  code: (args) => {
    const props = [
      args.checked ? "checked" : "checked={false}",
      args.indeterminate ? "indeterminate" : "",
      args.invalid ? "invalid" : "",
      args.focused ? "focused" : "",
      args.disabled ? "disabled" : "",
      args.labelWeight === "normal" ? `labelWeight="normal"` : "",
      args.layout === "block" ? `layout="block"` : "",
      args.mobile ? "mobile" : "",
      args.label ? `label="${String(args.label)}"` : "",
      args.description ? `description="${String(args.description)}"` : "",
    ]
      .filter(Boolean)
      .join("\n  ");

    return `import { Checkbox } from "pv-ui-kit";\n\n<Checkbox\n  ${props}\n/>`;
  },
  render: (args, setArg) => (
    <div className="w-[320px] p-md">
      <Checkbox
        checked={Boolean(args.checked)}
        indeterminate={Boolean(args.indeterminate)}
        invalid={Boolean(args.invalid)}
        focused={Boolean(args.focused)}
        disabled={Boolean(args.disabled)}
        labelWeight={args.labelWeight as CheckboxLabelWeight}
        layout={args.layout as CheckboxLayout}
        mobile={Boolean(args.mobile)}
        label={String(args.label) || undefined}
        description={String(args.description) || undefined}
        onCheckedChange={(v) => setArg("checked", v)}
      />
    </div>
  ),
  gallery: <CheckboxGallery />,
};

function NestedTreeDemo() {
  const CHILDREN = ["one", "two", "three"];
  const [value, setValue] = React.useState<string[]>(["one", "two"]);
  const selected = CHILDREN.filter((c) => value.includes(c));
  const allChecked = selected.length === CHILDREN.length;
  const someChecked = selected.length > 0 && !allChecked;

  const toggleAll = (next: boolean) => {
    setValue(next ? [...CHILDREN] : []);
  };

  return (
    <CheckboxGroup value={value} onValueChange={setValue}>
      <CheckboxGroupItem
        value="parent"
        title="전체 동의"
        checked={allChecked}
        indeterminate={someChecked}
        onCheckedChange={toggleAll}
      />
      {CHILDREN.map((c) => (
        <CheckboxGroupItem key={c} value={c} title={`하위 동의 항목 ${c}`} depth={1} />
      ))}
    </CheckboxGroup>
  );
}

function CheckboxGallery() {
  const [richA, setRichA] = React.useState(false);
  const [richB, setRichB] = React.useState(true);
  const [richC, setRichC] = React.useState(true);

  return (
    <div className="flex max-w-[760px] flex-col gap-2xl p-xs">
      {/* 1. Figma Checkbox ComponentSet (1953:26531) — 3 × 4 Matrix */}
      <section className="flex flex-col gap-sm">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Checkbox — 3×4 State Matrix (1953:26531)
        </h3>
        <div className="overflow-x-auto rounded-radius border border-border bg-card p-md">
          <div className="grid min-w-[440px] grid-cols-[120px_repeat(4,1fr)] items-center gap-y-md text-xs text-muted-foreground">
            <span />
            <span className="text-center font-medium">Default</span>
            <span className="text-center font-medium">Focus</span>
            <span className="text-center font-medium">Error Focus</span>
            <span className="text-center font-medium">Disabled</span>

            <span>Checked?: False</span>
            <div className="flex justify-center"><Checkbox checked={false} onCheckedChange={() => {}} /></div>
            <div className="flex justify-center"><Checkbox checked={false} focused onCheckedChange={() => {}} /></div>
            <div className="flex justify-center"><Checkbox checked={false} invalid focused onCheckedChange={() => {}} /></div>
            <div className="flex justify-center"><Checkbox checked={false} disabled onCheckedChange={() => {}} /></div>

            <span>Checked?: True</span>
            <div className="flex justify-center"><Checkbox checked onCheckedChange={() => {}} /></div>
            <div className="flex justify-center"><Checkbox checked focused onCheckedChange={() => {}} /></div>
            <div className="flex justify-center"><Checkbox checked invalid focused onCheckedChange={() => {}} /></div>
            <div className="flex justify-center"><Checkbox checked disabled onCheckedChange={() => {}} /></div>

            <span>Indeterminate</span>
            <div className="flex justify-center"><Checkbox indeterminate onCheckedChange={() => {}} /></div>
            <div className="flex justify-center"><Checkbox indeterminate focused onCheckedChange={() => {}} /></div>
            <div className="flex justify-center text-muted-foreground/40">—</div>
            <div className="flex justify-center"><Checkbox indeterminate disabled onCheckedChange={() => {}} /></div>
          </div>
        </div>
      </section>

      {/* 2. Figma Checkbox Group ComponentSet (1953:26617) */}
      <section className="flex flex-col gap-sm">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Checkbox Group — Layout × Weight × Disabled (1953:26617)
        </h3>
        <div className="grid grid-cols-1 gap-md rounded-radius border border-border bg-card p-md sm:grid-cols-2">
          <div className="flex flex-col gap-xs">
            <span className="text-xs font-medium text-muted-foreground">
              Inline · Weight: Medium
            </span>
            <CheckboxGroup layout="inline" weight="medium" defaultValue={["b"]}>
              <CheckboxGroupItem value="a" title="Label" />
              <CheckboxGroupItem value="b" title="Label" />
              <CheckboxGroupItem value="c" title="Disabled" disabled />
            </CheckboxGroup>
          </div>
          <div className="flex flex-col gap-xs">
            <span className="text-xs font-medium text-muted-foreground">
              Inline · Weight: Normal
            </span>
            <CheckboxGroup layout="inline" weight="normal" defaultValue={["b"]}>
              <CheckboxGroupItem value="a" title="Label" />
              <CheckboxGroupItem value="b" title="Label" />
              <CheckboxGroupItem value="c" title="Disabled" disabled />
            </CheckboxGroup>
          </div>
          <div className="flex flex-col gap-xs">
            <span className="text-xs font-medium text-muted-foreground">
              Block · Weight: Medium
            </span>
            <CheckboxGroup layout="block" weight="medium" defaultValue={["b"]}>
              <CheckboxGroupItem value="a" title="Label" />
              <CheckboxGroupItem value="b" title="Label" />
              <CheckboxGroupItem value="c" title="Disabled" disabled />
            </CheckboxGroup>
          </div>
          <div className="flex flex-col gap-xs">
            <span className="text-xs font-medium text-muted-foreground">
              Block · Weight: Normal
            </span>
            <CheckboxGroup layout="block" weight="normal" defaultValue={["b"]}>
              <CheckboxGroupItem value="a" title="Label" />
              <CheckboxGroupItem value="b" title="Label" />
              <CheckboxGroupItem value="c" title="Disabled" disabled />
            </CheckboxGroup>
          </div>
        </div>
      </section>

      {/* 3. Figma Rich Checkbox Container (2255:18595) */}
      <section className="flex flex-col gap-sm">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Rich Checkbox Container — Checked × Flipped × Error × Line 2 &amp; Slot (2255:18595)
        </h3>
        <div className="grid grid-cols-1 gap-sm sm:grid-cols-2">
          <RichCheckbox
            checked={richA}
            onCheckedChange={setRichA}
            label="Label (Default)"
          />
          <RichCheckbox
            checked={false}
            invalid
            label="Label (Error)"
            onCheckedChange={() => {}}
          />
          <RichCheckbox
            checked={false}
            hovered
            label="Label (Hover)"
            onCheckedChange={() => {}}
          />
          <RichCheckbox
            checked={false}
            flipped
            label="Label (Flipped)"
            onCheckedChange={() => {}}
          />
          <RichCheckbox
            checked={richB}
            onCheckedChange={setRichB}
            label="Label (Checked)"
            description="Line 2 description text"
          />
          <RichCheckbox
            checked
            invalid
            label="Label (Checked + Error)"
            description="Validation error message"
            onCheckedChange={() => {}}
          />
          <RichCheckbox
            checked={richC}
            onCheckedChange={setRichC}
            flipped
            label="Label (Checked + Flipped)"
            description="Line 2 description text"
          />
          <RichCheckbox
            checked
            label="Label (Show Slot + Shortcut)"
            description="Line 2 description text"
            shortcut={<Kbd>K</Kbd>}
            onCheckedChange={() => {}}
          >
            <div className="rounded-radius-sm border border-dashed border-border px-xs py-2xs text-xs text-muted-foreground">
              Editable slot content
            </div>
          </RichCheckbox>
        </div>
      </section>

      {/* 4. Nested Tree & Description Group */}
      <section className="grid grid-cols-1 gap-md sm:grid-cols-2">
        <div className="flex flex-col gap-xs">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Nested Tree (Indeterminate)
          </span>
          <div className="rounded-radius border border-border bg-card p-md">
            <NestedTreeDemo />
          </div>
        </div>
        <div className="flex flex-col gap-xs">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Checkbox Group with Description
          </span>
          <div className="rounded-radius border border-border bg-card p-md">
            <CheckboxGroup defaultValue={["email"]}>
              <CheckboxGroupItem
                value="email"
                title="이메일 수신 동의"
                description="이벤트 및 주요 프로모션 소식을 이메일로 받아봅니다."
              />
              <CheckboxGroupItem
                value="sms"
                title="SMS 알림 수신 동의"
                description="긴급 공지 및 보안 인증 번호를 메시지로 수신합니다."
              />
            </CheckboxGroup>
          </div>
        </div>
      </section>
    </div>
  );
}
