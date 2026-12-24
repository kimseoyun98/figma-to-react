import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { useFloatingPanel } from "../../lib/floating";
import { Input } from "./input";
import { ScrollArea } from "./scroll-area";
import { Separator } from "./separator";
import {
  CheckIcon,
  ChevronDownIcon,
  ChevronsUpDownIcon,
  CloseIcon,
  SearchIcon,
} from "./icons";

/**
 * ComboBox / MultiComboBox / MultiComboBoxTag — P.V UI Kit Combobox
 *
 * - Figma Pages: `1953:9011` ("Combobox" → "Select & Combobox" 안내) & `1953:9034` ("Select & Combobox")
 * - ComponentSets:
 *   - `Select & Combobox` (`1953:13582`): Size (`Extra small` | `Small` | `Default` | `Large`) × State (`Placeholder` | `Default` | `Focus` | `Error focus` | `Error` | `Disabled`) × Lines (`1 Line` | `2 Lines` | `2 Lines Alt`)
 *   - `.Select & Combobox Right Decoration` (`1953:14073`): `Type=Combobox` (`ChevronsUpDown`, 16×16) | `Type=Select` (`ChevronDown`, 16×16)
 *   - `Multi Combobox` (`1953:14098`): Size (`Extra small` | `Small` | `Default` | `Large`) × State (`Empty` | `Focus` | `Focus Items` | `Items`)
 *   - `Multi Combobox Tag` (`1953:14176`): State (`Default` | `Hover`)
 *
 * ### 상태 진리표 (Trigger Truth Table — `1953:13582`)
 * | Size        | Height | Padding (T R B L) | Gap | Radius              | Font      |
 * |-------------|--------|-------------------|-----|---------------------|-----------|
 * | xs / xsmall | 22px   | 3 6 3 8           | 4px | `rounded-radius-md` | 12/16 w400 |
 * | sm / small  | 28px   | 4 8 4 10          | 6px | `rounded-radius-md` | 14/20 w400 |
 * | default/md  | 32px   | 6 8 6 10          | 6px | `rounded-radius`    | 14/20 w400 |
 * | lg / large  | 36px   | 8 8 8 10          | 6px | `rounded-radius`    | 14/20 w400 |
 *
 * | State       | Background      | Border               | Focus Ring (3px)           | Text / Opacity        |
 * |-------------|-----------------|----------------------|----------------------------|-----------------------|
 * | Placeholder | transparent/card | `border-border`     | -                          | `text-muted-foreground` |
 * | Default     | transparent/card | `border-border`     | -                          | `text-foreground`     |
 * | Focus       | `bg-background` | `border-foreground`  | `ring-ring` (#d4d4d4)      | `text-foreground`     |
 * | Error       | transparent/card | `border-destructive`| -                          | `text-foreground`     |
 * | Error focus | `bg-background` | `border-destructive` | `ring-ring-destructive`    | `text-foreground`     |
 * | Disabled    | transparent/card | `border-border`     | -                          | `opacity-50`          |
 */

export const comboboxTriggerVariants = cva(
  "group flex w-full select-none items-center justify-between border bg-card text-left text-foreground " +
    "transition-[border-color,box-shadow,background-color] duration-150 ease-[cubic-bezier(0.2,0,0,1)] " +
    "outline-none disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      inputSize: {
        xs: "min-h-[22px] py-3xs pl-xs pr-1.5 gap-2xs rounded-radius-md text-xs",
        xsmall: "min-h-[22px] py-3xs pl-xs pr-1.5 gap-2xs rounded-radius-md text-xs",
        sm: "min-h-7 py-[3px] pl-2.5 pr-xs gap-1.5 rounded-radius-md text-sm",
        small: "min-h-7 py-[3px] pl-2.5 pr-xs gap-1.5 rounded-radius-md text-sm",
        default: "min-h-2xl py-[5px] pl-2.5 pr-xs gap-1.5 rounded-radius text-sm",
        md: "min-h-2xl py-[5px] pl-2.5 pr-xs gap-1.5 rounded-radius text-sm",
        medium: "min-h-2xl py-[5px] pl-2.5 pr-xs gap-1.5 rounded-radius text-sm",
        lg: "min-h-9 py-[7px] pl-2.5 pr-xs gap-1.5 rounded-radius text-sm",
        large: "min-h-9 py-[7px] pl-2.5 pr-xs gap-1.5 rounded-radius text-sm",
      },
      invalid: {
        true: "border-destructive focus-visible:bg-background focus-visible:border-destructive focus-visible:ring-[3px] focus-visible:ring-ring-destructive",
        false: "border-border focus-visible:bg-background focus-visible:border-foreground focus-visible:ring-[3px] focus-visible:ring-ring",
      },
      focused: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      {
        focused: true,
        invalid: false,
        className: "bg-background border-foreground ring-[3px] ring-ring",
      },
      {
        focused: true,
        invalid: true,
        className: "bg-background border-destructive ring-[3px] ring-ring-destructive",
      },
    ],
    defaultVariants: {
      inputSize: "default",
      invalid: false,
      focused: false,
    },
  }
);

