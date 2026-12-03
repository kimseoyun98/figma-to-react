import { House } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbSeparator,
  type BreadcrumbItemData,
  type BreadcrumbItemState,
  type BreadcrumbProps,
} from "../components/ui/breadcrumb";
import type { Story } from "../playground/types";

const ITEM_STATES: BreadcrumbItemState[] = ["default", "hover", "active"];

function buildInteractiveItems(args: Record<string, unknown>): BreadcrumbItemData[] {
  const showHomeIcon = Boolean(args.showHomeIcon);
  const showEllipsis = Boolean(args.showEllipsis);
  const showDropdown = Boolean(args.showDropdown);

  const items: BreadcrumbItemData[] = [
    showHomeIcon
      ? { icon: <House />, state: "hover", href: "#", ariaLabel: "Home" }
      : { label: "Home", href: "#" },
  ];

  if (showEllipsis) {
    items.push({ ellipsis: true, onClick: () => {} });
  }

  items.push({
    label: showDropdown ? "Page with siblings" : "Components",
    href: showDropdown ? undefined : "#",
    onClick: showDropdown ? () => {} : undefined,
    dropdown: showDropdown,
  });

  items.push({ label: "Breadcrumb" });
  return items;
}

export const breadcrumbStory: Story = {
  name: "Breadcrumb",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-9004",
  controls: [
    {
      type: "select",
      name: "separator",
      label: "Separator",
      options: ["chevron", "dot", "slash"],
      default: "chevron",
    },
    { type: "boolean", name: "showHomeIcon", label: "Home icon", default: false },
    { type: "boolean", name: "showEllipsis", label: "Ellipsis", default: false },
    { type: "boolean", name: "showDropdown", label: "Dropdown menu", default: false },
  ],
  render: (args) => (
    <Breadcrumb
      items={buildInteractiveItems(args)}
      separator={args.separator as BreadcrumbProps["separator"]}
    />
  ),
  code: (args) => {
    const showHomeIcon = Boolean(args.showHomeIcon);
    const showEllipsis = Boolean(args.showEllipsis);
    const showDropdown = Boolean(args.showDropdown);
    const sep = String(args.separator);

    const lines: string[] = [];
    if (showHomeIcon) lines.push(`import { House } from "lucide-react";`);
    lines.push(`import { Breadcrumb } from "pv-ui-kit";`);
    lines.push("");
    lines.push("const items = [");
    lines.push(
      showHomeIcon
        ? `  { icon: <House />, state: "hover" as const, href: "#", ariaLabel: "Home" },`
        : `  { label: "Home", href: "#" },`
    );
    if (showEllipsis) {
      lines.push(`  { ellipsis: true, onClick: () => {} },`);
    }
    lines.push(
      showDropdown
        ? `  { label: "Page with siblings", dropdown: true, onClick: () => {} },`
        : `  { label: "Components", href: "#" },`
    );
    lines.push(`  { label: "Breadcrumb" },`);
    lines.push("];");
    lines.push("");
    lines.push("export function BreadcrumbDemo() {");
    lines.push(
      `  return <Breadcrumb items={items}${sep !== "chevron" ? ` separator="${sep}"` : ""} />;`
    );
    lines.push("}");
    return lines.join("\n");
  },
  gallery: (
    <div className="flex flex-col gap-2xl">
      {/* 1. Figma Main Component (Node 1962:13741) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Figma Breadcrumb Component (Node 1962:13741)
        </span>
        <Breadcrumb
          items={[
            { label: "Level 1", href: "#" },
            { label: "Level 2", href: "#" },
            { label: "Level 3", href: "#" },
            { label: "Level 4", href: "#" },
            { label: "Level 5", href: "#" },
            { label: "Level 6" },
          ]}
        />
      </div>

      {/* 2. Figma .Breadcrumb item ComponentSet (Node 1953:30848) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          .Breadcrumb item — State (Default / Hover / Active) × Content (Label / Icon, Node 1953:30848)
        </span>
        <div className="grid grid-cols-1 gap-xl md:grid-cols-2">
          {/* Dropdown menu: On */}
          <div className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">Dropdown menu: On</span>
            <div className="flex flex-col gap-sm">
              {ITEM_STATES.map((st) => (
                <div key={`on-${st}`} className="flex items-center gap-xl">
                  <span className="w-16 text-xs capitalize text-muted-foreground">{st}</span>
                  <BreadcrumbItem state={st} content="label" dropdown>
                    Label
                  </BreadcrumbItem>
                  {st !== "active" && <BreadcrumbItem state={st} content="icon" />}
                </div>
              ))}
            </div>
          </div>
          {/* Dropdown menu: Off */}
          <div className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">Dropdown menu: Off</span>
            <div className="flex flex-col gap-sm">
              {ITEM_STATES.map((st) => (
                <div key={`off-${st}`} className="flex items-center gap-xl">
                  <span className="w-16 text-xs capitalize text-muted-foreground">{st}</span>
                  <BreadcrumbItem state={st} content="label">
                    Label
                  </BreadcrumbItem>
                  {st !== "active" && <BreadcrumbItem state={st} content="icon" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Figma .Breadcrumb separator ComponentSet (Node 1953:30877) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          .Breadcrumb separator — Default / Custom (Dot) / Slash (Node 1953:30877)
        </span>
        <div className="flex flex-wrap items-center gap-xl">
          <div className="flex items-center gap-xs">
            <span className="text-xs text-muted-foreground">Default</span>
            <BreadcrumbSeparator content="default" />
          </div>
          <div className="flex items-center gap-xs">
            <span className="text-xs text-muted-foreground">Custom (Dot)</span>
            <BreadcrumbSeparator content="custom" />
          </div>
          <div className="flex items-center gap-xs">
            <span className="text-xs text-muted-foreground">Slash (Compat)</span>
            <BreadcrumbSeparator content="slash" />
          </div>
        </div>
      </div>

      {/* 4. Figma Examples (Node 1953:30884) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Figma Examples (Node 1953:30884)
        </span>
        <div className="flex flex-col gap-xl">
          <Breadcrumb
            items={[
              { icon: <House />, state: "hover", href: "#", ariaLabel: "Home" },
              { label: "Components", href: "#" },
              { label: "Breadcrumb" },
            ]}
          />
          <Breadcrumb
            items={[
              { label: "Home", href: "#" },
              { label: "Page", href: "#" },
              { label: "Active page" },
            ]}
          />
          <Breadcrumb
            items={[
              { label: "Home", href: "#" },
              { label: "Page with siblings", dropdown: true, onClick: () => {} },
              { label: "Active page" },
            ]}
          />
          <Breadcrumb
            items={[
              { label: "Home", href: "#" },
              { ellipsis: true, onClick: () => {} },
              { label: "Level x-2", state: "active", href: "#" },
              { label: "Level x-1", state: "active", href: "#" },
              { label: "Level x", state: "active" },
            ]}
          />
          <Breadcrumb
            separator="dot"
            items={[
              { label: "Breadcrumbs", href: "#" },
              { label: "With", href: "#" },
              { label: "Custom", href: "#" },
              { label: "Separator" },
            ]}
          />
        </div>
      </div>
    </div>
  ),
};

