import * as React from "react";
import { cn } from "../../lib/utils";
import { Badge, type BadgeProps } from "./badge";
import { IconButton, type IconButtonProps } from "./button";
import { PanelLeftIcon } from "./icons";
import { ScrollArea } from "./scroll-area";
import { Separator, type SeparatorProps } from "./separator";
import { Sheet, SheetContent } from "./sheet";
import { Skeleton } from "./skeleton";
import { Tooltip } from "./tooltip";

/**
 * Sidebar — P.V UI Kit Sidebar 컴포넌트 (Page `2047:13020`, shadcn/ui `base-nova` 규격 호환).
 *
 * 상위 컴포넌트 조합 (Composition):
 * - `Sidebar` (모바일 드로어) → `Sheet` + `SheetContent`
 * - `SidebarTrigger` (`4069:8149`) → `IconButton` (`variant="outline" size="sm"`)
 * - `SidebarMiniButton` (`2047:13662`) / `SidebarGroupAction` / `SidebarMenuAction` → `IconButton` (`variant="ghost" size="xs" pill`)
 * - `SidebarContent` → `ScrollArea` (`bordered={false} scrollbarVisibility="hover"`)
 * - `SidebarMenuButton` (접힘 시 툴팁) → `Tooltip` (`side="right"` / 우측·RTL 시 `side="left"`)
 * - `SidebarMenuBadge` (`2047:13471`) → `Badge`
 * - `SidebarMenuSkeleton` → `Skeleton`
 * - `SidebarSeparator` → `Separator`
 *
 * Figma 컴포넌트 매핑:
 * - `Sidebar - With Children` (`2351:3044`): `240px` (`15rem`), `bg-sidebar` (`#ffffff`), `border-sidebar-border` (`#e5e5e5`), `text-sidebar-foreground` (`#404040`)
 * - `Sidebar - Collapsed` (`2351:3048`): `52px` (`3.25rem`), `p-xs` (8px), `Sidebar Item / Collapsed` (`2047:13456`) `36×36` (`size-9`, `rounded-radius-md`, Active `bg-sidebar-accent text-sidebar-accent-foreground hover:bg-sidebar-accent-hover`)
 * - `Sidebar Item / Expanded / 1st Level` (`2047:13506`): `h-2xl` (32px), `px-sm py-2xs` (12px/4px), `gap-xs` (8px), `rounded-radius-md` (8px), `text-sm font-medium leading-5 text-sidebar-foreground` (`14/20px w500 #404040`), Active `bg-sidebar-accent text-sidebar-accent-foreground` (`#f5f5f5` / `#171717`) / Active Hover `bg-sidebar-accent-hover` (`#e5e5e5`), Focus `ring-2 ring-sidebar-ring` (`#d4d4d4`)
 * - `Sidebar Item / Expanded / 2nd Level`:
 *   - `variant="line"` (`2047:13613`, 기본): `border-s border-sidebar-border`, `h-7` (28px), `rounded-radius-sm` (6px), `text-sm font-medium leading-5`, Active `bg-sidebar-accent text-sidebar-accent-foreground` / Active Hover `bg-sidebar-accent-hover`
 *   - `variant="plain"` (`4433:728` / `4433:733`): 세로선 없음, `h-2xl` (32px), `ps-9 pe-sm py-1.5`, `rounded-radius-md` (8px), `text-sm font-medium leading-5`, Active `bg-sidebar-accent text-sidebar-accent-foreground` / Active Hover `bg-sidebar-accent-hover`
 * - `Sidebar Group Label` (`2047:13640`): `h-2xl` (32px), `px-sm py-xs` (12px/8px), `text-xs font-medium leading-4 text-sidebar-foreground` (`12/16px w500 #404040`)
 * - `Sidebar Badge` (`2047:13471`): `h-[22px] min-w-[22px] px-xs py-[3px] rounded-radius` (10px), `text-xs font-semibold leading-4`, `variant="default"` (`bg-sidebar text-sidebar-foreground`) | `variant="primary"` (`bg-sidebar-primary text-sidebar-primary-foreground`)
 * - `.Sidebar Mini Button` (`2047:13662`): `size-md` (16×16), 아이콘 `12×12`, `rounded-radius-full`, hover `bg-sidebar-accent`
 * - `SidebarTrigger` (`4069:8149`): `size-7` (28×28), `rounded-radius-md` (8px), `border border-border bg-background`
 */

