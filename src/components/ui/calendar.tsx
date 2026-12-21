import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { Button, IconButton } from "./button";
import { Separator } from "./separator";
import { NativeSelect, NativeSelectOption } from "./native-select";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";

/**
 * Calendar — P.V UI Kit Calendar 컴포넌트 (Page `1999:6574`, Node `1999:6911`)
 *
 * - ComponentSets:
 *   - `Calendar` (`1999:6911`): `Months` (`1` | `2` | `3`)
 *     - Container: `rounded-radius` (10px), `border border-border`, `bg-popover`, `p-md` (16px), `shadow-md`
 *   - `.Calendar / Header` (`1999:7298`): `h-7` (28px), `ArrowLeftIcon` / `ArrowRightIcon` 28×28 `rounded-radius-md` outline 버튼, 제목 `text-sm font-medium text-foreground` (14/20 w500)
 *     - `monthYearControl`: `"string"` (월 텍스트) | `"inputs"` (월+년 셀렉트) | `"month"` (월 셀렉트) | `"year"` (년 셀렉트)
 *   - `.Calendar / Weekday Name` (`1999:7336`): `size-7` (28×28), `text-xs font-normal text-muted-foreground` (12/16 w400)
 *   - `.Calendar / Day` (`1999:7242`): `size-7` (28×28), `text-sm font-normal` (14/20 w400)
 *
 * ### 상태 진리표 (`.Calendar / Day` `1999:7242` — Position × State)
 * | State    | Background              | Radius (Single / Left / Middle / Right)        | Text / Opacity            |
 * |----------|-------------------------|------------------------------------------------|---------------------------|
 * | Default  | transparent (`bg-card`) | `rounded-radius-sm` (6px)                      | `text-foreground` / 1     |
 * | Selected | `bg-muted` (#f5f5f5)    | `6px` / `[6,0,0,6]` / `0` / `[0,6,6,0]`        | `text-foreground` / 1     |
 * | Active   | `bg-foreground/[0.08]`  | `6px` / `6px` / `0` / `[0,6,6,0]`              | `text-foreground` / 1     |
 * | Picked   | `bg-primary`            | `6px` / `[6,0,0,6]` / `0` / `[0,6,6,0]`        | `text-primary-foreground` |
 * | Disabled | transparent             | `rounded-radius-sm` (6px)                      | `text-foreground` / 0.5   |
 */
export interface DateRange {
  from?: Date;
  to?: Date;
}

export interface CalendarPreset {
  label: React.ReactNode;
  /** 오늘 기준 상대 일수 (Today=0, Tomorrow=1 …) */
  days: number;
}

export const DEFAULT_CALENDAR_PRESETS: CalendarPreset[] = [
  { label: "Today", days: 0 },
  { label: "Tomorrow", days: 1 },
  { label: "In 3 days", days: 3 },
  { label: "In a week", days: 7 },
];

const WEEKDAY_LABELS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const MONTH_NAMES_SHORT = MONTH_NAMES.map((m) => m.slice(0, 3));

/* ---------- 날짜 유틸 ---------- */
const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const isSameDay = (a: Date | null | undefined, b: Date | null | undefined) =>
  !!a &&
  !!b &&
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();
const addDays = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const addMonths = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth() + n, 1);
const isSameMonth = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
const toKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/* ---------- .Calendar / Day 셀 (1999:7242) ---------- */
export type CalendarDayPosition = "single" | "left" | "middle" | "right";
export type CalendarDayState = "default" | "selected" | "active" | "disabled";

const calendarDateVariants = cva(
  "relative flex size-7 shrink-0 select-none items-center justify-center text-sm font-normal outline-none transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
  {
    variants: {
      cell: {
        default: "rounded-radius-sm text-foreground",
        muted: "rounded-radius-sm text-xs font-normal text-muted-foreground",
        hover: "rounded-radius-sm bg-muted text-foreground",
        active: "rounded-radius-sm bg-foreground/[0.08] text-foreground",
        selected: "rounded-radius-sm bg-primary font-medium text-primary-foreground",
        range: "rounded-none bg-muted text-foreground",
        rangeLeft: "rounded-l-radius-sm rounded-r-none bg-primary font-medium text-primary-foreground",
        rangeRight: "rounded-r-radius-sm rounded-l-none bg-primary font-medium text-primary-foreground",
        nextMonth: "rounded-radius-sm text-muted-foreground opacity-50",
        disabled: "rounded-radius-sm text-foreground opacity-50",
      },
    },
    defaultVariants: { cell: "default" },
  }
);

