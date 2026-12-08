import * as React from "react";
import * as ReactDOM from "react-dom";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { switchVariants } from "./switch";
import { ScrollArea } from "./scroll-area";
import { Separator } from "./separator";
import {
  CheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ChevronUpIcon,
} from "./icons";

export type MenuSpacing = "none" | "2px" | "8px" | "16px" | "24px";
export type MenuSurfaceStyle = "default" | "translucent";
export type MenuItemSize = "sm" | "default" | "lg";
export type MenuItemType = "default" | "accent" | "destructive" | "disabled";
export type MenuItemState = "default" | "hover" | "focus" | "active" | "disabled";
export type MenuGroupLabelSize = "sm" | "regular";
export type DropdownMenuSide =
  | "bottom"
  | "top"
  | "left"
  | "right"
  | "inline-start"
  | "inline-end";
export type DropdownMenuAlign = "start" | "center" | "end";

/**
 * Menu / DropdownMenu — P.V UI Kit Dropdown Menu (Page `1953:9015`) + shadcn/ui (Base UI `base-nova`) 합성 API.
 *
 * Figma P.V UI Kit 1:1 스펙 (`PUB=2428280273298549984`):
 * - **Dropdown Menu** (`1953:21264`):
 *   - `Spacing` (5종): `none`(0px) / `2px`(`p-3xs`, 기본) / `8px`(`p-xs`) / `16px`(`p-md`) / `24px`(`p-xl`)
 *   - `Style` (2종): `default`(`bg-popover`) / `translucent`(`bg-popover/80 backdrop-blur-md`)
 *   - 컨테이너: `rounded-radius`(10px), `border border-border`, `shadow-md`, `gap-0`
 * - **Dropdown Menu Item** (`1953:21361`, 45종 = 3 Size × 3 Type × 5 State):
 *   - `rounded-radius-md`(8px), `font-normal`(400)
 *   - `Size`: `sm`(`min-h-xl` 24px) / `default`(`min-h-7` 28px) / `lg`(`min-h-2xl` 32px)
 *   - `Type`: `default` / `accent` / `destructive` (+ 호환 alias `disabled`)
 *   - `State`: `default` / `hover` / `focus` / `active` / `disabled`
 * - **Dropdown Menu Group Label** (`1953:21692`, 4종): `sm`(32px) / `regular`(36px) × `indented`
 * - **Dropdown Menu Overflow** (`1953:21672`, 2종): `up` / `down`
 *
 * 인터랙티브 합성 API (shadcn/ui `base-nova` 호환, 외부 프리미티브 의존성 0개):
 * - `DropdownMenuContent`: `sideOffset=4`, `align="start"`, `alignOffset=0`, `min-w-9xl`(128px), `inline-start`/`inline-end` + RTL 자동 감지
 * - `DropdownMenuSubContent`: `side="inline-end"`, `sideOffset=0`(부모 SubTrigger 우측 가장자리에 밀착, macOS/Base UI 스타일),
 *   `align="start"`, `alignOffset=-3`(첫 항목이 SubTrigger 행과 수평 정렬), `shadow-overlay`(`shadow-lg`), `min-w-7xl`(96px),
 *   다중 중첩 서브메뉴(2단 이상) 재귀 hover 유지·형제 서브메뉴 자동 전환·커스텀 `sideOffset` hover 브릿지 지원
 * - `DropdownMenuCheckboxItem` / `DropdownMenuRadioItem`: 우측 `CheckIcon` 인디케이터 기본(`indicatorPosition="right" | "left"`)
 *
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-21361
 */
const menuVariants = cva(
  "group/menu flex flex-col gap-0 rounded-radius border border-border text-popover-foreground shadow-md",
  {
    variants: {
      spacing: {
        none: "p-0",
        "2px": "p-3xs",
        "8px": "p-xs",
        "16px": "p-md",
        "24px": "p-xl",
      },
      surfaceStyle: {
        default: "bg-popover",
        translucent: "bg-popover/80 backdrop-blur-md",
      },
    },
    defaultVariants: {
      spacing: "2px",
      surfaceStyle: "default",
    },
  }
);

const menuItemVariants = cva(
  "relative flex w-full shrink-0 cursor-pointer select-none items-center rounded-radius-md text-left font-normal outline-none transition-colors duration-150 [&_svg]:size-md [&_svg]:shrink-0",
  {
    variants: {
      size: {
        sm: "min-h-xl px-xs py-2xs gap-xs text-xs",
        default: "min-h-7 px-xs py-2xs gap-xs text-sm",
        lg: "min-h-2xl px-sm py-1.5 gap-sm text-sm",
      },
      type: {
        default:
          "text-foreground hover:bg-muted active:bg-muted active:[box-shadow:inset_0_0_0_9999px_rgb(var(--foreground)/0.05)] focus-visible:bg-muted focus-visible:ring-2 focus-visible:ring-ring",
        accent:
          "text-accent-foreground hover:bg-accent active:bg-accent active:[box-shadow:inset_0_0_0_9999px_rgb(var(--foreground)/0.05)] focus-visible:bg-accent focus-visible:ring-2 focus-visible:ring-ring",
        destructive:
          "text-destructive hover:bg-destructive/5 active:bg-destructive/10 focus-visible:bg-destructive/5 focus-visible:ring-2 focus-visible:ring-ring",
        disabled:
          "text-foreground opacity-50 pointer-events-none cursor-not-allowed",
      },
      state: {
        default: "",
        hover: "",
        focus: "",
        active: "",
        disabled: "opacity-50 pointer-events-none cursor-not-allowed",
      },
    },
    compoundVariants: [
      { type: "default", state: "hover", className: "bg-muted" },
      { type: "accent", state: "hover", className: "bg-accent" },
      { type: "destructive", state: "hover", className: "bg-destructive/5" },
      { type: "default", state: "focus", className: "bg-muted ring-2 ring-ring" },
      { type: "accent", state: "focus", className: "bg-accent ring-2 ring-ring" },
      {
        type: "destructive",
        state: "focus",
        className: "bg-destructive/5 ring-2 ring-ring",
      },
      {
        type: "default",
        state: "active",
        className:
          "bg-muted [box-shadow:inset_0_0_0_9999px_rgb(var(--foreground)/0.05)]",
      },
      {
        type: "accent",
        state: "active",
        className:
          "bg-accent [box-shadow:inset_0_0_0_9999px_rgb(var(--foreground)/0.05)]",
      },
      { type: "destructive", state: "active", className: "bg-destructive/10" },
      { type: "accent", state: "disabled", className: "bg-accent" },
    ],
    defaultVariants: {
      size: "default",
      type: "default",
      state: "default",
    },
  }
);

const menuGroupTitleVariants = cva(
  "flex items-center font-medium text-muted-foreground",
  {
    variants: {
      size: {
        sm: "min-h-2xl px-xs py-1.5 text-xs",
        regular: "min-h-9 px-sm py-xs text-sm",
      },
      indented: {
        true: "pl-3xl",
        false: "",
      },
      inset: {
        true: "pl-2xl",
        false: "",
      },
    },
    defaultVariants: {
      size: "sm",
      indented: false,
      inset: false,
    },
  }
);