const SIDEBAR_WIDTH = "15rem"; // 240px (Figma 2351:3044)
const SIDEBAR_WIDTH_MOBILE = "18rem"; // 288px (shadcn/ui 모바일 규격)
const SIDEBAR_WIDTH_ICON = "3.25rem"; // 52px (Figma 2351:3048)
const SIDEBAR_KEYBOARD_SHORTCUT = "b";

function mergeRefs<T>(...refs: Array<React.Ref<T> | undefined>) {
  return (node: T | null) => {
    for (const r of refs) {
      if (!r) continue;
      if (typeof r === "function") r(node);
      else (r as React.MutableRefObject<T | null>).current = node;
    }
  };
}

function renderPolymorphic<T extends HTMLElement>(
  target: React.ReactElement,
  injectedProps: Record<string, unknown>,
  ref: React.Ref<T>,
  children?: React.ReactNode
) {
  const existingProps = target.props as Record<string, unknown>;
  const existingClass = existingProps.className as string | undefined;
  const injectedClass = injectedProps.className as string | undefined;
  const existingOnClick = existingProps.onClick as
    | ((e: React.MouseEvent<HTMLElement>) => void)
    | undefined;
  const injectedOnClick = injectedProps.onClick as
    | ((e: React.MouseEvent<HTMLElement>) => void)
    | undefined;

  return React.cloneElement(
    target,
    {
      ...injectedProps,
      ...existingProps,
      className: cn(injectedClass, existingClass),
      ref: mergeRefs(
        ref,
        (target as unknown as { ref?: React.Ref<T> }).ref
      ),
      onClick:
        existingOnClick || injectedOnClick
          ? (e: React.MouseEvent<HTMLElement>) => {
              injectedOnClick?.(e);
              existingOnClick?.(e);
            }
          : undefined,
    },
    children ?? (existingProps.children as React.ReactNode)
  );
}

