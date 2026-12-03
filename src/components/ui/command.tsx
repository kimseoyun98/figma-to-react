import * as React from "react";
import { cn } from "../../lib/utils";
import { CloseIcon, SearchIcon } from "./icons";

/**
 * Command — P.V UI Kit Command 컴포넌트 (Page 1999:14964, Node 1999:15000)
 *
 * 구성:
 * - Command: 루트 팔레트 컨테이너 (rounded-radius-xl, border, bg-popover, p-1, shadow-md)
 *   - 실시간 검색어 필터링 및 키보드 화살표(↑/↓)/Enter 네비게이션 내장
 * - CommandInput: 상단 검색 입력창 (SearchIcon, clear 버튼, rounded-lg)
 * - CommandList: 스크롤 가능한 결과 목록 영역
 * - CommandEmpty: 검색 결과 없음 안내
 * - CommandGroup: 그룹 헤더 및 항목 래퍼 (필터링 후 자식 항목 없으면 자동 숨김 가능)
 * - CommandItem: 실행 가능한 명령 항목 (아이콘, 라벨, 단축키, SEED 150ms 모션)
 * - CommandSeparator: 그룹 구분선
 * - CommandShortcut: 우측 정렬 키보드 단축키
 * - CommandDialog: ⌘K / Ctrl+K 모달형 커맨드 팔레트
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

    return (
      <CommandContext.Provider
        value={{
          search,
          setSearch,
          selectedValue,
          setSelectedValue,
          registerItem,
          unregisterItem,
          matchesSearch,
          filteredCount,
        }}
      >
        <div
          ref={containerRef}
          data-node-id="1999:15000"
          onKeyDown={handleKeyDown}
          className={cn(
            "flex w-full flex-col overflow-hidden rounded-radius-xl border border-border bg-popover p-1 text-popover-foreground shadow-md",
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
  ({ className, value, onValueChange, placeholder = "명령어 또는 메뉴 검색...", ...props }, ref) => {
    const ctx = useCommandContext();
    const currentValue = value !== undefined ? value : ctx.search;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const next = e.target.value;
      ctx.setSearch(next);
      onValueChange?.(next);
    };

    return (
      <div
        data-node-id="1999:15018"
        className="p-1 pb-0"
      >
        <div className="flex h-8 items-center gap-2 rounded-lg border border-input bg-background px-2.5 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
          <SearchIcon className="size-3.5 shrink-0 text-muted-foreground" />
          <input
            ref={ref}
            type="text"
            role="combobox"
            aria-autocomplete="list"
            value={currentValue}
            onChange={handleChange}
            placeholder={placeholder}
            className={cn(
              "flex h-full w-full bg-transparent text-xs text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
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
              className="rounded p-0.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <CloseIcon className="size-3" />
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
    className={cn(
      "max-h-[300px] overflow-y-auto overflow-x-hidden py-1",
      className
    )}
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
      className={cn(
        "py-8 text-center text-xs text-muted-foreground",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});
CommandEmpty.displayName = "CommandEmpty";

// ================= CommandGroup =================
export interface CommandGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  heading?: React.ReactNode;
}

export const CommandGroup = React.forwardRef<HTMLDivElement, CommandGroupProps>(
  ({ className, heading, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        role="group"
        data-node-id="1999:15022"
        className={cn("overflow-hidden p-1 text-foreground", className)}
        {...props}
      >
        {heading && (
          <div
            data-node-id="1999:15041"
            className="flex h-7 items-center px-2 text-xs font-medium text-muted-foreground select-none"
          >
            {heading}
          </div>
        )}
        <div className="flex flex-col gap-0.5">{children}</div>
      </div>
    );
  }
);
CommandGroup.displayName = "CommandGroup";

// ================= CommandItem =================
export interface CommandItemProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onSelect"> {
  /** 검색/식별용 고유 값 */
  value: string;
  /** 추가 검색 키워드 */
  keywords?: string;
  /** 좌측 아이콘 */
  icon?: React.ReactNode;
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
      disabled,
      onSelect,
      onClick,
      onMouseEnter,
      children,
      ...props
    },
    ref
  ) => {
    const ctx = useCommandContext();

    React.useEffect(() => {
      ctx.registerItem(value, keywords ?? "");
      return () => ctx.unregisterItem(value);
    }, [ctx, value, keywords]);

    if (!ctx.matchesSearch(value, keywords)) return null;

    const isSelected = ctx.selectedValue === value;

    return (
      <button
        ref={ref}
        type="button"
        role="option"
        aria-selected={isSelected}
        disabled={disabled}
        data-command-item=""
        data-value={value}
        data-selected={isSelected ? "true" : undefined}
        data-node-id="1999:15083"
        className={cn(
          "relative flex w-full cursor-pointer select-none items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm font-normal text-foreground outline-none transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)] active:scale-[0.98]",
          "hover:bg-secondary focus-visible:bg-secondary data-[selected=true]:bg-secondary",
          disabled && "pointer-events-none opacity-50",
          className
        )}
        onMouseEnter={(e) => {
          ctx.setSelectedValue(value);
          onMouseEnter?.(e);
        }}
        onClick={(e) => {
          if (disabled) return;
          onSelect?.(value);
          onClick?.(e);
        }}
        {...props}
      >
        {icon && (
          <span className="inline-flex size-4 shrink-0 items-center justify-center text-muted-foreground">
            {icon}
          </span>
        )}
        <span className="flex min-w-0 flex-1 items-center gap-2">{children}</span>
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
    className={cn("-mx-1 my-1 h-px bg-border", className)}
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
      "ml-auto shrink-0 font-mono text-[11px] tracking-widest text-muted-foreground",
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
      className="fixed inset-0 z-50 flex items-start justify-center bg-backdrop/40 pt-[12vh] backdrop-blur-[1px] animate-in fade-in-0"
      onClick={() => onOpenChange(false)}
    >
      <div
        className="w-full max-w-lg px-4 animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        <Command className="shadow-overlay">{children}</Command>
      </div>
    </div>
  );
}