// ---------------------------------------------------------------------------
// Internal helpers & contexts
// ---------------------------------------------------------------------------

function mergeRefs<T>(...refs: Array<React.Ref<T> | undefined>) {
  return (node: T | null) => {
    for (const r of refs) {
      if (!r) continue;
      if (typeof r === "function") r(node);
      else (r as React.MutableRefObject<T | null>).current = node;
    }
  };
}

function resolveDirection(
  explicitDir: "ltr" | "rtl" | undefined,
  el: HTMLElement | null
): "ltr" | "rtl" {
  if (explicitDir) return explicitDir;
  if (el && typeof window !== "undefined") {
    const computed = window.getComputedStyle(el).direction;
    if (computed === "rtl") return "rtl";
  }
  return "ltr";
}

function resolvePhysicalSide(
  side: DropdownMenuSide,
  dir: "ltr" | "rtl"
): "bottom" | "top" | "left" | "right" {
  if (side === "inline-start") return dir === "rtl" ? "right" : "left";
  if (side === "inline-end") return dir === "rtl" ? "left" : "right";
  return side;
}

/** Per-menu-panel sibling submenu coordinator (hovering sibling closes previous open sub) */
interface MenuLevelContextValue {
  registerSub: (id: string, closeFn: () => void) => () => void;
  notifySubOpen: (id: string) => void;
  closeAllSiblingSubs: (exceptId?: string) => void;
}

const MenuLevelContext = React.createContext<MenuLevelContextValue | null>(null);

function MenuLevelProvider({ children }: { children: React.ReactNode }) {
  const subsRef = React.useRef<Map<string, () => void>>(new Map());

  const value = React.useMemo<MenuLevelContextValue>(
    () => ({
      registerSub(id, closeFn) {
        subsRef.current.set(id, closeFn);
        return () => {
          subsRef.current.delete(id);
        };
      },
      notifySubOpen(id) {
        subsRef.current.forEach((closeFn, key) => {
          if (key !== id) closeFn();
        });
      },
      closeAllSiblingSubs(exceptId) {
        subsRef.current.forEach((closeFn, key) => {
          if (key !== exceptId) closeFn();
        });
      },
    }),
    []
  );

  return (
    <MenuLevelContext.Provider value={value}>
      {children}
    </MenuLevelContext.Provider>
  );
}

interface DropdownMenuContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  closeAll: () => void;
  triggerRef: React.MutableRefObject<HTMLElement | null>;
  contentRef: React.MutableRefObject<HTMLDivElement | null>;
  menuId: string;
  dir?: "ltr" | "rtl";
}

const DropdownMenuContext =
  React.createContext<DropdownMenuContextValue | null>(null);

function useDropdownMenu() {
  const ctx = React.useContext(DropdownMenuContext);
  if (!ctx) {
    throw new Error(
      "DropdownMenu sub-components must be used within <DropdownMenu>"
    );
  }
  return ctx;
}

interface DropdownMenuSubContextValue {
  id: string;
  depth: number;
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerRef: React.MutableRefObject<HTMLButtonElement | null>;
  openWithCancel: () => void;
  cancelCloseChain: () => void;
  closeDelayed: () => void;
  scheduleCloseChain: () => void;
}

const DropdownMenuSubContext =
  React.createContext<DropdownMenuSubContextValue | null>(null);

// ---------------------------------------------------------------------------
// 1. Static Menu Primitives (Figma 1:1 — backward-compatible with existing code)
// ---------------------------------------------------------------------------

export interface MenuProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof menuVariants> {}

const Menu = React.forwardRef<HTMLDivElement, MenuProps>(
  (
    { className, spacing = "2px", surfaceStyle = "default", children, onKeyDown, ...props },
    ref
  ) => {
    const innerRef = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => innerRef.current as HTMLDivElement);

    const moveFocus = (dir: 1 | -1 | "first" | "last") => {
      const items = Array.from(
        innerRef.current?.querySelectorAll<HTMLButtonElement>(
          "[data-menu-item]:not([disabled])"
        ) ?? []
      );
      if (!items.length) return;
      if (dir === "first") return items[0].focus();
      if (dir === "last") return items[items.length - 1].focus();
      const idx = items.findIndex((el) => el === document.activeElement);
      items[(idx + dir + items.length) % items.length]?.focus();
    };

    return (
      <div
        ref={innerRef}
        role="menu"
        aria-orientation="vertical"
        data-slot="menu"
        data-spacing={spacing ?? "2px"}
        data-node-id="1953:21264"
        className={cn(menuVariants({ spacing, surfaceStyle }), className)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            moveFocus(1);
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            moveFocus(-1);
          } else if (e.key === "Home") {
            e.preventDefault();
            moveFocus("first");
          } else if (e.key === "End") {
            e.preventDefault();
            moveFocus("last");
          }
          onKeyDown?.(e);
        }}
        {...props}
      >
        {children}
      </div>
    );
  }
);
Menu.displayName = "Menu";