interface SidebarContextValue {
  state: "expanded" | "collapsed";
  open: boolean;
  setOpen: (open: boolean) => void;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  isMobile: boolean;
  toggleSidebar: () => void;
  side: "left" | "right";
  dir?: "ltr" | "rtl";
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
  /** `Cmd/Ctrl + B` 단축키 토글 활성화 여부 (기본 `true`) */
  keyboardShortcut?: boolean;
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
      keyboardShortcut = true,
      dir,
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
      if (!keyboardShortcut) return;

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
    }, [keyboardShortcut, toggleSidebar]);

    const state = open ? "expanded" : "collapsed";
    const resolvedDir = dir === "rtl" || dir === "ltr" ? dir : undefined;

    const contextValue = React.useMemo<SidebarContextValue>(
      () => ({
        state,
        open,
        setOpen,
        isMobile,
        openMobile,
        setOpenMobile,
        toggleSidebar,
        side: resolvedDir === "rtl" ? "right" : "left",
        dir: resolvedDir,
      }),
      [state, open, setOpen, isMobile, openMobile, toggleSidebar, resolvedDir]
    );

    return (
      <SidebarContext.Provider value={contextValue}>
        <div
          ref={ref}
          dir={dir}
          data-slot="sidebar-wrapper"
          style={
            {
              "--sidebar-width": SIDEBAR_WIDTH,
              "--sidebar-width-mobile": SIDEBAR_WIDTH_MOBILE,
              "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
              ...style,
            } as React.CSSProperties
          }
          className={cn(
            "group/sidebar-wrapper flex min-h-full w-full text-foreground has-[[data-variant=inset]]:bg-sidebar",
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
  /** 텍스트·레이아웃 방향 (`ltr` | `rtl`) */
  dir?: "ltr" | "rtl";
}

export const Sidebar = React.forwardRef<HTMLDivElement, SidebarProps>(
  (
    {
      side = "left",
      variant = "sidebar",
      collapsible = "icon",
      dir,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const ctx = useSidebar();
    const { isMobile, state, openMobile, setOpenMobile } = ctx;
    const resolvedDir = dir ?? ctx.dir;

    const scopedContext = React.useMemo<SidebarContextValue>(
      () => ({
        ...ctx,
        side,
        dir: resolvedDir,
      }),
      [ctx, side, resolvedDir]
    );

    const expandedContext = React.useMemo<SidebarContextValue>(
      () => ({
        ...scopedContext,
        state: "expanded",
        open: true,
      }),
      [scopedContext]
    );

    if (collapsible === "none") {
      return (
        <SidebarContext.Provider value={expandedContext}>
          <aside
            ref={ref}
            dir={resolvedDir}
            data-slot="sidebar"
            data-state="expanded"
            data-side={side}
            data-variant={variant}
            data-node-id="2351:3044"
            className={cn(
              "flex h-full w-[var(--sidebar-width)] shrink-0 flex-col bg-sidebar text-sidebar-foreground",
              "data-[side=left]:border-r data-[side=right]:border-l border-sidebar-border",
              className
            )}
            {...props}
          >
            {children}
          </aside>
        </SidebarContext.Provider>
      );
    }

    if (isMobile) {
      return (
        <Sheet open={openMobile} onOpenChange={setOpenMobile}>
          <SheetContent
            ref={ref}
            dir={resolvedDir}
            side={side}
            showClose={false}
            data-sidebar="sidebar"
            data-mobile="true"
            data-slot="sidebar"
            data-side={side}
            data-node-id="2351:3044"
            style={
              {
                "--sidebar-width-mobile": SIDEBAR_WIDTH_MOBILE,
                ...props.style,
              } as React.CSSProperties
            }
            className={cn(
              "w-[var(--sidebar-width-mobile,18rem)] max-w-[var(--sidebar-width-mobile,18rem)] border-sidebar-border bg-sidebar p-0 text-sidebar-foreground",
              className
            )}
            {...props}
          >
            <SidebarContext.Provider value={expandedContext}>
              <div className="flex h-full w-full flex-col">{children}</div>
            </SidebarContext.Provider>
          </SheetContent>
        </Sheet>
      );
    }

    const isIconCollapsed = state === "collapsed" && collapsible === "icon";
    const isOffcanvasCollapsed =
      state === "collapsed" && collapsible === "offcanvas";
    const isFloatingOrInset = variant === "floating" || variant === "inset";

    return (
      <SidebarContext.Provider value={scopedContext}>
        <aside
          ref={ref}
          dir={resolvedDir}
          data-slot="sidebar"
          data-state={state}
          data-collapsible={state === "collapsed" ? collapsible : ""}
          data-variant={variant}
          data-side={side}
          data-node-id={state === "collapsed" ? "2351:3048" : "2351:3044"}
          className={cn(
            "group peer relative z-20 hidden h-full shrink-0 flex-col text-sidebar-foreground transition-[width,padding] duration-200 ease-[cubic-bezier(0.2,0,0,1)] md:flex",
            variant === "sidebar" &&
              "border-sidebar-border bg-sidebar data-[side=left]:border-r data-[side=right]:border-l",
            variant === "inset" && "bg-sidebar",
            variant === "floating" && "bg-transparent p-xs",
            state === "expanded" && "w-[var(--sidebar-width)]",
            isIconCollapsed &&
              (isFloatingOrInset
                ? "w-[calc(var(--sidebar-width-icon)+1rem)]"
                : "w-[var(--sidebar-width-icon)]"),
            isOffcanvasCollapsed && "w-0 overflow-hidden border-none p-0",
            className
          )}
          {...props}
        >
          <div
            data-slot="sidebar-container"
            data-side={side}
            className={cn(
              "flex h-full w-full flex-col",
              variant === "floating" &&
                "rounded-radius-lg border border-sidebar-border bg-sidebar shadow-sm",
              isIconCollapsed ? "overflow-visible" : "overflow-hidden"
            )}
          >
            {children}
          </div>
        </aside>
      </SidebarContext.Provider>
    );
  }
);
Sidebar.displayName = "Sidebar";

// ================= SidebarTrigger =================
export interface SidebarTriggerProps extends Omit<IconButtonProps, "icon"> {}

export const SidebarTrigger = React.forwardRef<
  HTMLButtonElement,
  SidebarTriggerProps
>(
  (
    {
      className,
      onClick,
      variant = "outline",
      size = "sm",
      "aria-label": ariaLabel = "Toggle Sidebar",
      title = "사이드바 토글 (Cmd+B)",
      ...props
    },
    ref
  ) => {
    const { toggleSidebar } = useSidebar();

    return (
      <IconButton
        ref={ref}
        variant={variant}
        size={size}
        icon={<PanelLeftIcon className="size-md rtl:rotate-180" />}
        aria-label={ariaLabel}
        title={title}
        data-slot="sidebar-trigger"
        data-node-id="4069:8149"
        className={cn("cursor-pointer bg-background", className)}
        onClick={(e) => {
          onClick?.(e);
          toggleSidebar();
        }}
        {...props}
      />
    );
  }
);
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
      data-slot="sidebar-rail"
      tabIndex={-1}
      aria-label="Toggle Sidebar"
      title="Toggle Sidebar"
      onClick={toggleSidebar}
      className={cn(
        "absolute inset-y-0 z-20 hidden w-md -translate-x-1/2 cursor-ew-resize transition-all ease-linear",
        "after:absolute after:inset-y-0 after:start-1/2 after:w-3xs hover:after:bg-sidebar-border",
        "group-data-[side=left]:-right-md group-data-[side=right]:left-0 sm:flex",
        className
      )}
      {...props}
    />
  );
});
SidebarRail.displayName = "SidebarRail";

