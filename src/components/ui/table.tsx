import * as React from "react";
import { cn } from "../../lib/utils";
import { Button } from "./button";
import { ScrollArea } from "./scroll-area";
import { ArrowDownIcon, ArrowUpDownIcon, ArrowUpIcon } from "./icons";

/**
 * Table — P.V UI Kit Table & Data Table 프리미티브 (Data Table Page `1999:6573` / Table Page `1953:9036`, shadcn/ui `base-nova` 규격 호환).
 *
 * 구성 (Composition):
 * ```text
 * Table
 * ├── TableCaption
 * ├── TableHeader
 * │   └── TableRow
 * │       └── TableHead (sortable 시 Button 조합)
 * ├── TableBody
 * │   └── TableRow
 * │       └── TableCell
 * └── TableFooter
 * ```
 *
 * - ComponentSets (`1999:6573` Data Table):
 *   - `Table Header` (`1999:9215` / `1999:9233`): `Content` (`Text` | `Sortable` | `Checkbox` | `Empty`) × `Alignment` (`Left` | `Right`) × `State` (`Default` | `Hover` | `Active`)
 *     - Height `36px` (`h-9`), Padding `p-xs` (8px; Checkbox `px-xs py-2.5` 32×36), Gap `gap-xs` (8px), Font `text-sm font-medium text-foreground` (14/20 w500 `#000000`)
 *     - Sort icon: `ArrowUpDownIcon` (`16×16` `text-foreground/50`) → 정렬 시 `ArrowUpIcon` / `ArrowDownIcon` (`text-foreground`)
 *   - `Table Cell` (`1999:9349` / `1999:9350`): `Content` (`Text 1 Line` | `Text 2 Lines` | `Checkbox` | `Slot`) × `Alignment` (`Left` | `Right`) × `State` (`Default` | `Hover` | `Active`) × `Size` (`Default` | `Comfortable`)
 *     - `Default` 1 Line: `min-h-[35px] px-xs py-[7.5px]`, `text-sm font-normal text-foreground` (14/20 w400 `#000000`)
 *     - `Comfortable` 1 Line: `min-h-[44px] px-xs py-sm` (12px 상하 패딩)
 *     - 2 Lines: `min-h-[60px] px-xs` (`py-[7.5px]` / `py-sm`), Line 1 `text-sm font-normal text-foreground` + Line 2 `text-xs font-normal text-muted-foreground` (12/16 w400 `#737373`)
 *
 * ### 상태 진리표 (Header & Cell Truth Table)
 * | State   | Background              | Text               | Border          |
 * |---------|-------------------------|--------------------|-----------------|
 * | Default | transparent             | `text-foreground`  | `border-border` |
 * | Hover   | `bg-muted` (#f5f5f5)    | `text-foreground`  | `border-border` |
 * | Active  | `bg-foreground/[0.08]`  | `text-foreground`  | `border-border` |
 */

export type TableCellVisualState = "default" | "hover" | "active";
export type TableAlign = "start" | "center" | "end" | "left" | "right";
export type TableSize = "default" | "comfortable";

const TableSizeContext = React.createContext<TableSize>("default");

function getTextAlignClass(align: TableAlign) {
  switch (align) {
    case "end":
      return "text-end";
    case "right":
      return "text-right";
    case "center":
      return "text-center";
    case "left":
      return "text-left";
    case "start":
    default:
      return "text-start";
  }
}

export interface TableProps extends React.HTMLAttributes<HTMLTableElement> {
  /** 외곽 보더 및 라운드 컨테이너 래핑 여부 */
  bordered?: boolean;
  /** 행 밀도 (Figma Table Cell `Size`: `default` 35px / `comfortable` 44px) */
  size?: TableSize;
}

export const Table = React.forwardRef<HTMLTableElement, TableProps>(
  ({ className, bordered = false, size = "default", dir, ...props }, ref) => (
    <TableSizeContext.Provider value={size}>
      <ScrollArea
        bordered={false}
        orientation="horizontal"
        scrollbarVisibility="hover"
        dir={dir}
        data-slot="table-container"
        data-node-id="4261:808"
        data-size={size}
        className={cn(
          "relative w-full",
          bordered && "rounded-radius border border-border bg-card"
        )}
        viewportProps={{ tabIndex: -1 }}
      >
        <table
          ref={ref}
          dir={dir}
          data-slot="table"
          data-size={size}
          className={cn(
            "w-full caption-bottom border-collapse text-sm text-foreground",
            className
          )}
          {...props}
        />
      </ScrollArea>
    </TableSizeContext.Provider>
  )
);
Table.displayName = "Table";

export const TableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <thead
    ref={ref}
    data-slot="table-header"
    className={cn("[&_tr]:border-b [&_tr]:border-border", className)}
    {...props}
  />
));
TableHeader.displayName = "TableHeader";

export const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tbody
    ref={ref}
    data-slot="table-body"
    className={cn("[&_tr:last-child]:border-0", className)}
    {...props}
  />
));
TableBody.displayName = "TableBody";

export const TableFooter = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tfoot
    ref={ref}
    data-slot="table-footer"
    data-node-id="4261:637"
    className={cn(
      "border-t border-border bg-muted/50 font-medium text-foreground [&>tr]:last:border-b-0",
      className
    )}
    {...props}
  />
));
TableFooter.displayName = "TableFooter";

export interface TableRowProps
  extends React.HTMLAttributes<HTMLTableRowElement> {
  selected?: boolean;
  /** Figma 행 하단 보더 표시 여부 (기본 true) */
  showBorder?: boolean;
}

