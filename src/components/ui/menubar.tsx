import * as React from "react";
import { cn } from "../../lib/utils";
import { CheckIcon, ChevronRightIcon, CircleIcon } from "./icons";

/**
 * Menubar — P.V UI Kit Menubar 컴포넌트 (Page 2047:14156, Node 2047:14217, 2047:14210)
 *
 * 구성:
 * - Menubar: 메뉴바 루트 컨테이너 (rounded-radius, border, p-1, gap-1)
 * - MenubarMenu: 단일 메뉴 영역 단위
 * - MenubarTrigger: 상단 메뉴 버튼 (Default / Active: rounded-md, text-xs, font-medium)
 * - MenubarContent: 드롭다운 메뉴 패널 (rounded-radius, border, bg-popover, p-1, shadow-md)
 * - MenubarItem: 일반 액션 항목 (rounded-radius-sm, text-xs, SEED 150ms 모션)
 * - MenubarCheckboxItem: 체크박스 선택 항목
 * - MenubarRadioGroup / MenubarRadioItem: 라디오 선택 항목
 * - MenubarSub / MenubarSubTrigger / MenubarSubContent: 중첩 서브메뉴
 * - MenubarSeparator: 메뉴 구분선
 * - MenubarLabel: 메뉴 그룹 라벨
 * - MenubarShortcut: 우측 단축키 텍스트
 */

interface MenubarContextValue {
  activeMenu: string | null;
  setActiveMenu: (id: string | null) => void;
  hasOpenMenu: boolean;
  registerMenu: (id: string) => void;
  unregisterMenu: (id: string) => void;
  closeAll: () => void;
}

const MenubarContext = React.createContext<MenubarContextValue | null>(null);

export interface MenubarProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: string;
  onValueChange?: (value: string | null) => void;
}

export const Menubar = React.forwardRef<HTMLDivElement, MenubarProps>(
  ({ className, value, onValueChange, children, ...props }, ref) => {
    const [internalActive, setInternalActive] = React.useState<string | null>(null);
    const containerRef = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => containerRef.current as HTMLDivElement);

    const activeMenu = value !== undefined ? value : internalActive;

    const setActiveMenu = React.useCallback(
      (id: string | null) => {
        if (value === undefined) {
          setInternalActive(id);
        }
        onValueChange?.(id);
      },
      [value, onValueChange]
    );

    const registerMenu = React.useCallback((_id: string) => {}, []);
    const unregisterMenu = React.useCallback((_id: string) => {}, []);

    const closeAll = React.useCallback(() => {
      setActiveMenu(null);
    }, [setActiveMenu]);

    React.useEffect(() => {
      const handlePointerDownOutside = (event: MouseEvent) => {
        if (
          containerRef.current &&
          !containerRef.current.contains(event.target as Node)
        ) {
          closeAll();
        }
      };

      const handleEscape = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          closeAll();
        }
      };

      document.addEventListener("mousedown", handlePointerDownOutside);
      document.addEventListener("keydown", handleEscape);
      return () => {
        document.removeEventListener("mousedown", handlePointerDownOutside);
        document.removeEventListener("keydown", handleEscape);
      };
    }, [closeAll]);

    return (
      <MenubarContext.Provider
        value={{
          activeMenu,
          setActiveMenu,
          hasOpenMenu: activeMenu !== null,
          registerMenu,
          unregisterMenu,
          closeAll,
        }}
      >
        <div
          ref={containerRef}
          role="menubar"
          aria-orientation="horizontal"
          data-node-id="2047:14217"
          className={cn(
            "flex h-10 items-center gap-1 rounded-radius border border-border bg-background p-1 shadow-xs",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </MenubarContext.Provider>
    );
  }
);
Menubar.displayName = "Menubar";

