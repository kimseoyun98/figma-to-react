import {
  Pagination,
  PaginationButton,
  PaginationEllipsis,
} from "../components/ui/pagination";
import type { Story } from "../playground/types";

export const paginationStory: Story = {
  name: "Pagination",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-9022",
  controls: [
    {
      type: "select",
      name: "page",
      label: "page",
      options: Array.from({ length: 10 }, (_, i) => String(i + 1)),
      default: "1",
    },
    { type: "text", name: "pageCount", label: "pageCount", default: "10" },
    { type: "boolean", name: "showControls", label: "showControls", default: true },
  ],
  code: (args) => {
    const page = Number(args.page) || 1;
    const pageCount = Math.max(1, Number(args.pageCount) || 10);
    const controlsProp = !args.showControls ? "\n      showControls={false}" : "";

    return `import * as React from "react";
import { Pagination } from "pv-ui-kit";

export function PaginationDemo() {
  const [page, setPage] = React.useState(${page});

  return (
    <Pagination
      page={page}
      pageCount={${pageCount}}${controlsProp}
      onPageChange={setPage}
    />
  );
}`;
  },
  render: (args, setArg) => (
    <Pagination
      page={Number(args.page) || 1}
      pageCount={Math.max(1, Number(args.pageCount) || 10)}
      showControls={Boolean(args.showControls)}
      onPageChange={(p) => setArg("page", String(p))}
    />
  ),
  gallery: <PaginationGallery />,
};

function PaginationGallery() {
  return (
    <div className="flex flex-col items-start gap-xl">
      {/* Subcomponents (Figma 1953:17986, 1957:49237) */}
      <div className="flex flex-wrap items-center gap-2xl">
        <div className="flex flex-col gap-xs">
          <span className="text-xs font-medium text-muted-foreground">
            Pagination Number Button
          </span>
          <div className="flex items-center gap-md">
            <div className="flex flex-col items-center gap-2xs">
              <PaginationButton active>1</PaginationButton>
              <span className="text-xs text-muted-foreground">Active: On</span>
            </div>
            <div className="flex flex-col items-center gap-2xs">
              <PaginationButton>1</PaginationButton>
              <span className="text-xs text-muted-foreground">Active: Off</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-xs">
          <span className="text-xs font-medium text-muted-foreground">
            Pagination Ellipsis
          </span>
          <PaginationEllipsis />
        </div>
      </div>

      {/* Figma 6 Examples (1953:17996) */}
      <div className="flex flex-col items-start gap-xl">
        <Pagination defaultPage={1} pageCount={10} />
        <Pagination defaultPage={10} pageCount={10} />
        <Pagination defaultPage={1} pageCount={3} />
        <Pagination defaultPage={1} pageCount={2} />
        <nav aria-label="화살표 없는 예시" className="inline-flex items-center gap-xs">
          <PaginationButton>1</PaginationButton>
          <PaginationButton>2</PaginationButton>
          <PaginationButton>3</PaginationButton>
          <PaginationEllipsis />
        </nav>
        <Pagination defaultPage={1} pageCount={1} />
      </div>
    </div>
  );
}