export interface MenuItemProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type">,
    VariantProps<typeof menuItemVariants> {
  /** shadcn/ui 호환 variant alias (`type`과 동일) */
  variant?: MenuItemType;
  /** 좌측 커스텀 장식 슬롯 (Avatar, Checkbox, Swatch, Deco Icon, Text 등) */
  leftDecoration?: React.ReactNode;
  /** 좌측 아이콘 */
  icon?: React.ReactNode;
  /** 선택 상태 — true 시 좌측에 CheckIcon(✓) 표시 (Figma Left Decoration Type=Radio) */
  selected?: boolean;
  /** 우측 체크 표시 (Select형 드롭다운 선택 표시) */
  checked?: boolean;
  /** 아이콘/선택 없을 때 좌측 들여쓰기 여백 유지 (Figma Left Decoration Type=Blank) */
  inset?: boolean;
  /** 2줄 항목 보조 설명 (Figma `Line 2`, 12/16 regular) */
  description?: React.ReactNode;
  /** 우측 화살표 표시 */
  showRightIcon?: boolean;
  /** 우측 커스텀 아이콘 */
  rightIcon?: React.ReactNode;
  /** 단축키 텍스트 */
  shortcut?: string;
  /** 우측 스위치 표시 */
  showSwitch?: boolean;
  switchChecked?: boolean;
  onSwitchChange?: (checked: boolean) => void;
  /** DropdownMenu 내부에서 선택 시 메뉴 닫힘 여부 (기본 true) */
  closeOnSelect?: boolean;
  /** 선택 콜백 (shadcn/ui 호환) */
  onSelect?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

const MenuItem = React.forwardRef<HTMLButtonElement, MenuItemProps>(
  (
    {
      className,
      size = "default",
      type,
      variant,
      state = "default",
      leftDecoration,
      icon,
      selected,
      checked,
      inset = false,
      description,
      showRightIcon = false,
      rightIcon,
      shortcut,
      showSwitch = false,
      switchChecked = false,
      onSwitchChange,
      closeOnSelect = true,
      onSelect,
      onClick,
      onMouseEnter,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const dropdownCtx = React.useContext(DropdownMenuContext);
    const levelCtx = React.useContext(MenuLevelContext);
    const effectiveType = type ?? variant ?? "default";
    const isDisabled =
      disabled || effectiveType === "disabled" || state === "disabled";
    const resolvedType = effectiveType === "disabled" ? "default" : effectiveType;
    const resolvedState = isDisabled ? "disabled" : state;
    const isCheckable =
      showSwitch || selected !== undefined || checked !== undefined;
    const slotSizeClass = size === "sm" ? "size-md" : "size-lg";

    return (
      <button
        ref={ref}
        type="button"
        role={isCheckable ? "menuitemcheckbox" : "menuitem"}
        aria-checked={showSwitch ? switchChecked : (selected ?? checked)}
        disabled={isDisabled}
        data-slot="dropdown-menu-item"
        data-menu-item=""
        data-inset={inset ? "true" : undefined}
        data-variant={resolvedType}
        data-selected={selected || checked ? "true" : undefined}
        data-state={resolvedState}
        data-node-id="1953:21361"
        className={cn(
          menuItemVariants({ size, type: resolvedType, state: resolvedState }),
          inset && !leftDecoration && !selected && !icon && "pl-2xl",
          className
        )}
        onMouseEnter={(e) => {
          if (!isDisabled) levelCtx?.closeAllSiblingSubs();
          onMouseEnter?.(e);
        }}
        onClick={(e) => {
          if (showSwitch) {
            onSwitchChange?.(!switchChecked);
          }
          onSelect?.(e);
          onClick?.(e);
          if (dropdownCtx && closeOnSelect && !showSwitch && !e.defaultPrevented) {
            dropdownCtx.closeAll();
          }
        }}
        {...props}
      >
        {leftDecoration ? (
          <span className="inline-flex shrink-0 items-center justify-center">
            {leftDecoration}
          </span>
        ) : selected ? (
          <span
            data-menu-check=""
            className={cn(
              "inline-flex shrink-0 items-center justify-center [&_svg]:size-md",
              slotSizeClass
            )}
            aria-hidden
          >
            <CheckIcon className="size-md" />
          </span>
        ) : icon ? (
          <span
            className={cn(
              "inline-flex shrink-0 items-center justify-center [&_svg]:size-md",
              slotSizeClass
            )}
          >
            {icon}
          </span>
        ) : null}

        {description != null ? (
          <span className="flex min-w-0 flex-1 flex-col gap-3xs">
            <span className="flex items-center gap-xs truncate">{children}</span>
            <span
              className={cn(
                "truncate text-xs font-normal",
                resolvedType === "destructive"
                  ? "text-destructive"
                  : "text-muted-foreground"
              )}
            >
              {description}
            </span>
          </span>
        ) : (
          <span className="flex min-w-0 flex-1 items-center gap-xs">
            {children}
          </span>
        )}

        {showSwitch ? (
          <span
            data-state={switchChecked ? "on" : "off"}
            aria-hidden
            className={cn(
              switchVariants({ size: "sm", checked: switchChecked }),
              "pointer-events-none ml-xs"
            )}
          >
            <span
              data-state={switchChecked ? "on" : "off"}
              className="block size-sm rounded-radius-full bg-primary-foreground transition-transform data-[state=on]:translate-x-[10px]"
            />
          </span>
        ) : null}

        {shortcut ? (
          <MenuShortcut
            className={cn(
              size === "sm" && "text-xs",
              resolvedType === "destructive" && "text-destructive"
            )}
          >
            {shortcut}
          </MenuShortcut>
        ) : null}

        {checked ? (
          <span
            data-menu-check-right=""
            className={cn(
              "inline-flex shrink-0 items-center justify-center [&_svg]:size-md",
              slotSizeClass
            )}
            aria-hidden
          >
            <CheckIcon className="size-md" />
          </span>
        ) : null}

        {showRightIcon || rightIcon ? (
          <span
            className={cn(
              "inline-flex shrink-0 items-center justify-center text-muted-foreground [&_svg]:size-md",
              resolvedType === "destructive" && "text-destructive",
              slotSizeClass
            )}
          >
            {rightIcon ?? <ChevronRightIcon className="size-md" />}
          </span>
        ) : null}
      </button>
    );
  }
);
MenuItem.displayName = "MenuItem";

const MenuShortcut = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    data-slot="dropdown-menu-shortcut"
    className={cn(
      "ms-auto shrink-0 text-xs font-normal tracking-widest text-muted-foreground",
      className
    )}
    {...props}
  />
));
MenuShortcut.displayName = "MenuShortcut";

export interface MenuGroupTitleProps
  extends React.HTMLAttributes<HTMLDivElement>,
    Omit<VariantProps<typeof menuGroupTitleVariants>, "inset"> {
  /** 그룹 라벨 상단 구분선 표시 여부 */
  separator?: boolean;
  /** shadcn/ui 호환 inset (아이콘 열에 맞춘 32px 좌측 들여쓰기) */
  inset?: boolean;
}

const MenuGroupTitle = React.forwardRef<HTMLDivElement, MenuGroupTitleProps>(
  (
    { className, size, indented, inset, separator = false, children, ...props },
    ref
  ) => (
    <div
      ref={ref}
      role="presentation"
      data-slot="dropdown-menu-label"
      data-inset={inset || indented ? "true" : undefined}
      data-node-id="1953:21692"
      className="flex flex-col"
      {...props}
    >
      {separator ? <MenuSeparator /> : null}
      {children != null ? (
        <div
          className={cn(
            menuGroupTitleVariants({
              size,
              indented: Boolean(indented),
              inset: !indented && Boolean(inset),
            }),
            className
          )}
        >
          {typeof children === "string" || typeof children === "number" ? (
            <span className="min-w-0 flex-1 truncate">{children}</span>
          ) : (
            children
          )}
        </div>
      ) : null}
    </div>
  )
);
MenuGroupTitle.displayName = "MenuGroupTitle";

const MenuSeparator = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <Separator
    ref={ref}
    decorative={false}
    spacing="regular"
    data-slot="dropdown-menu-separator"
    data-node-id="1953:21889"
    className={cn(
      "w-auto",
      "group-data-[spacing=none]/menu:mx-0",
      "group-data-[spacing=2px]/menu:-mx-3xs",
      "group-data-[spacing=8px]/menu:-mx-xs",
      "group-data-[spacing=16px]/menu:-mx-md",
      "group-data-[spacing=24px]/menu:-mx-xl",
      className
    )}
    {...props}
  />
));
MenuSeparator.displayName = "MenuSeparator";