// ================= MenubarMenu =================
interface MenubarMenuContextValue {
  id: string;
  isOpen: boolean;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

const MenubarMenuContext = React.createContext<MenubarMenuContextValue | null>(null);

export interface MenubarMenuProps {
  value?: string;
  children: React.ReactNode;
}

export function MenubarMenu({ value, children }: MenubarMenuProps) {
  const generatedId = React.useId();
  const id = value || generatedId;
  const context = React.useContext(MenubarContext);
  const triggerRef = React.useRef<HTMLButtonElement | null>(null);

  React.useEffect(() => {
    context?.registerMenu(id);
    return () => context?.unregisterMenu(id);
  }, [context, id]);

  const isOpen = context?.activeMenu === id;

  return (
    <MenubarMenuContext.Provider value={{ id, isOpen, triggerRef }}>
      <div className="relative inline-block">{children}</div>
    </MenubarMenuContext.Provider>
  );
}

// ================= MenubarTrigger =================
export interface MenubarTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export const MenubarTrigger = React.forwardRef<HTMLButtonElement, MenubarTriggerProps>(
  ({ className, disabled, onClick, onMouseEnter, ...props }, ref) => {
    const menubar = React.useContext(MenubarContext);
    const menu = React.useContext(MenubarMenuContext);
    const localRef = React.useRef<HTMLButtonElement | null>(null);

    React.useImperativeHandle(ref, () => localRef.current as HTMLButtonElement);
    if (menu) {
      menu.triggerRef = localRef;
    }

    const isOpen = menu?.isOpen ?? false;

    return (
      <button
        ref={localRef}
        type="button"
        role="menuitem"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        disabled={disabled}
        data-state={isOpen ? "open" : "closed"}
        data-node-id="2047:14210"
        className={cn(
          "flex cursor-pointer select-none items-center rounded-md px-3 py-1 text-xs font-medium text-foreground outline-none transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
          "hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground active:scale-[0.98]",
          isOpen && "bg-accent text-accent-foreground shadow-2xs",
          disabled && "pointer-events-none opacity-50",
          className
        )}
        onClick={(e) => {
          if (disabled) return;
          if (menu && menubar) {
            menubar.setActiveMenu(isOpen ? null : menu.id);
          }
          onClick?.(e);
        }}
        onMouseEnter={(e) => {
          if (disabled) return;
          if (menubar?.hasOpenMenu && menu) {
            menubar.setActiveMenu(menu.id);
          }
          onMouseEnter?.(e);
        }}
        {...props}
      />
    );
  }
);
MenubarTrigger.displayName = "MenubarTrigger";

// ================= MenubarContent =================
export interface MenubarContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  align?: "start" | "center" | "end";
  sideOffset?: number;
}

export const MenubarContent = React.forwardRef<HTMLDivElement, MenubarContentProps>(
  ({ className, align = "start", sideOffset = 4, children, ...props }, ref) => {
    const menu = React.useContext(MenubarMenuContext);
    if (!menu?.isOpen) return null;

    return (
      <div
        ref={ref}
        role="menu"
        aria-orientation="vertical"
        data-node-id="2047:14246"
        className={cn(
          "absolute z-50 min-w-[12rem] rounded-radius border border-border bg-popover p-1 text-popover-foreground shadow-md transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
          "animate-in fade-in-0 zoom-in-95",
          align === "start" && "left-0",
          align === "center" && "left-1/2 -translate-x-1/2",
          align === "end" && "right-0",
          className
        )}
        style={{ top: `calc(100% + ${sideOffset}px)` }}
        {...props}
      >
        {children}
      </div>
    );
  }
);
MenubarContent.displayName = "MenubarContent";

// ================= MenubarItem =================
export interface MenubarItemProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  inset?: boolean;
  destructive?: boolean;
}

