import * as React from "react";
import { cn } from "../../lib/utils";
import { ChevronDownIcon } from "./icons";

export interface NavigationMenuProps extends React.HTMLAttributes<HTMLElement> {
  viewport?: boolean;
}

export const NavigationMenu = React.forwardRef<HTMLElement, NavigationMenuProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <nav
        ref={ref}
        aria-label="Main Navigation"
        className={cn(
          "relative z-10 flex max-w-max flex-1 items-center justify-center select-none",
          className
        )}
        {...props}
      >
        {children}
      </nav>
    );
  }
);
NavigationMenu.displayName = "NavigationMenu";

export const NavigationMenuList = React.forwardRef<
  HTMLUListElement,
  React.HTMLAttributes<HTMLUListElement>
>(({ className, ...props }, ref) => (
  <ul
    ref={ref}
    className={cn(
      "group flex flex-1 list-none items-center justify-center gap-1",
      className
    )}
    {...props}
  />
));
NavigationMenuList.displayName = "NavigationMenuList";

export const NavigationMenuItem = React.forwardRef<
  HTMLLIElement,
  React.HTMLAttributes<HTMLLIElement>
>(({ className, ...props }, ref) => (
  <li ref={ref} className={cn("relative", className)} {...props} />
));
NavigationMenuItem.displayName = "NavigationMenuItem";

export interface NavigationMenuTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  leftIcon?: React.ReactNode;
  showChevron?: boolean;
  isOpen?: boolean;
}

export const NavigationMenuTrigger = React.forwardRef<
  HTMLButtonElement,
  NavigationMenuTriggerProps
>(
  (
    {
      className,
      children,
      leftIcon,
      showChevron = true,
      isOpen = false,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type="button"
        aria-expanded={isOpen}
        data-state={isOpen ? "open" : "closed"}
        className={cn(
          "group inline-flex h-8 w-max items-center justify-center gap-2 rounded-[10px] px-2.5 py-1.5 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-muted focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring/40 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
          isOpen && "bg-muted",
          className
        )}
        {...props}
      >
        {leftIcon && <span className="shrink-0">{leftIcon}</span>}
        <span>{children}</span>
        {showChevron && (
          <ChevronDownIcon
            size={16}
            aria-hidden="true"
            className={cn(
              "shrink-0 text-muted-foreground transition-transform duration-200",
              isOpen && "rotate-180 text-foreground"
            )}
          />
        )}
      </button>
    );
  }
);
NavigationMenuTrigger.displayName = "NavigationMenuTrigger";

export interface NavigationMenuContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  isOpen?: boolean;
}

export const NavigationMenuContent = React.forwardRef<
  HTMLDivElement,
  NavigationMenuContentProps
>(({ className, isOpen = true, children, ...props }, ref) => {
  if (!isOpen) return null;

  return (
    <div
      ref={ref}
      data-state={isOpen ? "open" : "closed"}
      className={cn(
        "absolute top-full left-0 mt-1.5 min-w-[240px] overflow-hidden rounded-[12px] border border-border bg-popover p-2 text-popover-foreground shadow-lg backdrop-blur-xs transition-all duration-150 animate-in fade-in-0 zoom-in-95",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});
NavigationMenuContent.displayName = "NavigationMenuContent";

export interface NavigationMenuLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "title"> {
  active?: boolean;
  leftIcon?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
}

export const NavigationMenuLink = React.forwardRef<
  HTMLAnchorElement,
  NavigationMenuLinkProps
>(
  (
    {
      className,
      active = false,
      leftIcon,
      title,
      description,
      children,
      ...props
    },
    ref
  ) => {
    // If title/description pattern
    if (title || description) {
      return (
        <a
          ref={ref}
          data-active={active}
          className={cn(
            "group flex items-start gap-3 rounded-[10px] p-2 text-sm select-none transition-colors duration-150 hover:bg-muted active:scale-[0.99]",
            active && "bg-muted font-medium text-primary",
            className
          )}
          {...props}
        >
          {leftIcon && (
            <div className="mt-0.5 flex size-4 shrink-0 items-center justify-center text-muted-foreground transition-colors group-hover:text-foreground">
              {leftIcon}
            </div>
          )}
          <div className="flex flex-col gap-0.5 min-w-0 flex-1">
            <span className="truncate text-sm font-medium leading-5 text-foreground">
              {title}
            </span>
            {description && (
              <span className="truncate text-xs leading-4 text-muted-foreground group-hover:text-muted-foreground/90">
                {description}
              </span>
            )}
          </div>
        </a>
      );
    }

    return (
      <a
        ref={ref}
        data-active={active}
        className={cn(
          "group inline-flex h-8 w-max items-center justify-center gap-2 rounded-[10px] px-2.5 py-1.5 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-muted focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring/40 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
          active && "bg-muted font-semibold text-primary",
          className
        )}
        {...props}
      >
        {leftIcon && <span className="shrink-0">{leftIcon}</span>}
        {children}
      </a>
    );
  }
);
NavigationMenuLink.displayName = "NavigationMenuLink";
