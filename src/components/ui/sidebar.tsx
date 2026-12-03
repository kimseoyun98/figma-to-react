import * as React from "react";
import { cn } from "../../lib/utils";
import { PanelLeftIcon } from "./icons";

/**
 * Sidebar — P.V UI Kit Sidebar 컴포넌트 (Page 2047:13020, Node 2047:13443)
 *
 * 구성:
 * - SidebarProvider: 사이드바 열림/닫힘(Expanded/Collapsed) 및 반응형 상태 관리 Context
 * - Sidebar: 사이드바 루트 컨테이너 (Expanded 240px, Collapsed 56px, 부드러운 SEED 200ms 모션)
 * - SidebarTrigger: 사이드바 접기/펼치기 토글 버튼 (PanelLeftIcon)
 * - SidebarRail: 사이드바 가장자리 호버/클릭 토글 레일
 * - SidebarInset: 사이드바와 나란히 배치되는 메인 컨텐츠 영역
 * - SidebarHeader / SidebarContent / SidebarFooter: 상단/본문/하단 레이아웃 분할
 * - SidebarGroup / SidebarGroupLabel / SidebarGroupAction: 그룹화 영역 및 액션 버튼
 * - SidebarMenu / SidebarMenuItem / SidebarMenuButton / SidebarMenuBadge: 메뉴 리스트 및 아이템
 * - SidebarMenuSub / SidebarMenuSubItem / SidebarMenuSubButton: 2단계 하위 서브메뉴
 * - SidebarSeparator: 구분선
 */

const SIDEBAR_WIDTH = "15rem"; // 240px
const SIDEBAR_WIDTH_ICON = "3.5rem"; // 56px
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

    // 화면 크기 변화 감지 (md 브레이크포인트: 768px)
    React.useEffect(() => {
      const checkMobile = () => {
        setIsMobile(window.innerWidth < 768);
      };
      checkMobile();
      window.addEventListener("resize", checkMobile);
      return () => window.removeEventListener("resize", checkMobile);
    }, []);

    // 단축키 (Cmd+B / Ctrl+B) 지원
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
          style={
            {
              "--sidebar-width": SIDEBAR_WIDTH,
              "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
              ...style,
            } as React.CSSProperties
          }
          className={cn(
            "group/sidebar-wrapper flex min-h-screen w-full text-foreground has-data-[variant=inset]:bg-background",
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
          className={cn(
            "flex h-full w-[--sidebar-width] flex-col border-r border-border bg-card text-foreground",
            className
          )}
          {...props}
        >
          {children}
        </aside>
      );
    }

    // 모바일 뷰 (오버레이 드로어 형태)
    if (isMobile) {
      if (!openMobile) return null;
      return (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-backdrop/50 transition-opacity animate-in fade-in-0"
            onClick={() => setOpenMobile(false)}
          />
          <aside
            ref={ref}
            data-mobile="true"
            className={cn(
              "relative z-50 flex h-full w-[--sidebar-width] flex-col border-r border-border bg-card p-0 text-foreground shadow-xl animate-in slide-in-from-left duration-200",
              className
            )}
            {...props}
          >
            {children}
          </aside>
        </div>
      );
    }

    // 데스크톱 뷰 (Expanded / Collapsed Icon)
    return (
      <aside
        ref={ref}
        data-state={state}
        data-collapsible={state === "collapsed" ? collapsible : ""}
        data-variant={variant}
        data-side={side}
        data-node-id="2047:13443"
        className={cn(
          "group peer hidden md:flex h-full flex-col border-r border-border bg-card text-foreground transition-[width] duration-200 ease-[cubic-bezier(0.2,0,0,1)]",
          state === "expanded" && "w-[--sidebar-width]",
          state === "collapsed" &&
            collapsible === "icon" &&
            "w-[--sidebar-width-icon]",
          state === "collapsed" && collapsible === "offcanvas" && "w-0 overflow-hidden border-none",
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
      className={cn(
        "inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-background text-foreground transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-secondary active:scale-[0.98]",
        className
      )}
      onClick={(e) => {
        onClick?.(e);
        toggleSidebar();
      }}
      title="사이드바 토글 (Cmd+B)"
      {...props}
    >
      <PanelLeftIcon className="size-4" />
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
        "absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] hover:after:bg-border group-data-[side=left]:-right-4 group-data-[side=right]:left-0 sm:flex",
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
      className={cn(
        "relative flex min-h-screen flex-1 flex-col overflow-x-hidden bg-background",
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
    className={cn("flex flex-col gap-2 p-2 border-b border-border/50", className)}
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
    className={cn("flex flex-col gap-2 p-2 border-t border-border mt-auto", className)}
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
      "flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto overflow-x-hidden px-2 py-2",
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
  const { state } = useSidebar();
  if (state === "collapsed") return null;

  return (
    <div
      ref={ref}
      data-sidebar="group-label"
      data-node-id="2047:13626"
      className={cn(
        "flex h-8 shrink-0 items-center justify-between px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider",
        className
      )}
      {...props}
    />
  );
});
SidebarGroupLabel.displayName = "SidebarGroupLabel";

export const SidebarGroupAction = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, ...props }, ref) => (
  <button
    ref={ref}
    type="button"
    className={cn(
      "absolute right-2 top-2 flex size-5 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
      className
    )}
    {...props}
  />
));
SidebarGroupAction.displayName = "SidebarGroupAction";

