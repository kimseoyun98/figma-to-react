import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { useFloatingPanel } from "../../lib/floating";
import {
  ChevronDownIcon,
  ChevronsUpDownIcon,
  CheckIcon,
  SearchIcon,
  CloseIcon,
} from "./icons";
import { Input } from "./input";
import { ScrollArea } from "./scroll-area";

/**
 * Select & Combobox — P.V UI Kit Select & Combobox 컴포넌트 (Page `1953:9034`, Node `1953:13582`).
 *
 * Figma 스펙:
 * - 4종 사이즈 (1 Line / 2 Lines):
 *   - `xsmall` (`Extra small`): `min-h-[22px]` (`38px` 2-Line), `py-[3px] pl-xs pr-1.5`, `rounded-radius-md` (8px), `text-xs leading-4`
 *   - `small` (`Small`): `min-h-7` (`28px` / `44px` 2-Line), `py-2xs pl-2.5 pr-xs`, `rounded-radius-md` (8px), `text-sm leading-5`
 *   - `medium` (`Default`): `min-h-2xl` (`32px` / `48px` 2-Line), `py-1.5 pl-2.5 pr-xs`, `rounded-radius` (10px), `text-sm leading-5`
 *   - `large` (`Large`): `min-h-9` (`36px` / `52px` 2-Line), `py-xs pl-2.5 pr-xs`, `rounded-radius` (10px), `text-sm leading-5`
 * - `lines`: `"1"` (1 Line) | `"2"` (2 Lines: 상단 12/16 w600 캡션 + 하단 14/20 w400 값) | `"2-alt"` (2 Lines Alt: 상단 14/20 w500 값 + 하단 12/16 w400 캡션)
 * - 우측 장식 (`1953:14073`): `Select` = `ChevronDownIcon`, `Combobox` (`searchable`) = `ChevronsUpDownIcon` (`text-muted-foreground`)
 * - 상태: Default (`border-input`), Placeholder (`text-muted-foreground`), Focus (`ring-2 ring-ring`), Error (`border-destructive`), Error Focus (`border-destructive ring-2 ring-ring-destructive`), Disabled (`opacity-50`)
 * - 드롭다운 패널: P.V UI Kit Menu 규격 (`p-3xs`, `rounded-radius`, `border-border`, `bg-popover`, `shadow-md`)
 */

export interface SelectOption {
  value: string;
  label: React.ReactNode;
  /** 보조 설명 (Figma 2 Lines / 2 Lines Alt) */
  description?: React.ReactNode;
  /** 라벨 앞 아이콘 */
  icon?: React.ReactNode;
  disabled?: boolean;
}

export type SelectVisualState = "default" | "focus" | "error" | "error-focus";

const selectTriggerVariants = cva(
  "group flex w-full cursor-pointer select-none items-center justify-between border bg-background font-normal text-foreground " +
    "transition-[border-color,box-shadow,background-color] duration-150 outline-none " +
    "disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      inputSize: {
        xsmall: "min-h-[22px] gap-1.5 rounded-radius-md py-3xs pl-xs pr-1.5 text-xs leading-4",
        small: "min-h-7 gap-1.5 rounded-radius-md py-[3px] pl-2.5 pr-xs text-sm leading-5",
        medium: "min-h-2xl gap-1.5 rounded-radius py-[5px] pl-2.5 pr-xs text-sm leading-5",
        large: "min-h-9 gap-1.5 rounded-radius py-[7px] pl-2.5 pr-xs text-sm leading-5",
        // 레거시 호환 alias
        sm: "min-h-7 gap-1.5 rounded-radius-md py-[3px] pl-2.5 pr-xs text-sm leading-5",
        md: "min-h-2xl gap-1.5 rounded-radius py-[5px] pl-2.5 pr-xs text-sm leading-5",
        lg: "min-h-9 gap-1.5 rounded-radius py-[7px] pl-2.5 pr-xs text-sm leading-5",
      },
      invalid: {
        true: "border-destructive focus-visible:ring-2 focus-visible:ring-ring-destructive",
        false: "border-input focus-visible:border-foreground/40 focus-visible:ring-2 focus-visible:ring-ring",
      },
    },
    defaultVariants: {
      inputSize: "medium",
      invalid: false,
    },
  }
);

export interface SelectProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "value" | "defaultValue" | "onChange">,
    VariantProps<typeof selectTriggerVariants> {
  options: SelectOption[];
  /** 제어 값 */
  value?: string;
  /** 비제어 초기 값 */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: React.ReactNode;
  disabled?: boolean;
  /** 검색 가능한 콤보박스 모드 활성화 (우측 아이콘 ChevronsUpDown 전환) */
  searchable?: boolean;
  /** 선택 해제(클리어) 가능 여부 */
  clearable?: boolean;
  /** 트리거 라인 레이아웃 (Figma `Lines`: `"1"` | `"2"` | `"2-alt"`) */
  lines?: "1" | "2" | "2-alt";
  /** 2 Lines 모드에서 옵션 description 대신 표시할 고정 보조 캡션 */
  caption?: React.ReactNode;
  /** 트리거 좌측 아이콘/장식 */
  leftIcon?: React.ReactNode;
  /** 패널 클래스 */
  contentClassName?: string;
  /** 정적 미리보기용 상태 강제 지정 */
  visualState?: SelectVisualState;
  name?: string;
}

