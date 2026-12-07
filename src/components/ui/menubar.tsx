import * as React from "react";
import { cn } from "../../lib/utils";
import { CheckIcon, ChevronRightIcon } from "./icons";
import { Separator } from "./separator";

/**
 * Menubar — P.V UI Kit Menubar 컴포넌트 (Page `2047:14156`, Node `2047:14217`, Menubar Item `2047:14210`)
 *
 * Figma 스펙:
 * - `Menubar` (`2047:14217`): `h-7` (28px), `p-3xs` (2px), `gap-0`, `rounded-radius` (10px), `border border-border`, `bg-background`
 * - `MenubarTrigger` (`2047:14210`): `h-xl` (24px), `p-2xs` (4px), `gap-xs` (8px), `text-xs font-medium leading-4` (12/16px w500)
 *   - Default (`2047:14211`): `rounded-radius-sm` (6px), 투명 배경
 *   - Active (`2047:14213`): `rounded-radius-md` (8px), `bg-muted` (#f5f5f5)
 * - `MenubarContent` / `MenubarSubContent` (`2047:14246` Dropdown Menu): `p-3xs` (2px), `rounded-radius` (10px), `border border-border`, `bg-popover`, `shadow-md`
 * - `MenubarItem` / `MenubarCheckboxItem` / `MenubarRadioItem` / `MenubarSubTrigger`: `min-h-7` (28px), `px-xs py-2xs` (4/8px), `gap-xs` (8px), `rounded-radius-md` (8px), `text-sm font-normal leading-5` (14/20px w400)
 *
 * ### 상태 진리표 (MenubarTrigger Truth Table)
 * | State   | Background     | Radius             | Text                          |
 * |---------|----------------|--------------------|-------------------------------|
 * | Default | transparent    | `rounded-radius-sm`| `text-xs font-medium` (#000)  |
 * | Active  | `bg-muted`     | `rounded-radius-md`| `text-xs font-medium` (#000)  |
 * | Disabled| transparent    | `rounded-radius-sm`| `opacity-50`                  |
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

export interface MenubarProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
}

export const Menubar = React.forwardRef<HTMLDivElement, MenubarProps>(
  ({ className, value, defaultValue = null, onValueChange, children, ...props }, ref) => {
    const [internalActive, setInternalActive] = React.useState<string | null>(defaultValue);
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
      if (activeMenu === null) return;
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
    }, [activeMenu, closeAll]);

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
          data-slot="menubar"
          data-node-id="2047:14217"
          className={cn(
            "inline-flex h-7 items-center gap-0 rounded-radius border border-border bg-background p-3xs",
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
      <div data-slot="menubar-menu" className="relative inline-flex items-center">
        {children}
      </div>
    </MenubarMenuContext.Provider>
  );
}

// ================= MenubarTrigger =================
export interface MenubarTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** 정적 미리보기용 Active 상태 강제 지정 (Figma `State: Active`) */
  active?: boolean;
}

