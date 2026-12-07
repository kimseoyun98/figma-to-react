import * as React from "react";
import { cn } from "../../lib/utils";
import { CloseIcon, SearchIcon } from "./icons";

/**
 * Command — P.V UI Kit Command 컴포넌트 (Page `1999:14964`)
 *
 * - Component Nodes:
 *   - `Command` (`1999:15000`): `rounded-radius-xl` (14px), `border-border`, `bg-popover`, `p-2xs` (4px), `shadow-md`
 *   - `.Command Search Input` (`1999:15018`): `h-7` (28px), `rounded-radius-md` (8px), `px-2.5 py-2xs`, `gap-1.5`, `bg-foreground/[0.05]`, `border-border`, `text-sm` (14/20 w400)
 *   - `Command Group` (`1999:15022`): `p-2xs` (4px)
 *   - `Command Group Label` (`1999:15041`): `Type` (`small` 32px 12/16 w500 | `regular` 36px 14/20 w500) × `Indented?` (`false` | `true` `pl-3xl` 40px)
 *   - `Command Item` (`1999:15083`): `min-h-9` (36px), `p-xs` (8px), `gap-xs` (8px), `rounded-radius-md` (8px), `text-sm` (14/20 w400), 선택적 `description` (Line 2: `text-xs` 12/16 w400), `icon` (16×16), `CommandShortcut` (`text-sm` 14/20 w400 `text-muted-foreground`)
 *
 * ### 상태 진리표 (Command Item Truth Table — `1999:15083`)
 * | State    | Background            | Text / Icon        | Opacity |
 * |----------|-----------------------|--------------------|---------|
 * | Default  | transparent           | `text-foreground`  | 1       |
 * | Hover    | `bg-muted` (#f5f5f5)  | `text-foreground`  | 1       |
 * | Active   | `bg-foreground/[0.08]`| `text-foreground`  | 1       |
 * | Disabled | transparent           | `text-foreground`  | 0.5     |
 */

interface CommandContextValue {
  search: string;
  setSearch: (val: string) => void;
  selectedValue: string | null;
  setSelectedValue: (val: string | null) => void;
  registerItem: (val: string, keywords: string) => void;
  unregisterItem: (val: string) => void;
  matchesSearch: (val: string, keywords?: string) => boolean;
  filteredCount: number;
}

const CommandContext = React.createContext<CommandContextValue | null>(null);

function useCommandContext() {
  const ctx = React.useContext(CommandContext);
  if (!ctx) {
    throw new Error("Command subcomponents must be used within <Command>.");
  }
  return ctx;
}

export interface CommandProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 검색어 제어 모드 */
  search?: string;
  onSearchChange?: (search: string) => void;
  /** 자동 필터링 비활성화 (외부 필터링 시) */
  shouldFilter?: boolean;
}

