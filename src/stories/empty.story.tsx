import { Bell, Cloud, FolderCode, RefreshCw } from "lucide-react";
import { Avatar } from "../components/ui/avatar";
import { AvatarGroup } from "../components/ui/avatar-group";
import { Button } from "../components/ui/button";
import { Empty, type EmptyVariant } from "../components/ui/empty";
import { Input } from "../components/ui/input";
import { Kbd } from "../components/ui/kbd";
import type { Story } from "../playground/types";
import { PlusIcon, SearchIcon } from "../components/ui/icons";

export const emptyStory: Story = {
  name: "Empty",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1999-15672",
  controls: [
    {
      type: "select",
      name: "variant",
      label: "variant",
      options: ["default", "outline", "background", "outline-dashed"],
      default: "default",
    },
    { type: "text", name: "title", label: "title", default: "No Projects Yet" },
    {
      type: "text",
      name: "description",
      label: "description",
      default: "You haven't created any projects yet. Get started by creating your first project.",
    },
    { type: "boolean", name: "showDescription", label: "showDescription", default: true },
    { type: "boolean", name: "showButtons", label: "showButtons", default: true },
    { type: "boolean", name: "showPrimaryButton", label: "primary 버튼", default: true },
    { type: "boolean", name: "showSecondaryButton", label: "secondary 버튼", default: true },
    { type: "boolean", name: "showLink", label: "하단 Link", default: true },
  ],
  code: (args) => {
    const variantProp = args.variant !== "default" ? ` variant="${args.variant}"` : "";
    const linkProp = args.showLink
      ? `\n  link={<Button variant="link" size="lg">Link</Button>}`
      : "";
    return `<Empty${variantProp}
  icon={<FolderCode />}
  title="${args.title}"${args.showDescription ? `\n  description="${args.description}"` : ""}${linkProp}
>${args.showButtons ? `\n  <Button variant="primary">Create project</Button>\n  <Button variant="outline">Import Project</Button>` : ""}
</Empty>`;
  },
  render: (args) => (
    <div className="w-full max-w-[480px]">
      <Empty
        variant={args.variant as EmptyVariant}
        icon={<FolderCode />}
        title={String(args.title)}
        description={String(args.description)}
        showDescription={Boolean(args.showDescription)}
        showButtons={Boolean(args.showButtons)}
        link={
          args.showLink ? (
            <Button variant="link" size="lg">
              Link
            </Button>
          ) : undefined
        }
      >
        {args.showPrimaryButton ? (
          <Button variant="primary">Create project</Button>
        ) : null}
        {args.showSecondaryButton ? (
          <Button variant="outline">Import Project</Button>
        ) : null}
      </Empty>
    </div>
  ),
  gallery: <EmptyGallery />,
};

function EmptyGallery() {
  return (
    <div className="flex flex-col gap-2xl">
      {/* 1. 4 Variants (Figma ComponentSet 1999:15672) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-medium text-muted-foreground">
          Empty Variants (Default / Outline / Background / Outline dashed)
        </span>
        <div className="grid grid-cols-1 gap-md lg:grid-cols-2">
          {(
            [
              { variant: "default", label: "Variant: Default" },
              { variant: "outline", label: "Variant: Outline" },
              { variant: "background", label: "Variant: Background" },
              { variant: "outline-dashed", label: "Variant: Outline dashed" },
            ] as const
          ).map(({ variant, label }) => (
            <div key={variant} className="flex flex-col gap-xs">
              <span className="text-xs text-muted-foreground">{label}</span>
              <Empty
                variant={variant}
                media={
                  <div className="flex size-3xl items-center justify-center rounded-radius-sm border border-dashed border-border text-xs text-muted-foreground">
                    Slot
                  </div>
                }
                title="Title"
                description="Description"
                link={
                  <Button variant="link" size="lg">
                    Link
                  </Button>
                }
              >
                <Button variant="primary">Button</Button>
                <Button variant="outline">Button</Button>
              </Empty>
            </div>
          ))}
        </div>
      </div>

      {/* 2. 6 Figma Examples */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-medium text-muted-foreground">
          Figma Examples
        </span>
        <div className="grid grid-cols-1 gap-xl md:grid-cols-2 xl:grid-cols-3">
          {/* Example 1: No Projects Yet */}
          <Empty
            variant="default"
            icon={<FolderCode />}
            title="No Projects Yet"
            description="You haven't created any projects yet. Get started by creating your first project."
            link={
              <Button variant="link" size="lg">
                Link
              </Button>
            }
          >
            <Button variant="primary">Create project</Button>
            <Button variant="outline">Import Project</Button>
          </Empty>

          {/* Example 2: Cloud Storage Empty */}
          <Empty
            variant="outline-dashed"
            icon={<Cloud />}
            title="Cloud Storage Empty"
            description="Upload files to your cloud storage to access them anywhere."
          >
            <Button variant="outline">Button</Button>
          </Empty>

          {/* Example 3: No Notifications */}
          <Empty
            variant="background"
            icon={<Bell />}
            title="No Notifications"
            description="You’re all caught up. New notifications will appear here."
          >
            <Button
              variant="outline"
              icon={<RefreshCw className="size-md" />}
            >
              Refresh
            </Button>
          </Empty>

          {/* Example 4: User Offline */}
          <Empty
            variant="default"
            media={
              <Avatar
                size="lg"
                className="bg-muted-foreground text-primary-foreground border-transparent"
                fallback=""
              />
            }
            title="User Offline"
            description="This user is currently offline. You can leave a message to notify them or try again later."
          >
            <Button variant="primary">Button</Button>
          </Empty>

          {/* Example 5: No Team Members */}
          <Empty
            variant="default"
            media={
              <AvatarGroup size="lg">
                <Avatar
                  size="lg"
                  ring
                  className="bg-muted-foreground border-transparent"
                  fallback=""
                />
                <Avatar
                  size="lg"
                  ring
                  className="bg-muted-foreground border-transparent"
                  fallback=""
                />
                <Avatar
                  size="lg"
                  ring
                  className="bg-muted-foreground border-transparent"
                  fallback=""
                />
              </AvatarGroup>
            }
            title="No Team Members"
            description="Invite your team to collaborate on this project."
          >
            <Button variant="primary" icon={<PlusIcon className="size-md" />}>
              Invite Members
            </Button>
          </Empty>

          {/* Example 6: 404 - Not Found */}
          <Empty
            variant="default"
            icon={null}
            title="404 - Not Found"
            titleClassName="text-primary"
            description="The page you're looking for doesn't exist. Try searching for what you need below."
          >
            <div className="flex w-full flex-col items-center gap-sm">
              <div className="relative w-full">
                <Input
                  placeholder="Try searching for pages"
                  className="h-7 rounded-radius-md pl-2xl pr-2xl text-sm"
                  aria-label="Search pages"
                />
                <SearchIcon className="pointer-events-none absolute left-2.5 top-1/2 size-md -translate-y-1/2 text-muted-foreground" />
                <Kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2">
                  /
                </Kbd>
              </div>
              <p className="text-sm text-muted-foreground">
                Need help?{" "}
                <a
                  href="#support"
                  onClick={(e) => e.preventDefault()}
                  className="underline underline-offset-4 hover:text-foreground"
                >
                  Contact support
                </a>
              </p>
            </div>
          </Empty>
        </div>
      </div>
    </div>
  );
}
