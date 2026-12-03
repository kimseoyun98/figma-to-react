import {
  Item,
  type ItemSize,
  type ItemVariant,
  type ItemInteraction,
} from "../components/ui/item";
import { Avatar } from "../components/ui/avatar";
import { AvatarGroup } from "../components/ui/avatar-group";
import { Button } from "../components/ui/button";
import {
  ChevronRightIcon,
  CheckCircleIcon,
  InfoIcon,
  PlusIcon,
} from "../components/ui/icons";
import type { Story } from "../playground/types";

export const itemStory: Story = {
  name: "Item",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1999-10097",
  controls: [
    {
      type: "select",
      name: "size",
      label: "Size (Figma)",
      options: ["default", "small", "xsmall"],
      default: "default",
    },
    {
      type: "select",
      name: "variant",
      label: "Variant (Figma)",
      options: ["default", "outline", "muted"],
      default: "outline",
    },
    {
      type: "select",
      name: "interaction",
      label: "Interaction (Figma)",
      options: ["none", "default", "hover"],
      default: "default",
    },
    { type: "text", name: "title", label: "Title", default: "Basic Item" },
    {
      type: "text",
      name: "description",
      label: "Description",
      default: "A simple item with title and description.",
    },
    { type: "boolean", name: "disabled", label: "Disabled", default: false },
  ],
  code: (args) =>
    `<Item\n` +
    `  size="${String(args.size)}"\n` +
    `  variant="${String(args.variant)}"\n` +
    `  interaction="${String(args.interaction)}"\n` +
    `  title="${String(args.title)}"\n` +
    `  description="${String(args.description)}"\n` +
    `  rightSlot={<Button variant="outline" size="sm">Action</Button>}\n` +
    `/>`,
  render: (args) => (
    <div className="w-[460px] p-md">
      <Item
        size={args.size as ItemSize}
        variant={args.variant as ItemVariant}
        interaction={args.interaction as ItemInteraction}
        disabled={Boolean(args.disabled)}
        title={String(args.title)}
        description={String(args.description)}
        rightSlot={
          <Button variant="outline" size="sm">
            Action
          </Button>
        }
      />
    </div>
  ),
  gallery: <ItemExamples />,
};

function ItemExamples() {
  return (
    <div className="flex flex-col gap-2xl p-2">
      {/* 1. Figma Examples (1999:10414) */}
      <section className="flex flex-col gap-md">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Figma Examples (1999:10414) — Variants · Actions · Avatars · Media List
        </span>
        <div className="grid grid-cols-1 gap-xl lg:grid-cols-3">
          {/* Col 1: Default / Outline / Muted Variants */}
          <div className="flex flex-col gap-sm">
            <Item
              variant="default"
              interaction="none"
              title="Default Variant"
              description="Transparent background with no border."
            />
            <Item
              variant="outline"
              interaction="none"
              title="Outline Variant"
              description="Outlined style with a visible border."
            />
            <Item
              variant="muted"
              interaction="none"
              title="Muted Variant"
              description="Muted background for secondary content."
            />
          </div>

          {/* Col 2: Basic / Verified / Security Alert */}
          <div className="flex flex-col gap-sm">
            <Item
              variant="outline"
              interaction="none"
              title="Basic Item"
              description="A simple item with title and description."
              rightSlot={
                <Button variant="outline" size="sm">
                  Action
                </Button>
              }
            />
            <Item
              variant="outline"
              size="small"
              title="Your profile has been verified."
              description="Outlined style with clear borders and transparent background."
              leftSlot={<CheckCircleIcon className="size-md text-foreground" />}
              rightSlot={<ChevronRightIcon className="size-md text-foreground" />}
            />
            <Item
              variant="outline"
              size="xsmall"
              title="Security Alert"
              description="New login detected from unknown device."
              leftSlot={<InfoIcon className="size-md text-foreground" />}
              rightSlot={
                <Button variant="outline" size="xs">
                  Review
                </Button>
              }
            />
          </div>

          {/* Col 3: Linked + Avatar + Media */}
          <div className="flex flex-col gap-sm">
            <Item
              variant="outline"
              interaction="default"
              title="This card is linked"
              description="Hover me in interactive mode"
            />
            <Item
              variant="outline"
              interaction="hover"
              title="Visit our documentation"
              description="Learn how to get started with our components."
              rightSlot={<ChevronRightIcon className="size-md text-foreground" />}
            />
            <Item
              variant="outline"
              title="Evil Rabbit"
              description="Last seen 5 months ago"
              leftSlot={<Avatar size="sm" fallback="ER" />}
              rightSlot={
                <Button variant="outline" size="sm" className="size-7 px-0" aria-label="추가">
                  <PlusIcon className="size-md" />
                </Button>
              }
            />
            <Item
              variant="outline"
              title="No Team Members"
              description="Invite your team to collaborate on this project."
              leftSlot={
                <AvatarGroup size="sm">
                  <Avatar size="sm" fallback="A" />
                  <Avatar size="sm" fallback="B" />
                  <Avatar size="sm" fallback="C" />
                </AvatarGroup>
              }
              rightSlot={
                <Button variant="outline" size="sm">
                  Invite
                </Button>
              }
            />
          </div>
        </div>
      </section>

      {/* 2. Sizes 3종 (Default 64px / Small 56px / Extra Small 56px) */}
      <section className="flex flex-col gap-sm border-t border-border pt-lg">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Sizes — Default (64px · gap 16) · Small (56px · gap 8) · Extra Small (56px · desc 12px)
        </span>
        <div className="flex max-w-[520px] flex-col gap-sm">
          <Item
            size="default"
            variant="outline"
            title="Midnight City Lights - Electric Nights"
            description="Neon Dreams"
            leftSlot={<div className="size-9 rounded-radius-sm bg-muted-foreground/30" />}
            rightSlot={<span className="text-xs text-muted-foreground">3:45</span>}
          />
          <Item
            size="small"
            variant="outline"
            title="Coffee Shop Conversations - Urban Stories"
            description="The Morning Brew"
            leftSlot={<div className="size-8 rounded-radius-sm bg-muted-foreground/30" />}
            rightSlot={<span className="text-xs text-muted-foreground">4:05</span>}
          />
          <Item
            size="xsmall"
            variant="outline"
            title="Digital Rain - Binary Beats"
            description="Cyber Symphony"
            leftSlot={<div className="size-7 rounded-radius-sm bg-muted-foreground/30" />}
            rightSlot={<span className="text-xs text-muted-foreground">3:30</span>}
          />
        </div>
      </section>
    </div>
  );
}
