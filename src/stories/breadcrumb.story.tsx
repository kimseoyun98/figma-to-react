import { Breadcrumb } from "../components/ui/breadcrumb";
import type { BreadcrumbProps } from "../components/ui/breadcrumb";
import type { Story } from "../playground/types";

const ITEMS = [
  { label: "홈", href: "#" },
  { label: "제품", href: "#" },
  { label: "노트북", href: "#" },
  { label: "현재 페이지" },
];

export const breadcrumbStory: Story = {
  name: "Breadcrumb",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-9004",
  controls: [
    { type: "select", name: "separator", label: "separator", options: ["chevron", "slash"], default: "chevron" },
  ],
  render: (args) => (
    <Breadcrumb items={ITEMS} separator={args.separator as BreadcrumbProps["separator"]} />
  ),
  gallery: (
    <div className="flex flex-col gap-3">
      <Breadcrumb items={ITEMS} separator="chevron" />
      <Breadcrumb items={ITEMS} separator="slash" />
    </div>
  ),
};