export interface CalendarDateCellProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof calendarDateVariants> {
  /** Figma `.Calendar / Day` Position prop (단독 프리뷰/매트릭스용) */
  position?: CalendarDayPosition;
  /** Figma `.Calendar / Day` State prop (단독 프리뷰/매트릭스용) */
  dayState?: CalendarDayState;
  isToday?: boolean;
  selectable?: boolean;
}

const POSITION_RADIUS: Record<CalendarDayPosition, string> = {
  single: "rounded-radius-sm",
  left: "rounded-l-radius-sm rounded-r-none",
  middle: "rounded-none",
  right: "rounded-r-radius-sm rounded-l-none",
};

const CalendarDateCell = React.forwardRef<HTMLButtonElement, CalendarDateCellProps>(
  (
    {
      className,
      cell,
      position,
      dayState,
      isToday = false,
      selectable = true,
      tabIndex,
      children,
      ...props
    },
    ref
  ) => {
    const isFigmaMatrix = dayState !== undefined || position !== undefined;
    const effectiveSelectable = selectable && dayState !== "disabled";
    const interactive =
      effectiveSelectable &&
      !isFigmaMatrix &&
      (cell === "default" || cell === "nextMonth" || cell == null);

    let matrixClass = "";
    if (isFigmaMatrix) {
      const pos = position ?? "single";
      const st = dayState ?? "default";
      if (st === "default") {
        matrixClass = "rounded-radius-sm bg-card text-foreground";
      } else if (st === "selected") {
        matrixClass = cn("bg-muted text-foreground", POSITION_RADIUS[pos]);
      } else if (st === "active") {
        matrixClass = cn(
          "bg-foreground/[0.08] text-foreground",
          pos === "left" ? "rounded-radius-sm" : POSITION_RADIUS[pos]
        );
      } else if (st === "disabled") {
        matrixClass = "rounded-radius-sm bg-card text-foreground opacity-50";
      }
    }

    return (
      <button
        ref={ref}
        type="button"
        data-node-id="1999:7242"
        tabIndex={effectiveSelectable ? tabIndex : -1}
        disabled={!effectiveSelectable}
        className={cn(
          isFigmaMatrix
            ? "relative flex size-7 shrink-0 select-none items-center justify-center text-sm font-normal outline-none transition-colors duration-150"
            : calendarDateVariants({ cell }),
          matrixClass,
          interactive &&
            "hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring active:bg-foreground/[0.08]",
          !effectiveSelectable && "cursor-default",
          className
        )}
        {...props}
      >
        {children}
        {isToday && (
          <span
            aria-hidden="true"
            className="absolute bottom-[3px] left-1/2 size-1 -translate-x-1/2 rounded-radius-full bg-current"
          />
        )}
      </button>
    );
  }
);
CalendarDateCell.displayName = "CalendarDateCell";

export type CalendarMonthYearControl = "string" | "inputs" | "month" | "year";

export interface CalendarProps {
  mode?: "single" | "range";
  /** Figma `Months` variant (`1` | `2` | `3`, 기본 `1`) */
  numberOfMonths?: 1 | 2 | 3;
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (date: Date) => void;
  rangeValue?: DateRange;
  defaultRangeValue?: DateRange;
  onRangeChange?: (range: DateRange) => void;
  month?: Date;
  defaultMonth?: Date;
  onMonthChange?: (month: Date) => void;
  /** 좌측 프리셋 바 표시 여부 (기본 false — Figma 기본 캘린더 1:1) */
  withPresets?: boolean;
  presets?: CalendarPreset[];
  /** Figma `.Calendar / Header` 유형 */
  monthYearControl?: CalendarMonthYearControl;
  isDateDisabled?: (date: Date) => boolean;
  today?: Date;
  weekdayLabels?: string[];
  /** 월 이름 라벨 12개 (미지정 시 영어 기본값: 헤더 January–December, 셀렉트 Jan–Dec) */
  monthLabels?: string[];
  /** 헤더·월 패널 라벨 포맷터 (기본 `"December 2026"`) */
  formatMonthYear?: (date: Date) => string;
  /** 날짜 셀 `aria-label` 포맷터 (기본 `"December 21, 2026"`) */
  formatDayLabel?: (date: Date) => string;
  /** 외곽 카드 프레임 표시 여부 (기본 true) */
  bordered?: boolean;
  className?: string;
}