// ================= SidebarInset =================
export const SidebarInset = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement>
>(({ className, ...props }, ref) => {
  return (
    <main
      ref={ref}
      data-slot="sidebar-inset"
      className={cn(
        "relative flex min-h-full min-w-0 flex-1 flex-col overflow-x-hidden bg-background",
        "md:peer-data-[variant=inset]:m-xs md:peer-data-[variant=inset]:min-h-0 md:peer-data-[variant=inset]:rounded-radius-lg md:peer-data-[variant=inset]:border md:peer-data-[variant=inset]:border-border md:peer-data-[variant=inset]:shadow-xs",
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
    data-slot="sidebar-header"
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
    data-slot="sidebar-footer"
    data-sidebar="footer"
    className={cn(
      "mt-auto flex flex-col gap-xs p-md pt-xs group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:p-xs",
      className
    )}
    {...props}
  />
));
SidebarFooter.displayName = "SidebarFooter";

export interface SidebarContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** 내부 `ScrollArea` 뷰포트 추가 클래스 */
  viewportClassName?: string;
}

export const SidebarContent = React.forwardRef<
  HTMLDivElement,
  SidebarContentProps
>(({ className, viewportClassName, children, ...props }, ref) => {
  const ctx = React.useContext(SidebarContext);
  const isCollapsed = ctx?.state === "collapsed";

  return (
    <ScrollArea
      ref={ref}
      bordered={false}
      orientation="vertical"
      scrollbarVisibility="hover"
      data-slot="sidebar-content"
      data-sidebar="content"
      className={cn(
        "flex min-h-0 flex-1 flex-col",
        isCollapsed && "overflow-visible",
        className
      )}
      viewportClassName={cn(
        "px-md py-xs",
        isCollapsed && "overflow-visible px-xs",
        viewportClassName
      )}
      {...props}
    >
      <div className={cn("flex flex-col gap-xs", isCollapsed && "items-center")}>
        {children}
      </div>
    </ScrollArea>
  );
});
SidebarContent.displayName = "SidebarContent";

// ================= SidebarGroup & Labels =================
export const SidebarGroup = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="sidebar-group"
    data-sidebar="group"
    className={cn("relative flex w-full min-w-0 flex-col p-0", className)}
    {...props}
  />
));
SidebarGroup.displayName = "SidebarGroup";

