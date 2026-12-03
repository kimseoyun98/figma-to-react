import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { PanelLeftIcon } from "./icons";

/**
 * Sidebar — P.V UI Kit Sidebar 컴포넌트 (Page `2047:13020`).
 *
 * Figma 컴포넌트 매핑:
 * - `Sidebar - With Children` (`2351:3044`): `240px` (`15rem`), `bg-sidebar` (`#fafafa`), `border-r border-sidebar-border` (`#e5e5e5`), `text-sidebar-foreground` (`#404040`)
 * - `Sidebar - Collapsed` (`2351:3048`): `52px` (`3.25rem`), `p-xs` (8px), `Sidebar Item / Collapsed` (`2047:13456`) `36×36` (`size-9`, `rounded-radius-md`, Active `bg-sidebar-accent`)
 * - `Sidebar Item / Expanded / 1st Level` (`2047:13506`): `h-2xl` (32px), `px-sm py-2xs` (12px/4px), `gap-xs` (8px), `rounded-radius-md` (8px), `text-sm font-normal leading-5 text-sidebar-foreground` (`14/20px w400 #404040`), Active `bg-sidebar-accent` (`#f5f5f5`), Focus `ring-2 ring-sidebar-ring` (`#d4d4d4`)
 * - `Sidebar Item / Expanded / 2nd Level` (`2047:13613`): `border-l border-sidebar-border`, `h-7` (28px), `rounded-radius-sm` (6px), `text-sm font-normal leading-5 text-sidebar-foreground`, Active `bg-sidebar-accent`
 * - `Sidebar Group Label` (`2047:13640`): `h-2xl` (32px), `px-sm py-xs` (12px/8px), `text-xs font-medium leading-4 text-sidebar-foreground` (`12/16px w500 #404040`)
 * - `Sidebar Badge` (`2047:13471`): `h-[22px] min-w-[22px] px-xs py-[3px] rounded-radius` (10px), `text-xs font-semibold leading-4`, `variant="default"` (`bg-sidebar text-sidebar-foreground`) | `variant="primary"` (`bg-sidebar-primary text-sidebar-primary-foreground`)
 * - `.Sidebar Mini Button` (`2047:13662`): `size-md` (16×16), 아이콘 `12×12`, `rounded-radius-full`, hover `bg-sidebar-accent`
 * - `SidebarTrigger` (`4069:8149`): `size-7` (28×28), `rounded-radius-md` (8px), `border border-border bg-background`
 */

const SIDEBAR_WIDTH = "15rem"; // 240px (Figma 2351:3044)
const SIDEBAR_WIDTH_ICON = "3.25rem"; // 52px (Figma 2351:3048)
const SIDEBAR_KEYBOARD_SHORTCUT = "b";

interface SidebarContextValue {
  state: "expanded" | "collapsed";
  open: boolean;
  setOpen: (open: boolean) => void;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  isMobile: boolean;
  toggleSidebar: () => void;
}

const SidebarContext = React.createContext<SidebarContextValue | null>(null);

export function useSidebar() {
  const context = React.useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.");
  }
  return context;
}

