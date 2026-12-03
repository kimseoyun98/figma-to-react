import * as React from "react";
import { SquareDashed } from "lucide-react";
import { cn } from "../../lib/utils";
import {
  ChevronDownIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  SpinnerIcon,
} from "./icons";

/**
 * Marker — P.V UI Kit Marker 패밀리 (Page `2228:14120`).
 *
 * ### Figma 1:1 구성 (`PUB=2428280273298549984`)
 * 1. `Marker` (`Marker Default`, `2229:15915`):
 *    - `variant`: `horizontal` / `vertical` / `button` (우측 ChevronRight) / `link` (밑줄 텍스트) / `spinner` (`SpinnerIcon` + 텍스트)
 *    - `state`: `default` / `hover` (`#000000`) / `focus` (`rounded-[4px] bg-card ring-2 ring-ring`)
 * 2. `MarkerBorder` (`2294:12183`): 하단 1px 보더가 있는 마커 행 (`pb-xs border-b border-border`)
 * 3. `MarkerSeparator` (`2229:16016`): 좌우 1px 구분선 + 중앙 마커 (`default` / `button` / `link` × `default` / `hover` / `focus`)
 * 4. `MarkerAccordion` (`2229:16066`): `py-sm` (12px) 상하 여백의 접기/펼치기 마커 행 (`Closed` ChevronDown / `Open` ChevronUp × `default` / `hover` / `focus`)
 *
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=2229-15915
 */

export type MarkerVariant =
  | "horizontal"
  | "button"
  | "spinner"
  | "link"
  | "vertical";
export type MarkerState = "default" | "hover" | "focus";

export interface MarkerProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: MarkerVariant;
  state?: MarkerState;
  icon?: React.ReactNode;
  showIcon?: boolean;
  text?: React.ReactNode;
  rightSlot?: React.ReactNode;
  href?: string;
  disabled?: boolean;
}

export const Marker = React.forwardRef<HTMLDivElement, MarkerProps>(
  (
    {
      variant = "horizontal",
      state = "default",
      icon,
      showIcon = true,
      text = "Marker text",
      rightSlot,
      href,
      disabled = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const isInteractive =
      variant === "button" || variant === "link" || Boolean(href);
    const isHover = state === "hover";
    const isFocus = state === "focus";

    const resolvedIcon =
      variant === "spinner" ? (
        <SpinnerIcon className="size-md shrink-0 animate-spin text-muted-foreground" />
      ) : (
        icon ?? <SquareDashed className="size-md shrink-0" />
      );

    const textColorClass = cn(
      "truncate text-sm font-normal leading-5 transition-colors",
      isHover ? "text-foreground" : "text-muted-foreground",
      isInteractive && "group-hover:text-foreground",
      variant === "link" &&
        cn(
          "border-b pb-px",
          isHover
            ? "border-foreground"
            : "border-muted-foreground group-hover:border-foreground"
        )
    );

    const iconColorClass = cn(
      "inline-flex shrink-0 items-center justify-center transition-colors [&_svg]:size-md",
      isHover ? "text-foreground" : "text-muted-foreground",
      isInteractive && "group-hover:text-foreground"
    );

    const content = children ? (
      children
    ) : variant === "vertical" ? (
      <div className="flex flex-col items-center gap-xs">
        {showIcon ? <span className={iconColorClass}>{resolvedIcon}</span> : null}
        <span className={textColorClass}>{text}</span>
      </div>
    ) : (
      <>
        <div className="flex min-w-0 items-center gap-xs">
          {showIcon ? <span className={iconColorClass}>{resolvedIcon}</span> : null}
          {variant === "link" && href ? (
            <a href={href} className={textColorClass}>
              {text}
            </a>
          ) : (
            <span className={textColorClass}>{text}</span>
          )}
        </div>

        {rightSlot ? (
          <div className="ml-auto shrink-0">{rightSlot}</div>
        ) : variant === "button" ? (
          <ChevronRightIcon
            className={cn(
              "ml-auto size-md shrink-0 transition-all duration-150",
              isHover
                ? "text-foreground"
                : "text-muted-foreground group-hover:translate-x-0.5 group-hover:text-foreground"
            )}
          />
        ) : null}
      </>
    );

    return (
      <div
        ref={ref}
        tabIndex={isInteractive && !disabled ? 0 : undefined}
        role={variant === "button" ? "button" : undefined}
        data-slot="marker"
        data-node-id="2229:15915"
        data-variant={variant}
        data-state={state}
        className={cn(
          "group flex w-full select-none items-center gap-xs text-sm outline-none transition-colors",
          variant === "vertical" && "justify-center",
          isInteractive &&
            "cursor-pointer rounded-[4px] focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-ring",
          isFocus && "rounded-[4px] bg-card ring-2 ring-ring",
          disabled && "pointer-events-none opacity-50",
          className
        )}
        {...props}
      >
        {content}
      </div>
    );
  }
);
Marker.displayName = "Marker";

// ================= MarkerBorder (2294:12183) =================
export interface MarkerBorderProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  showIcon?: boolean;
  text?: React.ReactNode;
}

