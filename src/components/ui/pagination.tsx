import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { ChevronLeftIcon, ChevronRightIcon, MoreHorizontalIcon } from "./icons";

/**
 * Pagination — P.V UI Kit Pagination 컴포넌트 (Page `1953:9022`, Node `1962:14050`).
 *
 * Figma 스펙:
 * - `Pagination` (`1962:14050`): 가로 플렉스, `gap-xs` (8px), Prev/Next 고스트 버튼(`36×28` / `h-2xl`, `rounded-radius` 10px)
 * - `Pagination Number Button` (`1953:17986`): `h-2xl min-w-2xl` (32×32px), `px-2.5`, `rounded-radius` (10px), `text-sm font-medium leading-5` (14/20px w500)
 *   - `Active: On` (`1953:17987`): `border border-border bg-background text-foreground` (`1px #e5e5e5`, `#ffffff`)
 *   - `Active: Off` (`1953:17989`): 테두리 없는 투명 고스트(`hover:bg-muted`)
 * - `Pagination Ellipsis` (`1957:49237`): `size-2xl` (32×32px), `rounded-radius` (10px), `MoreHorizontalIcon` (16×16)
 *
 * ### 상태 진리표 (Pagination Number Button Truth Table)
 * | Active | Border          | Background      | Text              |
 * |--------|-----------------|-----------------|-------------------|
 * | `true` | `border-border` | `bg-background` | `text-foreground` |
 * | `false`| transparent     | transparent (`hover:bg-muted`) | `text-foreground` |
 */
const paginationItemVariants = cva(
  "inline-flex h-2xl min-w-2xl shrink-0 cursor-pointer select-none items-center justify-center rounded-radius px-2.5 text-sm font-medium leading-5 text-foreground outline-none transition-colors duration-150 " +
    "focus-visible:ring-2 focus-visible:ring-ring " +
    "disabled:pointer-events-none disabled:opacity-40",
  {
    variants: {
      active: {
        true: "border border-border bg-background text-foreground",
        false: "border border-transparent bg-transparent text-foreground hover:bg-muted",
      },
    },
    defaultVariants: { active: false },
  }
);

export type PaginationItem = number | "ellipsis";

export function getPaginationItems(
  page: number,
  pageCount: number,
  siblingCount = 1,
  boundaryCount = 1
): PaginationItem[] {
  const range = (from: number, to: number) =>
    Array.from({ length: Math.max(0, to - from + 1) }, (_, i) => from + i);
  const total = boundaryCount * 2 + siblingCount * 2 + 3;
  if (pageCount <= total) return range(1, pageCount);

  const start = range(1, boundaryCount);
  const end = range(pageCount - boundaryCount + 1, pageCount);
  const siblingStart = Math.max(
    Math.min(page - siblingCount, pageCount - boundaryCount - siblingCount * 2 - 1),
    boundaryCount + 2
  );
  const siblingEnd = siblingStart + siblingCount * 2;
  const items: PaginationItem[] = [...start];
  items.push(siblingStart > boundaryCount + 2 ? "ellipsis" : boundaryCount + 1);
  items.push(...range(siblingStart, siblingEnd));
  items.push(siblingEnd < pageCount - boundaryCount - 1 ? "ellipsis" : pageCount - boundaryCount);
  items.push(...end);
  return items;
}

export interface PaginationButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

/** 단일 페이지 번호 버튼 (Figma `Pagination Number Button` `1953:17986`) */
const PaginationButton = React.forwardRef<HTMLButtonElement, PaginationButtonProps>(
  ({ className, active = false, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      aria-current={active ? "page" : undefined}
      data-slot="pagination-button"
      data-active={active}
      data-node-id="1953:17986"
      className={cn(paginationItemVariants({ active }), className)}
      {...props}
    />
  )
);
PaginationButton.displayName = "PaginationButton";

/** 생략 기호 (Figma `Pagination Ellipsis` `1957:49237`) */
const PaginationEllipsis = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    aria-hidden="true"
    data-slot="pagination-ellipsis"
    data-node-id="1957:49237"
    className={cn(
      "inline-flex size-2xl shrink-0 select-none items-center justify-center rounded-radius text-foreground",
      className
    )}
    {...props}
  >
    <MoreHorizontalIcon size={16} />
  </span>
));
PaginationEllipsis.displayName = "PaginationEllipsis";

export interface PaginationProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  pageCount: number;
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  siblingCount?: number;
  boundaryCount?: number;
  /** 이전/다음 화살표 버튼 표시 여부 (기본 true) */
  showControls?: boolean;
}

const Pagination = React.forwardRef<HTMLElement, PaginationProps>(
  (
    {
      pageCount,
      page,
      defaultPage = 1,
      onPageChange,
      siblingCount = 1,
      boundaryCount = 1,
      showControls = true,
      className,
      ...props
    },
    ref
  ) => {
    const isControlled = page !== undefined;
    const [internal, setInternal] = React.useState(defaultPage);
    const current = Math.min(Math.max(isControlled ? page : internal, 1), pageCount);

    const go = (p: number) => {
      const next = Math.min(Math.max(p, 1), pageCount);
      if (!isControlled) setInternal(next);
      onPageChange?.(next);
    };

    const items = getPaginationItems(current, pageCount, siblingCount, boundaryCount);

    return (
      <nav
        ref={ref}
        aria-label="페이지네이션"
        data-slot="pagination"
        data-node-id="1962:14050"
        className={cn("inline-flex items-center gap-xs", className)}
        {...props}
      >
        {showControls && (
          <button
            type="button"
            aria-label="이전 페이지"
            disabled={current <= 1}
            onClick={() => go(current - 1)}
            data-slot="pagination-previous"
            className={cn(
              "inline-flex h-7 w-9 shrink-0 cursor-pointer items-center justify-center rounded-radius bg-transparent text-foreground outline-none transition-colors duration-150",
              "hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40"
            )}
          >
            <ChevronLeftIcon size={16} />
          </button>
        )}

        <div className="flex items-center gap-xs">
          {items.map((item, i) =>
            item === "ellipsis" ? (
              <PaginationEllipsis key={`e-${i}`} />
            ) : (
              <PaginationButton
                key={item}
                active={item === current}
                aria-label={`${item} 페이지`}
                onClick={() => go(item)}
              >
                {item}
              </PaginationButton>
            )
          )}
        </div>

        {showControls && (
          <button
            type="button"
            aria-label="다음 페이지"
            disabled={current >= pageCount}
            onClick={() => go(current + 1)}
            data-slot="pagination-next"
            className={cn(
              "inline-flex h-7 w-9 shrink-0 cursor-pointer items-center justify-center rounded-radius bg-transparent text-foreground outline-none transition-colors duration-150",
              "hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40"
            )}
          >
            <ChevronRightIcon size={16} />
          </button>
        )}
      </nav>
    );
  }
);
Pagination.displayName = "Pagination";

export { Pagination, PaginationButton, PaginationEllipsis, paginationItemVariants };
