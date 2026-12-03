import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * Tabs — P.V UI Kit Tab (segmented) (Node 1953:11877), Tabs (segmented) (Node 1953:12386),
 * .Tabs Counter (Node 1953:12430), Page 1953:9037.
 *
 * P.V UI Kit 1:1 스펙:
 * - Segmented List (`bg-muted`):
 *   - Small:   h-xl(24px), p-3xs(2px), rounded-radius(10px) -> Trigger h-lg(20px), px-1.5, gap-2xs(4px), rounded-radius-md(8px), 12/16px w500, icon 16×16
 *   - Default: h-[35px], p-[3px], rounded-radius(10px)      -> Trigger h-[29px], px-xs(8px), gap-1.5(6px), rounded-radius(10px), 14/20px w500, icon 20×20
 *   - Large:   h-3xl(40px), p-2xs(4px), rounded-radius-xl(14px) -> Trigger h-2xl(32px), px-2.5(10px), gap-xs(8px), rounded-radius(10px), 14/20px w500, icon 20×20
 * - Active Trigger: bg-background text-foreground shadow-sm
 * - Focus: ring-2 ring-ring (#d4d4d4)
 * - .Tabs Counter: 16×16 (h-md min-w-md), px-2xs(4px), rounded-radius-full, bg-foreground/[0.06], 12/16px w600 text-muted-foreground
 * - WAI-ARIA role="tablist"/"tab"/"tabpanel" 및 방향키 로빙 탭인덱스 지원
 */
type TabsVariant = "default" | "line";
type TabsSize = "sm" | "default" | "lg";

interface TabsContextValue {
  value?: string;
  setValue: (v: string) => void;
  variant: TabsVariant;
  size: TabsSize;
  baseId: string;
}

const idSafe = (v: string) => v.replace(/\s+/g, "_");
const TabsContext = React.createContext<TabsContextValue | null>(null);
const useTabs = () => {
  const c = React.useContext(TabsContext);
  if (!c) throw new Error("Tabs components must be used within <Tabs>");
  return c;
};

export interface TabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  variant?: TabsVariant;
  size?: TabsSize;
}

const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
  (
    {
      className,
      value,
      defaultValue,
      onValueChange,
      variant = "default",
      size = "default",
      children,
      ...props
    },
    ref
  ) => {
    const isControlled = value !== undefined;
    const [internal, setInternal] = React.useState(defaultValue);
    const current = isControlled ? value : internal;
    const baseId = React.useId();

    return (
      <TabsContext.Provider
        value={{
          value: current,
          variant,
          size,
          baseId,
          setValue: (v) => {
            if (!isControlled) setInternal(v);
            onValueChange?.(v);
          },
        }}
      >
        <div
          ref={ref}
          data-slot="tabs"
          data-node-id="1953:12386"
          className={cn("flex flex-col gap-sm", className)}
          {...props}
        >
          {children}
        </div>
      </TabsContext.Provider>
    );
  }
);
Tabs.displayName = "Tabs";

export interface TabsListProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: TabsSize;
}

const TabsList = React.forwardRef<HTMLDivElement, TabsListProps>(
  ({ className, size: propSize, ...props }, ref) => {
    const { variant, size: ctxSize } = useTabs();
    const size = propSize ?? ctxSize;

    return (
      <div
        ref={ref}
        role="tablist"
        data-slot="tabs-list"
        data-variant={variant}
        data-size={size}
        data-node-id="1953:12386"
        className={cn(
          "inline-flex w-fit items-center",
          variant === "default"
            ? cn(
                "bg-muted text-foreground",
                size === "sm" && "h-xl rounded-radius p-3xs",
                size === "default" && "h-[35px] rounded-radius p-[3px]",
                size === "lg" && "h-3xl rounded-radius-xl p-2xs"
              )
            : "w-full gap-md border-b border-border text-muted-foreground",
          className
        )}
        {...props}
      />
    );
  }
);
TabsList.displayName = "TabsList";

export interface TabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
  /** 아이콘 슬롯 */
  icon?: React.ReactNode;
  /** 숫자 또는 카운터 슬롯 (.Tabs Counter) */
  count?: number | string;
  /** 갤러리/테스트용 강제 시각 상태 */
  visualState?: "default" | "hover" | "focus";
}

const TabsTrigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(
  ({ className, value, icon, count, visualState = "default", children, ...props }, ref) => {
    const { value: current, setValue, variant, size, baseId } = useTabs();
    const active = current === value;

    return (
      <button
        ref={ref}
        type="button"
        role="tab"
        id={`${baseId}-tab-${idSafe(value)}`}
        aria-selected={active}
        aria-controls={`${baseId}-panel-${idSafe(value)}`}
        tabIndex={active || current === undefined ? 0 : -1}
        data-slot="tabs-trigger"
        data-state={active ? "active" : "inactive"}
        data-value={value}
        data-node-id="1953:11877"
        onClick={() => setValue(value)}
        onKeyDown={(e) => {
          const list = e.currentTarget.closest('[role="tablist"]');
          if (!list) return;
          const tabs = Array.from(
            list.querySelectorAll<HTMLButtonElement>('[role="tab"]:not([disabled])')
          );
          const idx = tabs.indexOf(e.currentTarget);
          let next: HTMLButtonElement | undefined;
          if (e.key === "ArrowRight") next = tabs[(idx + 1) % tabs.length];
          else if (e.key === "ArrowLeft") next = tabs[(idx - 1 + tabs.length) % tabs.length];
          else if (e.key === "Home") next = tabs[0];
          else if (e.key === "End") next = tabs[tabs.length - 1];
          if (!next) return;
          e.preventDefault();
          next.focus();
          if (next.dataset.value != null) setValue(next.dataset.value);
        }}
        className={cn(
          "inline-flex shrink-0 items-center justify-center whitespace-nowrap font-medium select-none outline-none",
          "transition-[color,background-color,box-shadow,opacity] duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
          "focus-visible:ring-2 focus-visible:ring-ring",
          "disabled:pointer-events-none",
          size === "sm" ? "disabled:opacity-30" : "disabled:opacity-50",
          // 크기별 높이, 패딩, 간격, 반경, 타이포
          variant === "default" && [
            size === "sm" && "h-lg gap-2xs rounded-radius-md px-1.5 text-xs leading-4",
            size === "default" && "h-[29px] gap-1.5 rounded-radius px-xs text-sm leading-5",
            size === "lg" && "h-2xl gap-xs rounded-radius px-2.5 text-sm leading-5",
          ],
          variant === "line" && [
            size === "sm" && "h-7 gap-2xs px-xs text-xs leading-4",
            size === "default" && "h-9 gap-1.5 px-xs text-sm leading-5",
            size === "lg" && "h-3xl gap-xs px-sm text-sm leading-5",
          ],
          // 스타일별 상태
          variant === "default"
            ? active
              ? cn(
                  "bg-background text-foreground",
                  visualState === "focus" ? "ring-2 ring-ring" : "shadow-sm"
                )
              : cn(
                  "text-foreground",
                  visualState === "hover" && "bg-foreground/[0.04]",
                  visualState === "focus" && "bg-muted ring-2 ring-ring",
                  visualState === "default" && "hover:bg-foreground/[0.04]"
                )
            : cn(
                "-mb-px border-b-2",
                active
                  ? "border-primary text-foreground"
                  : "border-transparent text-muted-foreground hover:border-ring hover:text-foreground",
                visualState === "focus" && "ring-2 ring-ring"
              ),
          className
        )}
        {...props}
      >
        {icon && (
          <span
            data-slot="tabs-icon"
            className={cn(
              "inline-flex shrink-0 items-center justify-center",
              size === "sm" ? "[&>svg]:size-md" : "[&>svg]:size-lg"
            )}
          >
            {icon}
          </span>
        )}
        {children != null && <span>{children}</span>}
        {count !== undefined && (
          <span
            data-slot="tabs-counter"
            data-node-id="1953:12430"
            className="inline-flex h-md min-w-md items-center justify-center rounded-radius-full bg-foreground/[0.06] px-2xs text-xs font-semibold leading-4 text-muted-foreground"
          >
            {count}
          </span>
        )}
      </button>
    );
  }
);
TabsTrigger.displayName = "TabsTrigger";

export interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(
  ({ className, value, ...props }, ref) => {
    const { value: current, baseId } = useTabs();
    if (current !== value) return null;
    return (
      <div
        ref={ref}
        role="tabpanel"
        data-slot="tabs-content"
        id={`${baseId}-panel-${idSafe(value)}`}
        aria-labelledby={`${baseId}-tab-${idSafe(value)}`}
        className={cn(
          "text-sm text-foreground outline-none transition-opacity duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
          className
        )}
        {...props}
      />
    );
  }
);
TabsContent.displayName = "TabsContent";

export { Tabs, TabsList, TabsTrigger, TabsContent };
