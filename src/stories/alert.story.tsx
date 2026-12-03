import { Alert } from "../components/ui/alert";
import type { AlertProps } from "../components/ui/alert";
import { Button } from "../components/ui/button";
import { CheckIcon, InfoIcon, AlertCircleIcon } from "../components/ui/icons";
import type { Story } from "../playground/types";

const TYPES: NonNullable<AlertProps["type"]>[] = ["neutral", "error"];

export const alertStory: Story = {
  name: "Alert",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-32858",
  controls: [
    { type: "select", name: "type", label: "Type", options: TYPES, default: "neutral" },
    { type: "boolean", name: "showTitle", label: "Show Title", default: true },
    { type: "text", name: "title", label: "Title", default: "Title" },
    { type: "boolean", name: "showDescription", label: "Show Description", default: false },
    {
      type: "text",
      name: "description",
      label: "Description",
      default: "This is an alert with icon, title and description.",
    },
    { type: "boolean", name: "showButton", label: "Show Button", default: false },
    { type: "boolean", name: "showIcon", label: "Show Icon", default: true },
  ],
  render: (args) => (
    <div className="w-[400px]">
      <Alert
        type={args.type as AlertProps["type"]}
        title={args.showTitle ? String(args.title) : undefined}
        description={args.showDescription ? String(args.description) : undefined}
        icon={args.showIcon ? undefined : false}
        action={
          args.showButton ? (
            <Button size="xs" variant="outline">
              Label
            </Button>
          ) : undefined
        }
      />
    </div>
  ),
  code: (args) => {
    const imports = args.showButton ? ["Alert", "Button"] : ["Alert"];
    const props = [
      `type="${String(args.type)}"`,
      args.showTitle ? `title=${JSON.stringify(String(args.title))}` : "",
      args.showDescription ? `description=${JSON.stringify(String(args.description))}` : "",
      !args.showIcon ? `icon={false}` : "",
      args.showButton
        ? `action={\n        <Button size="xs" variant="outline">\n          Label\n        </Button>\n      }`
        : "",
    ].filter(Boolean);
    return `import { ${imports.join(", ")} } from "pv-ui-kit";

export function AlertDemo() {
  return (
    <Alert
      ${props.join("\n      ")}
    />
  );
}`;
  },
  gallery: (
    <div className="flex flex-col gap-2xl">
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Component Variants — Type (Neutral / Error) × Combinations
        </span>
        <div className="flex max-w-[400px] flex-col gap-sm">
          <Alert type="neutral" title="Title" />
          <Alert type="error" title="Title" />
          <Alert type="neutral" title="Title" description="Description" />
          <Alert type="error" title="Title" description="Description" />
          <Alert
            type="neutral"
            title="Title"
            action={
              <Button size="xs" variant="outline">
                Label
              </Button>
            }
          />
          <Alert
            type="error"
            title="Title"
            action={
              <Button size="xs" variant="outline">
                Label
              </Button>
            }
          />
          <Alert
            type="neutral"
            title="Title"
            description="Title + Description + Button combination."
            action={
              <Button size="xs" variant="outline">
                Label
              </Button>
            }
          />
          <Alert type="neutral" icon={false} title="No icon alert" description="Icon hidden via icon={false}." />
        </div>
      </div>

      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Figma Examples (Node 1953:32877)
        </span>
        <div className="flex max-w-[400px] flex-col gap-xl">
          <Alert
            type="neutral"
            icon={<CheckIcon className="size-4" />}
            title="Payment successful"
          />
          <Alert
            type="neutral"
            icon={<InfoIcon className="size-4" />}
            description={
              <>
                This one has an icon and a description only. No title. But it{" "}
                <a href="#link-1" onClick={(e) => e.preventDefault()}>
                  has a link
                </a>{" "}
                and{" "}
                <a href="#link-2" onClick={(e) => e.preventDefault()}>
                  a second link
                </a>
                .
              </>
            }
          />
          <Alert
            type="error"
            icon={<AlertCircleIcon className="size-4" />}
            title="Please check the marked fields"
            description="There was a problem, please check the indicated fields."
          />
          <Alert
            type="error"
            icon={<AlertCircleIcon className="size-4" />}
            title="Error! API call failed"
          />
          <Alert
            type="neutral"
            icon={<CheckIcon className="size-4" />}
            title="Item added succesfully"
            action={
              <Button size="xs" variant="outline">
                Label
              </Button>
            }
          />
          <Alert
            type="neutral"
            icon={<CheckIcon className="size-4" />}
            title="Item added succesfully"
            description="This is an alert with icon, title and description."
          />
        </div>
      </div>
    </div>
  ),
};