export interface SidebarGroupLabelProps
  extends React.HTMLAttributes<HTMLDivElement> {
  asChild?: boolean;
  /** shadcn `base-nova` 다형성 렌더 슬롯 (예: `render={<CollapsibleTrigger />}`) */
  render?: React.ReactElement;
}

export const SidebarGroupLabel = React.forwardRef<
  HTMLDivElement,
  SidebarGroupLabelProps
>(({ className, asChild = false, render, children, ...props }, ref) => {
  const ctx = React.useContext(SidebarContext);
  if (ctx?.state === "collapsed") return null;

  const sharedProps = {
    "data-slot": "sidebar-group-label",
    "data-sidebar": "group-label",
    "data-node-id": "2047:13640",
    className: cn(
      "flex h-2xl w-full shrink-0 items-center justify-between gap-xs rounded-radius-md px-sm py-xs text-xs font-medium leading-4 text-sidebar-foreground outline-none transition-colors",
      "focus-visible:ring-2 focus-visible:ring-sidebar-ring [&_svg]:size-md [&_svg]:shrink-0",
      className
    ),
    ...props,
  };

  if (render && React.isValidElement(render)) {
    return renderPolymorphic(render, sharedProps, ref, children);
  }

  if (asChild && React.isValidElement(children)) {
    return renderPolymorphic(children, sharedProps, ref);
  }

  return (
    <div ref={ref} {...sharedProps}>
      {children}
    </div>
  );
});
SidebarGroupLabel.displayName = "SidebarGroupLabel";

export interface SidebarMiniButtonProps
  extends Omit<IconButtonProps, "size" | "variant" | "pill"> {
  active?: boolean;
}

/** `.Sidebar Mini Button` (Figma `2047:13662`: 16×16, 아이콘 12×12, hover/active rounded-full bg-sidebar-accent) */
export const SidebarMiniButton = React.forwardRef<
  HTMLButtonElement,
  SidebarMiniButtonProps
>(({ className, active = false, ...props }, ref) => (
  <IconButton
    ref={ref}
    variant="ghost"
    size="xs"
    pill
    data-slot="sidebar-mini-button"
    data-sidebar="mini-button"
    data-active={active || undefined}
    data-node-id="2047:13662"
    className={cn(
      "size-md cursor-pointer border-0 text-sidebar-foreground [&_svg]:size-sm",
      "hover:bg-sidebar-accent active:bg-sidebar-accent focus-visible:border-transparent focus-visible:ring-2 focus-visible:ring-sidebar-ring",
      active &&
        "bg-sidebar-accent text-sidebar-accent-foreground hover:bg-sidebar-accent-hover",
      className
    )}
    {...props}
  />
));
SidebarMiniButton.displayName = "SidebarMiniButton";

export interface SidebarGroupActionProps extends SidebarMiniButtonProps {
  asChild?: boolean;
  render?: React.ReactElement;
}

export const SidebarGroupAction = React.forwardRef<
  HTMLButtonElement,
  SidebarGroupActionProps
>(({ className, asChild = false, render, children, ...props }, ref) => {
  const ctx = React.useContext(SidebarContext);
  if (ctx?.state === "collapsed") return null;

  const actionClassName = cn("absolute end-sm top-xs", className);

  if (render && React.isValidElement(render)) {
    return renderPolymorphic(
      render,
      {
        "data-slot": "sidebar-group-action",
        "data-sidebar": "group-action",
        className: cn(
          "inline-flex size-md shrink-0 cursor-pointer items-center justify-center rounded-radius-full text-sidebar-foreground transition-colors hover:bg-sidebar-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring [&_svg]:size-sm",
          actionClassName
        ),
        ...props,
      },
      ref,
      children
    );
  }

  if (asChild && React.isValidElement(children)) {
    return renderPolymorphic(
      children,
      {
        "data-slot": "sidebar-group-action",
        "data-sidebar": "group-action",
        className: actionClassName,
        ...props,
      },
      ref
    );
  }

  return (
    <SidebarMiniButton
      ref={ref}
      data-slot="sidebar-group-action"
      data-sidebar="group-action"
      className={actionClassName}
      {...props}
    >
      {children}
    </SidebarMiniButton>
  );
});
SidebarGroupAction.displayName = "SidebarGroupAction";