export const MenubarTrigger = React.forwardRef<HTMLButtonElement, MenubarTriggerProps>(
  ({ className, active, disabled, onClick, onMouseEnter, ...props }, ref) => {
    const menubar = React.useContext(MenubarContext);
    const menu = React.useContext(MenubarMenuContext);
    const localRef = React.useRef<HTMLButtonElement | null>(null);

    React.useImperativeHandle(ref, () => localRef.current as HTMLButtonElement);
    if (menu) {
      menu.triggerRef = localRef;
    }

    const isOpen = active ?? menu?.isOpen ?? false;

    return (
      <button
        ref={localRef}
        type="button"
        role="menuitem"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        disabled={disabled}
        data-slot="menubar-trigger"
        data-state={isOpen ? "open" : "closed"}
        data-node-id="2047:14210"
        className={cn(
          "inline-flex h-xl cursor-pointer select-none items-center gap-xs p-2xs text-xs font-medium leading-4 text-foreground outline-none transition-colors duration-150",
          "hover:rounded-radius-md hover:bg-muted focus-visible:rounded-radius-md focus-visible:bg-muted focus-visible:ring-2 focus-visible:ring-ring",
          isOpen ? "rounded-radius-md bg-muted" : "rounded-radius-sm bg-transparent",
          disabled && "pointer-events-none opacity-50",
          className
        )}
        onClick={(e) => {
          if (disabled) return;
          if (menu && menubar) {
            menubar.setActiveMenu(menu.isOpen ? null : menu.id);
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
  /** 문서/갤러리에서 트리거와 겹치지 않게 정적 흐름으로 렌더 */
  inline?: boolean;
}

export const MenubarContent = React.forwardRef<HTMLDivElement, MenubarContentProps>(
  ({ className, align = "start", sideOffset = 4, inline = false, children, style, ...props }, ref) => {
    const menu = React.useContext(MenubarMenuContext);
    if (!inline && !menu?.isOpen) return null;

    return (
      <div
        ref={ref}
        role="menu"
        aria-orientation="vertical"
        data-slot="menubar-content"
        data-node-id="2047:14246"
        className={cn(
          "min-w-[220px] rounded-radius border border-border bg-popover p-3xs text-popover-foreground shadow-md",
          !inline && [
            "absolute z-50 transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
            align === "start" && "left-0",
            align === "center" && "left-1/2 -translate-x-1/2",
            align === "end" && "right-0",
          ],
          className
        )}
        style={inline ? style : { top: `calc(100% + ${sideOffset}px)`, ...style }}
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
  icon?: React.ReactNode;
}

export const MenubarItem = React.forwardRef<HTMLButtonElement, MenubarItemProps>(
  ({ className, inset, destructive, icon, disabled, onClick, children, ...props }, ref) => {
    const menubar = React.useContext(MenubarContext);

    return (
      <button
        ref={ref}
        type="button"
        role="menuitem"
        disabled={disabled}
        data-slot="menubar-item"
        className={cn(
          "relative flex min-h-7 w-full cursor-pointer select-none items-center gap-xs rounded-radius-md px-xs py-2xs text-left text-sm font-normal leading-5 text-foreground outline-none transition-colors duration-150",
          "hover:bg-muted focus-visible:bg-muted",
          destructive && "text-destructive hover:bg-destructive/10 focus-visible:bg-destructive/10",
          inset && !icon && "pl-2xl",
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
        {icon && (
          <span className="flex size-md shrink-0 items-center justify-center text-foreground">
            {icon}
          </span>
        )}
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
      data-slot="menubar-checkbox-item"
      data-state={checked ? "checked" : "unchecked"}
      className={cn(
        "relative flex min-h-7 w-full cursor-pointer select-none items-center gap-xs rounded-radius-md px-xs py-2xs text-left text-sm font-normal leading-5 text-foreground outline-none transition-colors duration-150",
        "hover:bg-muted focus-visible:bg-muted",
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
      <span
        aria-hidden="true"
        className={cn(
          "flex size-md shrink-0 items-center justify-center rounded-radius-sm border transition-colors",
          checked
            ? "border-primary bg-primary text-primary-foreground"
            : "border-input bg-background"
        )}
      >
        {checked && <CheckIcon size={12} strokeWidth={2.5} />}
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
      <div role="group" data-slot="menubar-radio-group" {...props}>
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
      data-slot="menubar-radio-item"
      data-state={isChecked ? "checked" : "unchecked"}
      className={cn(
        "relative flex min-h-7 w-full cursor-pointer select-none items-center gap-xs rounded-radius-md px-xs py-2xs text-left text-sm font-normal leading-5 text-foreground outline-none transition-colors duration-150",
        "hover:bg-muted focus-visible:bg-muted",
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
      <span
        aria-hidden="true"
        className="flex size-md shrink-0 items-center justify-center text-foreground"
      >
        {isChecked && <CheckIcon size={14} strokeWidth={2} />}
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
  defaultOpen?: boolean;
  children: React.ReactNode;
}

export function MenubarSub({ defaultOpen = false, children }: MenubarSubProps) {
  const [isOpen, setIsOpen] = React.useState(defaultOpen);

  return (
    <MenubarSubContext.Provider value={{ isOpen, setIsOpen }}>
      <div
        data-slot="menubar-sub"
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
  active?: boolean;
}

export const MenubarSubTrigger = React.forwardRef<
  HTMLButtonElement,
  MenubarSubTriggerProps
>(({ className, inset, active, children, ...props }, ref) => {
  const sub = React.useContext(MenubarSubContext);
  const isOpen = active ?? sub?.isOpen ?? false;

  return (
    <button
      ref={ref}
      type="button"
      role="menuitem"
      aria-haspopup="menu"
      aria-expanded={isOpen}
      data-slot="menubar-sub-trigger"
      data-state={isOpen ? "open" : "closed"}
      className={cn(
        "flex min-h-7 w-full cursor-pointer select-none items-center gap-xs rounded-radius-md px-xs py-2xs text-left text-sm font-normal leading-5 text-foreground outline-none transition-colors duration-150",
        "hover:bg-muted focus-visible:bg-muted",
        isOpen && "bg-muted",
        inset && "pl-2xl",
        props.disabled && "pointer-events-none opacity-50",
        className
      )}
      onClick={() => sub?.setIsOpen(!sub.isOpen)}
      {...props}
    >
      <span className="flex-1 text-left">{children}</span>
      <ChevronRightIcon size={16} className="ml-auto text-foreground" />
    </button>
  );
});
MenubarSubTrigger.displayName = "MenubarSubTrigger";

export interface MenubarSubContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  inline?: boolean;
}

export const MenubarSubContent = React.forwardRef<
  HTMLDivElement,
  MenubarSubContentProps
>(({ className, inline = false, ...props }, ref) => {
  const sub = React.useContext(MenubarSubContext);
  if (!inline && !sub?.isOpen) return null;

  return (
    <div
      ref={ref}
      role="menu"
      aria-orientation="vertical"
      data-slot="menubar-sub-content"
      className={cn(
        "min-w-[128px] rounded-radius border border-border bg-popover p-3xs text-popover-foreground shadow-md",
        !inline && "absolute left-full top-0 z-50 -ml-2xs",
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
  <Separator
    ref={ref}
    decorative={false}
    spacing="regular"
    data-slot="menubar-separator"
    className={cn("-mx-3xs w-auto", className)}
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
      data-slot="menubar-label"
      className={cn(
        "flex h-2xl items-center px-xs text-xs font-medium leading-4 text-muted-foreground",
        inset && "pl-2xl",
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
    data-slot="menubar-shortcut"
    className={cn(
      "ml-auto text-sm font-normal leading-5 text-muted-foreground",
      className
    )}
    {...props}
  />
));
MenubarShortcut.displayName = "MenubarShortcut";
