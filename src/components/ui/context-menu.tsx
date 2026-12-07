import * as React from "react";
import { cn } from "../../lib/utils";
import { CheckIcon, ChevronRightIcon, CircleIcon } from "./icons";
import { Separator } from "./separator";

/**
 * ContextMenu — P.V UI Kit Context Menu 컴포넌트 (Page `1953:9012`, Node `1953:23516`)
 *
 * Figma 스펙 (`Dropdown Menu` `1953:23538` 및 `Dropdown Menu Item` 기반 구성):
 * - Panel (`ContextMenuContent` / `ContextMenuSubContent`): `rounded-radius` (10px), `border-border`, `bg-popover`, `p-3xs` (2px), `shadow-md`
 * - Item (`ContextMenuItem` / `ContextMenuSubTrigger`): `min-h-7` (28px), `px-xs py-2xs` (`p=[4,8]`), `gap-xs` (8px), `rounded-radius-md` (8px), `text-sm font-normal` (14/20 w400)
 * - Group Label (`ContextMenuLabel`): `h-2xl` (32px), `px-xs`, `text-xs font-medium text-muted-foreground` (12/16 w500)
 * - Separator (`ContextMenuSeparator`): `my-2xs -mx-3xs h-px bg-border` (8px 슬롯 중앙 1px `#e5e5e5`)
 * - Shortcut (`ContextMenuShortcut`): `text-sm font-normal text-muted-foreground` (14/20 w400)
 * - CheckboxItem (`ContextMenuCheckboxItem`): 우측 16×16 P.V UI Kit 체크박스 인디케이터 (`indicatorPosition="right"` 기본, `"left"` 옵션)
 * - RadioItem (`ContextMenuRadioItem`): 우측 16×16 `CheckIcon` 인디케이터 (`indicatorPosition="right"` 기본, `"left"` 옵션)
 *
 * ### 상태 진리표 (Menu Item Truth Table)
 * | State       | Background             | Text / Icon         | Opacity |
 * |-------------|------------------------|---------------------|---------|
 * | Default     | transparent            | `text-foreground`   | 1       |
 * | Hover       | `bg-muted` (#f5f5f5)   | `text-foreground`   | 1       |
 * | Active/Open | `bg-foreground/[0.08]` | `text-foreground`   | 1       |
 * | Destructive | hover `bg-destructive/10` | `text-destructive`| 1       |
 * | Disabled    | transparent            | `text-foreground`   | 0.5     |
 */

interface ContextMenuContextValue {
  open: boolean;
  position: { x: number; y: number };
  openAt: (x: number, y: number) => void;
  close: () => void;
}

const ContextMenuContext = React.createContext<ContextMenuContextValue | null>(
  null
);

function useContextMenu() {
  return React.useContext(ContextMenuContext);
}

export interface ContextMenuProps {
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

export function ContextMenu({ onOpenChange, children }: ContextMenuProps) {
  const [open, setOpen] = React.useState(false);
  const [position, setPosition] = React.useState({ x: 0, y: 0 });

  const openAt = React.useCallback(
    (x: number, y: number) => {
      setPosition({ x, y });
      setOpen(true);
      onOpenChange?.(true);
    },
    [onOpenChange]
  );

  const close = React.useCallback(() => {
    setOpen(false);
    onOpenChange?.(false);
  }, [onOpenChange]);

  React.useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };

    const handleScroll = () => close();

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleScroll, true);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleScroll, true);
    };
  }, [open, close]);

  return (
    <ContextMenuContext.Provider value={{ open, position, openAt, close }}>
      {children}
    </ContextMenuContext.Provider>
  );
}

// ================= ContextMenuTrigger =================
export interface ContextMenuTriggerProps
  extends React.HTMLAttributes<HTMLDivElement> {
  disabled?: boolean;
}

export const ContextMenuTrigger = React.forwardRef<
  HTMLDivElement,
  ContextMenuTriggerProps
>(({ className, disabled, onContextMenu, ...props }, ref) => {
  const ctx = useContextMenu();

  return (
    <div
      ref={ref}
      data-context-menu-trigger=""
      onContextMenu={(e) => {
        onContextMenu?.(e);
        if (disabled || !ctx) return;
        e.preventDefault();
        ctx.openAt(e.clientX, e.clientY);
      }}
      className={cn(className)}
      {...props}
    />
  );
});
ContextMenuTrigger.displayName = "ContextMenuTrigger";