export const Command = React.forwardRef<HTMLDivElement, CommandProps>(
  (
    {
      className,
      search: controlledSearch,
      onSearchChange,
      shouldFilter = true,
      onKeyDown,
      children,
      ...props
    },
    ref
  ) => {
    const [internalSearch, setInternalSearch] = React.useState("");
    const [selectedValue, setSelectedValue] = React.useState<string | null>(null);
    const itemsMapRef = React.useRef<Map<string, string>>(new Map());
    const [itemsVersion, setItemsVersion] = React.useState(0);
    const containerRef = React.useRef<HTMLDivElement>(null);

    React.useImperativeHandle(ref, () => containerRef.current as HTMLDivElement);

    const search = controlledSearch !== undefined ? controlledSearch : internalSearch;
    const setSearch = React.useCallback(
      (val: string) => {
        if (controlledSearch === undefined) setInternalSearch(val);
        onSearchChange?.(val);
      },
      [controlledSearch, onSearchChange]
    );

    const registerItem = React.useCallback((val: string, keywords: string) => {
      if (itemsMapRef.current.get(val) !== keywords) {
        itemsMapRef.current.set(val, keywords);
        setItemsVersion((v) => v + 1);
      }
    }, []);

    const unregisterItem = React.useCallback((val: string) => {
      if (itemsMapRef.current.delete(val)) {
        setItemsVersion((v) => v + 1);
      }
    }, []);

    const matchesSearch = React.useCallback(
      (val: string, keywords?: string) => {
        if (!shouldFilter) return true;
        const q = search.trim().toLowerCase();
        if (!q) return true;
        const haystack = `${val} ${keywords ?? ""}`.toLowerCase();
        return haystack.includes(q);
      },
      [search, shouldFilter]
    );

    const filteredCount = React.useMemo(() => {
      void itemsVersion;
      let count = 0;
      itemsMapRef.current.forEach((keywords, val) => {
        if (matchesSearch(val, keywords)) count += 1;
      });
      return count;
    }, [itemsVersion, matchesSearch]);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      const items = Array.from(
        containerRef.current?.querySelectorAll<HTMLButtonElement>(
          "[data-command-item]:not([disabled])"
        ) ?? []
      );

      if (e.key === "ArrowDown" && items.length > 0) {
        e.preventDefault();
        const curIdx = items.findIndex(
          (el) => el.dataset.value === selectedValue
        );
        const next = items[(curIdx + 1) % items.length];
        if (next) {
          setSelectedValue(next.dataset.value ?? null);
          next.scrollIntoView({ block: "nearest" });
        }
      } else if (e.key === "ArrowUp" && items.length > 0) {
        e.preventDefault();
        const curIdx = items.findIndex(
          (el) => el.dataset.value === selectedValue
        );
        const prev = items[(curIdx - 1 + items.length) % items.length];
        if (prev) {
          setSelectedValue(prev.dataset.value ?? null);
          prev.scrollIntoView({ block: "nearest" });
        }
      } else if (e.key === "Enter" && items.length > 0) {
        const target =
          items.find((el) => el.dataset.value === selectedValue) ?? items[0];
        if (target && document.activeElement?.tagName === "INPUT") {
          e.preventDefault();
          target.click();
        }
      }

      onKeyDown?.(e);
    };

    const contextValue = React.useMemo<CommandContextValue>(
      () => ({
        search,
        setSearch,
        selectedValue,
        setSelectedValue,
        registerItem,
        unregisterItem,
        matchesSearch,
        filteredCount,
      }),
      [
        search,
        setSearch,
        selectedValue,
        registerItem,
        unregisterItem,
        matchesSearch,
        filteredCount,
      ]
    );

    return (
      <CommandContext.Provider value={contextValue}>
        <div
          ref={containerRef}
          data-node-id="1999:15000"
          onKeyDown={handleKeyDown}
          className={cn(
            "flex w-full flex-col overflow-hidden rounded-radius-xl border border-border bg-popover p-2xs text-popover-foreground shadow-md",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </CommandContext.Provider>
    );
  }
);
Command.displayName = "Command";

// ================= CommandInput =================
export interface CommandInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange"> {
  value?: string;
  onValueChange?: (value: string) => void;
}

export const CommandInput = React.forwardRef<HTMLInputElement, CommandInputProps>(
  (
    {
      className,
      value,
      onValueChange,
      placeholder = "Type a command or search...",
      ...props
    },
    ref
  ) => {
    const ctx = useCommandContext();
    const currentValue = value !== undefined ? value : ctx.search;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const next = e.target.value;
      ctx.setSearch(next);
      onValueChange?.(next);
    };

    return (
      <div data-node-id="1999:15018" className="p-2xs pb-0">
        <div className="flex h-7 items-center gap-1.5 rounded-radius-md border border-border bg-foreground/[0.05] px-2.5 transition-colors focus-within:border-foreground focus-within:bg-background focus-within:ring-[3px] focus-within:ring-ring">
          <span className="flex size-lg shrink-0 items-center justify-center p-3xs text-muted-foreground">
            <SearchIcon size={16} />
          </span>
          <input
            ref={ref}
            type="text"
            role="combobox"
            aria-autocomplete="list"
            value={currentValue}
            onChange={handleChange}
            placeholder={placeholder}
            className={cn(
              "flex h-full w-full bg-transparent text-sm font-normal text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
              className
            )}
            {...props}
          />
          {currentValue && (
            <button
              type="button"
              onClick={() => {
                ctx.setSearch("");
                onValueChange?.("");
              }}
              aria-label="검색어 지우기"
              className="flex size-lg shrink-0 items-center justify-center rounded-radius-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <CloseIcon size={12} />
            </button>
          )}
        </div>
      </div>
    );
  }
);
CommandInput.displayName = "CommandInput";