export const multiComboboxTriggerVariants = cva(
  "group flex w-full select-none items-center justify-between border bg-card text-left text-foreground " +
    "transition-[border-color,box-shadow,background-color] duration-150 ease-[cubic-bezier(0.2,0,0,1)] " +
    "outline-none disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      inputSize: {
        xs: "min-h-[26px] py-3xs pl-xs pr-2xs gap-1.5 rounded-radius-md text-xs",
        xsmall: "min-h-[26px] py-3xs pl-xs pr-2xs gap-1.5 rounded-radius-md text-xs",
        sm: "min-h-7 py-[3px] pl-2.5 pr-1.5 gap-xs rounded-radius-md text-sm",
        small: "min-h-7 py-[3px] pl-2.5 pr-1.5 gap-xs rounded-radius-md text-sm",
        default: "min-h-2xl py-[5px] pl-2.5 pr-1.5 gap-xs rounded-radius text-sm",
        md: "min-h-2xl py-[5px] pl-2.5 pr-1.5 gap-xs rounded-radius text-sm",
        medium: "min-h-2xl py-[5px] pl-2.5 pr-1.5 gap-xs rounded-radius text-sm",
        lg: "min-h-9 py-[7px] pl-2.5 pr-1.5 gap-xs rounded-radius text-sm",
        large: "min-h-9 py-[7px] pl-2.5 pr-1.5 gap-xs rounded-radius text-sm",
      },
      invalid: {
        true: "border-destructive focus-within:bg-background focus-within:border-destructive focus-within:ring-[3px] focus-within:ring-ring-destructive",
        false: "border-border focus-within:bg-background focus-within:border-foreground focus-within:ring-[3px] focus-within:ring-ring",
      },
      focused: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      {
        focused: true,
        invalid: false,
        className: "bg-background border-foreground ring-[3px] ring-ring",
      },
      {
        focused: true,
        invalid: true,
        className: "bg-background border-destructive ring-[3px] ring-ring-destructive",
      },
    ],
    defaultVariants: {
      inputSize: "default",
      invalid: false,
      focused: false,
    },
  }
);

export type ComboBoxLines = "single" | "two-line" | "two-line-alt";
export type ComboBoxIndicator = "combobox" | "select";

export interface ComboBoxOption {
  value: string;
  label: React.ReactNode;
  /** 2 Lines 모드 상단 소제목 또는 2 Lines Alt 모드 하단 보조 설명 */
  description?: React.ReactNode;
  disabled?: boolean;
}

export interface ComboBoxOptionGroup {
  label: React.ReactNode;
  options: ComboBoxOption[];
}

export interface ComboBoxProps
  extends VariantProps<typeof comboboxTriggerVariants> {
  options: (ComboBoxOption | ComboBoxOptionGroup)[];
  /** 제어 값 */
  value?: string;
  /** 비제어 초기 값 */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** 트리거 placeholder */
  placeholder?: React.ReactNode;
  /** 2 Lines(상단) 또는 2 Lines Alt(하단) 보조 텍스트 (옵션에 description이 없을 때 폴백) */
  sublabel?: React.ReactNode;
  /** Figma Lines 변형 (`single` | `two-line` | `two-line-alt`) */
  lines?: ComboBoxLines;
  /** Figma Right Decoration 아이콘 (`combobox`: ChevronsUpDown | `select`: ChevronDown) */
  indicator?: ComboBoxIndicator;
  /** 검색 Input placeholder */
  searchPlaceholder?: string;
  /** 결과 없음 문구 */
  emptyText?: React.ReactNode;
  /** 패널 상단 검색 Input 표시 */
  showInsideInput?: boolean;
  /** 목록 하단 페이드 */
  fadeBottom?: boolean;
  disabled?: boolean;
  /** 트리거 클래스 */
  className?: string;
  /** 패널 클래스 */
  contentClassName?: string;
  id?: string;
  name?: string;
}

