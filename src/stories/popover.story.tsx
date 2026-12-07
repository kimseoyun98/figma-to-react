import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverDescription,
} from "../components/ui/popover";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import type { Story } from "../playground/types";

const DIMENSION_ROWS = [
  { id: "width", label: "Label", defaultValue: "100%" },
  { id: "max-width", label: "Label", defaultValue: "300px" },
  { id: "height", label: "Label", defaultValue: "25px" },
  { id: "max-height", label: "Label", defaultValue: "None" },
] as const;

function DimensionsForm({ prefix }: { prefix: string }) {
  return (
    <div className="flex flex-col gap-xs">
      {DIMENSION_ROWS.map((row) => (
        <div key={row.id} className="grid grid-cols-[1fr_132px] items-center gap-2xs">
          <Label htmlFor={`${prefix}-${row.id}`}>{row.label}</Label>
          <Input
            id={`${prefix}-${row.id}`}
            defaultValue={row.defaultValue}
          />
        </div>
      ))}
    </div>
  );
}

export const popoverStory: Story = {
  name: "Popover",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-9024",
  controls: [
    { type: "text", name: "title", label: "title", default: "Label" },
    {
      type: "text",
      name: "description",
      label: "description",
      default: "Set the dimensions of the layer.",
    },
    {
      type: "select",
      name: "align",
      label: "align",
      options: ["start", "center", "end"],
      default: "start",
    },
    { type: "boolean", name: "open", label: "open", default: true },
  ],
  code: (args) => {
    const alignProp = args.align !== "start" ? ` align="${String(args.align)}"` : "";
    return `import {
  Button,
  Input,
  Label,
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverDescription,
} from "pv-ui-kit";

export function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="secondary" size="sm">Open popover</Button>
      </PopoverTrigger>
      <PopoverContent${alignProp}>
        <PopoverHeader>
          <PopoverTitle>${String(args.title)}</PopoverTitle>
          <PopoverDescription>${String(args.description)}</PopoverDescription>
        </PopoverHeader>
        <div className="grid grid-cols-[1fr_132px] items-center gap-2xs">
          <Label htmlFor="width">Width</Label>
          <Input id="width" defaultValue="100%" />
        </div>
      </PopoverContent>
    </Popover>
  );
}`;
  },
  render: (args, setArg) => (
    <div className="flex min-h-[340px] items-start justify-center pt-xs">
      <Popover open={Boolean(args.open)} onOpenChange={(o) => setArg("open", o)}>
        <PopoverTrigger asChild>
          <Button variant="secondary" size="sm">
            Label
          </Button>
        </PopoverTrigger>
        <PopoverContent align={args.align as "start" | "center" | "end"}>
          <PopoverHeader>
            <PopoverTitle>{String(args.title)}</PopoverTitle>
            <PopoverDescription>{String(args.description)}</PopoverDescription>
          </PopoverHeader>
          <DimensionsForm prefix="play" />
        </PopoverContent>
      </Popover>
    </div>
  ),
  gallery: <PopoverGallery />,
};

/** Figma 3 alignments (1953:17326 Start / 1953:17339 Center / 1953:17352 End) */
function PopoverGallery() {
  const alignments = [
    { align: "start", label: "Popover - Start", wrapperClass: "items-start" },
    { align: "center", label: "Popover - Center", wrapperClass: "items-center" },
    { align: "end", label: "Popover - End", wrapperClass: "items-end" },
  ] as const;

  return (
    <div className="flex flex-wrap gap-2xl">
      {alignments.map((item) => (
        <div key={item.align} className="flex w-[280px] flex-col gap-xs">
          <span className="text-xs font-medium text-muted-foreground">{item.label}</span>
          <Popover defaultOpen className={item.wrapperClass === "items-start" ? "flex flex-col items-start" : item.wrapperClass === "items-center" ? "flex flex-col items-center" : "flex flex-col items-end"}>
            <PopoverTrigger asChild>
              <Button variant="secondary" size="sm">
                Label
              </Button>
            </PopoverTrigger>
            <PopoverContent inline align={item.align}>
              <PopoverHeader>
                <PopoverTitle>Label</PopoverTitle>
                <PopoverDescription>Set the dimensions of the layer.</PopoverDescription>
              </PopoverHeader>
              <DimensionsForm prefix={item.align} />
            </PopoverContent>
          </Popover>
        </div>
      ))}
    </div>
  );
}