// ================= CommandList =================
export const CommandList = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    role="listbox"
    className={cn("max-h-[340px] overflow-y-auto overflow-x-hidden", className)}
    {...props}
  />
));
CommandList.displayName = "CommandList";

// ================= CommandEmpty =================
export const CommandEmpty = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children = "검색 결과가 없습니다.", ...props }, ref) => {
  const { filteredCount, search } = useCommandContext();
  if (filteredCount > 0 || !search.trim()) return null;

  return (
    <div
      ref={ref}
      className={cn("py-xl text-center text-sm text-muted-foreground", className)}
      {...props}
    >
      {children}
    </div>
  );
});
CommandEmpty.displayName = "CommandEmpty";

// ================= CommandGroupLabel =================
export type CommandGroupLabelSize = "small" | "regular";

export interface CommandGroupLabelProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma Command Group Label Type (`small`: 32px 12/16 w500 | `regular`: 36px 14/20 w500) */
  size?: CommandGroupLabelSize;
  /** Figma Indented? (`pl-3xl` 40px) */
  indented?: boolean;
}

export const CommandGroupLabel = React.forwardRef<
  HTMLDivElement,
  CommandGroupLabelProps
>(({ className, size = "small", indented = false, ...props }, ref) => (
  <div
    ref={ref}
    data-node-id="1999:15041"
    className={cn(
      "flex select-none items-center font-medium text-muted-foreground",
      size === "regular"
        ? "h-9 gap-sm px-sm text-sm"
        : "h-2xl gap-xs px-xs text-xs",
      indented && "pl-3xl",
      className
    )}
    {...props}
  />
));
CommandGroupLabel.displayName = "CommandGroupLabel";

// ================= CommandGroup =================
export interface CommandGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  heading?: React.ReactNode;
  /** 그룹 라벨 크기 (`small` | `regular`) */
  headingSize?: CommandGroupLabelSize;
  /** 그룹 라벨 들여쓰기 여부 */
  indented?: boolean;
}

export const CommandGroup = React.forwardRef<HTMLDivElement, CommandGroupProps>(
  (
    {
      className,
      heading,
      headingSize = "small",
      indented = false,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        role="group"
        data-node-id="1999:15022"
        className={cn(
          "overflow-hidden p-2xs text-foreground [&:not(:has([data-command-item]))]:hidden",
          className
        )}
        {...props}
      >
        {heading && (
          <CommandGroupLabel size={headingSize} indented={indented}>
            {heading}
          </CommandGroupLabel>
        )}
        <div className="flex flex-col">{children}</div>
      </div>
    );
  }
);
CommandGroup.displayName = "CommandGroup";

// ================= CommandItem =================
export type CommandItemVisualState = "default" | "hover" | "active" | "disabled";

export interface CommandItemProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onSelect"> {
  /** 검색/식별용 고유 값 */
  value: string;
  /** 추가 검색 키워드 */
  keywords?: string;
  /** 좌측 아이콘 (16×16) */
  icon?: React.ReactNode;
  /** 2번째 줄 보조 설명 (Figma Show line 2) */
  description?: React.ReactNode;
  /** 우측 보조 텍스트/단축키 (Figma Show right decoration — 2줄 항목과 함께 사용 시 자동 우측 정렬) */
  shortcut?: React.ReactNode;
  /** 시각 상태 프리뷰 강제 지정 (Figma State: Default / Hover / Active / Disabled) */
  state?: CommandItemVisualState;
  /** 항목 선택 시 콜백 */
  onSelect?: (value: string) => void;
}