export interface MenuOverflowProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** 스크롤 방향: up(Scroll Up) | down(Scroll Down) */
  direction: "up" | "down";
}

const MenuOverflow = React.forwardRef<HTMLButtonElement, MenuOverflowProps>(
  ({ className, direction, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      aria-label={direction === "up" ? "Scroll up" : "Scroll down"}
      data-slot="dropdown-menu-overflow"
      data-node-id="1953:21672"
      className={cn(
        "flex h-md w-full items-center justify-center rounded-radius-sm text-foreground transition-colors hover:bg-muted",
        className
      )}
      {...props}
    >
      {direction === "up" ? (
        <ChevronUpIcon className="size-md" />
      ) : (
        <ChevronDownIcon className="size-md" />
      )}
    </button>
  )
);
MenuOverflow.displayName = "MenuOverflow";

// ---------------------------------------------------------------------------
// 2. Interactive Compositional DropdownMenu API (shadcn/ui base-nova compatible)
// ---------------------------------------------------------------------------

export interface DropdownMenuProps {
  /** 제어 열림 상태 */
  open?: boolean;
  /** 비제어 초기 열림 상태 */
  defaultOpen?: boolean;
  /** 열림 상태 변경 콜백 */
  onOpenChange?: (open: boolean) => void;
  /** 텍스트 방향 (LTR / RTL, 미지정 시 조상 `dir` 자동 감지) */
  dir?: "ltr" | "rtl";
  children?: React.ReactNode;
}

function DropdownMenu({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  dir,
  children,
}: DropdownMenuProps) {
  const isControlled = controlledOpen !== undefined;
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
  const open = isControlled ? controlledOpen : uncontrolledOpen;
  const triggerRef = React.useRef<HTMLElement | null>(null);
  const contentRef = React.useRef<HTMLDivElement | null>(null);
  const menuId = React.useId();

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (!isControlled) setUncontrolledOpen(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange]
  );

  const closeAll = React.useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, [setOpen]);

  return (
    <DropdownMenuContext.Provider
      value={{ open, setOpen, closeAll, triggerRef, contentRef, menuId, dir }}
    >
      {children}
    </DropdownMenuContext.Provider>
  );
}
DropdownMenu.displayName = "DropdownMenu";

export interface DropdownMenuTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Radix 스타일: 단일 자식 요소에 트리거 props 병합 */
  asChild?: boolean;
  /** Base UI / shadcn 스타일: 커스텀 렌더 요소 (예: `render={<Button variant="outline" />}`) */
  render?: React.ReactElement;
}

const DropdownMenuTrigger = React.forwardRef<
  HTMLButtonElement,
  DropdownMenuTriggerProps
>(({ asChild = false, render, children, onClick, onKeyDown, ...props }, ref) => {
  const { open, setOpen, triggerRef, menuId } = useDropdownMenu();

  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    (onClick as ((ev: React.MouseEvent<HTMLElement>) => void) | undefined)?.(e);
    if (!e.defaultPrevented) setOpen(!open);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    (onKeyDown as ((ev: React.KeyboardEvent<HTMLElement>) => void) | undefined)?.(
      e
    );
    if (e.defaultPrevented) return;
    if (e.key === "ArrowDown") {
      if (!open) {
        e.preventDefault();
        setOpen(true);
      }
    } else if (e.key === "Escape" && open) {
      e.preventDefault();
      setOpen(false);
    }
  };

  const triggerAria = {
    "aria-haspopup": "menu" as const,
    "aria-expanded": open,
    "aria-controls": open ? menuId : undefined,
    "data-slot": "dropdown-menu-trigger",
    "data-state": open ? "open" : "closed",
    "data-popup-open": open ? "" : undefined,
  };

  if (render && React.isValidElement(render)) {
    const existingProps = render.props as Record<string, unknown>;
    return React.cloneElement(
      render as React.ReactElement<Record<string, unknown>>,
      {
        ...props,
        ...triggerAria,
        className: cn(
          existingProps.className as string | undefined,
          props.className
        ),
        ref: mergeRefs(
          ref as React.Ref<HTMLElement>,
          triggerRef,
          (render as unknown as { ref?: React.Ref<HTMLElement> }).ref
        ),
        onClick: (e: React.MouseEvent<HTMLElement>) => {
          (
            existingProps.onClick as
              | ((ev: React.MouseEvent<HTMLElement>) => void)
              | undefined
          )?.(e);
          handleClick(e);
        },
        onKeyDown: (e: React.KeyboardEvent<HTMLElement>) => {
          (
            existingProps.onKeyDown as
              | ((ev: React.KeyboardEvent<HTMLElement>) => void)
              | undefined
          )?.(e);
          handleKeyDown(e);
        },
      },
      children ?? (existingProps.children as React.ReactNode)
    );
  }

  if (asChild && React.isValidElement(children)) {
    const child = children as React.ReactElement<Record<string, unknown>>;
    const existingProps = child.props;
    return React.cloneElement(child, {
      ...props,
      ...triggerAria,
      className: cn(
        existingProps.className as string | undefined,
        props.className
      ),
      ref: mergeRefs(
        ref as React.Ref<HTMLElement>,
        triggerRef,
        (child as unknown as { ref?: React.Ref<HTMLElement> }).ref
      ),
      onClick: (e: React.MouseEvent<HTMLElement>) => {
        (
          existingProps.onClick as
            | ((ev: React.MouseEvent<HTMLElement>) => void)
            | undefined
        )?.(e);
        handleClick(e);
      },
      onKeyDown: (e: React.KeyboardEvent<HTMLElement>) => {
        (
          existingProps.onKeyDown as
            | ((ev: React.KeyboardEvent<HTMLElement>) => void)
            | undefined
        )?.(e);
        handleKeyDown(e);
      },
    });
  }

  return (
    <button
      ref={mergeRefs(ref, triggerRef as React.Ref<HTMLButtonElement>)}
      type="button"
      {...triggerAria}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      {...props}
    >
      {children}
    </button>
  );
});
DropdownMenuTrigger.displayName = "DropdownMenuTrigger";

function DropdownMenuPortal({ children }: { children?: React.ReactNode }) {
  if (typeof document === "undefined") return null;
  return ReactDOM.createPortal(children, document.body);
}
DropdownMenuPortal.displayName = "DropdownMenuPortal";

export interface DropdownMenuContentProps extends MenuProps {
  /** 팝업 방향 (`inline-start` / `inline-end` 포함, RTL 자동 반전) */
  side?: DropdownMenuSide;
  /** 트리거 기준 정렬 */
  align?: DropdownMenuAlign;
  /** 트리거와의 주축 간격 (px, shadcn base-nova 기본 4) */
  sideOffset?: number;
  /** 트리거 기준 교차축 오프셋 (px, 기본 0) */
  alignOffset?: number;
}

const DropdownMenuContent = React.forwardRef<
  HTMLDivElement,
  DropdownMenuContentProps
