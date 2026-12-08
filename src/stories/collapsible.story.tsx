import * as React from "react";
import { Folder, Maximize2, Minimize2 } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../components/ui/collapsible";
import { Button, IconButton } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import {
  ChevronDownIcon,
  ChevronRightIcon,
  ChevronsUpDownIcon,
  FileIcon,
} from "../components/ui/icons";
import { cn } from "../lib/utils";
import type { Story } from "../playground/types";

export const collapsibleStory: Story = {
  name: "Collapsible",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-9010",
  controls: [
    { type: "boolean", name: "open", label: "open", default: true },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
    { type: "text", name: "title", label: "title", default: "Order #4189" },
  ],
  code: (args) =>
    `import { Collapsible, CollapsibleTrigger, CollapsibleContent, IconButton, ChevronsUpDownIcon } from "pv-ui-kit";\n\n<Collapsible open={${Boolean(args.open)}}${args.disabled ? " disabled" : ""}>\n  <div className="flex items-center justify-between">\n    <h4 className="text-h4 font-medium">${String(args.title)}</h4>\n    <CollapsibleTrigger asChild>\n      <IconButton variant="ghost" size="default" aria-label="Toggle details">\n        <ChevronsUpDownIcon size={16} />\n      </IconButton>\n    </CollapsibleTrigger>\n  </div>\n  <div className="flex items-center justify-between rounded-radius-md border border-border px-md py-xs text-sm">\n    <span className="text-muted-foreground">Status</span>\n    <span className="font-medium">Shipped</span>\n  </div>\n  <CollapsibleContent className="flex flex-col gap-2xs">\n    <div className="flex flex-col gap-3xs rounded-radius-md border border-border px-md py-xs text-sm">\n      <span className="font-medium">Shipping address</span>\n      <span className="text-muted-foreground">100 Market St, San Francisco</span>\n    </div>\n  </CollapsibleContent>\n</Collapsible>`,
  render: (args, setArg) => (
    <div className="w-[320px]">
      <DemoOrderExample
        title={String(args.title)}
        open={Boolean(args.open)}
        disabled={Boolean(args.disabled)}
        onOpenChange={(o) => setArg("open", o)}
      />
    </div>
  ),
  gallery: <CollapsibleGallery />,
};

function DemoOrderExample({
  title = "Order #4189",
  open,
  defaultOpen,
  disabled,
  onOpenChange,
}: {
  title?: string;
  open?: boolean;
  defaultOpen?: boolean;
  disabled?: boolean;
  onOpenChange?: (o: boolean) => void;
}) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen ?? false);
  const isOpen = open !== undefined ? open : internalOpen;

  return (
    <Collapsible
      open={isOpen}
      disabled={disabled}
      onOpenChange={(next) => {
        if (open === undefined) setInternalOpen(next);
        onOpenChange?.(next);
      }}
    >
      <div className="flex items-center justify-between gap-sm">
        <span className="text-h4 font-medium text-foreground">{title}</span>
        <CollapsibleTrigger asChild>
          <IconButton
            variant="ghost"
            size="default"
            aria-label="Toggle order details"
            className={cn(isOpen && "bg-foreground/5")}
          >
            <ChevronsUpDownIcon size={16} />
          </IconButton>
        </CollapsibleTrigger>
      </div>
      <div className="flex items-center justify-between rounded-radius-md border border-border px-md py-xs text-sm">
        <span className="text-muted-foreground">Status</span>
        <span className="font-medium text-foreground">Shipped</span>
      </div>
      <CollapsibleContent className="flex flex-col gap-2xs">
        <div className="flex flex-col gap-3xs rounded-radius-md border border-border px-md py-xs text-sm">
          <span className="font-medium text-foreground">Shipping address</span>
          <span className="text-muted-foreground">100 Market St, San Francisco</span>
        </div>
        <div className="flex flex-col gap-3xs rounded-radius-md border border-border px-md py-xs text-sm">
          <span className="font-medium text-foreground">Items</span>
          <span className="text-muted-foreground">2x Studio Headphones</span>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

function BasicExample({ defaultOpen = false }: { defaultOpen?: boolean }) {
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <Card spacing="sm" className="w-full">
      <CardContent>
        <Collapsible
          open={open}
          onOpenChange={setOpen}
          className={cn("rounded-radius-md transition-colors", open && "bg-muted")}
        >
          <CollapsibleTrigger className="flex w-full items-center justify-between rounded-radius-md px-2.5 py-xs text-left text-sm font-medium text-foreground">
            <span>Product Details</span>
            <ChevronDownIcon
              size={16}
              className={cn(
                "shrink-0 text-foreground transition-transform duration-200",
                open && "rotate-180"
              )}
            />
          </CollapsibleTrigger>
          <CollapsibleContent className="flex flex-col items-start gap-xs px-2.5 pb-xs">
            <p className="text-sm text-foreground">
              This panel can be expanded or collapsed to reveal additional content.
            </p>
            <Button size="xs">Learn more</Button>
          </CollapsibleContent>
        </Collapsible>
      </CardContent>
    </Card>
  );
}

