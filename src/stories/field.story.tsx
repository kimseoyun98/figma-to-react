import { Checkbox } from "../components/ui/checkbox";
import { Field, type FieldOrientation } from "../components/ui/field";
import { Input } from "../components/ui/input";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { Select } from "../components/ui/select";
import { Slider } from "../components/ui/slider";
import { Textarea } from "../components/ui/textarea";
import type { Story } from "../playground/types";

const SELECT_OPTIONS = [
  { value: "option-1", label: "Option 1" },
  { value: "option-2", label: "Option 2" },
  { value: "option-3", label: "Option 3" },
];

export const fieldStory: Story = {
  name: "Field",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-20683",
  controls: [
    {
      type: "select",
      name: "orientation",
      label: "orientation",
      options: ["vertical", "horizontal"],
      default: "vertical",
    },
    {
      type: "select",
      name: "controlType",
      label: "control type",
      options: ["input", "select", "radio", "textarea", "checkbox", "slider"],
      default: "input",
    },
    { type: "text", name: "label", label: "label", default: "Label" },
    { type: "boolean", name: "required", label: "required (*)", default: false },
    { type: "boolean", name: "showDescription", label: "showDescription", default: true },
    { type: "text", name: "description", label: "description", default: "Form message here" },
    { type: "boolean", name: "showError", label: "showError", default: false },
    { type: "text", name: "error", label: "error", default: "Error message here" },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
  ],
  code: (args) => {
    const orientProp = args.orientation === "horizontal" ? ' orientation="horizontal"' : "";
    const reqProp = args.required ? " required" : "";
    const descProp = args.showDescription ? ` description="${args.description}"` : "";
    const errProp = args.showError ? ` error="${args.error}"` : "";
    const ctrl =
      args.controlType === "select"
        ? `  <Select placeholder="Select an item" options={options}${args.showError ? " invalid" : ""} />`
        : args.controlType === "radio"
          ? `  <RadioGroup defaultValue="option-1">\n    <RadioGroupItem value="option-1" title="Option 1" />\n    <RadioGroupItem value="option-2" title="Option 2" />\n  </RadioGroup>`
          : args.controlType === "textarea"
            ? `  <Textarea placeholder="Type your message here."${args.showError ? " error" : ""} />`
            : args.controlType === "checkbox"
              ? `  <div className="flex flex-col gap-2xs">\n    <Checkbox label="Option 1" defaultChecked />\n    <Checkbox label="Option 2" />\n  </div>`
              : args.controlType === "slider"
                ? `  <Slider showLabelRow={false} defaultValue={50} />`
                : `  <Input id="field-preview" defaultValue="Value"${args.showError ? " invalid" : ""} />`;
    return `<Field label="${args.label}"${orientProp}${reqProp}${descProp}${errProp} htmlFor="field-preview">
${ctrl}
</Field>`;
  },
  render: (args) => {
    const orientation = args.orientation as FieldOrientation;
    const controlType = String(args.controlType);
    const isError = Boolean(args.showError);
    const isDisabled = Boolean(args.disabled);

    return (
      <div className={orientation === "horizontal" ? "w-[420px]" : "w-[320px]"}>
        <Field
          label={String(args.label)}
          required={Boolean(args.required)}
          orientation={orientation}
          horizontalAlign={controlType === "slider" ? "center" : "start"}
          htmlFor="field-preview"
          description={args.showDescription ? String(args.description) : undefined}
          error={isError ? String(args.error) : undefined}
        >
          {controlType === "select" ? (
            <Select
              inputSize="small"
              placeholder="Select an item"
              options={SELECT_OPTIONS}
              invalid={isError}
              disabled={isDisabled}
            />
          ) : controlType === "radio" ? (
            <RadioGroup defaultValue="option-1" disabled={isDisabled} className="gap-2xs">
              <RadioGroupItem value="option-1" title="Option 1" />
              <RadioGroupItem value="option-2" title="Option 2" />
            </RadioGroup>
          ) : controlType === "textarea" ? (
            <Textarea
              id="field-preview"
              placeholder="Type your message here."
              defaultValue={isError ? "Value" : ""}
              error={isError}
              disabled={isDisabled}
            />
          ) : controlType === "checkbox" ? (
            <div className="flex flex-col gap-2xs">
              <Checkbox label="Option 1" defaultChecked disabled={isDisabled} />
              <Checkbox label="Option 2" disabled={isDisabled} />
              <Checkbox label="Option 3" disabled={isDisabled} />
            </div>
          ) : controlType === "slider" ? (
            <Slider showLabelRow={false} defaultValue={50} disabled={isDisabled} />
          ) : (
            <Input
              id="field-preview"
              defaultValue="Value"
              invalid={isError}
              disabled={isDisabled}
            />
          )}
        </Field>
      </div>
    );
  },
  gallery: <FieldGallery />,
};