>(
  (
    {
      className,
      side = "bottom",
      align = "start",
      sideOffset = 4,
      alignOffset = 0,
      spacing = "2px",
      surfaceStyle = "default",
      style,
      children,
      onKeyDown,
      ...props
    },
    ref
  ) => {
    const { open, setOpen, closeAll, triggerRef, contentRef, menuId, dir } =
      useDropdownMenu();
    const [pos, setPos] = React.useState<{
      top: number;
      left: number;
      side: "bottom" | "top" | "left" | "right";
      dir: "ltr" | "rtl";
    } | null>(null);

    const updatePosition = React.useCallback(() => {
      const trigger = triggerRef.current;
      const content = contentRef.current;
      if (!trigger || !content) return;

      const effectiveDir = resolveDirection(dir, trigger);
      const t = trigger.getBoundingClientRect();
      const cw = content.offsetWidth;
      const ch = content.offsetHeight;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const margin = 8;

      const physical = resolvePhysicalSide(side, effectiveDir);
      let resolvedSide = physical;

      if (
        physical === "bottom" &&
        t.bottom + sideOffset + ch > vh - margin &&
        t.top - sideOffset - ch >= margin
      ) {
        resolvedSide = "top";
      } else if (
        physical === "top" &&
        t.top - sideOffset - ch < margin &&
        t.bottom + sideOffset + ch <= vh - margin
      ) {
        resolvedSide = "bottom";
      } else if (
        physical === "right" &&
        t.right + sideOffset + cw > vw - margin &&
        t.left - sideOffset - cw >= margin
      ) {
        resolvedSide = "left";
      } else if (
        physical === "left" &&
        t.left - sideOffset - cw < margin &&
        t.right + sideOffset + cw <= vw - margin
      ) {
        resolvedSide = "right";
      }

      let top = 0;
      let left = 0;

      if (resolvedSide === "bottom") {
        top = t.bottom + sideOffset;
      } else if (resolvedSide === "top") {
        top = t.top - ch - sideOffset;
      } else if (resolvedSide === "left") {
        left = t.left - cw - sideOffset;
      } else {
        left = t.right + sideOffset;
      }

      if (resolvedSide === "bottom" || resolvedSide === "top") {
        const effectiveAlign =
          effectiveDir === "rtl"
            ? align === "start"
              ? "end"
              : align === "end"
                ? "start"
                : "center"
            : align;
        if (effectiveAlign === "start") {
          left = t.left + (effectiveDir === "rtl" ? -alignOffset : alignOffset);
        } else if (effectiveAlign === "end") {
          left =
            t.right -
            cw +
            (effectiveDir === "rtl" ? -alignOffset : alignOffset);
        } else {
          left = t.left + (t.width - cw) / 2 + alignOffset;
        }
      } else {
        if (align === "start") top = t.top + alignOffset;
        else if (align === "end") top = t.bottom - ch + alignOffset;
        else top = t.top + (t.height - ch) / 2 + alignOffset;
      }

      left = Math.max(margin, Math.min(left, vw - cw - margin));
      top = Math.max(margin, Math.min(top, vh - ch - margin));

      setPos({ top, left, side: resolvedSide, dir: effectiveDir });
    }, [align, alignOffset, dir, side, sideOffset, triggerRef, contentRef]);

    React.useLayoutEffect(() => {
      if (!open) {
        setPos(null);
        return;
      }
      updatePosition();
      const onScrollOrResize = () => updatePosition();
      window.addEventListener("resize", onScrollOrResize);
      window.addEventListener("scroll", onScrollOrResize, true);
      return () => {
        window.removeEventListener("resize", onScrollOrResize);
        window.removeEventListener("scroll", onScrollOrResize, true);
      };
    }, [open, updatePosition]);

    React.useEffect(() => {
      if (!open) return;

      const onPointerDown = (e: PointerEvent) => {
        const target = e.target as Node;
        if (triggerRef.current?.contains(target)) return;
        if (contentRef.current?.contains(target)) return;
        if (
          target instanceof Element &&
          target.closest('[data-slot="dropdown-menu-sub-content"]')
        ) {
          return;
        }
        setOpen(false);
      };

      const onGlobalKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          e.preventDefault();
          closeAll();
        }
      };

      document.addEventListener("pointerdown", onPointerDown);
      document.addEventListener("keydown", onGlobalKeyDown);
      return () => {
        document.removeEventListener("pointerdown", onPointerDown);
        document.removeEventListener("keydown", onGlobalKeyDown);
      };
    }, [open, setOpen, closeAll, triggerRef, contentRef]);

    if (!open) return null;

    const slideTransform = !pos
      ? "scale(0.97)"
      : "scale(1)";

    return (
      <DropdownMenuPortal>
        <MenuLevelProvider>
          <Menu
            ref={mergeRefs(ref, contentRef)}
            id={menuId}
            dir={pos?.dir ?? dir}
            spacing={spacing}
            surfaceStyle={surfaceStyle}
            data-slot="dropdown-menu-content"
            data-state="open"
            data-side={pos?.side ?? side}
            data-align={align}
            style={{
              position: "fixed",
              top: pos ? `${pos.top}px` : "-9999px",
              left: pos ? `${pos.left}px` : "-9999px",
              zIndex: 50,
              transform: slideTransform,
              ...style,
            }}
            className={cn(
              "min-w-9xl max-h-[min(420px,calc(100vh-16px))] overflow-hidden",
              "transition-[opacity,transform] duration-100 ease-out",
              pos ? "opacity-100" : "opacity-0",
              className
            )}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.preventDefault();
                closeAll();
              }
              onKeyDown?.(e);
            }}
            {...props}
          >
            <ScrollArea
              bordered={false}
              scrollbarVisibility="auto"
              className="min-h-0 flex-auto"
              viewportProps={{ tabIndex: -1 }}
              contentClassName="flex flex-col"
            >
              {children}
            </ScrollArea>
          </Menu>
        </MenuLevelProvider>
      </DropdownMenuPortal>
    );
  }
);
DropdownMenuContent.displayName = "DropdownMenuContent";

const DropdownMenuGroup = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    role="group"
    data-slot="dropdown-menu-group"
    className={cn("flex flex-col", className)}
    {...props}
  />
));
DropdownMenuGroup.displayName = "DropdownMenuGroup";

export interface DropdownMenuCheckboxItemProps
  extends Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "type" | "onChange"
  > {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  size?: MenuItemSize;
  /** 좌측 아이콘 열 맞춤 들여쓰기 */
  inset?: boolean;
  /** 체크 인디케이터 위치 (shadcn base-nova & P.V UI Kit 기본 `"right"`) */
  indicatorPosition?: "right" | "left";
  /** 체크 변경 시 메뉴를 닫을지 여부 (기본 false — 연속 체크 편의) */
  closeOnSelect?: boolean;
}

const DropdownMenuCheckboxItem = React.forwardRef<
  HTMLButtonElement,
  DropdownMenuCheckboxItemProps