// ================= ContextMenuContent =================
export interface ContextMenuContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** 포털/고정 위치 대신 인라인 패널로 정적 표시 (문서·갤러리 프리뷰용) */
  inline?: boolean;
}

export const ContextMenuContent = React.forwardRef<
  HTMLDivElement,
  ContextMenuContentProps
>(({ className, style, inline = false, children, ...props }, ref) => {
  const ctx = useContextMenu();
  const panelRef = React.useRef<HTMLDivElement>(null);
  const [adjustedPos, setAdjustedPos] = React.useState(
    ctx?.position ?? { x: 0, y: 0 }
  );

  React.useImperativeHandle(ref, () => panelRef.current as HTMLDivElement);

  const open = inline ? true : Boolean(ctx?.open);

  React.useLayoutEffect(() => {
    if (inline || !open || !ctx || !panelRef.current) return;
    const rect = panelRef.current.getBoundingClientRect();
    const pad = 8;
    const nextX =
      ctx.position.x + rect.width > window.innerWidth - pad
        ? Math.max(pad, window.innerWidth - rect.width - pad)
        : ctx.position.x;
    const nextY =
      ctx.position.y + rect.height > window.innerHeight - pad
        ? Math.max(pad, window.innerHeight - rect.height - pad)
        : ctx.position.y;
    setAdjustedPos({ x: nextX, y: nextY });
  }, [inline, open, ctx]);

  React.useEffect(() => {
    if (inline || !open || !ctx) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        ctx.close();
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [inline, open, ctx]);

  if (!open) return null;

  return (
    <div
      ref={panelRef}
      role="menu"
      aria-orientation="vertical"
      data-node-id="1953:23538"
      style={
        inline
          ? style
          : {
              position: "fixed",
              left: adjustedPos.x,
              top: adjustedPos.y,
              ...style,
            }
      }
      className={cn(
        "min-w-[180px] rounded-radius border border-border bg-popover p-3xs text-popover-foreground shadow-md",
        !inline && "z-50 animate-in fade-in-0 zoom-in-95 duration-150",
        className
      )}
      onContextMenu={(e) => {
        if (!inline) e.preventDefault();
      }}
      {...props}
    >
      {children}
    </div>
  );
});
ContextMenuContent.displayName = "ContextMenuContent";

// ================= ContextMenuItem =================
export interface ContextMenuItemProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  inset?: boolean;
  destructive?: boolean;
  icon?: React.ReactNode;
  /** 활성/호버 시각 상태 프리뷰 */
  active?: boolean;
}

export const ContextMenuItem = React.forwardRef<
  HTMLButtonElement,
  ContextMenuItemProps
>(
  (
    {
      className,
      inset,
      destructive,
      icon,
      active = false,
      disabled,
      onClick,
      children,
      ...props
    },
    ref
  ) => {
    const ctx = useContextMenu();

    return (
      <button
        ref={ref}
        type="button"
        role="menuitem"
        disabled={disabled}
        data-state={active ? "active" : undefined}
        className={cn(
          "relative flex min-h-7 w-full cursor-pointer select-none items-center gap-xs rounded-radius-md px-xs py-2xs text-left text-sm font-normal outline-none transition-colors duration-150",
          destructive
            ? "text-destructive hover:bg-destructive/10 focus-visible:bg-destructive/10"
            : "text-foreground hover:bg-muted focus-visible:bg-muted active:bg-foreground/[0.08]",
          active && !destructive && "bg-foreground/[0.08]",
          inset && "pl-2xl",
          disabled && "pointer-events-none opacity-50",
          className
        )}
        onClick={(e) => {
          if (disabled) return;
          onClick?.(e);
          ctx?.close();
        }}
        {...props}
      >
        {icon && (
          <span
            className={cn(
              "inline-flex size-lg shrink-0 items-center justify-center p-3xs",
              destructive ? "text-destructive" : "text-foreground"
            )}
          >
            {icon}
          </span>
        )}
        <span className="flex min-w-0 flex-1 items-center gap-xs">
          {children}
        </span>
      </button>
    );
  }
);
ContextMenuItem.displayName = "ContextMenuItem";