export const SidebarGroupContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="sidebar-group-content"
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
    data-slot="sidebar-menu"
    data-sidebar="menu"
    className={cn("m-0 flex w-full min-w-0 list-none flex-col gap-3xs p-0", className)}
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
    data-slot="sidebar-menu-item"
    data-sidebar="menu-item"
    className={cn(
      "group/menu-item relative list-none group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center",
      className
    )}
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
  asChild?: boolean;
  /** shadcn `base-nova` 다형성 렌더 슬롯 (예: `render={<a href="#" />}`) */
  render?: React.ReactElement;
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
      asChild = false,
      render,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const ctx = React.useContext(SidebarContext);
    const isCollapsed = collapsed ?? ctx?.state === "collapsed";
    const tooltipSide = ctx?.side === "right" ? "left" : "right";

    const sharedClassName = cn(
      "peer/menu-button flex w-full cursor-pointer select-none items-center gap-xs rounded-radius-md text-start text-sm font-medium leading-5 text-sidebar-foreground outline-none transition-colors duration-150",
      "hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-sidebar-ring",
      "[&_svg]:size-md [&_svg]:shrink-0",
      !isCollapsed && size === "default" && "h-2xl px-sm py-2xs",
      !isCollapsed && size === "sm" && "h-7 px-xs py-2xs text-xs leading-4",
      !isCollapsed && size === "lg" && "h-12 px-sm py-xs",
      !isCollapsed && "group-has-[[data-sidebar=menu-action]]/menu-item:pe-2xl",
      isActive &&
        "bg-sidebar-accent text-sidebar-accent-foreground hover:bg-sidebar-accent-hover",
      focused && "ring-2 ring-sidebar-ring",
      className,
      isCollapsed && "mx-auto size-9 justify-center p-0"
    );

    const sharedProps = {
      "data-slot": "sidebar-menu-button",
      "data-sidebar": "menu-button",
      "data-size": size,
      "data-active": isActive,
      "data-node-id": isCollapsed ? "2047:13456" : "2047:13506",
      className: sharedClassName,
      ...props,
    };

    const button =
      render && React.isValidElement(render) ? (
        renderPolymorphic(render, sharedProps, ref, children)
      ) : asChild && React.isValidElement(children) ? (
        renderPolymorphic(children, sharedProps, ref)
      ) : (
        <button ref={ref} type="button" {...sharedProps}>
          {children}
        </button>
      );

    if (!isCollapsed || !tooltip) {
      return button;
    }

    return (
      <Tooltip content={tooltip} side={tooltipSide} className="inline-flex">
        {button}
      </Tooltip>
    );
  }
);
SidebarMenuButton.displayName = "SidebarMenuButton";

// ================= SidebarMenuAction =================
export interface SidebarMenuActionProps extends SidebarMiniButtonProps {
  /** 호버 또는 활성 상태일 때만 액션 버튼 노출 */
  showOnHover?: boolean;
  asChild?: boolean;
  render?: React.ReactElement;
}

export const SidebarMenuAction = React.forwardRef<
  HTMLButtonElement,
  SidebarMenuActionProps
>(
  (
    {
      className,
      showOnHover = false,
      asChild = false,
      render,
      children,
      ...props
    },
    ref
  ) => {
    const ctx = React.useContext(SidebarContext);
    if (ctx?.state === "collapsed") return null;

    const actionClassName = cn(
      "absolute end-xs top-1/2 -translate-y-1/2 transition-opacity duration-150",
      showOnHover &&
        "opacity-0 group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 peer-data-[active=true]/menu-button:opacity-100 data-[state=open]:opacity-100",
      className
    );

    if (render && React.isValidElement(render)) {
      return renderPolymorphic(
        render,
        {
          "data-slot": "sidebar-menu-action",
          "data-sidebar": "menu-action",
          className: cn(
            "inline-flex size-md shrink-0 cursor-pointer items-center justify-center rounded-radius-full text-sidebar-foreground hover:bg-sidebar-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring [&_svg]:size-sm",
            actionClassName
          ),
          ...props,
        },
        ref,
        children
      );
    }

    if (asChild && React.isValidElement(children)) {
      return renderPolymorphic(
        children,
        {
          "data-slot": "sidebar-menu-action",
          "data-sidebar": "menu-action",
          className: actionClassName,
          ...props,
        },
        ref
      );
    }

    return (
      <SidebarMiniButton
        ref={ref}
        data-slot="sidebar-menu-action"
        data-sidebar="menu-action"
        className={actionClassName}
        {...props}
      >
        {children}
      </SidebarMiniButton>
    );
  }
);
SidebarMenuAction.displayName = "SidebarMenuAction";