>(
  (
    {
      className,
      children,
      checked = false,
      onCheckedChange,
      size = "default",
      inset = false,
      indicatorPosition = "right",
      closeOnSelect = false,
      disabled,
      onClick,
      onMouseEnter,
      ...props
    },
    ref
  ) => {
    const dropdownCtx = React.useContext(DropdownMenuContext);
    const levelCtx = React.useContext(MenuLevelContext);

    return (
      <button
        ref={ref}
        type="button"
        role="menuitemcheckbox"
        aria-checked={checked}
        disabled={disabled}
        data-slot="dropdown-menu-checkbox-item"
        data-menu-item=""
        data-inset={inset ? "true" : undefined}
        data-state={checked ? "checked" : "unchecked"}
        data-node-id="1953:21361"
        className={cn(
          menuItemVariants({
            size,
            type: "default",
            state: disabled ? "disabled" : "default",
          }),
          indicatorPosition === "right" ? "pe-2xl" : "",
          inset && indicatorPosition === "right" && "ps-2xl",
          className
        )}
        onMouseEnter={(e) => {
          if (!disabled) levelCtx?.closeAllSiblingSubs();
          onMouseEnter?.(e);
        }}
        onClick={(e) => {
          onCheckedChange?.(!checked);
          onClick?.(e);
          if (dropdownCtx && closeOnSelect && !e.defaultPrevented) {
            dropdownCtx.closeAll();
          }
        }}
        {...props}
      >
        {indicatorPosition === "left" ? (
          <span
            aria-hidden
            data-slot="dropdown-menu-checkbox-item-indicator"
            className="inline-flex size-md shrink-0 items-center justify-center text-foreground"
          >
            {checked ? <CheckIcon className="size-md" /> : null}
          </span>
        ) : null}

        <span className="flex min-w-0 flex-1 items-center gap-xs">
          {children}
        </span>

        {indicatorPosition === "right" ? (
          <span
            aria-hidden
            data-slot="dropdown-menu-checkbox-item-indicator"
            className="pointer-events-none absolute end-xs flex size-md items-center justify-center text-foreground"
          >
            {checked ? <CheckIcon className="size-md" /> : null}
          </span>
        ) : null}
      </button>
    );
  }
);
DropdownMenuCheckboxItem.displayName = "DropdownMenuCheckboxItem";

interface RadioGroupContextValue {
  value?: string;
  onValueChange?: (value: string) => void;
}

const DropdownMenuRadioGroupContext =
  React.createContext<RadioGroupContextValue | null>(null);

export interface DropdownMenuRadioGroupProps
  extends React.HTMLAttributes<HTMLDivElement> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

const DropdownMenuRadioGroup = React.forwardRef<
  HTMLDivElement,
  DropdownMenuRadioGroupProps
>(
  (
    { className, value, defaultValue, onValueChange, children, ...props },
    ref
  ) => {
    const isControlled = value !== undefined;
    const [internal, setInternal] = React.useState(defaultValue);
    const current = isControlled ? value : internal;

    return (
      <DropdownMenuRadioGroupContext.Provider
        value={{
          value: current,
          onValueChange: (next) => {
            if (!isControlled) setInternal(next);
            onValueChange?.(next);
          },
        }}
      >
        <div
          ref={ref}
          role="group"
          data-slot="dropdown-menu-radio-group"
          className={cn("flex flex-col", className)}
          {...props}
        >
          {children}
        </div>
      </DropdownMenuRadioGroupContext.Provider>
    );
  }
);
DropdownMenuRadioGroup.displayName = "DropdownMenuRadioGroup";

export interface DropdownMenuRadioItemProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  value: string;
  size?: MenuItemSize;
  /** 좌측 아이콘 열 맞춤 들여쓰기 */
  inset?: boolean;
  /** 선택 인디케이터 위치 (shadcn base-nova & P.V UI Kit 기본 `"right"`) */
  indicatorPosition?: "right" | "left";
  closeOnSelect?: boolean;
}

const DropdownMenuRadioItem = React.forwardRef<
  HTMLButtonElement,
  DropdownMenuRadioItemProps
>(
  (
    {
      className,
      children,
      value,
      size = "default",
      inset = false,
      indicatorPosition = "right",
      closeOnSelect = false,
      disabled,
      onClick,
      onMouseEnter,
      ...props
    },
    ref
  ) => {
    const radioCtx = React.useContext(DropdownMenuRadioGroupContext);
    const dropdownCtx = React.useContext(DropdownMenuContext);
    const levelCtx = React.useContext(MenuLevelContext);
    const isChecked = radioCtx?.value === value;

    return (
      <button
        ref={ref}
        type="button"
        role="menuitemradio"
        aria-checked={isChecked}
        disabled={disabled}
        data-slot="dropdown-menu-radio-item"
        data-menu-item=""
        data-inset={inset ? "true" : undefined}
        data-state={isChecked ? "checked" : "unchecked"}
        data-node-id="1953:21361"
        className={cn(
          menuItemVariants({
            size,
            type: "default",
            state: disabled ? "disabled" : "default",
          }),
          indicatorPosition === "right" ? "pe-2xl" : "",
          inset && indicatorPosition === "right" && "ps-2xl",
          className
        )}
        onMouseEnter={(e) => {
          if (!disabled) levelCtx?.closeAllSiblingSubs();
          onMouseEnter?.(e);
        }}
        onClick={(e) => {
          radioCtx?.onValueChange?.(value);
          onClick?.(e);
          if (dropdownCtx && closeOnSelect && !e.defaultPrevented) {
            dropdownCtx.closeAll();
          }
        }}
        {...props}
      >
        {indicatorPosition === "left" ? (
          <span
            aria-hidden
            data-slot="dropdown-menu-radio-item-indicator"
            className="inline-flex size-md shrink-0 items-center justify-center text-foreground"
          >
            {isChecked ? <CheckIcon className="size-md" /> : null}
          </span>
        ) : null}

        <span className="flex min-w-0 flex-1 items-center gap-xs">
          {children}
        </span>

        {indicatorPosition === "right" ? (
          <span
            aria-hidden
            data-slot="dropdown-menu-radio-item-indicator"
            className="pointer-events-none absolute end-xs flex size-md items-center justify-center text-foreground"
          >
            {isChecked ? <CheckIcon className="size-md" /> : null}
          </span>
        ) : null}
      </button>
    );
  }
);
DropdownMenuRadioItem.displayName = "DropdownMenuRadioItem";

// ---------------------------------------------------------------------------
// 3. Nested Submenu (`DropdownMenuSub` / `SubTrigger` / `SubContent`)
// ---------------------------------------------------------------------------

export interface DropdownMenuSubProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
}