export const MenubarItem = React.forwardRef<HTMLButtonElement, MenubarItemProps>(
  ({ className, inset, destructive, disabled, onClick, children, ...props }, ref) => {
    const menubar = React.useContext(MenubarContext);

    return (
      <button
        ref={ref}
        type="button"
        role="menuitem"
        disabled={disabled}
        className={cn(
          "relative flex w-full cursor-pointer select-none items-center rounded-radius-sm px-2 py-1.5 text-xs font-medium outline-none transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)] active:scale-[0.98]",
          "text-foreground hover:bg-secondary focus-visible:bg-secondary",
          destructive && "text-destructive hover:bg-destructive/10 focus-visible:bg-destructive/10",
          inset && "pl-8",
          disabled && "pointer-events-none opacity-50",
          className
        )}
        onClick={(e) => {
          if (disabled) return;
          onClick?.(e);
          menubar?.closeAll();
        }}
        {...props}
      >
        {children}
      </button>
    );
  }
);
MenubarItem.displayName = "MenubarItem";

// ================= MenubarCheckboxItem =================
export interface MenubarCheckboxItemProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export const MenubarCheckboxItem = React.forwardRef<
  HTMLButtonElement,
  MenubarCheckboxItemProps
>(({ className, children, checked = false, onCheckedChange, onClick, ...props }, ref) => {
  const menubar = React.useContext(MenubarContext);

  return (
    <button
      ref={ref}
      type="button"
      role="menuitemcheckbox"
      aria-checked={checked}
      className={cn(
        "relative flex w-full cursor-pointer select-none items-center rounded-radius-sm py-1.5 pl-8 pr-2 text-xs font-medium outline-none transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)] active:scale-[0.98]",
        "text-foreground hover:bg-secondary focus-visible:bg-secondary",
        props.disabled && "pointer-events-none opacity-50",
        className
      )}
      onClick={(e) => {
        if (props.disabled) return;
        onCheckedChange?.(!checked);
        onClick?.(e);
        menubar?.closeAll();
      }}
      {...props}
    >
      <span className="absolute left-2 flex size-3.5 items-center justify-center">
        {checked && <CheckIcon className="size-3.5 stroke-[2.5]" />}
      </span>
      {children}
    </button>
  );
});
MenubarCheckboxItem.displayName = "MenubarCheckboxItem";

// ================= MenubarRadioGroup & MenubarRadioItem =================
interface MenubarRadioGroupContextValue {
  value?: string;
  onValueChange?: (val: string) => void;
}

const MenubarRadioGroupContext =
  React.createContext<MenubarRadioGroupContextValue | null>(null);

export interface MenubarRadioGroupProps
  extends React.HTMLAttributes<HTMLDivElement> {
  value?: string;
  onValueChange?: (val: string) => void;
}

export function MenubarRadioGroup({
  value,
  onValueChange,
  children,
  ...props
}: MenubarRadioGroupProps) {
  return (
    <MenubarRadioGroupContext.Provider value={{ value, onValueChange }}>
      <div role="group" {...props}>
        {children}
      </div>
    </MenubarRadioGroupContext.Provider>
  );
}

export interface MenubarRadioItemProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

export const MenubarRadioItem = React.forwardRef<
  HTMLButtonElement,
  MenubarRadioItemProps
>(({ className, children, value, onClick, ...props }, ref) => {
  const group = React.useContext(MenubarRadioGroupContext);
  const menubar = React.useContext(MenubarContext);
  const isChecked = group?.value === value;

  return (
    <button
      ref={ref}
      type="button"
      role="menuitemradio"
      aria-checked={isChecked}
      className={cn(
        "relative flex w-full cursor-pointer select-none items-center rounded-radius-sm py-1.5 pl-8 pr-2 text-xs font-medium outline-none transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)] active:scale-[0.98]",
        "text-foreground hover:bg-secondary focus-visible:bg-secondary",
        props.disabled && "pointer-events-none opacity-50",
        className
      )}
      onClick={(e) => {
        if (props.disabled) return;
        group?.onValueChange?.(value);
        onClick?.(e);
        menubar?.closeAll();
      }}
      {...props}
    >
      <span className="absolute left-2 flex size-3.5 items-center justify-center">
        {isChecked && <CircleIcon className="size-2 fill-current" />}
      </span>
      {children}
    </button>
  );
});
MenubarRadioItem.displayName = "MenubarRadioItem";