export interface SidebarProviderProps
  extends React.HTMLAttributes<HTMLDivElement> {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export const SidebarProvider = React.forwardRef<
  HTMLDivElement,
  SidebarProviderProps
>(
  (
    {
      defaultOpen = true,
      open: openProp,
      onOpenChange: setOpenProp,
      className,
      style,
      children,
      ...props
    },
    ref
  ) => {
    const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
    const [openMobile, setOpenMobile] = React.useState(false);
    const [isMobile, setIsMobile] = React.useState(false);

    const open = openProp !== undefined ? openProp : internalOpen;
    const setOpen = React.useCallback(
      (value: boolean | ((value: boolean) => boolean)) => {
        const next = typeof value === "function" ? value(open) : value;
        if (setOpenProp) {
          setOpenProp(next);
        } else {
          setInternalOpen(next);
        }
      },
      [open, setOpenProp]
    );

    const toggleSidebar = React.useCallback(() => {
      if (isMobile) {
        setOpenMobile((prev) => !prev);
      } else {
        setOpen((prev) => !prev);
      }
    }, [isMobile, setOpen]);

    React.useEffect(() => {
      const checkMobile = () => {
        setIsMobile(window.innerWidth < 768);
      };
      checkMobile();
      window.addEventListener("resize", checkMobile);
      return () => window.removeEventListener("resize", checkMobile);
    }, []);

    React.useEffect(() => {
      const handleKeyDown = (event: KeyboardEvent) => {
        if (
          event.key === SIDEBAR_KEYBOARD_SHORTCUT &&
          (event.metaKey || event.ctrlKey)
        ) {
          event.preventDefault();
          toggleSidebar();
        }
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }, [toggleSidebar]);

    const state = open ? "expanded" : "collapsed";

    const contextValue = React.useMemo<SidebarContextValue>(
      () => ({
        state,
        open,
        setOpen,
        isMobile,
        openMobile,
        setOpenMobile,
        toggleSidebar,
      }),
      [state, open, setOpen, isMobile, openMobile, toggleSidebar]
    );

    return (
      <SidebarContext.Provider value={contextValue}>
        <div
          ref={ref}
          data-slot="sidebar-wrapper"
          style={
            {
              "--sidebar-width": SIDEBAR_WIDTH,
              "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
              ...style,
            } as React.CSSProperties
          }
          className={cn(
            "group/sidebar-wrapper flex min-h-full w-full text-foreground",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </SidebarContext.Provider>
    );
  }
);
SidebarProvider.displayName = "SidebarProvider";

// ================= Sidebar =================
export interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: "left" | "right";
  variant?: "sidebar" | "floating" | "inset";
  collapsible?: "offcanvas" | "icon" | "none";
}

export const Sidebar = React.forwardRef<HTMLDivElement, SidebarProps>(
  (
    {
      side = "left",
      variant = "sidebar",
      collapsible = "icon",
      className,
      children,
      ...props
    },
    ref
  ) => {
    const { isMobile, state, openMobile, setOpenMobile } = useSidebar();

    if (collapsible === "none") {
      return (
        <aside
          ref={ref}
          data-slot="sidebar"
          data-node-id="2351:3044"
          className={cn(
            "flex h-full w-[var(--sidebar-width)] shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground",
            className
          )}
          {...props}
        >
          {children}
        </aside>
      );
    }

    if (isMobile) {
      if (!openMobile) return null;
      return (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-backdrop/50 transition-opacity"
            onClick={() => setOpenMobile(false)}
          />
          <aside
            ref={ref}
            data-mobile="true"
            data-slot="sidebar"
            className={cn(
              "relative z-50 flex h-full w-[var(--sidebar-width)] flex-col border-r border-sidebar-border bg-sidebar p-0 text-sidebar-foreground shadow-lg",
              className
            )}
            {...props}
          >
            {children}
          </aside>
        </div>
      );
    }

    return (
      <aside
        ref={ref}
        data-slot="sidebar"
        data-state={state}
        data-collapsible={state === "collapsed" ? collapsible : ""}
        data-variant={variant}
        data-side={side}
        data-node-id={state === "collapsed" ? "2351:3048" : "2351:3044"}
        className={cn(
          "group peer hidden shrink-0 md:flex h-full flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-[width] duration-200 ease-[cubic-bezier(0.2,0,0,1)]",
          state === "expanded" && "w-[var(--sidebar-width)]",
          state === "collapsed" &&
            collapsible === "icon" &&
            "w-[var(--sidebar-width-icon)]",
          state === "collapsed" &&
            collapsible === "offcanvas" &&
            "w-0 overflow-hidden border-none",
          className
        )}
        {...props}
      >
        <div className="flex h-full w-full flex-col overflow-hidden">
          {children}
        </div>
      </aside>
    );
  }
);
Sidebar.displayName = "Sidebar";

// ================= SidebarTrigger =================
export interface SidebarTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export const SidebarTrigger = React.forwardRef<
  HTMLButtonElement,
  SidebarTriggerProps
>(({ className, onClick, ...props }, ref) => {
  const { toggleSidebar } = useSidebar();

  return (
    <button
      ref={ref}
      type="button"
      data-slot="sidebar-trigger"
      data-node-id="4069:8149"
      className={cn(
        "inline-flex size-7 cursor-pointer items-center justify-center rounded-radius-md border border-border bg-background text-foreground transition-colors duration-150 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
      onClick={(e) => {
        onClick?.(e);
        toggleSidebar();
      }}
      title="사이드바 토글 (Cmd+B)"
      {...props}
    >
      <PanelLeftIcon className="size-md" />
      <span className="sr-only">Toggle Sidebar</span>
    </button>
  );
});
SidebarTrigger.displayName = "SidebarTrigger";

// ================= SidebarRail =================
export const SidebarRail = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, ...props }, ref) => {
  const { toggleSidebar } = useSidebar();

  return (
    <button
      ref={ref}
      type="button"
      tabIndex={-1}
      aria-label="Toggle Sidebar"
      title="Toggle Sidebar"
      onClick={toggleSidebar}
      className={cn(
        "absolute inset-y-0 z-20 hidden w-md -translate-x-1/2 transition-all ease-linear after:absolute after:inset-y-0 after:left-1/2 after:w-3xs hover:after:bg-sidebar-border group-data-[side=left]:-right-md group-data-[side=right]:left-0 sm:flex",
        className
      )}
      {...props}
    />
  );
});
SidebarRail.displayName = "SidebarRail";

// ================= SidebarInset =================
export const SidebarInset = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <main
      ref={ref}
      data-slot="sidebar-inset"
      className={cn(
        "relative flex min-h-full min-w-0 flex-1 flex-col overflow-x-hidden bg-background",
        className
      )}
      {...props}
    />
  );
});
SidebarInset.displayName = "SidebarInset";