function DropdownMenuSub({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  children,
}: DropdownMenuSubProps) {
  const parentSub = React.useContext(DropdownMenuSubContext);
  const levelCtx = React.useContext(MenuLevelContext);
  const id = React.useId();
  const depth = (parentSub?.depth ?? 0) + 1;

  const isControlled = controlledOpen !== undefined;
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
  const open = isControlled ? controlledOpen : uncontrolledOpen;
  const triggerRef = React.useRef<HTMLButtonElement | null>(null);
  const timerRef = React.useRef<number | null>(null);

  const clearTimer = React.useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (!isControlled) setUncontrolledOpen(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange]
  );

  // Cancel close timers on this sub AND all ancestor subs (fixes 2nd+ level hover closing!)
  const cancelCloseChain = React.useCallback(() => {
    clearTimer();
    parentSub?.cancelCloseChain();
  }, [clearTimer, parentSub]);

  const openWithCancel = React.useCallback(() => {
    cancelCloseChain();
    levelCtx?.notifySubOpen(id);
    setOpen(true);
  }, [cancelCloseChain, id, levelCtx, setOpen]);

  const closeDelayed = React.useCallback(() => {
    clearTimer();
    timerRef.current = window.setTimeout(() => {
      setOpen(false);
    }, 150);
  }, [clearTimer, setOpen]);

  const scheduleCloseChain = React.useCallback(() => {
    closeDelayed();
    parentSub?.scheduleCloseChain();
  }, [closeDelayed, parentSub]);

  React.useEffect(() => {
    if (!levelCtx) return;
    return levelCtx.registerSub(id, () => {
      clearTimer();
      setOpen(false);
    });
  }, [clearTimer, id, levelCtx, setOpen]);

  React.useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  return (
    <DropdownMenuSubContext.Provider
      value={{
        id,
        depth,
        open,
        setOpen,
        triggerRef,
        openWithCancel,
        cancelCloseChain,
        closeDelayed,
        scheduleCloseChain,
      }}
    >
      {children}
    </DropdownMenuSubContext.Provider>
  );
}
DropdownMenuSub.displayName = "DropdownMenuSub";

export interface DropdownMenuSubTriggerProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  inset?: boolean;
  size?: MenuItemSize;
}

const DropdownMenuSubTrigger = React.forwardRef<
  HTMLButtonElement,
  DropdownMenuSubTriggerProps
