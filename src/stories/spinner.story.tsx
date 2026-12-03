import { Spinner } from "../components/ui/spinner";
import type { SpinnerProps } from "../components/ui/spinner";
import type { Story } from "../playground/types";

const SIZES: NonNullable<SpinnerProps["size"]>[] = ["sm", "default", "lg"];

export const spinnerStory: Story = {
  name: "Spinner",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-14612",
  controls: [
    {
      type: "select",
      name: "size",
      label: "size",
      options: SIZES,
      default: "default",
    },
    { type: "boolean", name: "mirrored", label: "mirrored (Type=Mirrored)", default: false },
    { type: "boolean", name: "animate", label: "animate (spin)", default: true },
  ],
  render: (args) => (
    <div className="flex h-20 items-center justify-center">
      <Spinner
        size={args.size as SpinnerProps["size"]}
        mirrored={Boolean(args.mirrored)}
        animate={Boolean(args.animate)}
        className="text-foreground"
      />
    </div>
  ),
  gallery: (
    <div className="flex flex-col gap-xl">
      {/* 1. Figma 2×2 매트릭스 (Type: Default / Mirrored × Size: Default 16px / Small 12px) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold text-muted-foreground">
          Spinner Matrix (Default / Mirrored × Default 16px / Small 12px)
        </span>
        <div className="grid max-w-[340px] grid-cols-3 items-center gap-md text-xs text-muted-foreground">
          <span />
          <span className="text-center">Default (16px)</span>
          <span className="text-center">Small (12px)</span>

          <span>Default</span>
          <div className="flex justify-center text-foreground">
            <Spinner size="default" />
          </div>
          <div className="flex justify-center text-foreground">
            <Spinner size="sm" />
          </div>

          <span>Mirrored</span>
          <div className="flex justify-center text-foreground">
            <Spinner size="default" mirrored />
          </div>
          <div className="flex justify-center text-foreground">
            <Spinner size="sm" mirrored />
          </div>
        </div>
      </div>

      {/* 2. Figma Example: Processing payment... $100 */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold text-muted-foreground">
          Example (Processing Payment Bar)
        </span>
        <div className="flex w-[320px] items-center gap-sm rounded-radius-xl bg-muted px-md py-sm">
          <Spinner size="default" className="text-foreground" />
          <span className="flex-1 text-sm font-medium leading-5 text-foreground">
            Processing payment...
          </span>
          <span className="text-sm font-normal leading-5 text-muted-foreground">
            $100
          </span>
        </div>
      </div>

      {/* 3. 시맨틱 컬러 적용 */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold text-muted-foreground">
          Semantic Colors & Large (24px)
        </span>
        <div className="flex items-center gap-lg">
          <Spinner className="text-primary" />
          <Spinner className="text-muted-foreground" />
          <Spinner className="text-success" />
          <Spinner className="text-destructive" />
          <Spinner size="lg" className="text-primary" />
        </div>
      </div>
    </div>
  ),
};
