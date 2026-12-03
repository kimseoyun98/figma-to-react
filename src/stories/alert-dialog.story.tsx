import {
  AlertDialog,
  AlertDialogPanel,
  type AlertDialogFooterOrientation,
  type AlertDialogSize,
  type AlertDialogVariant,
} from "../components/ui/alert-dialog";
import { Button } from "../components/ui/button";
import { FileTextIcon, TrashIcon } from "../components/ui/icons";
import type { Story } from "../playground/types";

const SIZES: AlertDialogSize[] = ["regular", "small"];
const VARIANTS: AlertDialogVariant[] = ["regular", "destructive"];
const ORIENTATIONS: AlertDialogFooterOrientation[] = ["horizontal", "vertical"];

export const alertDialogStory: Story = {
  name: "Alert Dialog",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-32398",
  controls: [
    { type: "select", name: "size", label: "Size", options: SIZES, default: "regular" },
    { type: "select", name: "variant", label: "Variant", options: VARIANTS, default: "regular" },
    { type: "boolean", name: "showIcon", label: "Show decorative icon", default: false },
    {
      type: "select",
      name: "footerOrientation",
      label: "Footer Orientation",
      options: ORIENTATIONS,
      default: "horizontal",
    },
    { type: "text", name: "title", label: "Title", default: "Are you absolutely sure?" },
    {
      type: "text",
      name: "description",
      label: "Description",
      default: "This action cannot be undone. This will permanently delete your account from our servers.",
    },
  ],
  render: (args, setArg) => {
    const variant = args.variant as AlertDialogVariant;
    const size = args.size as AlertDialogSize;
    const footerOrientation = args.footerOrientation as AlertDialogFooterOrientation;

    return (
      <div className="p-md">
        <Button
          variant={variant === "destructive" ? "destructive" : "outline"}
          onClick={() => setArg("open", true)}
        >
          Show Dialog
        </Button>
        <AlertDialog
          open={Boolean(args.open)}
          onOpenChange={(o) => setArg("open", o)}
          size={size}
          variant={variant}
          showIcon={Boolean(args.showIcon)}
          footerOrientation={footerOrientation}
          title={String(args.title)}
          description={String(args.description)}
          cancelText="Cancel"
          actionText={variant === "destructive" ? "Delete" : "Continue"}
        />
      </div>
    );
  },
  code: (args) => {
    const variant = String(args.variant);
    const size = String(args.size);
    const footerOrientation = String(args.footerOrientation);
    const props = [
      "open={open}",
      "onOpenChange={setOpen}",
      size !== "regular" ? `size="${size}"` : "",
      variant !== "regular" ? `variant="${variant}"` : "",
      args.showIcon ? "showIcon" : "",
      footerOrientation !== "horizontal" ? `footerOrientation="${footerOrientation}"` : "",
      `title=${JSON.stringify(String(args.title))}`,
      `description=${JSON.stringify(String(args.description))}`,
      `cancelText="Cancel"`,
      `actionText="${variant === "destructive" ? "Delete" : "Continue"}"`,
    ].filter(Boolean);

    return `import * as React from "react";
import { AlertDialog, Button } from "pv-ui-kit";

export function AlertDialogDemo() {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <Button
        variant="${variant === "destructive" ? "destructive" : "outline"}"
        onClick={() => setOpen(true)}
      >
        Show Dialog
      </Button>
      <AlertDialog
        ${props.join("\n        ")}
      />
    </>
  );
}`;
  },
  gallery: (
    <div className="flex flex-col gap-2xl">
      {/* Figma ComponentSet 4종 (Node 1953:32398) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Figma ComponentSet — Size (Small / Regular) × Variant (Regular / Destructive, Node 1953:32398)
        </span>
        <div className="grid grid-cols-1 items-start gap-xl lg:grid-cols-2">
          <div className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">Size=Small, Variant=Regular (340px)</span>
            <AlertDialogPanel
              size="small"
              variant="regular"
              title="Title"
              description="Text"
              cancelText="Label"
              actionText="Label"
            />
          </div>
          <div className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">Size=Small, Variant=Destructive (340px)</span>
            <AlertDialogPanel
              size="small"
              variant="destructive"
              title="Title"
              description="Text"
              cancelText="Label"
              actionText="Label"
            />
          </div>
          <div className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">Size=Regular, Variant=Regular (384px)</span>
            <AlertDialogPanel
              size="regular"
              variant="regular"
              title="Title"
              description="Text"
              cancelText="Label"
              actionText="Label"
            />
          </div>
          <div className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">Size=Regular, Variant=Destructive (384px)</span>
            <AlertDialogPanel
              size="regular"
              variant="destructive"
              title="Title"
              description="Text"
              cancelText="Label"
              actionText="Label"
            />
          </div>
        </div>
      </div>

      {/* Figma Examples (4종) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Figma Examples &amp; Mobile Vertical Footer (Node 1953:32452)
        </span>
        <div className="grid grid-cols-1 items-start gap-xl lg:grid-cols-2">
          <AlertDialogPanel
            size="small"
            variant="destructive"
            showIcon
            icon={<TrashIcon size={24} />}
            title="Delete chat?"
            description="This will permanently delete this chat conversation. View Settings delete any memories saved during this chat."
            cancelText="Cancel"
            actionText="Delete"
          />
          <AlertDialogPanel
            size="regular"
            variant="regular"
            showIcon
            icon={<FileTextIcon size={24} />}
            title="Are you absolutely sure?"
            description="This action cannot be undone. This will permanently delete your account from our servers."
            cancelText="Cancel"
            actionText="Continue"
          />
          <AlertDialogPanel
            size="small"
            variant="regular"
            title="Allow accessory to connect?"
            description="Do you want to allow the USB accessory to connect to this device?"
            cancelText="Cancel"
            actionText="Allow"
          />
          <AlertDialogPanel
            size="regular"
            variant="destructive"
            title="Are you absolutely sure?"
            description="This action cannot be undone. This will permanently delete your account from our servers."
            cancelText="Cancel"
            actionText="Delete"
          />
          <AlertDialogPanel
            size="small"
            variant="destructive"
            showIcon
            footerOrientation="vertical"
            title="Delete chat?"
            description="Mobile Context — Orientation=Vertical footer stacked full-width."
            cancelText="Cancel"
            actionText="Delete"
          />
        </div>
      </div>
    </div>
  ),
};