function SettingsPanelExample({ defaultOpen = false }: { defaultOpen?: boolean }) {
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <Card spacing="sm" className="w-full">
      <CardHeader>
        <CardTitle>Contact us</CardTitle>
        <CardDescription>
          Contact us and we&apos;ll get back to you as soon as possible.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Collapsible open={open} onOpenChange={setOpen}>
          <div className="flex items-center gap-xs">
            <Input inputSize="sm" defaultValue="0" aria-label="X offset" />
            <Input inputSize="sm" defaultValue="0" aria-label="Y offset" />
            <CollapsibleTrigger asChild>
              <IconButton variant="outline" size="default" aria-label="Toggle extra fields">
                {open ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
              </IconButton>
            </CollapsibleTrigger>
          </div>
          <CollapsibleContent className="grid grid-cols-2 gap-xs pr-10">
            <Input inputSize="sm" defaultValue="0" aria-label="Width" />
            <Input inputSize="sm" defaultValue="0" aria-label="Height" />
          </CollapsibleContent>
        </Collapsible>
      </CardContent>
    </Card>
  );
}

function FileTreeExample({ defaultOpen = false }: { defaultOpen?: boolean }) {
  const [componentsOpen, setComponentsOpen] = React.useState(defaultOpen);
  const [libOpen, setLibOpen] = React.useState(false);

  return (
    <Card spacing="sm" className="w-full">
      <CardHeader>
        <div className="grid grid-cols-2 rounded-radius bg-muted p-2xs text-center text-sm font-medium">
          <span className="rounded-radius bg-card px-xs py-2xs text-foreground shadow-xs">
            Explorer
          </span>
          <span className="rounded-radius px-xs py-2xs text-foreground">
            Outline
          </span>
        </div>
      </CardHeader>
      <CardContent className="pt-xs">
        <div className="flex flex-col gap-3xs text-sm font-medium text-foreground">
          <Collapsible
            open={componentsOpen}
            onOpenChange={setComponentsOpen}
            className="gap-xs"
          >
            <CollapsibleTrigger
              className={cn(
                "flex w-full items-center gap-1.5 rounded-radius px-2.5 py-1.5 text-left transition-colors hover:bg-muted",
                componentsOpen && "bg-muted"
              )}
            >
              <ChevronRightIcon
                size={14}
                className={cn(
                  "shrink-0 transition-transform duration-150",
                  componentsOpen && "rotate-90"
                )}
              />
              <Folder size={14} className="shrink-0" />
              <span>Components</span>
            </CollapsibleTrigger>
            <CollapsibleContent className="flex flex-col gap-2xs pl-lg">
              <div className="flex items-center gap-1.5 rounded-radius py-1.5">
                <ChevronRightIcon size={14} className="shrink-0" />
                <Folder size={14} className="shrink-0" />
                <span>ui</span>
              </div>
              <div className="flex items-center gap-1.5 rounded-radius py-1.5">
                <FileIcon size={14} className="shrink-0" />
                <span>Login-form.tsx</span>
              </div>
            </CollapsibleContent>
          </Collapsible>

          <Collapsible open={libOpen} onOpenChange={setLibOpen} className="gap-xs">
            <CollapsibleTrigger
              className={cn(
                "flex w-full items-center gap-1.5 rounded-radius px-2.5 py-1.5 text-left transition-colors hover:bg-muted",
                libOpen && "bg-muted"
              )}
            >
              <ChevronRightIcon
                size={14}
                className={cn(
                  "shrink-0 transition-transform duration-150",
                  libOpen && "rotate-90"
                )}
              />
              <Folder size={14} className="shrink-0" />
              <span>Lib</span>
            </CollapsibleTrigger>
            <CollapsibleContent className="flex flex-col gap-2xs pl-lg">
              <div className="flex items-center gap-1.5 rounded-radius py-1.5">
                <FileIcon size={14} className="shrink-0" />
                <span>utils.ts</span>
              </div>
            </CollapsibleContent>
          </Collapsible>

          <div className="flex items-center gap-1.5 rounded-radius px-2.5 py-1.5">
            <FileIcon size={14} className="shrink-0" />
            <span>app.tsx</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function CollapsibleGallery() {
  return (
    <div className="flex max-w-[740px] flex-col gap-2xl p-xs">
      {/* 1. Figma Example: Demo (4268:413 / 4268:423) */}
      <section className="flex flex-col gap-sm">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Demo — Order #4189 (Closed / Open · 4268:413 / 4268:423)
        </h3>
        <div className="grid grid-cols-1 gap-xl sm:grid-cols-2">
          <DemoOrderExample defaultOpen={false} />
          <DemoOrderExample defaultOpen />
        </div>
      </section>

      {/* 2. Figma Example: Basic (1953:25930 / 1953:25938) */}
      <section className="flex flex-col gap-sm">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Basic — Product Details (Closed / Open · 1953:25930)
        </h3>
        <div className="grid grid-cols-1 items-start gap-xl sm:grid-cols-2">
          <BasicExample defaultOpen={false} />
          <BasicExample defaultOpen />
        </div>
      </section>

      {/* 3. Figma Example: Settings Panel (1953:25953 / 1953:25966) */}
      <section className="flex flex-col gap-sm">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Settings Panel — Contact us (Closed / Open · 1953:25953)
        </h3>
        <div className="grid grid-cols-1 items-start gap-xl sm:grid-cols-2">
          <SettingsPanelExample defaultOpen={false} />
          <SettingsPanelExample defaultOpen />
        </div>
      </section>

      {/* 4. Figma Example: File Tree (1953:26024 / 1953:26079) */}
      <section className="flex flex-col gap-sm">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          File Tree — Explorer (Closed / Open · 1953:26024)
        </h3>
        <div className="grid grid-cols-1 items-start gap-xl sm:grid-cols-2">
          <FileTreeExample defaultOpen={false} />
          <FileTreeExample defaultOpen />
        </div>
      </section>

      {/* 5. Shorthand API */}
      <section className="flex flex-col gap-sm">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Shorthand API (title prop)
        </h3>
        <div className="grid grid-cols-1 gap-md rounded-radius border border-border bg-card p-md sm:grid-cols-2">
          <Collapsible title="기본 펼침" defaultOpen>
            축약형 `title` prop으로 간단히 접기/펼치기 영역을 구성할 수 있습니다.
          </Collapsible>
          <Collapsible title="비활성화 (Disabled)" disabled>
            비활성화 상태에서는 토글할 수 없습니다.
          </Collapsible>
        </div>
      </section>
    </div>
  );
}
