import * as React from "react";
import { cn } from "../../lib/utils";
import { useFloatingPanel } from "../../lib/floating";
import { Input, type InputProps } from "./input";
import { Calendar, type CalendarProps, type DateRange } from "./calendar";
import { CalendarIcon, ChevronDownIcon } from "./icons";

/**
 * DatePicker — P.V UI Kit Date Picker 컴포넌트 (Page `1999:6574`, Node `1999:6891`)
 *
 * - Trigger (`1999:6891`): `Input` (`h-2xl` 32px, `rounded-radius` 10px, `px-2.5 py-1.5`, `gap-xs` 8px)
 *   - States: `Placeholder` (`1999:6892`) | `Value` (`1999:6894`) | `Focus` (`1999:6896`)
 *   - 좌측 아이콘: `CalendarIcon` (16×16)
 * - Popup (`1999:7345`): `rounded-radius` (10px), `border border-border`, `bg-popover`, `shadow-md`, `1` | `2` | `3`개월 `Calendar` 지원
 *
 * ### 상태 진리표 (Date Picker Trigger Truth Table — `1999:6891`)
 * | State       | Border / Ring                    | Value / Placeholder           |
 * |-------------|----------------------------------|-------------------------------|
 * | Placeholder | `border-input` (#e5e5e5)         | `text-muted-foreground`       |
 * | Value       | `border-input` (#e5e5e5)         | `text-foreground` (Jan 20, 2025) |
 * | Focus       | `border-foreground` + `ring-ring`| 포커스 링 3px                 |
 * | Invalid     | `border-destructive`             | 오류 링                       |
 * | Disabled    | `opacity-50`                     | 상호작용 차단                 |
 */
export interface DatePickerProps
  extends Pick<InputProps, "inputSize" | "invalid">,
    Pick<
      CalendarProps,
      | "mode"
      | "numberOfMonths"
      | "withPresets"
      | "presets"
      | "monthYearControl"
      | "isDateDisabled"
      | "today"
      | "weekdayLabels"
      | "monthLabels"
      | "formatMonthYear"
      | "formatDayLabel"
    > {
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (date: Date) => void;
  rangeValue?: DateRange;
  defaultRangeValue?: DateRange;
  onRangeChange?: (range: DateRange) => void;
  placeholder?: string;
  formatDate?: (date: Date) => string;
  disabled?: boolean;
  defaultOpen?: boolean;
  /** 우측 드롭다운 셰브론 표시 여부 (기본 false — Figma Date Picker 1:1) */
  showChevron?: boolean;
  /** 시각 포커스 상태 프리뷰 (Figma `State=Focus` 1999:6896) */
  focused?: boolean;
  id?: string;
  name?: string;
  className?: string;
  calendarClassName?: string;
}