export const MarkerBorder = React.forwardRef<HTMLDivElement, MarkerBorderProps>(
  (
    {
      icon,
      showIcon = true,
      text = "Marker text",
      className,
      children,
      ...props
    },
    ref
  ) => (
    <div
      ref={ref}
      data-slot="marker-border"
      data-node-id="2294:12183"
      className={cn(
        "flex w-full items-center gap-xs border-b border-border pb-xs text-sm text-muted-foreground",
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          {showIcon ? (
            <span className="inline-flex shrink-0 items-center [&_svg]:size-md">
              {icon ?? <SquareDashed className="size-md" />}
            </span>
          ) : null}
          <span className="truncate font-normal leading-5">{text}</span>
        </>
      )}
    </div>
  )
);
MarkerBorder.displayName = "MarkerBorder";

// ================= MarkerSeparator (2229:16016) =================
export type MarkerSeparatorVariant = "default" | "button" | "link";

export interface MarkerSeparatorProps
  extends React.HTMLAttributes<HTMLDivElement> {
  variant?: MarkerSeparatorVariant;
  state?: MarkerState;
  icon?: React.ReactNode;
  showIcon?: boolean;
  text?: React.ReactNode;
  onAction?: () => void;
}

export const MarkerSeparator = React.forwardRef<
  HTMLDivElement,
  MarkerSeparatorProps
>(
  (
    {
      variant = "default",
      state = "default",
      icon,
      showIcon = true,
      text = "Border text",
      onAction,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const isHover = state === "hover";
    const isFocus = state === "focus";
    const resolvedIcon = icon ?? <SquareDashed className="size-md shrink-0" />;

    return (
      <div
        ref={ref}
        role="separator"
        data-slot="marker-separator"
        data-node-id="2229:16016"
        data-variant={variant}
        data-state={state}
        className={cn("flex w-full items-center gap-xs", className)}
        {...props}
      >
        <div className="h-px flex-1 bg-border" />
        {children ? (
          children
        ) : variant === "button" ? (
          <button
            type="button"
            onClick={onAction}
            className="inline-flex h-2xl shrink-0 items-center gap-1.5 rounded-radius border border-border bg-card px-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {showIcon ? (
              <span className="inline-flex shrink-0 [&_svg]:size-md">
                {resolvedIcon}
              </span>
            ) : null}
            <span>{text}</span>
          </button>
        ) : variant === "link" ? (
          <button
            type="button"
            onClick={onAction}
            className={cn(
              "group inline-flex shrink-0 items-center gap-xs rounded-[4px] text-sm font-normal leading-5 outline-none transition-colors focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-ring",
              isHover || isFocus
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground",
              isFocus && "bg-card ring-2 ring-ring"
            )}
          >
            {showIcon ? (
              <span className="inline-flex shrink-0 [&_svg]:size-md">
                {resolvedIcon}
              </span>
            ) : null}
            <span
              className={cn(
                "border-b pb-px",
                isHover || isFocus
                  ? "border-foreground"
                  : "border-muted-foreground group-hover:border-foreground"
              )}
            >
              {text}
            </span>
          </button>
        ) : (
          <span className="inline-flex shrink-0 items-center gap-xs text-sm font-normal leading-5 text-muted-foreground">
            {showIcon ? (
              <span className="inline-flex shrink-0 [&_svg]:size-md">
                {resolvedIcon}
              </span>
            ) : null}
            <span>{text}</span>
          </span>
        )}
        <div className="h-px flex-1 bg-border" />
      </div>
    );
  }
);
MarkerSeparator.displayName = "MarkerSeparator";

// ================= MarkerAccordion (2229:16066) =================
export interface MarkerAccordionProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  state?: MarkerState;
  icon?: React.ReactNode;
  showIcon?: boolean;
  text?: React.ReactNode;
}

export const MarkerAccordion = React.forwardRef<
  HTMLDivElement,
  MarkerAccordionProps
>(
  (
    {
      open: controlledOpen,
      defaultOpen = false,
      onOpenChange,
      state = "default",
      icon,
      showIcon = true,
      text = "Marker text",
      className,
      children,
      ...props
    },
    ref
  ) => {
    const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
    const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;

    const toggle = () => {
      const next = !isOpen;
      if (controlledOpen === undefined) setInternalOpen(next);
      onOpenChange?.(next);
    };

    const isHover = state === "hover";
    const isFocus = state === "focus";
    const resolvedIcon = icon ?? <SquareDashed className="size-md shrink-0" />;

    return (
      <div
        ref={ref}
        data-slot="marker-accordion"
        data-node-id="2229:16066"
        data-open={isOpen ? "true" : "false"}
        data-state={state}
        className={cn("flex w-full flex-col", className)}
        {...props}
      >
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={toggle}
          className={cn(
            "group flex w-full items-center justify-between gap-xs rounded-[4px] py-sm text-sm font-normal leading-5 outline-none transition-colors focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-ring",
            isHover
              ? "text-foreground"
              : "text-muted-foreground hover:text-foreground",
            isFocus && "bg-card ring-2 ring-ring"
          )}
        >
          <span className="flex min-w-0 items-center gap-xs">
            {showIcon ? (
              <span className="inline-flex shrink-0 [&_svg]:size-md">
                {resolvedIcon}
              </span>
            ) : null}
            <span
              className={cn(
                "truncate",
                isHover && "underline underline-offset-4"
              )}
            >
              {text}
            </span>
          </span>
          {isOpen ? (
            <ChevronUpIcon className="size-md shrink-0" />
          ) : (
            <ChevronDownIcon className="size-md shrink-0" />
          )}
        </button>
        {isOpen && children ? (
          <div className="pb-sm text-sm text-muted-foreground">{children}</div>
        ) : null}
      </div>
    );
  }
);
MarkerAccordion.displayName = "MarkerAccordion";