export const TableRow = React.forwardRef<HTMLTableRowElement, TableRowProps>(
  ({ className, selected, showBorder = true, ...props }, ref) => (
    <tr
      ref={ref}
      data-slot="table-row"
      data-state={selected ? "selected" : undefined}
      className={cn(
        showBorder && "border-b border-border",
        "transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
        "hover:bg-muted data-[state=selected]:bg-foreground/[0.08]",
        className
      )}
      {...props}
    />
  )
);
TableRow.displayName = "TableRow";

export type TableSortDirection = "asc" | "desc" | false;

export interface TableHeadProps
  extends Omit<React.ThHTMLAttributes<HTMLTableCellElement>, "align"> {
  align?: TableAlign;
  sortable?: boolean;
  sortDirection?: TableSortDirection;
  onSort?: () => void;
  /** 시각 상태 프리뷰 강제 지정 (Figma State: Default | Hover | Active) */
  state?: TableCellVisualState;
}

export const TableHead = React.forwardRef<HTMLTableCellElement, TableHeadProps>(
  (
    {
      className,
      align = "start",
      sortable = false,
      sortDirection = false,
      onSort,
      state,
      children,
      ...props
    },
    ref
  ) => {
    const alignClass = getTextAlignClass(align);

    const stateBgClass =
      state === "active"
        ? "bg-foreground/[0.08]"
        : state === "hover"
        ? "bg-muted"
        : undefined;

    if (sortable) {
      return (
        <th
          ref={ref}
          data-slot="table-head"
          data-node-id="1999:9233"
          data-state={state ?? (sortDirection ? "active" : "default")}
          aria-sort={
            sortDirection === "asc"
              ? "ascending"
              : sortDirection === "desc"
              ? "descending"
              : "none"
          }
          className={cn(
            "h-9 select-none p-0 align-middle text-sm font-medium text-foreground",
            alignClass,
            stateBgClass,
            className
          )}
          {...props}
        >
          <Button
            variant="ghost"
            size="sm"
            onClick={onSort}
            className={cn(
              "flex h-9 w-full justify-start gap-xs rounded-none border-0 p-xs text-sm font-medium text-foreground",
              "hover:bg-muted active:bg-foreground/[0.08] focus-visible:border-transparent focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-ring",
              sortDirection && "bg-foreground/[0.08]",
              (align === "end" || align === "right") && "justify-end",
              align === "center" && "justify-center"
            )}
          >
            <span>{children}</span>
            {sortDirection === "asc" ? (
              <ArrowUpIcon size={16} className="shrink-0 text-foreground" />
            ) : sortDirection === "desc" ? (
              <ArrowDownIcon size={16} className="shrink-0 text-foreground" />
            ) : (
              <ArrowUpDownIcon
                size={16}
                className="shrink-0 text-foreground/50"
              />
            )}
          </Button>
        </th>
      );
    }

    return (
      <th
        ref={ref}
        data-slot="table-head"
        data-node-id="1999:9215"
        data-state={state ?? "default"}
        className={cn(
          "h-9 whitespace-nowrap p-xs align-middle text-sm font-medium text-foreground transition-colors duration-150",
          alignClass,
          stateBgClass,
          className
        )}
        {...props}
      >
        {children}
      </th>
    );
  }
);
TableHead.displayName = "TableHead";

export interface TableCellProps
  extends Omit<React.TdHTMLAttributes<HTMLTableCellElement>, "align"> {
  align?: TableAlign;
  /** 보조 설명(Figma Content: Text 2 Lines) 표시 시 사용 */
  description?: React.ReactNode;
  /** 시각 상태 프리뷰 강제 지정 (Figma State: Default | Hover | Active) */
  state?: TableCellVisualState;
  /** 셀 밀도 오버라이드 (미지정 시 상위 Table의 size 상속, Figma `Size=Default | Comfortable`) */
  size?: TableSize;
}

export const TableCell = React.forwardRef<HTMLTableCellElement, TableCellProps>(
  ({ className, align = "start", description, state, size, children, ...props }, ref) => {
    const inheritedSize = React.useContext(TableSizeContext);
    const resolvedSize: TableSize = size ?? inheritedSize;

    return (
      <td
        ref={ref}
        data-slot="table-cell"
        data-node-id="1999:9350"
        data-state={state ?? "default"}
        data-size={resolvedSize}
        className={cn(
          "whitespace-nowrap px-xs align-middle text-sm font-normal text-foreground transition-colors duration-150",
          resolvedSize === "comfortable" ? "py-sm" : "py-[7.5px]",
          getTextAlignClass(align),
          state === "hover" && "bg-muted",
          state === "active" && "bg-foreground/[0.08]",
          className
        )}
        {...props}
      >
        {description != null ? (
          <div
            className={cn(
              "flex min-h-[45px] flex-col justify-center",
              (align === "end" || align === "right") && "items-end",
              align === "center" && "items-center"
            )}
          >
            <div className="text-sm font-normal text-foreground">{children}</div>
            <div className="text-xs font-normal text-muted-foreground">
              {description}
            </div>
          </div>
        ) : (
          children
        )}
      </td>
    );
  }
);
TableCell.displayName = "TableCell";

export const TableCaption = React.forwardRef<
  HTMLTableCaptionElement,
  React.HTMLAttributes<HTMLTableCaptionElement>
>(({ className, ...props }, ref) => (
  <caption
    ref={ref}
    data-slot="table-caption"
    data-node-id="4261:610"
    className={cn("py-sm text-xs text-muted-foreground", className)}
    {...props}
  />
));
TableCaption.displayName = "TableCaption";