const SHORT_MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function defaultFormatDate(d: Date): string {
  return `${SHORT_MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

const toISO = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const DatePicker = React.forwardRef<HTMLInputElement, DatePickerProps>(
  (
    {
      mode = "single",
      numberOfMonths = 1,
      value,
      defaultValue = null,
      onValueChange,
      rangeValue,
      defaultRangeValue,
      onRangeChange,
      placeholder = "Pick a date",
      formatDate = defaultFormatDate,
      disabled = false,
      defaultOpen = false,
      showChevron = false,
      focused = false,
      inputSize = "small",
      invalid,
      withPresets = false,
      presets,
      monthYearControl,
      isDateDisabled,
      today,
      weekdayLabels,
      monthLabels,
      formatMonthYear,
      formatDayLabel,
      id,
      name,
      className,
      calendarClassName,
    },
    ref
  ) => {
    const isControlled = value !== undefined;
    const [internal, setInternal] = React.useState<Date | null>(defaultValue);
    const current = isControlled ? (value ?? null) : internal;

    const isRangeControlled = rangeValue !== undefined;
    const [internalRange, setInternalRange] = React.useState<DateRange>(
      defaultRangeValue ?? {}
    );
    const currentRange = isRangeControlled ? (rangeValue ?? {}) : internalRange;

    const [open, setOpen] = React.useState(defaultOpen);
    const rootRef = React.useRef<HTMLDivElement>(null);
    const inputRef = React.useRef<HTMLInputElement>(null);
    const contentRef = React.useRef<HTMLDivElement>(null);
    const dialogId = React.useId();

    React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

    const { floatingStyle, side, scopedDark, renderPortal } = useFloatingPanel({
      open,
      triggerRef: rootRef,
      contentRef,
      onClose: (reason) => {
        setOpen(false);
        if (reason === "escape") inputRef.current?.focus();
      },
      sideOffset: 8,
      align: "start",
      matchTriggerWidth: false,
    });

    const choose = (d: Date) => {
      if (!isControlled) setInternal(d);
      onValueChange?.(d);
      setOpen(false);
      inputRef.current?.focus();
    };

    const chooseRange = (r: DateRange) => {
      if (!isRangeControlled) setInternalRange(r);
      onRangeChange?.(r);
      if (r.from && r.to) {
        setOpen(false);
        inputRef.current?.focus();
      }
    };

    const displayValue =
      mode === "range"
        ? currentRange.from
          ? currentRange.to
            ? `${formatDate(currentRange.from)} - ${formatDate(currentRange.to)}`
            : formatDate(currentRange.from)
          : ""
        : current
        ? formatDate(current)
        : "";

    return (
      <div
        ref={rootRef}
        className="relative inline-block w-full"
        data-node-id="1999:6891"
      >
        <Input
          ref={inputRef}
          id={id}
          readOnly
          disabled={disabled}
          inputSize={inputSize}
          invalid={invalid}
          value={displayValue}
          placeholder={placeholder}
          leftIcon={<CalendarIcon size={16} className="text-foreground" />}
          rightIcon={
            showChevron ? (
              <ChevronDownIcon size={16} className="text-muted-foreground" />
            ) : undefined
          }
          containerClassName={cn(
            "cursor-pointer select-none",
            focused && "border-foreground ring-[3px] ring-ring",
            className
          )}
          className="cursor-pointer"
          role="combobox"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? dialogId : undefined}
          onClick={() => !disabled && setOpen((o) => !o)}
          onKeyDown={(e) => {
            if (disabled) return;
            if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
              e.preventDefault();
              setOpen(true);
            } else if (e.key === "Escape") {
              setOpen(false);
            }
          }}
        />

        {name != null && (
          <input
            type="hidden"
            name={name}
            value={current ? toISO(current) : ""}
          />
        )}

        {open &&
          renderPortal(
            <div
              ref={contentRef}
              id={dialogId}
              role="dialog"
              aria-label="Choose date"
              data-slot="date-picker-content"
              data-side={side}
              style={floatingStyle}
              onClick={(e) => e.stopPropagation()}
              className={cn(
                scopedDark && "dark",
                "fixed z-[60] transition-opacity duration-150 ease-[cubic-bezier(0.2,0,0,1)]"
              )}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  e.stopPropagation();
                  setOpen(false);
                  inputRef.current?.focus();
                }
              }}
            >
              <Calendar
                mode={mode}
                numberOfMonths={numberOfMonths}
                value={current}
                onValueChange={choose}
                rangeValue={currentRange}
                onRangeChange={chooseRange}
                defaultMonth={current ?? currentRange.from ?? undefined}
                withPresets={withPresets}
                presets={presets}
                monthYearControl={monthYearControl}
                isDateDisabled={isDateDisabled}
                today={today}
                weekdayLabels={weekdayLabels}
                monthLabels={monthLabels}
                formatMonthYear={formatMonthYear}
                formatDayLabel={formatDayLabel}
                className={calendarClassName}
              />
            </div>
          )}
      </div>
    );
  }
);
DatePicker.displayName = "DatePicker";

export { DatePicker, defaultFormatDate };