function isGroup(
  entry: ComboBoxOption | ComboBoxOptionGroup
): entry is ComboBoxOptionGroup {
  return (entry as ComboBoxOptionGroup).options !== undefined;
}

const ComboBox = React.forwardRef<HTMLButtonElement, ComboBoxProps>(
  (
    {
      options,
      value,
      defaultValue,
      onValueChange,
      placeholder = "Select an item",
      sublabel,
      lines = "single",
      indicator = "combobox",
      searchPlaceholder = "검색…",
      emptyText = "결과가 없습니다.",
      showInsideInput = true,
      fadeBottom = true,
      disabled = false,
      inputSize = "default",
      invalid = false,
      focused = false,
      className,
      contentClassName,
      id,
      name,
    },
    ref
  ) => {
    const isControlled = value !== undefined;
    const [internal, setInternal] = React.useState<string | undefined>(
      defaultValue
    );
    const current = isControlled ? value : internal;

    const [open, setOpen] = React.useState(false);
    const [query, setQuery] = React.useState("");
    const [highlight, setHighlight] = React.useState(0);
    const rootRef = React.useRef<HTMLDivElement>(null);
    const triggerRef = React.useRef<HTMLButtonElement>(null);
    const contentRef = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => triggerRef.current as HTMLButtonElement);
    const searchRef = React.useRef<HTMLInputElement>(null);
    const listboxId = React.useId();

    const flatAll = React.useMemo(
      () => options.flatMap((e) => (isGroup(e) ? e.options : [e])),
      [options]
    );
    const selected = flatAll.find((o) => o.value === current);

    const match = (o: ComboBoxOption) =>
      query.trim() === "" ||
      String(typeof o.label === "string" ? o.label : o.value)
        .toLowerCase()
        .includes(query.trim().toLowerCase());

    const filtered = React.useMemo(() => {
      const groups = options
        .map((e) =>
          isGroup(e)
            ? { label: e.label as React.ReactNode | null, options: e.options.filter(match) }
            : { label: null, options: [e].filter(match) }
        )
        .filter((g) => g.options.length > 0);
      return groups;
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [options, query]);
    const flat = filtered.flatMap((g) => g.options);
    const enabled = flat.filter((o) => !o.disabled);

    const openPanel = () => {
      setQuery("");
      const idx = flat.findIndex((o) => o.value === current && !o.disabled);
      setHighlight(idx >= 0 ? idx : 0);
      setOpen(true);
    };

    const close = React.useCallback((refocus = true) => {
      setOpen(false);
      if (refocus) triggerRef.current?.focus();
    }, []);

    const { floatingStyle, side, scopedDark, renderPortal } = useFloatingPanel({
      open,
      triggerRef,
      contentRef,
      onClose: (reason) => close(reason === "escape"),
      sideOffset: 4,
      align: "start",
      matchTriggerWidth: true,
    });

    React.useEffect(() => {
      if (open && showInsideInput) searchRef.current?.focus();
    }, [open, showInsideInput]);

    const choose = (v: string) => {
      if (!isControlled) setInternal(v);
      onValueChange?.(v);
      close();
    };

    const moveHighlight = (dir: 1 | -1) => {
      if (!enabled.length) return;
      const currentFlatIdx = flat[highlight];
      const enabledIdx = enabled.findIndex((o) => o === currentFlatIdx);
      const next =
        enabled[(Math.max(enabledIdx, 0) + dir + enabled.length) % enabled.length];
      setHighlight(flat.indexOf(next));
    };

    const onNavKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        moveHighlight(1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        moveHighlight(-1);
      } else if (e.key === "Enter") {
        e.preventDefault();
        const opt = flat[highlight];
        if (opt && !opt.disabled) choose(opt.value);
      } else if (e.key === "Escape" || e.key === "Tab") {
        e.preventDefault();
        close();
      }
    };

    const optionId = (idx: number) => `${listboxId}-opt-${idx}`;
    let flatIdx = -1;

    const resolvedSecondary = selected?.description ?? sublabel;
    const isFocused = Boolean(focused || open);
    const RightIcon = indicator === "select" ? ChevronDownIcon : ChevronsUpDownIcon;

    return (
      <div ref={rootRef} className="relative w-full">
        <button
          ref={triggerRef}
          type="button"
          id={id}
          disabled={disabled}
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-invalid={invalid || undefined}
          data-node-id="1953:13582"
          data-state={open ? "open" : "closed"}
          className={cn(
            comboboxTriggerVariants({ inputSize, invalid, focused: isFocused }),
            className
          )}
          onClick={() => (open ? close() : openPanel())}
          onKeyDown={(e) => {
            if (!open) {
              if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openPanel();
              }
              return;
            }
            if (!showInsideInput) onNavKeyDown(e);
          }}
        >
          {lines === "two-line" ? (
            <span className="flex min-w-0 flex-1 flex-col">
              {resolvedSecondary != null && (
                <span className="truncate text-xs font-semibold text-muted-foreground">
                  {resolvedSecondary}
                </span>
              )}
              <span
                className={cn(
                  "truncate font-normal",
                  !selected && "text-muted-foreground"
                )}
              >
                {selected ? selected.label : placeholder}
              </span>
            </span>
          ) : lines === "two-line-alt" ? (
            <span className="flex min-w-0 flex-1 flex-col">
              <span
                className={cn(
                  "truncate",
                  selected ? "font-medium text-foreground" : "font-normal text-muted-foreground"
                )}
              >
                {selected ? selected.label : placeholder}
              </span>
              {resolvedSecondary != null && (
                <span className="truncate text-xs font-normal text-muted-foreground">
                  {resolvedSecondary}
                </span>
              )}
            </span>
          ) : (
            <span
              className={cn(
                "min-w-0 flex-1 truncate font-normal",
                !selected && "text-muted-foreground"
              )}
            >
              {selected ? selected.label : placeholder}
            </span>
          )}

          <RightIcon
            size={16}
            className={cn(
              "shrink-0 text-muted-foreground transition-transform duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
              indicator === "select" && open && "rotate-180"
            )}
          />
        </button>

        {name != null && (
          <input type="hidden" name={name} value={current ?? ""} />
        )}

        {open &&
          renderPortal(
            <div
              ref={contentRef}
              data-slot="combobox-content"
              data-side={side}
              style={floatingStyle}
              onClick={(e) => e.stopPropagation()}
              className={cn(
                scopedDark && "dark",
                "fixed z-[60] flex flex-col overflow-hidden rounded-radius border border-border bg-popover text-popover-foreground shadow-overlay animate-in fade-in-0 zoom-in-95 duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
                contentClassName
              )}
              data-node-id="1953:13582"
            >
              {showInsideInput && (
                <div className="border-b border-border p-xs">
                  <Input
                    ref={searchRef}
                    inputSize="sm"
                    containerClassName="border-border"
                    leftIcon={<SearchIcon size={14} className="text-muted-foreground" />}
                    placeholder={searchPlaceholder}
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setHighlight(0);
                    }}
                    onKeyDown={onNavKeyDown}
                    role="combobox"
                    aria-expanded={open}
                    aria-controls={listboxId}
                    aria-activedescendant={
                      flat[highlight] ? optionId(highlight) : undefined
                    }
                    aria-autocomplete="list"
                  />
                </div>
              )}

              {flat.length === 0 ? (
                <div
                  role="listbox"
                  id={listboxId}
                  className="flex items-center justify-center p-sm text-sm text-muted-foreground"
                >
                  <span>{emptyText}</span>
                </div>
              ) : (
                <div className="relative">
                  <ScrollArea
                    bordered={false}
                    scrollbarVisibility="auto"
                    className="max-h-64"
                    viewportProps={{
                      role: "listbox",
                      id: listboxId,
                      "aria-label": typeof placeholder === "string" ? placeholder : undefined,
                      tabIndex: -1,
                    }}
                    contentClassName="flex flex-col gap-3xs p-2xs"
                  >
                    {filtered.map((group, gi) => (
                      <React.Fragment key={gi}>
                        {group.label != null && (
                          <div
                            role="presentation"
                            className="flex flex-col gap-3xs px-xs"
                          >
                            {gi > 0 && (
                              <Separator
                                decorative={false}
                                spacing="regular"
                              />
                            )}
                            <div className="flex h-xl items-center text-xs font-medium text-muted-foreground">
                              <span className="min-w-0 flex-1 truncate">
                                {group.label}
                              </span>
                            </div>
                          </div>
                        )}
                        {group.options.map((opt) => {
                          flatIdx += 1;
                          const idx = flatIdx;
                          const isSelected = opt.value === current;
                          const isHighlighted = idx === highlight;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              role="option"
                              id={optionId(idx)}
                              aria-selected={isSelected}
                              disabled={opt.disabled}
                              tabIndex={-1}
                              className={cn(
                                "flex min-h-2xl w-full shrink-0 items-center gap-xs rounded-radius-sm px-xs py-1.5 text-left text-sm outline-none transition-colors duration-150",
                                "disabled:pointer-events-none disabled:opacity-50",
                                isHighlighted
                                  ? "bg-accent text-accent-foreground"
                                  : "text-foreground hover:bg-accent/60",
                                isSelected ? "font-medium" : "font-normal"
                              )}
                              onMouseEnter={() => setHighlight(idx)}
                              onClick={() => choose(opt.value)}
                            >
                              <span className="min-w-0 flex-1 truncate">
                                {opt.label}
                              </span>
                              <span className="flex size-4 shrink-0 items-center justify-center">
                                {isSelected ? (
                                  <CheckIcon size={14} className="text-foreground" />
                                ) : null}
                              </span>
                            </button>
                          );
                        })}
                      </React.Fragment>
                    ))}
                  </ScrollArea>
                  {fadeBottom && (
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-x-px bottom-0 h-4 rounded-b-radius bg-gradient-to-t from-popover to-transparent"
                    />
                  )}
                </div>
              )}
            </div>
          )}
      </div>
    );
  }
);
ComboBox.displayName = "ComboBox";