const Select = React.forwardRef<HTMLButtonElement, SelectProps>(
  (
    {
      options,
      value,
      defaultValue,
      onValueChange,
      placeholder = "Select an item",
      disabled = false,
      inputSize = "medium",
      invalid = false,
      searchable = false,
      clearable = false,
      lines = "1",
      caption,
      leftIcon,
      className,
      contentClassName,
      visualState,
      id,
      name,
      ...props
    },
    ref
  ) => {
    const [open, setOpen] = React.useState(false);
    const [searchQuery, setSearchQuery] = React.useState("");
    const [internal, setInternal] = React.useState<string | undefined>(defaultValue);

    const isControlled = value !== undefined;
    const current = isControlled ? value : internal;
    const selected = options.find((o) => o.value === current);

    const rootRef = React.useRef<HTMLDivElement>(null);
    const triggerRef = React.useRef<HTMLButtonElement>(null);
    const listRef = React.useRef<HTMLDivElement>(null);
    const searchInputRef = React.useRef<HTMLInputElement>(null);
    const generatedId = React.useId();
    const listboxId = `${id ?? generatedId}-listbox`;

    React.useImperativeHandle(ref, () => triggerRef.current as HTMLButtonElement);

    const close = React.useCallback((refocus = false) => {
      setOpen(false);
      setSearchQuery("");
      if (refocus) triggerRef.current?.focus();
    }, []);

    const { floatingStyle, side, scopedDark, renderPortal } = useFloatingPanel({
      open,
      triggerRef,
      contentRef: listRef,
      onClose: (reason) => close(reason === "escape"),
      sideOffset: 4,
      align: "start",
      matchTriggerWidth: true,
    });

    React.useEffect(() => {
      if (!open) return;
      if (searchable && searchInputRef.current) {
        searchInputRef.current.focus();
      } else {
        const items = Array.from(
          listRef.current?.querySelectorAll<HTMLButtonElement>(
            "[data-select-item]:not([disabled])"
          ) ?? []
        );
        if (items.length === 0) return;
        const selectedEl = items.find(
          (el) => el.getAttribute("data-value") === current
        );
        (selectedEl ?? items[0])?.focus();
      }
    }, [open, current, searchable]);

    const choose = (v: string) => {
      if (!isControlled) setInternal(v);
      onValueChange?.(v);
      close(true);
    };

    const handleClear = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (!isControlled) setInternal("");
      onValueChange?.("");
    };

    const filteredOptions = React.useMemo(() => {
      if (!searchable || !searchQuery.trim()) return options;
      const q = searchQuery.toLowerCase();
      return options.filter((opt) => {
        const labelStr = typeof opt.label === "string" ? opt.label : opt.value;
        const descStr = typeof opt.description === "string" ? opt.description : "";
        return labelStr.toLowerCase().includes(q) || descStr.toLowerCase().includes(q);
      });
    }, [options, searchable, searchQuery]);

    const moveFocus = (dir: 1 | -1) => {
      const items = Array.from(
        listRef.current?.querySelectorAll<HTMLButtonElement>(
          "[data-select-item]:not([disabled])"
        ) ?? []
      );
      if (items.length === 0) return;
      const idx = items.findIndex((el) => el === document.activeElement);
      const next = items[(idx + dir + items.length) % items.length];
      next?.focus();
    };

    const isError = Boolean(invalid) || visualState === "error" || visualState === "error-focus";
    const subText = caption ?? selected?.description;
    const isXs = inputSize === "xsmall";

    return (
      <div ref={rootRef} data-slot="select" className="relative w-full">
        <button
          ref={triggerRef}
          type="button"
          id={id}
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listboxId}
          data-slot="select-trigger"
          data-node-id="1953:13582"
          className={cn(
            selectTriggerVariants({ inputSize, invalid: isError }),
            visualState === "focus" && "border-foreground/40 ring-2 ring-ring",
            visualState === "error-focus" && "border-destructive ring-2 ring-ring-destructive",
            className
          )}
          onClick={() => setOpen((o) => !o)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setOpen(true);
            }
          }}
          {...props}
        >
          <div className="flex min-w-0 flex-1 items-center gap-xs truncate">
            {leftIcon ? (
              <span className="shrink-0 text-muted-foreground [&_svg]:size-md">
                {leftIcon}
              </span>
            ) : null}

            {selected?.icon ? (
              <span className="shrink-0 [&_svg]:size-md">{selected.icon}</span>
            ) : null}

            {lines === "2" ? (
              <div className="flex min-w-0 flex-col text-left">
                {subText != null && (
                  <span className="truncate text-xs font-semibold leading-4 text-muted-foreground">
                    {subText}
                  </span>
                )}
                <span
                  className={cn(
                    "truncate font-normal",
                    isXs ? "text-xs leading-4" : "text-sm leading-5",
                    !selected && "text-muted-foreground"
                  )}
                >
                  {selected ? selected.label : placeholder}
                </span>
              </div>
            ) : lines === "2-alt" ? (
              <div className="flex min-w-0 flex-col text-left">
                <span
                  className={cn(
                    "truncate font-medium",
                    isXs ? "text-xs leading-4" : "text-sm leading-5",
                    !selected && "font-normal text-muted-foreground"
                  )}
                >
                  {selected ? selected.label : placeholder}
                </span>
                {subText != null && (
                  <span className="truncate text-xs font-normal leading-4 text-muted-foreground">
                    {subText}
                  </span>
                )}
              </div>
            ) : (
              <span
                className={cn(
                  "truncate",
                  !selected && "text-muted-foreground"
                )}
              >
                {selected ? selected.label : placeholder}
              </span>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-2xs">
            {clearable && selected && !disabled ? (
              <span
                role="button"
                tabIndex={-1}
                onClick={handleClear}
                aria-label="선택 해제"
                className="inline-flex size-md items-center justify-center rounded-radius-full text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <CloseIcon size={12} strokeWidth={2} />
              </span>
            ) : null}

            {searchable ? (
              <ChevronsUpDownIcon
                size={isXs ? 14 : 16}
                className="text-muted-foreground"
              />
            ) : (
              <ChevronDownIcon
                size={isXs ? 14 : 16}
                className={cn(
                  "text-muted-foreground transition-transform duration-150",
                  open && "rotate-180"
                )}
              />
            )}
          </div>
        </button>

        {name != null && (
          <input type="hidden" name={name} value={current ?? ""} />
        )}

        {/* 드롭다운 패널 (document.body 포털 + fixed 포지셔닝, Dialog/ScrollArea 클리핑 방지) */}
        {open &&
          renderPortal(
            <div
              ref={listRef}
              role="listbox"
              id={listboxId}
              tabIndex={-1}
              data-slot="select-content"
              data-side={side}
              style={floatingStyle}
              onClick={(e) => e.stopPropagation()}
              className={cn(
                scopedDark && "dark",
                "fixed z-[60] flex max-h-72 flex-col overflow-hidden rounded-radius border border-border bg-popover p-2xs text-popover-foreground shadow-md",
                contentClassName
              )}
              onKeyDown={(e) => {
                if (e.key === "Escape" || e.key === "Tab") {
                  e.preventDefault();
                  e.stopPropagation();
                  close(true);
                } else if (e.key === "ArrowDown") {
                  e.preventDefault();
                  moveFocus(1);
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  moveFocus(-1);
                }
              }}
            >
              {searchable && (
                <div className="mb-2xs border-b border-border px-xs pb-2xs pt-3xs">
                  <Input
                    ref={searchInputRef}
                    inputSize="sm"
                    leftIcon={<SearchIcon size={14} />}
                    placeholder="검색..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    containerClassName="h-7 border-0 bg-transparent px-0 shadow-none focus-within:ring-0"
                  />
                </div>
              )}

              <ScrollArea
                bordered={false}
                scrollbarVisibility="auto"
                className="min-h-0 max-h-56 flex-auto"
                viewportProps={{ tabIndex: -1 }}
                contentClassName="flex flex-col gap-3xs"
              >
                {filteredOptions.length === 0 ? (
                  <div className="px-sm py-md text-center text-xs text-muted-foreground">
                    검색 결과가 없습니다.
                  </div>
                ) : (
                  filteredOptions.map((opt) => {
                    const isSelected = opt.value === current;
                    const hasDescription = Boolean(opt.description);
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        disabled={opt.disabled}
                        data-select-item=""
                        data-value={opt.value}
                        className={cn(
                          "flex min-h-2xl w-full shrink-0 cursor-pointer items-center justify-between gap-xs rounded-radius-md px-xs text-left text-sm font-normal leading-5 text-foreground outline-none transition-colors",
                          hasDescription ? "py-xs" : "py-1.5",
                          "hover:bg-muted focus-visible:bg-muted",
                          "disabled:pointer-events-none disabled:opacity-50",
                          isSelected && "bg-muted font-medium"
                        )}
                        onClick={() => choose(opt.value)}
                      >
                        <div className="flex min-w-0 items-center gap-xs truncate">
                          {opt.icon ? (
                            <span className="shrink-0 [&_svg]:size-md">{opt.icon}</span>
                          ) : null}
                          <div className="flex min-w-0 flex-col gap-3xs truncate">
                            <span className="truncate">{opt.label}</span>
                            {opt.description && (
                              <span className="truncate text-xs font-normal leading-4 text-muted-foreground">
                                {opt.description}
                              </span>
                            )}
                          </div>
                        </div>

                        {isSelected && (
                          <CheckIcon
                            size={14}
                            strokeWidth={2}
                            className="shrink-0 text-foreground"
                          />
                        )}
                      </button>
                    );
                  })
                )}
              </ScrollArea>
            </div>
          )}
      </div>
    );
  }
);

Select.displayName = "Select";

export { Select, Select as SelectAndCombobox, selectTriggerVariants };
