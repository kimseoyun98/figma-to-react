import * as React from "react";
import * as ReactDOM from "react-dom";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { switchVariants } from "./switch";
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

/**
 * Menu / DropdownMenu — P.V UI Kit Dropdown Menu (Page `1953:9015`) + shadcn/ui 합성 API.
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
 * 인터랙티브 합성 API (shadcn/ui 호환, 외부 의존성 0개):
 * - `DropdownMenu` → `DropdownMenuTrigger` (`render` / `asChild` 지원) → `DropdownMenuContent` (Portal + 자동 뷰포트 보정)
 * - `DropdownMenuGroup`, `DropdownMenuLabel`, `DropdownMenuItem`, `DropdownMenuCheckboxItem`,
 *   `DropdownMenuRadioGroup`, `DropdownMenuRadioItem`, `DropdownMenuSub`, `DropdownMenuSubTrigger`,
 *   `DropdownMenuSubContent`, `DropdownMenuSeparator`, `DropdownMenuShortcut`, `DropdownMenuOverflow`
 *
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-21361
 */
const menuVariants = cva(
  "flex flex-col gap-0 rounded-radius border border-border text-popover-foreground shadow-md",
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
  "flex w-full cursor-pointer select-none items-center rounded-radius-md text-left font-normal outline-none transition-colors duration-150 [&_svg]:size-md [&_svg]:shrink-0",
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
      { type: "destructive", state: "focus", className: "bg-destructive/5 ring-2 ring-ring" },
      {
        type: "default",
        state: "active",
        className: "bg-muted [box-shadow:inset_0_0_0_9999px_rgb(var(--foreground)/0.05)]",
      },
      {
        type: "accent",
        state: "active",
        className: "bg-accent [box-shadow:inset_0_0_0_9999px_rgb(var(--foreground)/0.05)]",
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
        regular: "min-h-9 px-sm py-2 text-sm",
      },
      indented: {
        true: "pl-3xl",
        false: "",
      },
    },
    defaultVariants: {
      size: "sm",
      indented: false,
    },
  }
);

// ---------------------------------------------------------------------------
// 1. Static Menu Primitives (Figma 1:1 — backward-compatible with existing code)
// ---------------------------------------------------------------------------

export interface MenuProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof menuVariants> {}

const Menu = React.forwardRef<HTMLDivElement, MenuProps>(
  ({ className, spacing, surfaceStyle, children, onKeyDown, ...props }, ref) => {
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
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const dropdownCtx = React.useContext(DropdownMenuContext);
    const effectiveType = type ?? variant ?? "default";
    const isDisabled = disabled || effectiveType === "disabled" || state === "disabled";
    const resolvedType = effectiveType === "disabled" ? "default" : effectiveType;
    const resolvedState = isDisabled ? "disabled" : state;
    const isCheckable = showSwitch || selected !== undefined || checked !== undefined;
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
        data-variant={resolvedType}
        data-selected={selected || checked ? "true" : undefined}
        data-state={resolvedState}
        data-node-id="1953:21361"
        className={cn(
          menuItemVariants({ size, type: resolvedType, state: resolvedState }),
          className
        )}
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
        ) : inset ? (
          <span className={cn("inline-flex shrink-0", slotSizeClass)} aria-hidden />
        ) : null}

        {description != null ? (
          <span className="flex min-w-0 flex-1 flex-col">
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
      "ml-auto shrink-0 text-xs font-normal tracking-wide text-muted-foreground",
      className
    )}
    {...props}
  />
));
MenuShortcut.displayName = "MenuShortcut";

