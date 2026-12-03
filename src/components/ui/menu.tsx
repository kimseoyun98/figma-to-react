import * as React from "react";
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
 * Menu / DropdownMenu — P.V UI Kit Dropdown Menu (Page `1953:9015`).
 *
 * Figma P.V UI Kit 1:1 스펙 (`PUB=2428280273298549984`):
 * - **Dropdown Menu** (`1953:21264`):
 *   - `Spacing` (5종): `none`(0px) / `2px`(`p-3xs`, 기본) / `8px`(`p-xs`) / `16px`(`p-md`) / `24px`(`p-xl`)
 *   - `Style` (2종): `default`(`bg-popover`) / `translucent`(`bg-popover/80 backdrop-blur-md`)
 *   - 컨테이너: `rounded-radius`(10px), `border border-border`, `shadow-md`, `gap-0`
 * - **Dropdown Menu Item** (`1953:21361`, 45종 = 3 Size × 3 Type × 5 State):
 *   - `rounded-radius-md`(8px), `font-normal`(400)
 *   - `Size`: `sm`(`min-h-xl` 24px, `px-xs py-2xs`, `gap-xs`, `text-xs` 12/16) /
 *     `default`(`min-h-7` 28px, `px-xs py-2xs`, `gap-xs`, `text-sm` 14/20) /
 *     `lg`(`min-h-2xl` 32px, `px-sm py-1.5`, `gap-sm`, `text-sm` 14/20 + `Line 2` `text-xs` 12/16)
 *   - `Type`: `default` / `accent` / `destructive` (+ 호환 alias `disabled`)
 *   - `State`: `default` / `hover` / `focus` / `active` / `disabled`
 * - **Dropdown Menu Group Label** (`1953:21692`, 4종):
 *   - `sm`(`min-h-2xl` 32px, `px-xs`, `text-xs` 12/16 w500) / `regular`(`min-h-9` 36px, `px-sm`, `text-sm` 14/20 w500)
 *   - `indented=true`: `pl-3xl`(40px)
 * - **Dropdown Menu Overflow** (`1953:21672`, 2종): `up` / `down` (`h-md` 16px, 16×16 chevron)
 * - **Left Decoration** (`.Dropdown Menu Item Left Decoration`, `1953:21749`):
 *   | 우선순위 | props | 좌측 슬롯 렌더 결과 |
 *   |----------|-------|---------------------|
 *   | 1 | `leftDecoration` | 커스텀 장식 슬롯(Checkbox, Avatar, Swatch, Deco Icon, Text 등) |
 *   | 2 | `selected=true`  | `CheckIcon`(✓) 표시 (`Type=Radio`) |
 *   | 3 | `icon`           | 아이콘 표시 (`Type=Icon`) |
 *   | 4 | `inset=true`     | 빈 여백 유지 (`Type=Blank`, `size-lg`/`size-md`) |
 *
 * 상태 진리표 (`type` × `state` → 스타일):
 * | type        | Default            | Hover              | Focus                              | Active                                   | Disabled |
 * |-------------|--------------------|--------------------|------------------------------------|------------------------------------------|----------|
 * | default     | `text-foreground`  | `bg-muted`         | `bg-muted ring-2 ring-ring`        | `bg-muted` + `foreground/5%` 오버레이    | `opacity-50` |
 * | accent      | `text-foreground`  | `bg-accent`        | `bg-accent ring-2 ring-ring`       | `bg-accent` + `foreground/5%` 오버레이   | `bg-accent opacity-50` |
 * | destructive | `text-destructive` | `bg-destructive/5` | `bg-destructive/5 ring-2 ring-ring`| `bg-destructive/10`                      | `opacity-50` |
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
  "flex w-full select-none items-center rounded-radius-md text-left font-normal outline-none transition-colors duration-150",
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
      // Hover forced preview
      { type: "default", state: "hover", className: "bg-muted" },
      { type: "accent", state: "hover", className: "bg-accent" },
      { type: "destructive", state: "hover", className: "bg-destructive/5" },
      // Focus forced preview
      {
        type: "default",
        state: "focus",
        className: "bg-muted ring-2 ring-ring",
      },
      {
        type: "accent",
        state: "focus",
        className: "bg-accent ring-2 ring-ring",
      },
      {
        type: "destructive",
        state: "focus",
        className: "bg-destructive/5 ring-2 ring-ring",
      },
      // Active forced preview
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
      {
        type: "destructive",
        state: "active",
        className: "bg-destructive/10",
      },
      // Disabled forced preview (Figma Type=Accent, State=Disabled keeps #f5f5f5 fill at 50% opacity)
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
}

const MenuItem = React.forwardRef<HTMLButtonElement, MenuItemProps>(
  (
    {
      className,
      size = "default",
      type = "default",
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
      onClick,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || type === "disabled" || state === "disabled";
    const resolvedType = type === "disabled" ? "default" : type;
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
        data-menu-item=""
        data-selected={selected || checked ? "true" : undefined}
        data-state={resolvedState}
        data-node-id="1953:21361"
        className={cn(
          menuItemVariants({ size, type: resolvedType, state: resolvedState }),
          className
        )}
        onClick={(e) => {
          if (showSwitch) onSwitchChange?.(!switchChecked);
          onClick?.(e);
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

        <span className="flex min-w-0 flex-1 flex-col">
          <span className="truncate">{children}</span>
          {description != null ? (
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
          ) : null}
        </span>

        {showSwitch ? (
          <span
            data-state={switchChecked ? "on" : "off"}
            aria-hidden
            className={cn(
              switchVariants({ size: "sm" }),
              "pointer-events-none ml-xs"
            )}
          >
            <span
              data-state={switchChecked ? "on" : "off"}
              className="block size-2.5 rounded-radius-full bg-primary-foreground shadow-xs transition-transform data-[state=on]:translate-x-2.5"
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
    className={cn(
      "ml-auto shrink-0 text-sm font-normal text-muted-foreground",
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
}

const MenuGroupTitle = React.forwardRef<HTMLDivElement, MenuGroupTitleProps>(
  (
    { className, size, indented, separator = false, children, ...props },
    ref
  ) => (
    <div
      ref={ref}
      role="presentation"
      data-node-id="1953:21692"
      className="flex flex-col"
      {...props}
    >
      {separator ? <MenuSeparator /> : null}
      {children != null ? (
        <div
          className={cn(menuGroupTitleVariants({ size, indented }), className)}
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
      data-node-id="1953:21672"
      className={cn(
        "flex h-md w-full items-center justify-center text-foreground hover:bg-muted rounded-radius-sm transition-colors",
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

export type DropdownMenuProps = MenuProps;
export type DropdownMenuItemProps = MenuItemProps;
export type DropdownMenuGroupTitleProps = MenuGroupTitleProps;
export type DropdownMenuOverflowProps = MenuOverflowProps;
export {
  Menu,
  Menu as DropdownMenu,
  MenuItem,
  MenuItem as DropdownMenuItem,
  MenuGroupTitle,
  MenuGroupTitle as MenuLabel,
  MenuGroupTitle as DropdownMenuGroupTitle,
  MenuGroupTitle as DropdownMenuLabel,
  MenuSeparator,
  MenuSeparator as DropdownMenuSeparator,
  MenuShortcut,
  MenuShortcut as DropdownMenuShortcut,
  MenuOverflow,
  MenuOverflow as DropdownMenuOverflow,
  menuVariants,
  menuItemVariants,
  menuGroupTitleVariants,
};