export const SidebarGroupContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-sidebar="group-content"
    className={cn("w-full text-xs", className)}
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
    className={cn("flex w-full min-w-0 flex-col gap-1 list-none m-0 p-0", className)}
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
      className,
      children,
      ...props
    },
    ref
  ) => {
    const { state } = useSidebar();
    const isCollapsed = state === "collapsed";

    return (
      <button
        ref={ref}
        type="button"
        data-sidebar="menu-button"
        data-size={size}
        data-active={isActive}
        data-node-id="2047:13478"
        title={isCollapsed ? tooltip : undefined}
        className={cn(
          "flex w-full cursor-pointer select-none items-center gap-2.5 rounded-lg text-left text-xs font-medium text-foreground outline-none transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)] active:scale-[0.98]",
          "hover:bg-secondary/70 hover:text-foreground focus-visible:bg-secondary",
          size === "default" && "h-8 px-2.5",
          size === "sm" && "h-7 px-2",
          size === "lg" && "h-11 px-3",
          isActive && "bg-secondary text-foreground font-semibold shadow-2xs",
          isCollapsed && "size-9 justify-center p-0 mx-auto",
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
export const SidebarMenuBadge = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { state } = useSidebar();
  if (state === "collapsed") return null;

  return (
    <div
      ref={ref}
      data-sidebar="menu-badge"
      data-node-id="2047:13463"
      className={cn(
        "ml-auto flex shrink-0 items-center justify-center rounded-full bg-muted px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground",
        className
      )}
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
  const { state } = useSidebar();
  if (state === "collapsed") return null;

  return (
    <ul
      ref={ref}
      data-sidebar="menu-sub"
      className={cn(
        "mx-3.5 flex min-w-0 flex-col gap-0.5 border-l border-border px-2.5 py-1 list-none",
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
  <button
    ref={ref}
    type="button"
    data-active={isActive}
    data-node-id="2047:13605"
    className={cn(
      "flex h-7 w-full cursor-pointer select-none items-center rounded-md px-2 text-left text-xs font-normal text-muted-foreground outline-none transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)] active:scale-[0.98]",
      "hover:bg-secondary/70 hover:text-foreground focus-visible:bg-secondary",
      isActive && "bg-secondary text-foreground font-semibold",
      className
    )}
    {...props}
  >
    <span className="truncate">{children}</span>
  </button>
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
    className={cn("my-1.5 h-px w-full bg-border", className)}
    {...props}
  />
));
SidebarSeparator.displayName = "SidebarSeparator";
