import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { useFloatingPanel } from "../../lib/floating";
import { Input, type InputProps } from "./input";
import { ScrollArea } from "./scroll-area";
import { Separator } from "./separator";
import { ChevronDownIcon, ClockIcon } from "./icons";

/**
 * TimePicker — P.V UI Kit DatePicker 패턴을 따르는 시/분 선택 컴포넌트
 *
 * - Trigger: `Input` (`readOnly`, `role="combobox"`, 기본 `inputSize="small"`, 좌측 `ClockIcon` 16×16 `text-foreground`)
 * - Popup: `rounded-radius`, `border border-border`, `bg-popover`, `shadow-md`, `absolute left-0 top-full z-50 mt-xs`
 *   - 시(00–23) · 분(`minuteStep` 간격, 기본 5분) 2열 `ScrollArea` 목록 + 수직 `Separator`
 *   - 선택 항목 스타일은 `Calendar` 선택일(`bg-primary font-medium text-primary-foreground`)과 동일
 * - 닫기: `Escape` 키 · 바깥 클릭 · 트리거 재클릭
 *
 * ### 상태 진리표 (TimePicker Trigger Truth Table)
 * | State       | Border / Ring                    | Value / Placeholder      |
 * |-------------|----------------------------------|--------------------------|
 * | Placeholder | `border-input`                   | `text-muted-foreground`  |
 * | Value       | `border-input`                   | `text-foreground` (HH:mm)|
 * | Focus       | `border-foreground` + `ring-ring`| 포커스 링 3px            |
 * | Invalid     | `border-destructive`             | 오류 링                  |
 * | Disabled    | `opacity-50`                     | 상호작용 차단            |
 */

const timePickerCellVariants = cva(
  "flex h-7 w-full shrink-0 cursor-pointer select-none items-center justify-center rounded-radius-sm text-sm font-normal tabular-nums outline-none transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] focus-visible:ring-[3px] focus-visible:ring-ring",
  {
    variants: {
      selected: {
        false: "text-foreground hover:bg-muted active:bg-foreground/[0.08]",
        true: "bg-primary font-medium text-primary-foreground",
      },
    },
    defaultVariants: {
      selected: false,
    },
  }
);

export type TimePickerCellVariants = VariantProps<typeof timePickerCellVariants>;

export interface TimePickerProps
  extends Pick<InputProps, "inputSize" | "invalid"> {
  /** 제어 값 (`"HH:mm"` 형식, 예: `"09:30"`) */
  value?: string | null;
  /** 비제어 초기 값 (`"HH:mm"`) */
  defaultValue?: string | null;
  /** 시간 선택 콜백 (`"HH:mm"` 형식 반환) */
  onValueChange?: (value: string) => void;
  /** 입력창 플레이스홀더 (기본 `"Pick a time"`) */
  placeholder?: string;
  /** 분 단위 간격 (기본 `5`, `1`~`60`) */
  minuteStep?: number;
  /** 입력창 표시 포맷터 (기본 `"HH:mm"` 그대로 반환) */
  formatTime?: (value: string) => string;
  /** 비활성 여부 */
  disabled?: boolean;
  /** 초기 열림 상태 */
  defaultOpen?: boolean;
  /** 우측 드롭다운 셰브론 표시 여부 (기본 `false` — DatePicker와 동일) */
  showChevron?: boolean;
  /** 시각 포커스 상태 프리뷰 (DatePicker와 동일) */
  focused?: boolean;
  /** 시 열 헤더 라벨 (기본 `"Hour"`) */
  hourLabel?: string;
  /** 분 열 헤더 라벨 (기본 `"Min"`) */
  minuteLabel?: string;
  id?: string;
  name?: string;
  className?: string;
  popoverClassName?: string;
}

const HOURS = Array.from({ length: 24 }, (_, i) => i);

const pad2 = (n: number) => String(n).padStart(2, "0");