export interface MenuGroupTitleProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof menuGroupTitleVariants> {
  /** 그룹 라벨 상단 구분선 표시 여부 */
  separator?: boolean;
  /** shadcn/ui 호환 inset alias (`indented`와 동일) */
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
      data-node-id="1953:21692"
      className="flex flex-col"
      {...props}
    >
      {separator ? <MenuSeparator /> : null}
      {children != null ? (
        <div
          className={cn(
            menuGroupTitleVariants({ size, indented: indented ?? inset }),
            className
          )}
        >
          <span className="min-w-0 flex-1 truncate">{children}</span>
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
  <div
    ref={ref}
    role="separator"
    aria-orientation="horizontal"
    data-slot="dropdown-menu-separator"
    data-node-id="1953:21889"
    className={cn("py-2xs", className)}
    {...props}
  >
    <div className="h-px w-full bg-border" />
  </div>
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
// 2. Interactive Compositional DropdownMenu API (shadcn/ui compatible)
// ---------------------------------------------------------------------------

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

export interface DropdownMenuProps {
  /** 제어 열림 상태 */
  open?: boolean;
  /** 비제어 초기 열림 상태 */
  defaultOpen?: boolean;
  /** 열림 상태 변경 콜백 */
  onOpenChange?: (open: boolean) => void;
  /** 텍스트 방향 (LTR / RTL) */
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

function mergeRefs<T>(...refs: Array<React.Ref<T> | undefined>) {
  return (node: T | null) => {
    for (const r of refs) {
      if (!r) continue;
      if (typeof r === "function") r(node);
      else (r as React.MutableRefObject<T | null>).current = node;
    }
  };
}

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
    (onKeyDown as ((ev: React.KeyboardEvent<HTMLElement>) => void) | undefined)?.(e);
    if (e.defaultPrevented) return;
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      if (!open && e.key === "ArrowDown") {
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
  };

  if (render && React.isValidElement(render)) {
    const existingProps = render.props as Record<string, unknown>;
    return React.cloneElement(
      render as React.ReactElement<Record<string, unknown>>,
      {
        ...props,
        ...triggerAria,
        ref: mergeRefs(
          ref as React.Ref<HTMLElement>,
          triggerRef,
          (render as unknown as { ref?: React.Ref<HTMLElement> }).ref
        ),
        onClick: (e: React.MouseEvent<HTMLElement>) => {
          (existingProps.onClick as ((ev: React.MouseEvent<HTMLElement>) => void) | undefined)?.(e);
          handleClick(e);
        },
        onKeyDown: (e: React.KeyboardEvent<HTMLElement>) => {
          (existingProps.onKeyDown as ((ev: React.KeyboardEvent<HTMLElement>) => void) | undefined)?.(e);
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
      ref: mergeRefs(
        ref as React.Ref<HTMLElement>,
        triggerRef,
        (child as unknown as { ref?: React.Ref<HTMLElement> }).ref
      ),
      onClick: (e: React.MouseEvent<HTMLElement>) => {
        (existingProps.onClick as ((ev: React.MouseEvent<HTMLElement>) => void) | undefined)?.(e);
        handleClick(e);
      },
      onKeyDown: (e: React.KeyboardEvent<HTMLElement>) => {
        (existingProps.onKeyDown as ((ev: React.KeyboardEvent<HTMLElement>) => void) | undefined)?.(e);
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
  /** 팝업 방향 */
  side?: "bottom" | "top" | "left" | "right";
  /** 트리거 기준 정렬 */
  align?: "start" | "center" | "end";
  /** 트리거와의 간격 (px) */
  sideOffset?: number;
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
      sideOffset = 6,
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
    const [coords, setCoords] = React.useState<{ top: number; left: number } | null>(
      null
    );

    const updatePosition = React.useCallback(() => {
      const trigger = triggerRef.current;
      const content = contentRef.current;
      if (!trigger || !content) return;

      const t = trigger.getBoundingClientRect();
      const c = content.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const margin = 8;

      let top = 0;
      let left = 0;

      const resolvedSide =
        side === "bottom" && t.bottom + sideOffset + c.height > vh - margin && t.top - sideOffset - c.height >= margin
          ? "top"
          : side === "top" && t.top - sideOffset - c.height < margin && t.bottom + sideOffset + c.height <= vh - margin
            ? "bottom"
            : side;

      if (resolvedSide === "bottom") {
        top = t.bottom + sideOffset;
      } else if (resolvedSide === "top") {
        top = t.top - c.height - sideOffset;
      } else if (resolvedSide === "left") {
        left = t.left - c.width - sideOffset;
      } else {
        left = t.right + sideOffset;
      }

      if (resolvedSide === "bottom" || resolvedSide === "top") {
        const effectiveAlign =
          dir === "rtl"
            ? align === "start"
              ? "end"
              : align === "end"
                ? "start"
                : "center"
            : align;
        if (effectiveAlign === "start") left = t.left;
        else if (effectiveAlign === "end") left = t.right - c.width;
        else left = t.left + (t.width - c.width) / 2;
      } else {
        if (align === "start") top = t.top;
        else if (align === "end") top = t.bottom - c.height;
        else top = t.top + (t.height - c.height) / 2;
      }

      left = Math.max(margin, Math.min(left, vw - c.width - margin));
      top = Math.max(margin, Math.min(top, vh - c.height - margin));

      setCoords({ top, left });
    }, [align, dir, side, sideOffset, triggerRef, contentRef]);

    React.useLayoutEffect(() => {
      if (!open) {
        setCoords(null);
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
        // 서브메뉴 포털 내부 클릭 허용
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

    return (
      <DropdownMenuPortal>
        <Menu
          ref={mergeRefs(ref, contentRef)}
          id={menuId}
          dir={dir}
          spacing={spacing}
          surfaceStyle={surfaceStyle}
          data-slot="dropdown-menu-content"
          data-state="open"
          data-side={side}
          style={{
            position: "fixed",
            top: coords ? `${coords.top}px` : "-9999px",
            left: coords ? `${coords.left}px` : "-9999px",
            zIndex: 50,
            ...style,
          }}
          className={cn(
            "min-w-[180px] max-h-[min(420px,calc(100vh-16px))] overflow-y-auto",
            "transition-opacity duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
            coords ? "opacity-100" : "opacity-0",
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
          {children}
        </Menu>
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
      closeOnSelect = false,
      disabled,
      onClick,
      ...props
    },
    ref
  ) => {
    const dropdownCtx = React.useContext(DropdownMenuContext);

    return (
      <button
        ref={ref}
        type="button"
        role="menuitemcheckbox"
        aria-checked={checked}
        disabled={disabled}
        data-slot="dropdown-menu-checkbox-item"
        data-menu-item=""
        data-state={checked ? "checked" : "unchecked"}
        data-node-id="1953:21361"
        className={cn(
          menuItemVariants({
            size,
            type: "default",
            state: disabled ? "disabled" : "default",
          }),
          className
        )}
        onClick={(e) => {
          onCheckedChange?.(!checked);
          onClick?.(e);
          if (dropdownCtx && closeOnSelect && !e.defaultPrevented) {
            dropdownCtx.closeAll();
          }
        }}
        {...props}
      >
        <span
          aria-hidden
          className="inline-flex size-md shrink-0 items-center justify-center text-foreground"
        >
          {checked ? <CheckIcon className="size-md" /> : null}
        </span>
        <span className="flex min-w-0 flex-1 items-center gap-xs">
          {children}
        </span>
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
>(({ className, value, defaultValue, onValueChange, children, ...props }, ref) => {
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
});
DropdownMenuRadioGroup.displayName = "DropdownMenuRadioGroup";

export interface DropdownMenuRadioItemProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  value: string;
  size?: MenuItemSize;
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
      closeOnSelect = false,
      disabled,
      onClick,
      ...props
    },
    ref
  ) => {
    const radioCtx = React.useContext(DropdownMenuRadioGroupContext);
    const dropdownCtx = React.useContext(DropdownMenuContext);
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
        data-state={isChecked ? "checked" : "unchecked"}
        data-node-id="1953:21361"
        className={cn(
          menuItemVariants({
            size,
            type: "default",
            state: disabled ? "disabled" : "default",
          }),
          className
        )}
        onClick={(e) => {
          radioCtx?.onValueChange?.(value);
          onClick?.(e);
          if (dropdownCtx && closeOnSelect && !e.defaultPrevented) {
            dropdownCtx.closeAll();
          }
        }}
        {...props}
      >
        <span
          aria-hidden
          className="inline-flex size-md shrink-0 items-center justify-center"
        >
          {isChecked ? (
            <span className="size-1.5 rounded-radius-full bg-foreground" />
          ) : null}
        </span>
        <span className="flex min-w-0 flex-1 items-center gap-xs">
          {children}
        </span>
      </button>
    );
  }
);
DropdownMenuRadioItem.displayName = "DropdownMenuRadioItem";

// ---------------------------------------------------------------------------
// 3. Nested Submenu (`DropdownMenuSub` / `SubTrigger` / `SubContent`)
// ---------------------------------------------------------------------------

interface DropdownMenuSubContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerRef: React.MutableRefObject<HTMLButtonElement | null>;
  openWithCancel: () => void;
  closeDelayed: () => void;
}

const DropdownMenuSubContext =
  React.createContext<DropdownMenuSubContextValue | null>(null);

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
  const isControlled = controlledOpen !== undefined;
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
  const open = isControlled ? controlledOpen : uncontrolledOpen;
  const triggerRef = React.useRef<HTMLButtonElement | null>(null);
  const timerRef = React.useRef<number | null>(null);

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (!isControlled) setUncontrolledOpen(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange]
  );

  const openWithCancel = React.useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setOpen(true);
  }, [setOpen]);

  const closeDelayed = React.useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setOpen(false);
    }, 120);
  }, [setOpen]);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <DropdownMenuSubContext.Provider
      value={{ open, setOpen, triggerRef, openWithCancel, closeDelayed }}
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
>(({ className, inset = false, size = "default", disabled, children, onClick, onKeyDown, ...props }, ref) => {
  const subCtx = React.useContext(DropdownMenuSubContext);
  if (!subCtx) {
    throw new Error(
      "DropdownMenuSubTrigger must be used within <DropdownMenuSub>"
    );
  }
  const slotSizeClass = size === "sm" ? "size-md" : "size-lg";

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
      data-state={subCtx.open ? "open" : "closed"}
      data-node-id="1953:21361"
      className={cn(
        menuItemVariants({
          size,
          type: "default",
          state: disabled ? "disabled" : subCtx.open ? "hover" : "default",
        }),
        className
      )}
      onMouseEnter={() => {
        if (!disabled) subCtx.openWithCancel();
      }}
      onMouseLeave={() => subCtx.closeDelayed()}
      onClick={(e) => {
        if (!disabled) subCtx.setOpen(!subCtx.open);
        onClick?.(e);
      }}
      onKeyDown={(e) => {
        if (!disabled && (e.key === "ArrowRight" || e.key === "Enter")) {
          e.preventDefault();
          subCtx.openWithCancel();
        } else if (e.key === "ArrowLeft" && subCtx.open) {
          e.preventDefault();
          subCtx.setOpen(false);
        }
        onKeyDown?.(e);
      }}
      {...props}
    >
      {inset ? (
        <span className={cn("inline-flex shrink-0", slotSizeClass)} aria-hidden />
      ) : null}
      <span className="flex min-w-0 flex-1 items-center gap-xs">{children}</span>
      <ChevronRightIcon className="ml-auto size-md shrink-0 text-muted-foreground" />
    </button>
  );
});
DropdownMenuSubTrigger.displayName = "DropdownMenuSubTrigger";

export interface DropdownMenuSubContentProps extends MenuProps {
  sideOffset?: number;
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
      sideOffset = 4,
      style,
      children,
      onKeyDown,
      ...props
    },
    ref
  ) => {
    const subCtx = React.useContext(DropdownMenuSubContext);
    const rootCtx = React.useContext(DropdownMenuContext);
    const localRef = React.useRef<HTMLDivElement | null>(null);
    const [coords, setCoords] = React.useState<{ top: number; left: number } | null>(
      null
    );

    if (!subCtx) {
      throw new Error(
        "DropdownMenuSubContent must be used within <DropdownMenuSub>"
      );
    }

    const updatePos = React.useCallback(() => {
      const trigger = subCtx.triggerRef.current;
      const content = localRef.current;
      if (!trigger || !content) return;

      const t = trigger.getBoundingClientRect();
      const c = content.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const margin = 8;

      const preferLeft = rootCtx?.dir === "rtl";
      let left = preferLeft ? t.left - c.width - sideOffset : t.right + sideOffset;
      if (!preferLeft && left + c.width > vw - margin) {
        left = t.left - c.width - sideOffset;
      } else if (preferLeft && left < margin) {
        left = t.right + sideOffset;
      }
      left = Math.max(margin, Math.min(left, vw - c.width - margin));

      let top = t.top - 2;
      top = Math.max(margin, Math.min(top, vh - c.height - margin));

      setCoords({ top, left });
    }, [rootCtx?.dir, sideOffset, subCtx.triggerRef]);

    React.useLayoutEffect(() => {
      if (!subCtx.open) {
        setCoords(null);
        return;
      }
      updatePos();
    }, [subCtx.open, updatePos]);

    if (!subCtx.open) return null;

    return (
      <DropdownMenuPortal>
        <Menu
          ref={mergeRefs(ref, localRef)}
          dir={rootCtx?.dir}
          spacing={spacing}
          surfaceStyle={surfaceStyle}
          data-slot="dropdown-menu-sub-content"
          data-state="open"
          style={{
            position: "fixed",
            top: coords ? `${coords.top}px` : "-9999px",
            left: coords ? `${coords.left}px` : "-9999px",
            zIndex: 55,
            ...style,
          }}
          className={cn(
            "min-w-[160px] transition-opacity duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
            coords ? "opacity-100" : "opacity-0",
            className
          )}
          onMouseEnter={() => subCtx.openWithCancel()}
          onMouseLeave={() => subCtx.closeDelayed()}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              subCtx.setOpen(false);
              subCtx.triggerRef.current?.focus();
            }
            onKeyDown?.(e);
          }}
          {...props}
        >
          {children}
        </Menu>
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
