import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * Item — P.V UI Kit Item 컴포넌트 (Page `1999:10097`, ComponentSet `1999:10197`).
 *
 * ### Figma 1:1 스펙 (`PUB=2428280273298549984`)
 * - **Sizes (3종)**:
 *   - `default`: `min-h-[64px]`, `px-sm py-2.5` (`10px 12px`), `gap-md` (`16px`), Title `14/20 w500`, Description `14/20 w400 muted`
 *   - `small`: `min-h-[56px]`, `px-2.5 py-xs` (`8px 10px`), `gap-xs` (`8px`), Title `14/20 w500`, Description `14/20 w400 muted`
 *   - `xsmall`: `min-h-[56px]`, `px-2.5 py-xs` (`8px 10px`), `gap-xs` (`8px`), Title `14/20 w500`, Description `12/16 w400 muted`
 * - **Variants (3종)**:
 *   - `default`: `bg-transparent` (호버 시 `bg-muted`)
 *   - `outline`: `border border-border bg-card` (호버 시 `bg-muted/50`)
 *   - `muted`: `bg-muted` (`#f5f5f5`, 호버 시 `bg-muted/80`)
 * - **Interaction (3종)**:
 *   - `none`: 정적 표시
 *   - `default`: 인터랙티브 호버/클릭 지원 (shadcn `asChild` 대응)
 *   - `hover`: 정적 호버 상태 강제 프리뷰
 *
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1999-10197
 */

export type ItemSize = "default" | "small" | "xsmall";
export type ItemVariant = "default" | "outline" | "muted";
export type ItemInteraction = "none" | "default" | "hover";

export interface ItemProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  size?: ItemSize;
  variant?: ItemVariant;
  interaction?: ItemInteraction;
  title?: React.ReactNode;
  description?: React.ReactNode;
  leftSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
  disabled?: boolean;
}

export const Item = React.forwardRef<HTMLDivElement, ItemProps>(
  (
    {
      size = "default",
      variant = "default",
      interaction = "default",
      title,
      description,
      leftSlot,
      rightSlot,
      disabled = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const isInteractive = interaction !== "none" && !disabled;
    const isForcedHover = interaction === "hover";

    return (
      <div
        ref={ref}
        data-slot="item"
        data-node-id="1999:10197"
        data-size={size}
        data-variant={variant}
        data-interaction={interaction}
        data-interactive={isInteractive ? "true" : "false"}
        aria-disabled={disabled || undefined}
        className={cn(
          "flex w-full items-center rounded-radius transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
          // Sizes (Figma 1999:10197)
          size === "default" && "min-h-16 gap-md px-sm py-2.5",
          size === "small" && "min-h-14 gap-xs px-2.5 py-xs",
          size === "xsmall" && "min-h-14 gap-xs px-2.5 py-xs",
          // Variants (Figma 1999:10197)
          variant === "default" && "bg-transparent",
          variant === "outline" && "border border-border bg-card",
          variant === "muted" && "bg-muted",
          // Forced Hover state preview
          isForcedHover && variant === "default" && "bg-muted",
          isForcedHover && variant === "outline" && "bg-muted/50",
          isForcedHover && variant === "muted" && "bg-foreground/10",
          // Interactive hover
          isInteractive && [
            "cursor-pointer select-none",
            variant === "default" && "hover:bg-muted",
            variant === "outline" && "hover:bg-muted/50",
            variant === "muted" && "hover:bg-foreground/10",
          ],
          disabled && "pointer-events-none opacity-50",
          className
        )}
        {...props}
      >
        {children ? (
          children
        ) : (
          <>
            {leftSlot ? (
              <div className="flex shrink-0 items-center justify-center">
                {leftSlot}
              </div>
            ) : null}
            <div className="flex min-w-0 flex-1 flex-col justify-center gap-3xs">
              {title != null ? (
                <span className="truncate text-sm font-medium leading-5 text-foreground">
                  {title}
                </span>
              ) : null}
              {description != null ? (
                <span
                  className={cn(
                    "truncate text-muted-foreground",
                    size === "xsmall"
                      ? "text-xs font-normal leading-4"
                      : "text-sm font-normal leading-5"
                  )}
                >
                  {description}
                </span>
              ) : null}
            </div>
            {rightSlot ? (
              <div className="ml-auto flex shrink-0 items-center justify-center">
                {rightSlot}
              </div>
            ) : null}
          </>
        )}
      </div>
    );
  }
);
Item.displayName = "Item";

export const ItemTitle = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    data-slot="item-title"
    className={cn(
      "truncate text-sm font-medium leading-5 text-foreground",
      className
    )}
    {...props}
  />
));
ItemTitle.displayName = "ItemTitle";

export const ItemDescription = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    data-slot="item-description"
    className={cn(
      "truncate text-sm font-normal leading-5 text-muted-foreground",
      className
    )}
    {...props}
  />
));
ItemDescription.displayName = "ItemDescription";