>(
  (
    {
      className,
      inset = false,
      size = "default",
      disabled,
      children,
      onClick,
      onKeyDown,
      onMouseEnter,
      onMouseLeave,
      ...props
    },
    ref
  ) => {
    const rootCtx = React.useContext(DropdownMenuContext);
    const subCtx = React.useContext(DropdownMenuSubContext);
    if (!subCtx) {
      throw new Error(
        "DropdownMenuSubTrigger must be used within <DropdownMenuSub>"
      );
    }

    const isRtl =
      rootCtx?.dir === "rtl" ||
      (subCtx.triggerRef.current != null &&
        typeof window !== "undefined" &&
        window.getComputedStyle(subCtx.triggerRef.current).direction === "rtl");

    return (
      <button
        ref={mergeRefs(ref, subCtx.triggerRef)}
        type="button"
        role="menuitem"
        aria-haspopup="menu"
        aria-expanded={subCtx.open}
        disabled={disabled}
        data-slot="dropdown-menu-sub-trigger"
        data-menu-item=""
        data-inset={inset ? "true" : undefined}
        data-state={subCtx.open ? "open" : "closed"}
        data-popup-open={subCtx.open ? "" : undefined}
        data-node-id="1953:21361"
        className={cn(
          menuItemVariants({
            size,
            type: "default",
            state: disabled ? "disabled" : subCtx.open ? "hover" : "default",
          }),
          inset && "ps-2xl",
          className
        )}
        onMouseEnter={(e) => {
          if (!disabled) subCtx.openWithCancel();
          onMouseEnter?.(e);
        }}
        onMouseLeave={(e) => {
          subCtx.closeDelayed();
          onMouseLeave?.(e);
        }}
        onClick={(e) => {
          if (!disabled) {
            if (subCtx.open) subCtx.setOpen(false);
            else subCtx.openWithCancel();
          }
          onClick?.(e);
        }}
        onKeyDown={(e) => {
          const openKey = isRtl ? "ArrowLeft" : "ArrowRight";
          const closeKey = isRtl ? "ArrowRight" : "ArrowLeft";
          if (!disabled && (e.key === openKey || e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            subCtx.openWithCancel();
          } else if (e.key === closeKey && subCtx.open) {
            e.preventDefault();
            subCtx.setOpen(false);
          }
          onKeyDown?.(e);
        }}
        {...props}
      >
        <span className="flex min-w-0 flex-1 items-center gap-xs">
          {children}
        </span>
        <ChevronRightIcon
          className={cn(
            "ms-auto size-md shrink-0 text-muted-foreground transition-transform",
            "rtl:rotate-180",
            isRtl && "rotate-180"
          )}
        />
      </button>
    );
  }
);
DropdownMenuSubTrigger.displayName = "DropdownMenuSubTrigger";

export interface DropdownMenuSubContentProps extends MenuProps {
  /** 서브메뉴 열림 방향 (`inline-end` 기본 — LTR: 우측, RTL: 좌측) */
  side?: "right" | "left" | "inline-end" | "inline-start";
  /** SubTrigger 가장자리 기준 수평 오프셋 (px, shadcn base-nova 기본 0 — 부모 패널 가장자리에 밀착) */
  sideOffset?: number;
  /** 수직 정렬 */
  align?: DropdownMenuAlign;
  /** 수직 정렬 오프셋 (px, 미지정 시 서브메뉴 상단 border+padding 만큼 자동 보정 — 기본 spacing="2px"에서 -3px) */
  alignOffset?: number;
}

const DropdownMenuSubContent = React.forwardRef<
  HTMLDivElement,
  DropdownMenuSubContentProps
>(
  (
    {
      className,
      spacing = "2px",
      surfaceStyle = "default",
      side = "inline-end",
      sideOffset = 0,
      align = "start",
      alignOffset,
      style,
      children,
      onKeyDown,
      onMouseEnter,
      onMouseLeave,
      ...props
    },
    ref
  ) => {
    const subCtx = React.useContext(DropdownMenuSubContext);
    const rootCtx = React.useContext(DropdownMenuContext);
    const localRef = React.useRef<HTMLDivElement | null>(null);
    const [pos, setPos] = React.useState<{
      top: number;
      left: number;
      side: "left" | "right";
      dir: "ltr" | "rtl";
      bridge?: { top: number; left: number; width: number; height: number };
    } | null>(null);

    if (!subCtx) {
      throw new Error(
        "DropdownMenuSubContent must be used within <DropdownMenuSub>"
      );
    }

    const updatePos = React.useCallback(() => {
      const trigger = subCtx.triggerRef.current;
      const content = localRef.current;
      if (!trigger || !content) return;

      const effectiveDir = resolveDirection(rootCtx?.dir, trigger);
      const t = trigger.getBoundingClientRect();
      const cw = content.offsetWidth;
      const ch = content.offsetHeight;
      const parentPanel = trigger.closest<HTMLElement>(
        '[data-slot="dropdown-menu-content"], [data-slot="dropdown-menu-sub-content"]'
      );
      const p = parentPanel?.getBoundingClientRect() ?? null;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const margin = 8;

      const preferredSide =
        resolvePhysicalSide(side, effectiveDir) === "left" ? "left" : "right";

      // Anchor to SubTrigger edge (exact shadcn base-nova `sideOffset=0` overlap of ~3-4px over parent padding),
      // while clamping max overlap to 4px if parent panel uses generous spacing (`8px`/`16px`/`24px`).
      const anchorRight = p ? Math.max(t.right, p.right - 4) : t.right;
      const anchorLeft = p ? Math.min(t.left, p.left + 4) : t.left;

      let resolvedSide: "left" | "right" = preferredSide;
      let left =
        preferredSide === "right"
          ? anchorRight + sideOffset
          : anchorLeft - cw - sideOffset;

      if (preferredSide === "right" && left + cw > vw - margin) {
        const flippedLeft = anchorLeft - cw - sideOffset;
        if (flippedLeft >= margin) {
          resolvedSide = "left";
          left = flippedLeft;
        }
      } else if (preferredSide === "left" && left < margin) {
        const flippedRight = anchorRight + sideOffset;
        if (flippedRight + cw <= vw - margin) {
          resolvedSide = "right";
          left = flippedRight;
        }
      }

      left = Math.max(margin, Math.min(left, vw - cw - margin));

      // Vertical alignment: default aligns first submenu item row exactly with SubTrigger row
      // (at spacing="2px": 2px padding + 1px border = -3px, identical to shadcn base-nova `alignOffset=-3`).
      let effectiveAlignOffset = alignOffset;
      if (effectiveAlignOffset === undefined) {
        const cs = window.getComputedStyle(content);
        const padTop = parseFloat(cs.paddingTop) || 0;
        const borderTop = parseFloat(cs.borderTopWidth) || 0;
        effectiveAlignOffset = -(padTop + borderTop);
      }

      let top: number;
      if (align === "start") {
        top = t.top + effectiveAlignOffset;
      } else if (align === "end") {
        top = t.bottom - ch - effectiveAlignOffset;
      } else {
        top = t.top + (t.height - ch) / 2;
      }
      top = Math.max(margin, Math.min(top, vh - ch - margin));

      // Hover bridge for positive custom sideOffset gaps so pointer never drops submenu while crossing
      let bridge:
        | { top: number; left: number; width: number; height: number }
        | undefined;
      if (resolvedSide === "right" && left > t.right) {
        bridge = {
          top: Math.min(t.top, top),
          left: t.right,
          width: left - t.right + 2,
          height: Math.max(t.bottom, top + ch) - Math.min(t.top, top),
        };
      } else if (resolvedSide === "left" && t.left > left + cw) {
        bridge = {
          top: Math.min(t.top, top),
          left: left + cw - 2,
          width: t.left - (left + cw) + 2,
          height: Math.max(t.bottom, top + ch) - Math.min(t.top, top),
        };
      }

      setPos({ top, left, side: resolvedSide, dir: effectiveDir, bridge });
    }, [align, alignOffset, rootCtx?.dir, side, sideOffset, subCtx.triggerRef]);

    React.useLayoutEffect(() => {
      if (!subCtx.open) {
        setPos(null);
        return;
      }
      updatePos();
      const onScrollOrResize = () => updatePos();
      window.addEventListener("resize", onScrollOrResize);
      window.addEventListener("scroll", onScrollOrResize, true);
      return () => {
        window.removeEventListener("resize", onScrollOrResize);
        window.removeEventListener("scroll", onScrollOrResize, true);
      };
    }, [subCtx.open, updatePos]);

    if (!subCtx.open) return null;

    const zIndex = 50 + subCtx.depth * 5;

    return (
      <DropdownMenuPortal>
        {pos?.bridge ? (
          <div
            aria-hidden
            data-slot="dropdown-menu-sub-bridge"
            style={{
              position: "fixed",
              top: `${pos.bridge.top}px`,
              left: `${pos.bridge.left}px`,
              width: `${pos.bridge.width}px`,
              height: `${pos.bridge.height}px`,
              zIndex: zIndex - 1,
            }}
            onMouseEnter={() => subCtx.openWithCancel()}
            onMouseLeave={() => subCtx.scheduleCloseChain()}
          />
        ) : null}
        <MenuLevelProvider>
          <Menu
            ref={mergeRefs(ref, localRef)}
            dir={pos?.dir ?? rootCtx?.dir}
            spacing={spacing}
            surfaceStyle={surfaceStyle}
            data-slot="dropdown-menu-sub-content"
            data-state="open"
            data-side={pos?.side ?? side}
            data-align={align}
            style={{
              position: "fixed",
              top: pos ? `${pos.top}px` : "-9999px",
              left: pos ? `${pos.left}px` : "-9999px",
              zIndex,
              transform: pos ? "scale(1)" : "scale(0.97)",
              ...style,
            }}
            className={cn(
              "w-auto min-w-7xl shadow-overlay",
              "transition-[opacity,transform] duration-100 ease-out",
              pos ? "opacity-100" : "opacity-0",
              className
            )}
            onMouseEnter={(e) => {
              subCtx.openWithCancel();
              onMouseEnter?.(e);
            }}
            onMouseLeave={(e) => {
              subCtx.scheduleCloseChain();
              onMouseLeave?.(e);
            }}
            onKeyDown={(e) => {
              const closeKey = pos?.dir === "rtl" ? "ArrowRight" : "ArrowLeft";
              if (e.key === closeKey) {
                e.preventDefault();
                subCtx.setOpen(false);
                subCtx.triggerRef.current?.focus();
              } else if (e.key === "Escape") {
                e.preventDefault();
                rootCtx?.closeAll();
              }
              onKeyDown?.(e);
            }}
            {...props}
          >
            {children}
          </Menu>
        </MenuLevelProvider>
      </DropdownMenuPortal>
    );
  }
);
DropdownMenuSubContent.displayName = "DropdownMenuSubContent";

export type DropdownMenuItemProps = MenuItemProps;
export type DropdownMenuGroupTitleProps = MenuGroupTitleProps;
export type DropdownMenuLabelProps = MenuGroupTitleProps;
export type DropdownMenuOverflowProps = MenuOverflowProps;

export {
  // Static Figma primitives
  Menu,
  MenuItem,
  MenuGroupTitle,
  MenuGroupTitle as MenuLabel,
  MenuSeparator,
  MenuShortcut,
  MenuOverflow,
  // Interactive shadcn/ui compositional API
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  MenuItem as DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  MenuGroupTitle as DropdownMenuGroupTitle,
  MenuGroupTitle as DropdownMenuLabel,
  MenuSeparator as DropdownMenuSeparator,
  MenuShortcut as DropdownMenuShortcut,
  MenuOverflow as DropdownMenuOverflow,
  // CVA variants
  menuVariants,
  menuItemVariants,
  menuGroupTitleVariants,
};