// ================= MenubarSub, MenubarSubTrigger, MenubarSubContent =================
interface MenubarSubContextValue {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const MenubarSubContext = React.createContext<MenubarSubContextValue | null>(null);

export interface MenubarSubProps {
  children: React.ReactNode;
}

export function MenubarSub({ children }: MenubarSubProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <MenubarSubContext.Provider value={{ isOpen, setIsOpen }}>
      <div
        className="relative"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      >
        {children}
      </div>
    </MenubarSubContext.Provider>
  );
}

export interface MenubarSubTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  inset?: boolean;
}

export const MenubarSubTrigger = React.forwardRef<
  HTMLButtonElement,
  MenubarSubTriggerProps
>(({ className, inset, children, ...props }, ref) => {
  const sub = React.useContext(MenubarSubContext);

  return (
    <button
      ref={ref}
      type="button"
      role="menuitem"
      aria-haspopup="menu"
      aria-expanded={sub?.isOpen}
      className={cn(
        "flex w-full cursor-pointer select-none items-center rounded-radius-sm px-2 py-1.5 text-xs font-medium outline-none transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
        "text-foreground hover:bg-secondary focus-visible:bg-secondary",
        sub?.isOpen && "bg-secondary",
        inset && "pl-8",
        props.disabled && "pointer-events-none opacity-50",
        className
      )}
      onClick={() => sub?.setIsOpen(!sub.isOpen)}
      {...props}
    >
      <span className="flex-1 text-left">{children}</span>
      <ChevronRightIcon className="ml-auto size-3.5 opacity-60" />
    </button>
  );
});
MenubarSubTrigger.displayName = "MenubarSubTrigger";

export interface MenubarSubContentProps
  extends React.HTMLAttributes<HTMLDivElement> {}

export const MenubarSubContent = React.forwardRef<
  HTMLDivElement,
  MenubarSubContentProps
>(({ className, ...props }, ref) => {
  const sub = React.useContext(MenubarSubContext);
  if (!sub?.isOpen) return null;

  return (
    <div
      ref={ref}
      role="menu"
      aria-orientation="vertical"
      className={cn(
        "absolute left-full top-0 z-50 -ml-1 min-w-[10rem] overflow-hidden rounded-radius border border-border bg-popover p-1 text-popover-foreground shadow-md transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)] animate-in fade-in-0 zoom-in-95",
        className
      )}
      {...props}
    />
  );
});
MenubarSubContent.displayName = "MenubarSubContent";

// ================= MenubarSeparator =================
export interface MenubarSeparatorProps
  extends React.HTMLAttributes<HTMLDivElement> {}

export const MenubarSeparator = React.forwardRef<
  HTMLDivElement,
  MenubarSeparatorProps
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    role="separator"
    aria-orientation="horizontal"
    className={cn("-mx-1 my-1 h-px bg-border", className)}
    {...props}
  />
));
MenubarSeparator.displayName = "MenubarSeparator";

// ================= MenubarLabel =================
export interface MenubarLabelProps
  extends React.HTMLAttributes<HTMLDivElement> {
  inset?: boolean;
}

export const MenubarLabel = React.forwardRef<HTMLDivElement, MenubarLabelProps>(
  ({ className, inset, ...props }, ref) => (
    <div
      ref={ref}
      role="presentation"
      className={cn(
        "px-2 py-1.5 text-xs font-semibold text-muted-foreground",
        inset && "pl-8",
        className
      )}
      {...props}
    />
  )
);
MenubarLabel.displayName = "MenubarLabel";

// ================= MenubarShortcut =================
export interface MenubarShortcutProps
  extends React.HTMLAttributes<HTMLSpanElement> {}

export const MenubarShortcut = React.forwardRef<
  HTMLSpanElement,
  MenubarShortcutProps
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    className={cn(
      "ml-auto text-[10px] tracking-widest text-muted-foreground opacity-80",
      className
    )}
    {...props}
  />
));
MenubarShortcut.displayName = "MenubarShortcut";