/**
 * MultiComboBoxTag — Figma Multi Combobox Tag (`1953:14176`)
 *
 * - Size: height `20px` (`h-lg`), padding `py-3xs pl-xs pr-3xs`, radius `rounded-radius-sm` (`6px`)
 * - Fill: `bg-muted` (`#f5f5f5`), Text: `text-xs font-medium text-foreground` (`12/16 w500`)
 * - Remove button: `20×20` (`size-lg`), `CloseIcon` 12×12 (`text-muted-foreground`, hover `text-foreground rounded-radius-sm`)
 */
export interface MultiComboBoxTagProps
  extends React.HTMLAttributes<HTMLSpanElement> {
  label: React.ReactNode;
  onRemove?: () => void;
  disabled?: boolean;
  /** Hover 시각 상태 강제 프리뷰 */
  hovered?: boolean;
}

const MultiComboBoxTag = React.forwardRef<HTMLSpanElement, MultiComboBoxTagProps>(
  ({ label, onRemove, disabled = false, hovered = false, className, ...props }, ref) => (
    <span
      ref={ref}
      data-node-id="1953:14176"
      className={cn(
        "inline-flex h-lg max-w-full shrink-0 items-center rounded-radius-sm bg-muted py-3xs pl-xs pr-3xs text-xs font-medium text-foreground",
        className
      )}
      {...props}
    >
      <span className="truncate">{label}</span>
      <button
        type="button"
        disabled={disabled}
        aria-label={typeof label === "string" ? `${label} 제거` : "항목 제거"}
        onClick={(e) => {
          e.stopPropagation();
          onRemove?.();
        }}
        className={cn(
          "flex size-lg shrink-0 items-center justify-center rounded-radius-full p-2xs text-muted-foreground transition-colors",
          "hover:rounded-radius-sm hover:text-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring",
          "disabled:pointer-events-none disabled:opacity-50",
          hovered && "rounded-radius-sm text-foreground"
        )}
      >
        <CloseIcon size={12} />
      </button>
    </span>
  )
);
MultiComboBoxTag.displayName = "MultiComboBoxTag";

