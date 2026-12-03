import * as React from "react";
import { cn } from "../../lib/utils";
import { CheckIcon, ChevronRightIcon, CircleIcon } from "./icons";

/**
 * ContextMenu — P.V UI Kit Context Menu 컴포넌트 (Page 1953:9012, Node 1953:23516)
 *
 * 구성:
 * - ContextMenu: 우클릭(onContextMenu) 위치 및 열림 상태 관리 루트
 * - ContextMenuTrigger: 마우스 우클릭을 감지하는 영역 래퍼
 * - ContextMenuContent: 포인터 좌표 기반 플로팅 메뉴 패널 (화면 경계 자동 보정, rounded-radius, shadow-overlay)
 * - ContextMenuItem: 액션 항목 (icon, inset, destructive, SEED 150ms 모션)
 * - ContextMenuCheckboxItem: 체크박스 토글 항목
 * - ContextMenuRadioGroup / ContextMenuRadioItem: 라디오 선택 항목
 * - ContextMenuSub / ContextMenuSubTrigger / ContextMenuSubContent: 중첩 서브메뉴
 * - ContextMenuLabel / ContextMenuSeparator / ContextMenuShortcut
 */

interface ContextMenuContextValue {
  open: boolean;
  position: { x: number; y: number };
  openAt: (x: number, y: number) => void;
  close: () => void;
}

const ContextMenuContext = React.createContext<ContextMenuContextValue | null>(null);

function useContextMenu() {
  const ctx = React.useContext(ContextMenuContext);
  if (!ctx) {
    throw new Error("ContextMenu subcomponents must be used within <ContextMenu>.");
  }
  return ctx;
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
  const { openAt } = useContextMenu();

  return (
    <div
      ref={ref}
      onContextMenu={(e) => {
        onContextMenu?.(e);
        if (disabled) return;
        e.preventDefault();
        openAt(e.clientX, e.clientY);
      }}
      className={cn(className)}
      {...props}
    />
  );
});
ContextMenuTrigger.displayName = "ContextMenuTrigger";

// ================= ContextMenuContent =================
export interface ContextMenuContentProps
  extends React.HTMLAttributes<HTMLDivElement> {}

export const ContextMenuContent = React.forwardRef<
  HTMLDivElement,
  ContextMenuContentProps