// ================= SidebarMenuBadge =================
export interface SidebarMenuBadgeProps extends Omit<BadgeProps, "variant"> {
  variant?: "default" | "primary";
}

export const SidebarMenuBadge = React.forwardRef<
  HTMLSpanElement,
  SidebarMenuBadgeProps
>(({ className, variant = "default", ...props }, ref) => {
  const ctx = React.useContext(SidebarContext);
  if (ctx?.state === "collapsed") return null;

  return (
    <Badge
      ref={ref}
      variant={variant === "primary" ? "primary" : "secondary"}
      data-slot="sidebar-menu-badge"
      data-sidebar="menu-badge"
      data-variant={variant}
      data-node-id="2047:13471"
      className={cn(
        "ms-auto h-[22px] min-w-[22px] shrink-0 rounded-radius border-transparent px-xs py-[3px] text-xs font-semibold leading-4",
        variant === "primary"
          ? "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary"
          : "bg-sidebar text-sidebar-foreground hover:bg-sidebar",
        className
      )}
      {...props}
    />
  );
});
SidebarMenuBadge.displayName = "SidebarMenuBadge";

// ================= SidebarMenuSkeleton =================
export interface SidebarMenuSkeletonProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** 좌측 아이콘 스켈레톤 표시 여부 */
  showIcon?: boolean;
}

const SKELETON_WIDTHS = ["62%", "78%", "54%", "86%", "70%"] as const;

export const SidebarMenuSkeleton = React.forwardRef<
  HTMLDivElement,
  SidebarMenuSkeletonProps
>(({ className, showIcon = false, style, ...props }, ref) => {
  const id = React.useId();
  const width = React.useMemo(() => {
    let hash = 0;
    for (let i = 0; i < id.length; i += 1) {
      hash = (hash * 31 + id.charCodeAt(i)) % SKELETON_WIDTHS.length;
    }
    return SKELETON_WIDTHS[Math.abs(hash) % SKELETON_WIDTHS.length];
  }, [id]);

  return (
    <div
      ref={ref}
      data-slot="sidebar-menu-skeleton"
      data-sidebar="menu-skeleton"
      data-node-id="4264:1905"
      className={cn("flex h-2xl items-center gap-xs rounded-radius-md px-sm", className)}
      style={style}
      {...props}
    >
      {showIcon && (
        <Skeleton
          variant="default"
          data-sidebar="menu-skeleton-icon"
          className="size-md shrink-0 rounded-radius-sm"
        />
      )}
      <Skeleton
        variant="line"
        data-sidebar="menu-skeleton-text"
        className="h-md flex-1"
        style={{ maxWidth: width }}
      />
    </div>
  );
});
SidebarMenuSkeleton.displayName = "SidebarMenuSkeleton";

// ================= SidebarMenuSub & Items =================
export type SidebarMenuSubVariant = "line" | "plain";

const SidebarMenuSubContext = React.createContext<SidebarMenuSubVariant>("line");

export interface SidebarMenuSubProps
  extends React.HTMLAttributes<HTMLUListElement> {
  /** 하위 메뉴 스타일 (`"line"`: 기본 세로선 들여쓰기 / `"plain"`: Figma 2nd Level Type=Plain 4433:728·733) */
  variant?: SidebarMenuSubVariant;
}

export const SidebarMenuSub = React.forwardRef<
  HTMLUListElement,
  SidebarMenuSubProps