function parseTime(
  value: string | null | undefined
): { hour: number; minute: number } | null {
  if (!value) return null;
  const match = /^(\d{1,2}):(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;
  return { hour, minute };
}

function defaultFormatTime(value: string): string {
  const parsed = parseTime(value);
  return parsed ? `${pad2(parsed.hour)}:${pad2(parsed.minute)}` : value;
}

const TimePicker = React.forwardRef<HTMLInputElement, TimePickerProps>(
  (
    {
      value,
      defaultValue = null,
      onValueChange,
      placeholder = "Pick a time",
      minuteStep = 5,
      formatTime = defaultFormatTime,
      inputSize = "small",
      invalid,
      disabled = false,
      defaultOpen = false,
      showChevron = false,
      focused = false,
      hourLabel = "Hour",
      minuteLabel = "Min",
      id,
      name,
      className,
      popoverClassName,
    },
    ref
  ) => {
    const isControlled = value !== undefined;
    const [internal, setInternal] = React.useState<string | null>(defaultValue);
    const current = isControlled ? (value ?? null) : internal;

    const [open, setOpen] = React.useState(defaultOpen);
    const rootRef = React.useRef<HTMLDivElement>(null);
    const inputRef = React.useRef<HTMLInputElement>(null);
    const contentRef = React.useRef<HTMLDivElement>(null);
    const hourColumnRef = React.useRef<HTMLDivElement>(null);
    const minuteColumnRef = React.useRef<HTMLDivElement>(null);
    const dialogId = React.useId();

    React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

    const parsed = React.useMemo(() => parseTime(current), [current]);

    const minutes = React.useMemo(() => {
      const step = Number.isFinite(minuteStep)
        ? Math.max(1, Math.min(60, Math.floor(minuteStep)))
        : 5;
      const list: number[] = [];
      for (let m = 0; m < 60; m += step) list.push(m);
      return list;
    }, [minuteStep]);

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

    // 팝업이 열릴 때 선택된 시/분 항목을 컬럼 스크롤 영역 중앙으로 정렬
    React.useEffect(() => {
      if (!open) return;
      const centerSelected = (columnEl: HTMLDivElement | null) => {
        if (!columnEl) return;
        const viewport = columnEl.querySelector<HTMLDivElement>(
          '[data-slot="scroll-area-viewport"]'
        );
        const activeBtn = columnEl.querySelector<HTMLButtonElement>(
          '[aria-selected="true"]'
        );
        if (!viewport || !activeBtn) return;
        const targetTop =
          activeBtn.offsetTop -
          viewport.clientHeight / 2 +
          activeBtn.offsetHeight / 2;
        viewport.scrollTop = Math.max(0, targetTop);
      };
      const rafId = window.requestAnimationFrame(() => {
        centerSelected(hourColumnRef.current);
        centerSelected(minuteColumnRef.current);
      });
      return () => window.cancelAnimationFrame(rafId);
    }, [open]);

    const commit = (hour: number, minute: number) => {
      const next = `${pad2(hour)}:${pad2(minute)}`;
      if (!isControlled) setInternal(next);
      onValueChange?.(next);
    };

    const handleSelectHour = (hour: number) => {
      const nextMinute = parsed?.minute ?? minutes[0] ?? 0;
      commit(hour, nextMinute);
    };

    const handleSelectMinute = (minute: number) => {
      const nextHour = parsed?.hour ?? 0;
      commit(nextHour, minute);
    };

    const handleColumnKeyDown = (
      e: React.KeyboardEvent<HTMLDivElement>,
      column: "hour" | "minute"
    ) => {
      const columnEl =
        column === "hour" ? hourColumnRef.current : minuteColumnRef.current;
      const otherEl =
        column === "hour" ? minuteColumnRef.current : hourColumnRef.current;
      if (!columnEl) return;

      const buttons = Array.from(
        columnEl.querySelectorAll<HTMLButtonElement>('[role="option"]')
      );
      if (buttons.length === 0) return;

      const idx = buttons.indexOf(document.activeElement as HTMLButtonElement);
      if (e.key === "ArrowDown") {
        e.preventDefault();
        buttons[(idx + 1 + buttons.length) % buttons.length]?.focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        buttons[(idx - 1 + buttons.length) % buttons.length]?.focus();
      } else if (e.key === "Home") {
        e.preventDefault();
        buttons[0]?.focus();
      } else if (e.key === "End") {
        e.preventDefault();
        buttons[buttons.length - 1]?.focus();
      } else if (
        (column === "hour" && e.key === "ArrowRight") ||
        (column === "minute" && e.key === "ArrowLeft")
      ) {
        e.preventDefault();
        const target =
          otherEl?.querySelector<HTMLButtonElement>('[aria-selected="true"]') ??
          otherEl?.querySelector<HTMLButtonElement>('[role="option"]');
        target?.focus();
      }
    };

    const displayValue = current ? formatTime(current) : "";

    return (
      <div
        ref={rootRef}
        data-slot="time-picker"
        className="relative inline-block w-full"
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
          leftIcon={<ClockIcon size={16} className="text-foreground" />}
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
          className="cursor-pointer tabular-nums"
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
          <input type="hidden" name={name} value={current ?? ""} />
        )}

        {open &&
          renderPortal(
            <div
              ref={contentRef}
              id={dialogId}
              role="dialog"
              aria-label="Choose time"
              data-slot="time-picker-content"
              data-side={side}
              style={floatingStyle}
              onClick={(e) => e.stopPropagation()}
              className={cn(
                scopedDark && "dark",
                "fixed z-[60] inline-flex items-stretch gap-xs rounded-radius border border-border bg-popover p-xs text-popover-foreground shadow-md transition-opacity duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
                popoverClassName
              )}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  e.stopPropagation();
                  setOpen(false);
                  inputRef.current?.focus();
                }
              }}
            >
              {/* Hour column (00–23) */}
              <div
                ref={hourColumnRef}
                role="listbox"
                aria-label={hourLabel}
                className="flex w-5xl flex-col"
                onKeyDown={(e) => handleColumnKeyDown(e, "hour")}
              >
                <div className="flex h-7 shrink-0 items-center justify-center text-xs font-normal text-muted-foreground">
                  {hourLabel}
                </div>
                <ScrollArea
                  bordered={false}
                  scrollbarVisibility="auto"
                  className="min-h-0 max-h-56 flex-auto"
                  viewportProps={{ tabIndex: -1 }}
                  contentClassName="flex flex-col gap-3xs p-2xs"
                >
                  {HOURS.map((h) => {
                    const isSelected = parsed?.hour === h;
                    return (
                      <button
                        key={h}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        data-hour={pad2(h)}
                        className={timePickerCellVariants({ selected: isSelected })}
                        onClick={() => handleSelectHour(h)}
                      >
                        {pad2(h)}
                      </button>
                    );
                  })}
                </ScrollArea>
              </div>

              <Separator
                orientation="vertical"
                className="h-auto min-h-0 self-stretch"
              />

              {/* Minute column (00–59 by minuteStep) */}
              <div
                ref={minuteColumnRef}
                role="listbox"
                aria-label={minuteLabel}
                className="flex w-5xl flex-col"
                onKeyDown={(e) => handleColumnKeyDown(e, "minute")}
              >
                <div className="flex h-7 shrink-0 items-center justify-center text-xs font-normal text-muted-foreground">
                  {minuteLabel}
                </div>
                <ScrollArea
                  bordered={false}
                  scrollbarVisibility="auto"
                  className="min-h-0 max-h-56 flex-auto"
                  viewportProps={{ tabIndex: -1 }}
                  contentClassName="flex flex-col gap-3xs p-2xs"
                >
                  {minutes.map((m) => {
                    const isSelected = parsed?.minute === m;
                    return (
                      <button
                        key={m}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        data-minute={pad2(m)}
                        className={timePickerCellVariants({ selected: isSelected })}
                        onClick={() => handleSelectMinute(m)}
                      >
                        {pad2(m)}
                      </button>
                    );
                  })}
                </ScrollArea>
              </div>
            </div>
          )}
      </div>
    );
  }
);
TimePicker.displayName = "TimePicker";

export { TimePicker, defaultFormatTime, timePickerCellVariants };