// ================= ContextMenuCheckboxItem =================
export interface ContextMenuCheckboxItemProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** 인디케이터 위치 (Figma 기본: `"right"` 체크박스, 옵션: `"left"`) */
  indicatorPosition?: "right" | "left";
}

export const ContextMenuCheckboxItem = React.forwardRef<
  HTMLButtonElement,
  ContextMenuCheckboxItemProps
>(
  (
    {
      className,
      checked = false,
      onCheckedChange,
      indicatorPosition = "right",
      onClick,
      children,
      ...props
    },
    ref
  ) => {
    const ctx = useContextMenu();

    const checkboxIndicator = (
      <span
        aria-hidden="true"
        className={cn(
          "flex size-4 shrink-0 items-center justify-center rounded border transition-colors",
          checked
            ? "border-primary bg-primary text-primary-foreground"
            : "border-input bg-transparent"
        )}
      >
        {checked && <CheckIcon size={12} strokeWidth={2.5} />}
      </span>
    );

    return (
      <button
        ref={ref}
        type="button"
        role="menuitemcheckbox"
        aria-checked={checked}
        className={cn(
          "relative flex min-h-7 w-full cursor-pointer select-none items-center gap-xs rounded-radius-md px-xs py-2xs text-left text-sm font-normal text-foreground outline-none transition-colors duration-150",
          "hover:bg-muted focus-visible:bg-muted active:bg-foreground/[0.08]",
          props.disabled && "pointer-events-none opacity-50",
          className
        )}
        onClick={(e) => {
          if (props.disabled) return;
          onCheckedChange?.(!checked);
          onClick?.(e);
          ctx?.close();
        }}
        {...props}
      >
        {indicatorPosition === "left" && checkboxIndicator}
        <span className="flex min-w-0 flex-1 items-center gap-xs">
          {children}
        </span>
        {indicatorPosition === "right" && (
          <span className="ml-auto flex size-lg shrink-0 items-center justify-center">
            {checkboxIndicator}
          </span>
        )}
      </button>
    );
  }
);
ContextMenuCheckboxItem.displayName = "ContextMenuCheckboxItem";

// ================= ContextMenuRadioGroup & RadioItem =================
interface ContextMenuRadioContextValue {
  value?: string;
  onValueChange?: (value: string) => void;
}

const ContextMenuRadioContext =
  React.createContext<ContextMenuRadioContextValue | null>(null);

export interface ContextMenuRadioGroupProps
  extends React.HTMLAttributes<HTMLDivElement> {
  value?: string;
  onValueChange?: (value: string) => void;
}

export function ContextMenuRadioGroup({
  value,
  onValueChange,
  children,
  ...props
}: ContextMenuRadioGroupProps) {
  return (
    <ContextMenuRadioContext.Provider value={{ value, onValueChange }}>
      <div role="group" {...props}>
        {children}
      </div>
    </ContextMenuRadioContext.Provider>
  );
}

export interface ContextMenuRadioItemProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
  /** 인디케이터 위치 (Figma Radio 기본: `"right"` CheckIcon, 옵션: `"left"` CircleIcon) */
  indicatorPosition?: "right" | "left";
}

export const ContextMenuRadioItem = React.forwardRef<
  HTMLButtonElement,
  ContextMenuRadioItemProps