>(({ className, variant = "line", ...props }, ref) => {
  const ctx = React.useContext(SidebarContext);
  if (ctx?.state === "collapsed") return null;

  return (
    <SidebarMenuSubContext.Provider value={variant}>
      <ul
        ref={ref}
        data-slot="sidebar-menu-sub"
        data-sidebar="menu-sub"
        data-variant={variant}
        className={cn(
          "flex min-w-0 list-none flex-col gap-3xs py-0",
          variant === "plain"
            ? "ms-0 me-0 ps-0"
            : "ms-lg me-xs border-s border-sidebar-border ps-sm",
          className
        )}
        {...props}
      />
    </SidebarMenuSubContext.Provider>
  );
});
SidebarMenuSub.displayName = "SidebarMenuSub";

export const SidebarMenuSubItem = React.forwardRef<
  HTMLLIElement,
  React.HTMLAttributes<HTMLLIElement>
>(({ ...props }, ref) => (
  <li
    ref={ref}
    data-slot="sidebar-menu-sub-item"
    className="list-none"
    {...props}
  />
));
SidebarMenuSubItem.displayName = "SidebarMenuSubItem";

export interface SidebarMenuSubButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isActive?: boolean;
  /** 하위 메뉴 스타일 오버라이드 (미지정 시 상위 `SidebarMenuSub`의 `variant` 상속) */
  variant?: SidebarMenuSubVariant;
  asChild?: boolean;
  /** shadcn `base-nova` 다형성 렌더 슬롯 (예: `render={<a href="#" />}`) */
  render?: React.ReactElement;
}

export const SidebarMenuSubButton = React.forwardRef<
  HTMLButtonElement,
  SidebarMenuSubButtonProps
>(
  (
    {
      className,
      isActive = false,
      variant,
      asChild = false,
      render,
      children,
      ...props
    },
    ref
  ) => {
    const inheritedVariant = React.useContext(SidebarMenuSubContext);
    const resolvedVariant: SidebarMenuSubVariant = variant ?? inheritedVariant;

    const sharedProps = {
      "data-slot": "sidebar-menu-sub-button",
      "data-sidebar": "menu-sub-button",
      "data-variant": resolvedVariant,
      "data-active": isActive,
      "data-node-id":
        resolvedVariant === "plain"
          ? isActive
            ? "4433:733"
            : "4433:728"
          : "2047:13613",
      className: cn(
        "flex w-full cursor-pointer select-none items-center text-start text-sm font-medium leading-5 text-sidebar-foreground outline-none transition-colors duration-150",
        resolvedVariant === "plain"
          ? "h-2xl rounded-radius-md ps-9 pe-sm py-1.5"
          : "h-7 rounded-radius-sm px-2xs",
        "hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-sidebar-ring",
        isActive &&
          "bg-sidebar-accent text-sidebar-accent-foreground hover:bg-sidebar-accent-hover",
        className
      ),
      ...props,
    };

    const buttonNode =
      render && React.isValidElement(render) ? (
        renderPolymorphic(
          render,
          sharedProps,
          ref,
          <span className="truncate">{children}</span>
        )
      ) : asChild && React.isValidElement(children) ? (
        renderPolymorphic(children, sharedProps, ref)
      ) : (
        <button ref={ref} type="button" {...sharedProps}>
          <span className="truncate">{children}</span>
        </button>
      );

    if (resolvedVariant === "plain") {
      return buttonNode;
    }

    return <div className="flex h-2xl items-center py-3xs">{buttonNode}</div>;
  }
);
SidebarMenuSubButton.displayName = "SidebarMenuSubButton";

// ================= SidebarSeparator =================
export interface SidebarSeparatorProps extends SeparatorProps {}

export const SidebarSeparator = React.forwardRef<
  HTMLDivElement,
  SidebarSeparatorProps
>(({ className, orientation = "horizontal", spacing = "regular", ...props }, ref) => (
  <Separator
    ref={ref}
    orientation={orientation}
    spacing={spacing}
    data-sidebar="separator"
    className={cn("bg-sidebar-border", className)}
    {...props}
  />
));
SidebarSeparator.displayName = "SidebarSeparator";