/**
 * MultiComboBox — Figma Multi Combobox (`1953:14098`)
 *
 * 다중 선택 콤보박스. 선택된 항목을 `MultiComboBoxTag` 칩으로 표시하고 검색/선택/제거를 지원한다.
 */
export interface MultiComboBoxProps
  extends VariantProps<typeof multiComboboxTriggerVariants> {
  options: (ComboBoxOption | ComboBoxOptionGroup)[];
  /** 제어 모드 선택값 배열 */
  value?: string[];
  /** 비제어 모드 초기 선택값 배열 */
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  placeholder?: React.ReactNode;
  searchPlaceholder?: string;
  emptyText?: React.ReactNode;
  showInsideInput?: boolean;
  disabled?: boolean;
  className?: string;
  contentClassName?: string;
  id?: string;
  name?: string;
}

const MultiComboBox = React.forwardRef<HTMLDivElement, MultiComboBoxProps>(
  (
    {
      options,
      value,
      defaultValue,
      onValueChange,
      placeholder = "",
      searchPlaceholder = "검색…",
      emptyText = "결과가 없습니다.",
      showInsideInput = true,
      disabled = false,
      inputSize = "default",
      invalid = false,
      focused = false,
      className,
      contentClassName,
      id,
      name,
    },
    ref
  ) => {
    const isControlled = value !== undefined;
    const [internal, setInternal] = React.useState<string[]>(defaultValue ?? []);
    const current = isControlled ? value : internal;

    const [open, setOpen] = React.useState(false);
    const [query, setQuery] = React.useState("");
    const [highlight, setHighlight] = React.useState(0);
    const rootRef = React.useRef<HTMLDivElement>(null);
    const triggerRef = React.useRef<HTMLDivElement>(null);
    const contentRef = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => rootRef.current as HTMLDivElement);
    const searchRef = React.useRef<HTMLInputElement>(null);
    const listboxId = React.useId();

    const flatAll = React.useMemo(
      () => options.flatMap((e) => (isGroup(e) ? e.options : [e])),
      [options]
    );
    const selectedOptions = current
      .map((v) => flatAll.find((o) => o.value === v))
      .filter((o): o is ComboBoxOption => Boolean(o));

    const match = (o: ComboBoxOption) =>
      query.trim() === "" ||
      String(typeof o.label === "string" ? o.label : o.value)
        .toLowerCase()
        .includes(query.trim().toLowerCase());

    const filtered = React.useMemo(() => {
      return options
        .map((e) =>
          isGroup(e)
            ? { label: e.label as React.ReactNode | null, options: e.options.filter(match) }
            : { label: null, options: [e].filter(match) }
        )
        .filter((g) => g.options.length > 0);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [options, query]);

    const flat = filtered.flatMap((g) => g.options);

    const { floatingStyle, side, scopedDark, renderPortal } = useFloatingPanel({
      open,
      triggerRef,
      contentRef,
      onClose: (reason) => {
        setOpen(false);
        if (reason === "escape") triggerRef.current?.focus();
      },
      sideOffset: 4,
      align: "start",
      matchTriggerWidth: true,
    });

    React.useEffect(() => {
      if (open && showInsideInput) searchRef.current?.focus();
    }, [open, showInsideInput]);

    const toggleValue = (v: string) => {
      const next = current.includes(v)
        ? current.filter((item) => item !== v)
        : [...current, v];
      if (!isControlled) setInternal(next);
      onValueChange?.(next);
    };

    const isFocused = Boolean(focused || open);
    let flatIdx = -1;

    return (
      <div ref={rootRef} className="relative w-full">
        <div
          ref={triggerRef}
          id={id}
          role="combobox"
          tabIndex={disabled ? -1 : 0}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-disabled={disabled || undefined}
          aria-invalid={invalid || undefined}
          data-node-id="1953:14098"
          data-state={open ? "open" : "closed"}
          onClick={() => {
            if (disabled) return;
            setQuery("");
            setOpen((v) => !v);
          }}
          onKeyDown={(e) => {
            if (disabled) return;
            if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
              e.preventDefault();
              setOpen(true);
            } else if (e.key === "Escape") {
              setOpen(false);
            }
          }}
          className={cn(
            multiComboboxTriggerVariants({ inputSize, invalid, focused: isFocused }),
            disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
            className
          )}
        >
          <div className="flex min-h-lg min-w-0 flex-1 flex-wrap items-center gap-xs">
            {selectedOptions.length > 0 ? (
              selectedOptions.map((opt) => (
                <MultiComboBoxTag
                  key={opt.value}
                  label={opt.label}
                  disabled={disabled}
                  onRemove={() => toggleValue(opt.value)}
                />
              ))
            ) : placeholder ? (
              <span className="truncate text-muted-foreground">{placeholder}</span>
            ) : null}
          </div>
          <ChevronDownIcon
            size={16}
            className={cn(
              "shrink-0 text-muted-foreground transition-transform duration-150",
              open && "rotate-180"
            )}
          />
        </div>

        {name != null &&
          current.map((val) => (
            <input key={val} type="hidden" name={name} value={val} />
          ))}

        {open &&
          renderPortal(
            <div
              ref={contentRef}
              data-slot="multi-combobox-content"
              data-side={side}
              style={floatingStyle}
              onClick={(e) => e.stopPropagation()}
              className={cn(
                scopedDark && "dark",
                "fixed z-[60] flex flex-col overflow-hidden rounded-radius border border-border bg-popover text-popover-foreground shadow-overlay animate-in fade-in-0 zoom-in-95 duration-150",
                contentClassName
              )}
              data-node-id="1953:14098"
            >
              {showInsideInput && (
                <div className="border-b border-border p-xs">
                  <Input
                    ref={searchRef}
                    inputSize="sm"
                    containerClassName="border-border"
                    leftIcon={<SearchIcon size={14} className="text-muted-foreground" />}
                    placeholder={searchPlaceholder}
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setHighlight(0);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowDown" && flat.length > 0) {
                        e.preventDefault();
                        setHighlight((h) => (h + 1) % flat.length);
                      } else if (e.key === "ArrowUp" && flat.length > 0) {
                        e.preventDefault();
                        setHighlight((h) => (h - 1 + flat.length) % flat.length);
                      } else if (e.key === "Enter") {
                        e.preventDefault();
                        const opt = flat[highlight];
                        if (opt && !opt.disabled) toggleValue(opt.value);
                      } else if (e.key === "Tab") {
                        e.preventDefault();
                        setOpen(false);
                        triggerRef.current?.focus();
                      }
                    }}
                  />
                </div>
              )}

              {flat.length === 0 ? (
                <div
                  role="listbox"
                  id={listboxId}
                  aria-multiselectable="true"
                  className="flex items-center justify-center p-sm text-sm text-muted-foreground"
                >
                  <span>{emptyText}</span>
                </div>
              ) : (
                <ScrollArea
                  bordered={false}
                  scrollbarVisibility="auto"
                  className="max-h-64"
                  viewportProps={{
                    role: "listbox",
                    id: listboxId,
                    "aria-multiselectable": true,
                    tabIndex: -1,
                  }}
                  contentClassName="flex flex-col gap-3xs p-2xs"
                >
                  {filtered.map((group, gi) => (
                    <React.Fragment key={gi}>
                      {group.label != null && (
                        <div role="presentation" className="flex flex-col gap-3xs px-xs">
                          {gi > 0 && (
                            <Separator
                              decorative={false}
                              spacing="regular"
                            />
                          )}
                          <div className="flex h-xl items-center text-xs font-medium text-muted-foreground">
                            <span className="min-w-0 flex-1 truncate">{group.label}</span>
                          </div>
                        </div>
                      )}
                      {group.options.map((opt) => {
                        flatIdx += 1;
                        const idx = flatIdx;
                        const isSelected = current.includes(opt.value);
                        const isHighlighted = idx === highlight;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            disabled={opt.disabled}
                            tabIndex={-1}
                            className={cn(
                              "flex min-h-2xl w-full shrink-0 items-center gap-xs rounded-radius-sm px-xs py-1.5 text-left text-sm outline-none transition-colors duration-150",
                              "disabled:pointer-events-none disabled:opacity-50",
                              isHighlighted
                                ? "bg-accent text-accent-foreground"
                                : "text-foreground hover:bg-accent/60",
                              isSelected ? "font-medium" : "font-normal"
                            )}
                            onMouseEnter={() => setHighlight(idx)}
                            onClick={() => toggleValue(opt.value)}
                          >
                            <span className="min-w-0 flex-1 truncate">{opt.label}</span>
                            <span className="flex size-4 shrink-0 items-center justify-center">
                              {isSelected ? (
                                <CheckIcon size={14} className="text-foreground" />
                              ) : null}
                            </span>
                          </button>
                        );
                      })}
                    </React.Fragment>
                  ))}
                </ScrollArea>
              )}
            </div>
          )}
      </div>
    );
  }
);
MultiComboBox.displayName = "MultiComboBox";

export type ComboboxProps = ComboBoxProps;
export type MultiComboboxProps = MultiComboBoxProps;
export type MultiComboboxTagProps = MultiComboBoxTagProps;
export {
  ComboBox,
  ComboBox as Combobox,
  MultiComboBox,
  MultiComboBox as MultiCombobox,
  MultiComboBoxTag,
  MultiComboBoxTag as MultiComboboxTag,
};