>(({ className, style, children, ...props }, ref) => {
  const { open, position, close } = useContextMenu();
  const panelRef = React.useRef<HTMLDivElement>(null);
  const [adjustedPos, setAdjustedPos] = React.useState(position);

  React.useImperativeHandle(ref, () => panelRef.current as HTMLDivElement);

  React.useLayoutEffect(() => {
    if (!open || !panelRef.current) return;
    const rect = panelRef.current.getBoundingClientRect();
    const pad = 8;
    const nextX =
      position.x + rect.width > window.innerWidth - pad
        ? Math.max(pad, window.innerWidth - rect.width - pad)
        : position.x;
    const nextY =
      position.y + rect.height > window.innerHeight - pad
        ? Math.max(pad, window.innerHeight - rect.height - pad)
        : position.y;
    setAdjustedPos({ x: nextX, y: nextY });
  }, [open, position]);

  React.useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        close();
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [open, close]);

  if (!open) return null;

  return (
    <div
      ref={panelRef}
      role="menu"
      aria-orientation="vertical"
      data-node-id="1953:23538"
      style={{
        position: "fixed",
        left: adjustedPos.x,
        top: adjustedPos.y,
        ...style,
      }}
      className={cn(
        "z-50 min-w-[13rem] rounded-radius border border-border bg-popover p-1 text-popover-foreground shadow-overlay animate-in fade-in-0 zoom-in-95 duration-150",
        className
      )}
      onContextMenu={(e) => e.preventDefault()}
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
}

export const ContextMenuItem = React.forwardRef<
  HTMLButtonElement,
  ContextMenuItemProps
>(
  (
    { className, inset, destructive, icon, disabled, onClick, children, ...props },
    ref
  ) => {
    const { close } = useContextMenu();

    return (
      <button
        ref={ref}
        type="button"
        role="menuitem"
        disabled={disabled}
        className={cn(
          "relative flex w-full cursor-pointer select-none items-center gap-2 rounded-radius-sm px-2 py-1.5 text-left text-xs font-medium outline-none transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)] active:scale-[0.98]",
          "text-foreground hover:bg-secondary focus-visible:bg-secondary",
          destructive &&
            "text-destructive hover:bg-destructive/10 focus-visible:bg-destructive/10",
          inset && "pl-8",
          disabled && "pointer-events-none opacity-50",
          className
        )}
        onClick={(e) => {
          if (disabled) return;
          onClick?.(e);
          close();
        }}
        {...props}
      >
        {icon && (
          <span className="inline-flex size-3.5 shrink-0 items-center justify-center opacity-80">
            {icon}
          </span>
        )}
        <span className="flex flex-1 items-center">{children}</span>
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
}

export const ContextMenuCheckboxItem = React.forwardRef<
  HTMLButtonElement,
  ContextMenuCheckboxItemProps
>(({ className, checked = false, onCheckedChange, onClick, children, ...props }, ref) => {
  const { close } = useContextMenu();

  return (
    <button
      ref={ref}
      type="button"
      role="menuitemcheckbox"
      aria-checked={checked}
      className={cn(
        "relative flex w-full cursor-pointer select-none items-center rounded-radius-sm py-1.5 pl-8 pr-2 text-left text-xs font-medium outline-none transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)] active:scale-[0.98]",
        "text-foreground hover:bg-secondary focus-visible:bg-secondary",
        props.disabled && "pointer-events-none opacity-50",
        className
      )}
      onClick={(e) => {
        if (props.disabled) return;
        onCheckedChange?.(!checked);
        onClick?.(e);
        close();
      }}
      {...props}
    >
      <span className="absolute left-2 flex size-3.5 items-center justify-center">
        {checked && <CheckIcon className="size-3.5 stroke-[2.5]" />}
      </span>
      <span className="flex flex-1 items-center">{children}</span>
    </button>
  );
});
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
}

export const ContextMenuRadioItem = React.forwardRef<
  HTMLButtonElement,
  ContextMenuRadioItemProps
>(({ className, value, onClick, children, ...props }, ref) => {
  const group = React.useContext(ContextMenuRadioContext);
  const { close } = useContextMenu();
  const isChecked = group?.value === value;

  return (
    <button
      ref={ref}
      type="button"
      role="menuitemradio"
      aria-checked={isChecked}
      className={cn(
        "relative flex w-full cursor-pointer select-none items-center rounded-radius-sm py-1.5 pl-8 pr-2 text-left text-xs font-medium outline-none transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)] active:scale-[0.98]",
        "text-foreground hover:bg-secondary focus-visible:bg-secondary",
        props.disabled && "pointer-events-none opacity-50",
        className
      )}
      onClick={(e) => {
        if (props.disabled) return;
        group?.onValueChange?.(value);
        onClick?.(e);
        close();
      }}
      {...props}
    >
      <span className="absolute left-2 flex size-3.5 items-center justify-center">
        {isChecked && <CircleIcon className="size-2 fill-current" />}
      </span>
      <span className="flex flex-1 items-center">{children}</span>
    </button>
  );
});
ContextMenuRadioItem.displayName = "ContextMenuRadioItem";

// ================= ContextMenuSub =================
interface ContextMenuSubContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const ContextMenuSubContext =
  React.createContext<ContextMenuSubContextValue | null>(null);

export function ContextMenuSub({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);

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
        "flex w-full cursor-pointer select-none items-center rounded-radius-sm px-2 py-1.5 text-left text-xs font-medium outline-none transition-colors duration-150",
        "text-foreground hover:bg-secondary focus-visible:bg-secondary",
        sub?.open && "bg-secondary",
        inset && "pl-8",
        className
      )}
      onClick={() => sub?.setOpen(!sub.open)}
      {...props}
    >
      <span className="flex-1">{children}</span>
      <ChevronRightIcon className="ml-auto size-3.5 opacity-60" />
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
        "absolute left-full top-0 z-50 -ml-1 min-w-[10rem] rounded-radius border border-border bg-popover p-1 text-popover-foreground shadow-overlay animate-in fade-in-0 zoom-in-95 duration-150",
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
      "px-2 py-1.5 text-xs font-semibold text-muted-foreground",
      inset && "pl-8",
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
  <div
    ref={ref}
    role="separator"
    className={cn("-mx-1 my-1 h-px bg-border", className)}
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
      "ml-auto font-mono text-[10px] tracking-widest text-muted-foreground opacity-80",
      className
    )}
    {...props}
  />
));
ContextMenuShortcut.displayName = "ContextMenuShortcut";