// ================= SidebarHeader / Content / Footer =================
export const SidebarHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-sidebar="header"
    className={cn(
      "flex flex-col gap-xs p-md pb-xs group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:p-xs",
      className
    )}
    {...props}
  />
));
SidebarHeader.displayName = "SidebarHeader";

export const SidebarFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-sidebar="footer"
    className={cn(
      "mt-auto flex flex-col gap-xs p-md pt-xs group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:p-xs",
      className
    )}
    {...props}
  />
));
SidebarFooter.displayName = "SidebarFooter";

export const SidebarContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-sidebar="content"
    className={cn(
      "flex min-h-0 flex-1 flex-col gap-xs overflow-y-auto overflow-x-hidden px-md py-xs group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:px-xs",
      className
    )}
    {...props}
  />
));
SidebarContent.displayName = "SidebarContent";

// ================= SidebarGroup & Labels =================
export const SidebarGroup = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-sidebar="group"
    className={cn("relative flex w-full min-w-0 flex-col p-0", className)}
    {...props}
  />
));
SidebarGroup.displayName = "SidebarGroup";

export interface SidebarGroupLabelProps
  extends React.HTMLAttributes<HTMLDivElement> {
  asChild?: boolean;
}

export const SidebarGroupLabel = React.forwardRef<
  HTMLDivElement,
  SidebarGroupLabelProps
>(({ className, ...props }, ref) => {
  const ctx = React.useContext(SidebarContext);
  if (ctx?.state === "collapsed") return null;

  return (
    <div
      ref={ref}
      data-sidebar="group-label"
      data-node-id="2047:13640"
      className={cn(
        "flex h-2xl shrink-0 items-center justify-between gap-xs px-sm py-xs text-xs font-medium leading-4 text-sidebar-foreground",
        className
      )}
      {...props}
    />
  );
});
SidebarGroupLabel.displayName = "SidebarGroupLabel";

export interface SidebarMiniButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

/** `.Sidebar Mini Button` (Figma `2047:13662`: 16×16, 아이콘 12×12, hover/active rounded-full bg-sidebar-accent) */
export const SidebarMiniButton = React.forwardRef<
  HTMLButtonElement,
  SidebarMiniButtonProps
>(({ className, active = false, ...props }, ref) => (
  <button
    ref={ref}
    type="button"
    data-sidebar="mini-button"
    data-active={active || undefined}
    data-node-id="2047:13662"
    className={cn(
      "inline-flex size-md shrink-0 cursor-pointer items-center justify-center rounded-radius-full text-sidebar-foreground transition-colors [&_svg]:size-sm",
      "hover:bg-sidebar-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
      active && "bg-sidebar-accent",
      className
    )}
    {...props}
  />
));
SidebarMiniButton.displayName = "SidebarMiniButton";

export const SidebarGroupAction = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, ...props }, ref) => {
  const ctx = React.useContext(SidebarContext);
  if (ctx?.state === "collapsed") return null;

  return (
    <SidebarMiniButton
      ref={ref}
      className={cn("absolute right-sm top-xs", className)}
      {...props}
    />
  );
});
SidebarGroupAction.displayName = "SidebarGroupAction";

export const SidebarGroupContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-sidebar="group-content"
    className={cn("w-full text-sm", className)}
    {...props}
  />
));
SidebarGroupContent.displayName = "SidebarGroupContent";

// ================= SidebarMenu =================
export const SidebarMenu = React.forwardRef<
  HTMLUListElement,
  React.HTMLAttributes<HTMLUListElement>
>(({ className, ...props }, ref) => (
  <ul
    ref={ref}
    data-sidebar="menu"
    className={cn("m-0 flex w-full min-w-0 list-none flex-col gap-0 p-0", className)}
    {...props}
  />
));
SidebarMenu.displayName = "SidebarMenu";

export const SidebarMenuItem = React.forwardRef<
  HTMLLIElement,
  React.HTMLAttributes<HTMLLIElement>
>(({ className, ...props }, ref) => (
  <li
    ref={ref}
    data-sidebar="menu-item"
    className={cn("group/menu-item relative list-none", className)}
    {...props}
  />
));
SidebarMenuItem.displayName = "SidebarMenuItem";

// ================= SidebarMenuButton =================
export interface SidebarMenuButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isActive?: boolean;
  tooltip?: string;
  size?: "default" | "sm" | "lg";
  /** 정적 미리보기용 포커스 상태 강제 표시 */
  focused?: boolean;
  /** 강제 축소(36×36 아이콘) 미리보기 */
  collapsed?: boolean;
}