export const CommandItem = React.forwardRef<HTMLButtonElement, CommandItemProps>(
  (
    {
      className,
      value,
      keywords,
      icon,
      description,
      shortcut,
      state,
      disabled,
      onSelect,
      onClick,
      onMouseEnter,
      children,
      ...props
    },
    ref
  ) => {
    const ctx = React.useContext(CommandContext);
    const registerItem = ctx?.registerItem;
    const unregisterItem = ctx?.unregisterItem;

    React.useEffect(() => {
      if (!registerItem || !unregisterItem) return;
      registerItem(value, keywords ?? "");
      return () => unregisterItem(value);
    }, [registerItem, unregisterItem, value, keywords]);

    if (ctx && !ctx.matchesSearch(value, keywords)) return null;

    const isDisabled = Boolean(disabled || state === "disabled");
    const isSelected = ctx?.selectedValue === value;

    return (
      <button
        ref={ref}
        type="button"
        role="option"
        aria-selected={isSelected || state === "active"}
        disabled={isDisabled}
        data-command-item=""
        data-value={value}
        data-selected={isSelected ? "true" : undefined}
        data-state={state ?? (isSelected ? "hover" : "default")}
        data-node-id="1999:15083"
        className={cn(
          "relative flex min-h-9 w-full cursor-pointer select-none items-start gap-xs rounded-radius-md p-xs text-left text-sm font-normal text-foreground outline-none transition-colors duration-150",
          "hover:bg-muted focus-visible:bg-muted active:bg-foreground/[0.08] data-[selected=true]:bg-muted",
          state === "hover" && "bg-muted",
          state === "active" && "bg-foreground/[0.08]",
          isDisabled && "pointer-events-none opacity-50",
          className
        )}
        onMouseEnter={(e) => {
          ctx?.setSelectedValue(value);
          onMouseEnter?.(e);
        }}
        onClick={(e) => {
          if (isDisabled) return;
          onSelect?.(value);
          onClick?.(e);
        }}
        {...props}
      >
        {icon && (
          <span className="inline-flex size-4 shrink-0 items-center justify-center pt-3xs text-foreground">
            {icon}
          </span>
        )}
        <span className="flex min-w-0 flex-1 items-start gap-xs">
          {description != null ? (
            <>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-sm font-normal text-foreground">
                  {children}
                </span>
                <span className="truncate text-xs font-normal text-muted-foreground">
                  {description}
                </span>
              </span>
              {shortcut != null && (
                <CommandShortcut>{shortcut}</CommandShortcut>
              )}
            </>
          ) : (
            <span className="flex min-w-0 flex-1 items-center gap-xs">
              {children}
              {shortcut != null && (
                <CommandShortcut>{shortcut}</CommandShortcut>
              )}
            </span>
          )}
        </span>
      </button>
    );
  }
);
CommandItem.displayName = "CommandItem";

// ================= CommandSeparator =================
export const CommandSeparator = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    role="separator"
    className={cn("-mx-2xs h-px bg-border", className)}
    {...props}
  />
));
CommandSeparator.displayName = "CommandSeparator";

// ================= CommandShortcut =================
export const CommandShortcut = React.forwardRef<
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
CommandShortcut.displayName = "CommandShortcut";

// ================= CommandDialog =================
export interface CommandDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

export function CommandDialog({
  open,
  onOpenChange,
  children,
}: CommandDialogProps) {
  React.useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  if (!open) return null;

  return (
    <div
      data-node-id="1999:15136"
      className="fixed inset-0 z-50 flex items-start justify-center bg-backdrop/50 pt-[12vh] animate-in fade-in-0"
      onClick={() => onOpenChange(false)}
    >
      <div
        className="w-full max-w-[480px] px-md animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        <Command className="shadow-overlay">{children}</Command>
      </div>
    </div>
  );
}