>(
  (
    {
      className,
      value,
      indicatorPosition = "right",
      onClick,
      children,
      ...props
    },
    ref
  ) => {
    const group = React.useContext(ContextMenuRadioContext);
    const ctx = useContextMenu();
    const isChecked = group?.value === value;

    return (
      <button
        ref={ref}
        type="button"
        role="menuitemradio"
        aria-checked={isChecked}
        className={cn(
          "relative flex min-h-7 w-full cursor-pointer select-none items-center gap-xs rounded-radius-md px-xs py-2xs text-left text-sm font-normal text-foreground outline-none transition-colors duration-150",
          "hover:bg-muted focus-visible:bg-muted active:bg-foreground/[0.08]",
          props.disabled && "pointer-events-none opacity-50",
          className
        )}
        onClick={(e) => {
          if (props.disabled) return;
          group?.onValueChange?.(value);
          onClick?.(e);
          ctx?.close();
        }}
        {...props}
      >
        {indicatorPosition === "left" && (
          <span className="flex size-4 shrink-0 items-center justify-center">
            {isChecked && <CircleIcon className="size-2 fill-current" />}
          </span>
        )}
        <span className="flex min-w-0 flex-1 items-center gap-xs">
          {children}
        </span>
        {indicatorPosition === "right" && (
          <span className="ml-auto flex size-lg shrink-0 items-center justify-center">
            {isChecked && <CheckIcon size={14} className="text-foreground" />}
          </span>
        )}
      </button>
    );
  }
);
ContextMenuRadioItem.displayName = "ContextMenuRadioItem";

// ================= ContextMenuSub =================
interface ContextMenuSubContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const ContextMenuSubContext =
  React.createContext<ContextMenuSubContextValue | null>(null);

export interface ContextMenuSubProps {
  defaultOpen?: boolean;
  children: React.ReactNode;
}

export function ContextMenuSub({
  defaultOpen = false,
  children,
}: ContextMenuSubProps) {
  const [open, setOpen] = React.useState(defaultOpen);

  return (
    <ContextMenuSubContext.Provider value={{ open, setOpen }}>
      <div
        className="relative"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        {children}
      </div>
    </ContextMenuSubContext.Provider>
  );
}

export interface ContextMenuSubTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  inset?: boolean;
}

export const ContextMenuSubTrigger = React.forwardRef<
  HTMLButtonElement,
  ContextMenuSubTriggerProps
>(({ className, inset, children, ...props }, ref) => {
  const sub = React.useContext(ContextMenuSubContext);

  return (
    <button
      ref={ref}
      type="button"
      role="menuitem"
      aria-haspopup="menu"
      aria-expanded={sub?.open}
      className={cn(
        "flex min-h-7 w-full cursor-pointer select-none items-center gap-xs rounded-radius-md px-xs py-2xs text-left text-sm font-normal text-foreground outline-none transition-colors duration-150",
        "hover:bg-muted focus-visible:bg-muted",
        sub?.open && "bg-foreground/[0.08]",
        inset && "pl-2xl",
        className
      )}
      onClick={() => sub?.setOpen(!sub.open)}
      {...props}
    >
      <span className="min-w-0 flex-1 truncate">{children}</span>
      <span className="ml-auto flex size-lg shrink-0 items-center justify-center p-3xs text-foreground">
        <ChevronRightIcon size={14} />
      </span>
    </button>
  );
});
ContextMenuSubTrigger.displayName = "ContextMenuSubTrigger";

export const ContextMenuSubContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const sub = React.useContext(ContextMenuSubContext);
  if (!sub?.open) return null;

  return (
    <div
      ref={ref}
      role="menu"
      className={cn(
        "absolute left-full top-0 z-50 ml-3xs min-w-[160px] rounded-radius border border-border bg-popover p-3xs text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 duration-150",
        className
      )}
      {...props}
    />
  );
});
ContextMenuSubContent.displayName = "ContextMenuSubContent";

// ================= Label / Separator / Shortcut =================
export interface ContextMenuLabelProps
  extends React.HTMLAttributes<HTMLDivElement> {
  inset?: boolean;
}

export const ContextMenuLabel = React.forwardRef<
  HTMLDivElement,
  ContextMenuLabelProps
>(({ className, inset, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex h-2xl select-none items-center px-xs text-xs font-medium text-muted-foreground",
      inset && "pl-2xl",
      className
    )}
    {...props}
  />
));
ContextMenuLabel.displayName = "ContextMenuLabel";

export const ContextMenuSeparator = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <Separator
    ref={ref}
    decorative={false}
    spacing="regular"
    className={cn("-mx-3xs w-auto", className)}
    {...props}
  />
));
ContextMenuSeparator.displayName = "ContextMenuSeparator";

export const ContextMenuShortcut = React.forwardRef<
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
ContextMenuShortcut.displayName = "ContextMenuShortcut";