const Calendar = React.forwardRef<HTMLDivElement, CalendarProps>(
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
      month,
      defaultMonth,
      onMonthChange,
      withPresets = false,
      presets = DEFAULT_CALENDAR_PRESETS,
      monthYearControl = "string",
      isDateDisabled,
      today: todayProp,
      weekdayLabels = WEEKDAY_LABELS,
      monthLabels,
      formatMonthYear,
      formatDayLabel,
      bordered = true,
      className,
    },
    ref
  ) => {
    const resolveMonthName = (monthIndex: number) =>
      monthLabels?.[monthIndex] ?? MONTH_NAMES[monthIndex];
    const resolveShortMonthName = (monthIndex: number) =>
      monthLabels?.[monthIndex] ?? MONTH_NAMES_SHORT[monthIndex];
    const resolveMonthYear = (d: Date) =>
      formatMonthYear
        ? formatMonthYear(d)
        : `${resolveMonthName(d.getMonth())} ${d.getFullYear()}`;
    const resolveDayLabel = (d: Date) =>
      formatDayLabel
        ? formatDayLabel(d)
        : `${resolveMonthName(d.getMonth())} ${d.getDate()}, ${d.getFullYear()}`;
    const today = React.useMemo(
      () => startOfDay(todayProp ?? new Date()),
      [todayProp]
    );

    const isValueControlled = value !== undefined;
    const [internalValue, setInternalValue] = React.useState<Date | null>(defaultValue);
    const selected = isValueControlled ? (value ?? null) : internalValue;

    const isRangeControlled = rangeValue !== undefined;
    const [internalRange, setInternalRange] = React.useState<DateRange>(
      defaultRangeValue ?? {}
    );
    const range = isRangeControlled ? (rangeValue ?? {}) : internalRange;

    const isMonthControlled = month !== undefined;
    const [internalMonth, setInternalMonth] = React.useState<Date>(() =>
      addMonths(defaultMonth ?? selected ?? range.from ?? today, 0)
    );
    const viewMonth = isMonthControlled ? addMonths(month as Date, 0) : internalMonth;
    const setViewMonth = (m: Date) => {
      if (!isMonthControlled) setInternalMonth(m);
      onMonthChange?.(m);
    };

    const [focusedDate, setFocusedDate] = React.useState<Date>(
      () => selected ?? range.from ?? today
    );
    const focusPendingRef = React.useRef(false);
    const gridRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
      if (!focusPendingRef.current) return;
      focusPendingRef.current = false;
      gridRef.current
        ?.querySelector<HTMLButtonElement>(`[data-date="${toKey(focusedDate)}"]`)
        ?.focus();
    }, [focusedDate, viewMonth]);

    const selectDate = (d: Date) => {
      if (isDateDisabled?.(d)) return;
      setFocusedDate(d);
      if (mode === "range") {
        let next: DateRange;
        if (!range.from || (range.from && range.to)) next = { from: d };
        else if (d < range.from) next = { from: d, to: range.from };
        else next = { from: range.from, to: d };
        if (!isRangeControlled) setInternalRange(next);
        onRangeChange?.(next);
      } else {
        if (!isValueControlled) setInternalValue(d);
        onValueChange?.(d);
      }
    };

    const moveFocus = (next: Date) => {
      if (
        next < new Date(viewMonth.getFullYear(), viewMonth.getMonth(), 1) ||
        next >= new Date(viewMonth.getFullYear(), viewMonth.getMonth() + numberOfMonths, 1)
      ) {
        setViewMonth(addMonths(next, 0));
      }
      focusPendingRef.current = true;
      setFocusedDate(next);
    };

    const onGridKeyDown = (e: React.KeyboardEvent) => {
      const map: Record<string, () => Date> = {
        ArrowLeft: () => addDays(focusedDate, -1),
        ArrowRight: () => addDays(focusedDate, 1),
        ArrowUp: () => addDays(focusedDate, -7),
        ArrowDown: () => addDays(focusedDate, 7),
        Home: () => addDays(focusedDate, -focusedDate.getDay()),
        End: () => addDays(focusedDate, 6 - focusedDate.getDay()),
        PageUp: () => {
          const last = new Date(focusedDate.getFullYear(), focusedDate.getMonth(), 0).getDate();
          return new Date(
            focusedDate.getFullYear(),
            focusedDate.getMonth() - 1,
            Math.min(focusedDate.getDate(), last)
          );
        },
        PageDown: () => {
          const last = new Date(focusedDate.getFullYear(), focusedDate.getMonth() + 2, 0).getDate();
          return new Date(
            focusedDate.getFullYear(),
            focusedDate.getMonth() + 1,
            Math.min(focusedDate.getDate(), last)
          );
        },
      };
      const fn = map[e.key];
      if (!fn) return;
      e.preventDefault();
      moveFocus(fn());
    };

    const months = React.useMemo(
      () => Array.from({ length: numberOfMonths }, (_, i) => addMonths(viewMonth, i)),
      [viewMonth, numberOfMonths]
    );

    const yearOptions = React.useMemo(() => {
      const y = viewMonth.getFullYear();
      const years: number[] = [];
      for (let i = y - 10; i <= y + 10; i++) years.push(i);
      return years;
    }, [viewMonth]);

    const buildWeeks = (m: Date) => {
      const monthStart = new Date(m.getFullYear(), m.getMonth(), 1);
      const daysInMonth = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
      const offset = monthStart.getDay();
      const weekCount = Math.ceil((offset + daysInMonth) / 7);
      return Array.from({ length: weekCount }, (_, w) =>
        Array.from({ length: 7 }, (_, i) => addDays(monthStart, w * 7 + i - offset))
      );
    };

    const cellType = (
      d: Date,
      panelMonth: Date
    ): NonNullable<CalendarDateCellProps["cell"]> => {
      if (!isSameMonth(d, panelMonth)) return "nextMonth";
      if (mode === "range") {
        const { from, to } = range;
        if (from && to && isSameDay(from, to) && isSameDay(d, from)) return "selected";
        if (from && isSameDay(d, from)) return to ? "rangeLeft" : "selected";
        if (to && isSameDay(d, to)) return "rangeRight";
        if (from && to && d > from && d < to) return "range";
      } else if (isSameDay(d, selected)) {
        return "selected";
      }
      return "default";
    };

    return (
      <div
        ref={ref}
        data-node-id="1999:6911"
        className={cn(
          "inline-flex",
          bordered &&
            "rounded-radius border border-border bg-popover p-md text-popover-foreground shadow-md",
          className
        )}
      >
        {withPresets && (
          <>
            <div className="flex w-[108px] flex-col gap-2xs pr-sm">
              {presets.map((p, i) => (
                <Button
                  key={i}
                  variant="ghost"
                  size="sm"
                  className="w-full justify-start text-xs font-medium"
                  onClick={() => selectDate(addDays(today, p.days))}
                >
                  {p.label}
                </Button>
              ))}
            </div>
            <Separator
              orientation="vertical"
              className="mr-md h-auto min-h-0 self-stretch"
            />
          </>
        )}

        <div ref={gridRef} className="flex flex-col gap-md" onKeyDown={onGridKeyDown}>
          {/* Header (Figma .Calendar / Header 1999:7298) */}
          <div
            data-node-id="1999:7298"
            className="flex h-7 items-center justify-between gap-sm"
          >
            <IconButton
              variant="outline"
              size="sm"
              aria-label="Previous month"
              icon={<ArrowLeftIcon size={14} />}
              className="bg-transparent shadow-none hover:bg-muted active:bg-foreground/[0.08] [&_svg]:size-3.5"
              onClick={() => {
                const next = addMonths(viewMonth, -1);
                setViewMonth(next);
                setFocusedDate(next);
              }}
            />

            {numberOfMonths === 1 && monthYearControl !== "string" ? (
              <div className="flex items-center gap-xs">
                {monthYearControl === "inputs" || monthYearControl === "month" ? (
                  <NativeSelect
                    aria-label="Month"
                    selectSize="sm"
                    className="border-border font-medium shadow-none"
                    value={viewMonth.getMonth()}
                    onChange={(e) =>
                      setViewMonth(
                        new Date(viewMonth.getFullYear(), Number(e.target.value), 1)
                      )
                    }
                  >
                    {MONTH_NAMES_SHORT.map((_, i) => (
                      <NativeSelectOption key={i} value={i}>
                        {resolveShortMonthName(i)}
                      </NativeSelectOption>
                    ))}
                  </NativeSelect>
                ) : (
                  <span className="text-sm font-medium text-foreground">
                    {resolveShortMonthName(viewMonth.getMonth())}
                  </span>
                )}

                {monthYearControl === "inputs" || monthYearControl === "year" ? (
                  <NativeSelect
                    aria-label="Year"
                    selectSize="sm"
                    className="border-border font-medium shadow-none"
                    value={viewMonth.getFullYear()}
                    onChange={(e) =>
                      setViewMonth(
                        new Date(Number(e.target.value), viewMonth.getMonth(), 1)
                      )
                    }
                  >
                    {yearOptions.map((y) => (
                      <NativeSelectOption key={y} value={y}>
                        {y}
                      </NativeSelectOption>
                    ))}
                  </NativeSelect>
                ) : (
                  <span className="text-sm font-medium text-foreground">
                    {viewMonth.getFullYear()}
                  </span>
                )}
              </div>
            ) : (
              <div className="flex flex-1 items-center justify-around gap-xl">
                {months.map((m) => (
                  <div
                    key={`${m.getFullYear()}-${m.getMonth()}`}
                    aria-live="polite"
                    className="text-center text-sm font-medium text-foreground"
                  >
                    {resolveMonthYear(m)}
                  </div>
                ))}
              </div>
            )}

            <IconButton
              variant="outline"
              size="sm"
              aria-label="Next month"
              icon={<ArrowRightIcon size={14} />}
              className="bg-transparent shadow-none hover:bg-muted active:bg-foreground/[0.08] [&_svg]:size-3.5"
              onClick={() => {
                const next = addMonths(viewMonth, 1);
                setViewMonth(next);
                setFocusedDate(next);
              }}
            />
          </div>

          {/* Month Grids (1 / 2 / 3 Months) */}
          <div className="flex flex-wrap items-start gap-xl">
            {months.map((panelMonth) => {
              const weeks = buildWeeks(panelMonth);
              const panelKey = `${panelMonth.getFullYear()}-${panelMonth.getMonth()}`;
              const panelLabel = resolveMonthYear(panelMonth);
              return (
                <div
                  key={panelKey}
                  role="grid"
                  aria-label={panelLabel}
                  className="flex w-[196px] flex-col"
                >
                  {/* Weekday header row (1999:7336) */}
                  <div role="row" className="flex">
                    {weekdayLabels.map((w, wi) => (
                      <div
                        key={`${wi}-${w}`}
                        role="columnheader"
                        data-node-id="1999:7336"
                        className="flex size-7 items-center justify-center text-xs font-normal text-muted-foreground"
                      >
                        {w}
                      </div>
                    ))}
                  </div>

                  {/* Day rows (36px pitch: 28px cell + 8px top spacing) */}
                  {weeks.map((week, wi) => (
                    <div role="row" key={wi} className="flex pt-xs">
                      {week.map((d) => {
                        const disabled = isDateDisabled?.(d) ?? false;
                        const cell = cellType(d, panelMonth);
                        const isSelectedish =
                          cell === "selected" ||
                          cell === "rangeLeft" ||
                          cell === "rangeRight";
                        return (
                          <CalendarDateCell
                            key={`${panelKey}-${toKey(d)}`}
                            role="gridcell"
                            data-date={toKey(d)}
                            cell={disabled ? "disabled" : cell}
                            selectable={!disabled}
                            isToday={
                              isSameMonth(d, panelMonth) && isSameDay(d, today)
                            }
                            aria-selected={isSelectedish || cell === "range"}
                            aria-current={
                              isSameMonth(d, panelMonth) && isSameDay(d, today)
                                ? "date"
                                : undefined
                            }
                            aria-disabled={disabled || undefined}
                            aria-label={resolveDayLabel(d)}
                            tabIndex={
                              isSameMonth(d, panelMonth) && isSameDay(d, focusedDate)
                                ? 0
                                : -1
                            }
                            onClick={() => selectDate(d)}
                            onFocus={() => setFocusedDate(d)}
                          >
                            {d.getDate()}
                          </CalendarDateCell>
                        );
                      })}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }
);
Calendar.displayName = "Calendar";

export { Calendar, CalendarDateCell, calendarDateVariants };