function FieldGallery() {
  return (
    <div className="flex flex-col gap-2xl">
      {/* 1. Vertical Field (1953:20683) — 6 Types × Default / Error */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-medium text-muted-foreground">
          Vertical Field (6 Types × State: Default / Error)
        </span>
        <div className="grid grid-cols-1 gap-xl md:grid-cols-2">
          {/* Text Value */}
          <Field label="Label" htmlFor="vf-text-default">
            <Input id="vf-text-default" defaultValue="Value" />
          </Field>
          <Field
            label="Label"
            htmlFor="vf-text-error"
            error="Error message here"
          >
            <Input id="vf-text-error" defaultValue="Value" invalid />
          </Field>

          {/* Select */}
          <Field label="Label">
            <Select
              inputSize="small"
              placeholder="Select an item"
              options={SELECT_OPTIONS}
            />
          </Field>
          <Field label="Label" error="Error message here">
            <Select
              inputSize="small"
              placeholder="Select an item"
              options={SELECT_OPTIONS}
              invalid
            />
          </Field>

          {/* Radio */}
          <Field label="Label">
            <RadioGroup defaultValue="option-1" className="gap-2xs">
              <RadioGroupItem value="option-1" title="Option 1" />
              <RadioGroupItem value="option-2" title="Option 2" />
            </RadioGroup>
          </Field>
          <Field label="Label" error="Error message here">
            <RadioGroup defaultValue="option-1" className="gap-2xs">
              <RadioGroupItem value="option-1" title="Option 1" />
              <RadioGroupItem value="option-2" title="Option 2" />
            </RadioGroup>
          </Field>

          {/* Textarea */}
          <Field label="Label" htmlFor="vf-ta-default">
            <Textarea id="vf-ta-default" placeholder="Type your message here." />
          </Field>
          <Field label="Label" htmlFor="vf-ta-error" error="Error message here">
            <Textarea id="vf-ta-error" defaultValue="Value" error />
          </Field>

          {/* Checkbox */}
          <Field label="Label">
            <div className="flex flex-col gap-2xs">
              <Checkbox label="Option 1" defaultChecked />
              <Checkbox label="Option 2" />
              <Checkbox label="Option 3" />
            </div>
          </Field>
          <Field label="Label" error="Error message here">
            <div className="flex flex-col gap-2xs">
              <Checkbox label="Option 1" defaultChecked />
              <Checkbox label="Option 2" />
              <Checkbox label="Option 3" />
            </div>
          </Field>

          {/* Slider */}
          <Field label="Label">
            <Slider showLabelRow={false} defaultValue={50} />
          </Field>
          <Field label="Label" error="Error message here">
            <Slider showLabelRow={false} defaultValue={50} />
          </Field>
        </div>
      </div>

      {/* 2. Horizontal Field (1953:20777) — 6 Types × Default / Error */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-medium text-muted-foreground">
          Horizontal Field (120px Label Column + 4px Gap × State: Default / Error)
        </span>
        <div className="grid grid-cols-1 gap-xl md:grid-cols-2">
          {/* Text Value */}
          <Field label="Label" orientation="horizontal" htmlFor="hf-text-default">
            <Input id="hf-text-default" defaultValue="Value" />
          </Field>
          <Field
            label="Label"
            orientation="horizontal"
            htmlFor="hf-text-error"
            error="Error message here"
          >
            <Input id="hf-text-error" defaultValue="Value" invalid />
          </Field>

          {/* Select */}
          <Field label="Label" orientation="horizontal">
            <Select
              inputSize="small"
              placeholder="Select an item"
              options={SELECT_OPTIONS}
            />
          </Field>
          <Field label="Label" orientation="horizontal" error="Error message here">
            <Select
              inputSize="small"
              placeholder="Select an item"
              options={SELECT_OPTIONS}
              invalid
            />
          </Field>

          {/* Radio */}
          <Field label="Label" orientation="horizontal">
            <RadioGroup defaultValue="option-1" className="gap-2xs">
              <RadioGroupItem value="option-1" title="Option 1" />
              <RadioGroupItem value="option-2" title="Option 2" />
            </RadioGroup>
          </Field>
          <Field label="Label" orientation="horizontal" error="Error message here">
            <RadioGroup defaultValue="option-1" className="gap-2xs">
              <RadioGroupItem value="option-1" title="Option 1" />
              <RadioGroupItem value="option-2" title="Option 2" />
            </RadioGroup>
          </Field>

          {/* Textarea */}
          <Field label="Label" orientation="horizontal" htmlFor="hf-ta-default">
            <Textarea id="hf-ta-default" placeholder="Type your message here." />
          </Field>
          <Field
            label="Label"
            orientation="horizontal"
            htmlFor="hf-ta-error"
            error="Error message here"
          >
            <Textarea id="hf-ta-error" defaultValue="Value" error />
          </Field>

          {/* Checkbox */}
          <Field label="Label" orientation="horizontal">
            <div className="flex flex-col gap-2xs">
              <Checkbox label="Option 1" />
              <Checkbox label="Option 2" />
              <Checkbox label="Option 3" />
            </div>
          </Field>
          <Field label="Label" orientation="horizontal" error="Error message here">
            <div className="flex flex-col gap-2xs">
              <Checkbox label="Option 1" />
              <Checkbox label="Option 2" />
              <Checkbox label="Option 3" />
            </div>
          </Field>

          {/* Slider */}
          <Field label="Label" orientation="horizontal" horizontalAlign="center">
            <Slider showLabelRow={false} defaultValue={50} />
          </Field>
          <Field
            label="Label"
            orientation="horizontal"
            horizontalAlign="center"
            error="Error message here"
          >
            <Slider showLabelRow={false} defaultValue={50} />
          </Field>
        </div>
      </div>

      {/* 3. Figma Examples (2303:17433) — Description + Error Simultaneous */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-medium text-muted-foreground">
          Figma Examples (Description + Error Simultaneous Stack)
        </span>
        <div className="grid grid-cols-1 gap-xl md:grid-cols-2">
          <div className="flex max-w-[420px] flex-col gap-xl">
            <Field label="Label" htmlFor="ex-v1">
              <Input id="ex-v1" defaultValue="Value" />
            </Field>
            <Field label="Label" htmlFor="ex-v2" description="Form message here">
              <Input id="ex-v2" defaultValue="Value" />
            </Field>
            <Field
              label="Label"
              htmlFor="ex-v3"
              description="Form message here"
              error="Error message here"
            >
              <Input id="ex-v3" defaultValue="Value" invalid />
            </Field>
          </div>

          <div className="flex max-w-[420px] flex-col gap-xl">
            <Field label="Label" orientation="horizontal" htmlFor="ex-h1">
              <Input id="ex-h1" defaultValue="Value" />
            </Field>
            <Field
              label="Label"
              orientation="horizontal"
              htmlFor="ex-h2"
              description="Form message here"
            >
              <Input id="ex-h2" defaultValue="Value" />
            </Field>
            <Field
              label="Label"
              orientation="horizontal"
              htmlFor="ex-h3"
              description="Form message here"
              error="Error message here"
            >
              <Input id="ex-h3" defaultValue="Value" invalid />
            </Field>
          </div>
        </div>
      </div>
    </div>
  );
}