export const SidebarMenuButton = React.forwardRef<
  HTMLButtonElement,
  SidebarMenuButtonProps
>(
  (
    {
      isActive = false,
      size = "default",
      tooltip,
      focused = false,
      collapsed,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const ctx = React.useContext(SidebarContext);
    const isCollapsed = collapsed ?? ctx?.state === "collapsed";

    return (
      <button
        ref={ref}
        type="button"
        data-sidebar="menu-button"
        data-size={size}
        data-active={isActive}
        data-node-id={isCollapsed ? "2047:13456" : "2047:13506"}
        title={isCollapsed ? tooltip : undefined}
        className={cn(
          "flex w-full cursor-pointer select-none items-center gap-xs rounded-radius-md text-left text-sm font-normal leading-5 text-sidebar-foreground outline-none transition-colors duration-150",
          "hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-sidebar-ring",
          "[&_svg]:size-md [&_svg]:shrink-0",
          !isCollapsed && size === "default" && "h-2xl px-sm py-2xs",
          !isCollapsed && size === "sm" && "h-7 px-xs py-2xs text-xs leading-4",
          !isCollapsed && size === "lg" && "h-12 px-sm py-xs",
          isActive && "bg-sidebar-accent",
          focused && "ring-2 ring-sidebar-ring",
          isCollapsed && "mx-auto size-9 justify-center p-0",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
SidebarMenuButton.displayName = "SidebarMenuButton";

// ================= SidebarMenuBadge =================
const sidebarBadgeVariants = cva(
  "ml-auto inline-flex h-[22px] min-w-[22px] shrink-0 items-center justify-center rounded-radius px-xs py-[3px] text-xs font-semibold leading-4",
  {
    variants: {
      variant: {
        default: "bg-sidebar text-sidebar-foreground",
        primary: "bg-sidebar-primary text-sidebar-primary-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface SidebarMenuBadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof sidebarBadgeVariants> {}

export const SidebarMenuBadge = React.forwardRef<
  HTMLDivElement,
  SidebarMenuBadgeProps
>(({ className, variant = "default", ...props }, ref) => {
  const ctx = React.useContext(SidebarContext);
  if (ctx?.state === "collapsed") return null;

  return (
    <div
      ref={ref}
      data-sidebar="menu-badge"
      data-variant={variant}
      data-node-id="2047:13471"
      className={cn(sidebarBadgeVariants({ variant }), className)}
      {...props}
    />
  );
});
SidebarMenuBadge.displayName = "SidebarMenuBadge";

// ================= SidebarMenuSub & Items =================
export const SidebarMenuSub = React.forwardRef<
  HTMLUListElement,
  React.HTMLAttributes<HTMLUListElement>
>(({ className, ...props }, ref) => {
  const ctx = React.useContext(SidebarContext);
  if (ctx?.state === "collapsed") return null;

  return (
    <ul
      ref={ref}
      data-sidebar="menu-sub"
      className={cn(
        "ml-lg mr-xs flex min-w-0 list-none flex-col gap-0 border-l border-sidebar-border pl-sm py-0",
        className
      )}
      {...props}
    />
  );
});
SidebarMenuSub.displayName = "SidebarMenuSub";

export const SidebarMenuSubItem = React.forwardRef<
  HTMLLIElement,
  React.HTMLAttributes<HTMLLIElement>
>(({ ...props }, ref) => <li ref={ref} className="list-none" {...props} />);
SidebarMenuSubItem.displayName = "SidebarMenuSubItem";

export interface SidebarMenuSubButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isActive?: boolean;
}

export const SidebarMenuSubButton = React.forwardRef<
  HTMLButtonElement,
  SidebarMenuSubButtonProps
>(({ className, isActive = false, children, ...props }, ref) => (
  <div className="flex h-2xl items-center py-3xs">
    <button
      ref={ref}
      type="button"
      data-sidebar="menu-sub-button"
      data-active={isActive}
      data-node-id="2047:13613"
      className={cn(
        "flex h-7 w-full cursor-pointer select-none items-center rounded-radius-sm px-2xs text-left text-sm font-normal leading-5 text-sidebar-foreground outline-none transition-colors duration-150",
        "hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-sidebar-ring",
        isActive && "bg-sidebar-accent",
        className
      )}
      {...props}
    >
      <span className="truncate">{children}</span>
    </button>
  </div>
));
SidebarMenuSubButton.displayName = "SidebarMenuSubButton";

// ================= SidebarSeparator =================
export const SidebarSeparator = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-sidebar="separator"
    className={cn("my-2xs h-px w-full bg-sidebar-border", className)}
    {...props}
  />
));
SidebarSeparator.displayName = "SidebarSeparator";
