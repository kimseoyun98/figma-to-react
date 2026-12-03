import * as React from "react";
import { cn } from "../../lib/utils";
import { ArrowDownIcon, ArrowUpDownIcon, ArrowUpIcon } from "./icons";

/**
 * Table — P.V UI Kit Table 컴포넌트 (Page 1953:9036, Node 1953:12834)
 *
 * 구성:
 * - Table: 반응형 가로 스크롤 래퍼 + 테이블 요소 (14px Pretendard, border-collapse)
 * - TableHeader: 상단 헤더 그룹 (`thead`, `border-b border-border`)
 * - TableBody: 본문 행 그룹 (`tbody`)
 * - TableFooter: 합계/요약 푸터 (`tfoot`, `bg-muted/50 font-medium border-t`)
 * - TableRow: 행 요소 (`tr`, 호버 및 `data-[state=selected]` 하이라이트, SEED 150ms 트랜지션)
 * - TableHead: 헤더 셀 (`th`, 36px 높이, 8px 패딩, 정렬 버튼 및 방향 아이콘 지원)
 * - TableCell: 데이터 셀 (`td`, 35~36px 기본 높이 / 2줄 텍스트 지원, align 옵션)
 * - TableCaption: 테이블 설명 캡션
 */

export interface TableProps extends React.HTMLAttributes<HTMLTableElement> {
  /** 외곽 보더 및 라운드 컨테이너 래핑 여부 */
  bordered?: boolean;
}

export const Table = React.forwardRef<HTMLTableElement, TableProps>(
  ({ className, bordered = false, ...props }, ref) => (
    <div
      data-node-id="1953:12834"
      className={cn(
        "relative w-full overflow-x-auto",
        bordered && "rounded-radius border border-border bg-card"
      )}
    >
      <table
        ref={ref}
        className={cn("w-full caption-bottom text-sm border-collapse", className)}
        {...props}
      />
    </div>
  )
);
Table.displayName = "Table";

export const TableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <thead
    ref={ref}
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
    className={cn(
      "border-t border-border bg-secondary/50 font-medium text-foreground [&>tr]:last:border-b-0",
      className
    )}
    {...props}
  />
));
TableFooter.displayName = "TableFooter";

export interface TableRowProps
  extends React.HTMLAttributes<HTMLTableRowElement> {
  selected?: boolean;
}

export const TableRow = React.forwardRef<HTMLTableRowElement, TableRowProps>(
  ({ className, selected, ...props }, ref) => (
    <tr
      ref={ref}
      data-state={selected ? "selected" : undefined}
      className={cn(
        "border-b border-border transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
        "hover:bg-secondary/60 data-[state=selected]:bg-secondary",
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
  align?: "left" | "center" | "right";
  sortable?: boolean;
  sortDirection?: TableSortDirection;
  onSort?: () => void;
}

export const TableHead = React.forwardRef<HTMLTableCellElement, TableHeadProps>(
  (
    {
      className,
      align = "left",
      sortable = false,
      sortDirection = false,
      onSort,
      children,
      ...props
    },
    ref
  ) => {
    const alignClass =
      align === "right"
        ? "text-right"
        : align === "center"
        ? "text-center"
        : "text-left";

    if (sortable) {
      return (
        <th
          ref={ref}
          data-node-id="1999:9233"
          aria-sort={
            sortDirection === "asc"
              ? "ascending"
              : sortDirection === "desc"
              ? "descending"
              : "none"
          }
          className={cn(
            "h-9 px-2 align-middle text-sm font-medium text-muted-foreground select-none",
            alignClass,
            className
          )}
          {...props}
        >
          <button
            type="button"
            onClick={onSort}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 -mx-1.5 text-sm font-medium transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)] active:scale-[0.98]",
              "hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              sortDirection && "text-foreground bg-secondary/80",
              align === "right" && "flex-row-reverse ml-auto"
            )}
          >
            <span>{children}</span>
            {sortDirection === "asc" ? (
              <ArrowUpIcon className="size-3.5 text-foreground" />
            ) : sortDirection === "desc" ? (
              <ArrowDownIcon className="size-3.5 text-foreground" />
            ) : (
              <ArrowUpDownIcon className="size-3.5 text-muted-foreground opacity-60" />
            )}
          </button>
        </th>
      );
    }

    return (
      <th
        ref={ref}
        data-node-id="1999:9233"
        className={cn(
          "h-9 px-2 align-middle text-sm font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0",
          alignClass,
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
  align?: "left" | "center" | "right";
  /** 보조 설명(2줄 셀) 표시 시 사용 */
  description?: React.ReactNode;
}

export const TableCell = React.forwardRef<HTMLTableCellElement, TableCellProps>(
  ({ className, align = "left", description, children, ...props }, ref) => (
    <td
      ref={ref}
      data-node-id="1999:9350"
      className={cn(
        "px-2 py-2 align-middle text-sm text-foreground [&:has([role=checkbox])]:pr-0",
        align === "right" && "text-right",
        align === "center" && "text-center",
        align === "left" && "text-left",
        className
      )}
      {...props}
    >
      {description ? (
        <div className="flex flex-col gap-0.5 leading-snug">
          <div className="font-medium text-foreground">{children}</div>
          <div className="text-xs text-muted-foreground">{description}</div>
        </div>
      ) : (
        children
      )}
    </td>
  )
);
TableCell.displayName = "TableCell";

export const TableCaption = React.forwardRef<
  HTMLTableCaptionElement,
  React.HTMLAttributes<HTMLTableCaptionElement>
>(({ className, ...props }, ref) => (
  <caption
    ref={ref}
    className={cn("mt-3 text-xs text-muted-foreground", className)}
    {...props}
  />
));
TableCaption.displayName = "TableCaption";
