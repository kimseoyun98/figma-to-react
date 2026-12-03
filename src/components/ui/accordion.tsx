import * as React from "react";
import { cn } from "../../lib/utils";
import { ChevronDownIcon } from "./icons";

/**
 * Accordion / AccordionItem — P.V UI Kit Accordion (Page 1953:8999).
 *
 * Figma 컴포넌트 매핑:
 * - Line Accordion Trigger (`1953:33091`) + Line Accordion Content (`2027:9300`)
 * - Bordered Accordion Trigger (`1953:33181`) + Bordered Accordion Content (`1953:33255`)
 *
 * 상태 진리표 (Trigger):
 * | variant  | open  | disabled | 렌더 결과 |
 * |----------|-------|----------|----------|
 * | line     | false | false    | `py-sm gap-md`, 하단 `border-b border-border` (`showSeparator` 시), Hover 시 Label 밑줄 |
 * | line     | true  | false    | Trigger 하단선 제거, 아이콘 180° 회전, Content `pb-sm text-sm text-foreground` |
 * | line     | any   | true     | `opacity-50 pointer-events-none` |
 * | bordered | false | false    | `p-sm gap-xs items-start`, `rounded-radius-2xl`(16px) 외곽 테두리, Hover 시 Label 밑줄 |
 * | bordered | true  | false    | 아이콘 180° 회전, Content `py-xs px-sm text-sm text-foreground` (`showBorder` 또는 `separated` 시 Trigger 하단선 표시) |
 * | bordered | any   | true     | `opacity-50 pointer-events-none` |
 */
interface AccordionContextValue {
  isOpen: (v: string) => boolean;
  toggle: (v: string) => void;
  variant: "line" | "bordered";
  /** Bordered 연결형에서 아이템·컨텐츠 사이 내부 구분선 표시 여부 (Figma `Show border: On`) */
  showBorder: boolean;
  /** Bordered 변형에서 각 아이템을 독립 카드(`Position=Single`, `gap-md`)로 분리할지 여부 */
  separated: boolean;
}
const AccordionContext = React.createContext<AccordionContextValue | null>(null);

type AccordionBase = {
  className?: string;
  /** 스타일 변형: `line`(하단 구분선형) | `bordered`(테두리 카드형) */
  variant?: "line" | "bordered";
  /** Bordered 연결형 내부 구분선 표시 여부 (Figma `Show border: On`, 기본값: false) */
  showBorder?: boolean;
  /** Bordered 변형에서 각 아이템을 개별 둥근 카드(`gap-md`)로 분리 (Figma `Position=Single`, 기본값: false) */
  separated?: boolean;
  children?: React.ReactNode;
};
export type AccordionProps = AccordionBase &
  (
    | { type?: "single"; value?: string; defaultValue?: string; onValueChange?: (v: string) => void }
    | { type: "multiple"; value?: string[]; defaultValue?: string[]; onValueChange?: (v: string[]) => void }
  );

const Accordion = React.forwardRef<HTMLDivElement, AccordionProps>((props, ref) => {
  const {
    type = "single",
    variant = "line",
    showBorder = false,
    separated = false,
    className,
    children,
  } = props;
  const isControlled = (props as { value?: unknown }).value !== undefined;
  const [internal, setInternal] = React.useState<string[]>(() => {
    const dv = (props as { defaultValue?: string | string[] }).defaultValue;
    return dv == null ? [] : Array.isArray(dv) ? dv : [dv];
  });
  const valueProp = (props as { value?: string | string[] }).value;
  const open = isControlled
    ? Array.isArray(valueProp)
      ? valueProp
      : valueProp
        ? [valueProp]
        : []
    : internal;

  const toggle = (v: string) => {
    let next: string[];
    if (type === "multiple") {
      next = open.includes(v) ? open.filter((x) => x !== v) : [...open, v];
      if (!isControlled) setInternal(next);
      (props as { onValueChange?: (x: string[]) => void }).onValueChange?.(next);
    } else {
      next = open.includes(v) ? [] : [v];
      if (!isControlled) setInternal(next);
      (props as { onValueChange?: (x: string) => void }).onValueChange?.(next[0] ?? "");
    }
  };

  return (
    <AccordionContext.Provider
      value={{ isOpen: (v) => open.includes(v), toggle, variant, showBorder, separated }}
    >
      <div
        ref={ref}
        data-node-id={variant === "bordered" ? "1953:33181" : "1953:33091"}
        className={cn(
          "flex w-full flex-col",
          variant === "bordered" && separated && "gap-md",
          className
        )}
      >
        {children}
      </div>
    </AccordionContext.Provider>
  );
});
Accordion.displayName = "Accordion";

export interface AccordionItemProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  value: string;
  title: React.ReactNode;
  /** 제목 앞 아이콘 */
  icon?: React.ReactNode;
  /** 비활성화 상태 (Figma `State=Disabled`, opacity 50%) */
  disabled?: boolean;
  /** 하단 구분선 표시 여부 (line 변형 시, 기본값: true) */
  showSeparator?: boolean;
}

const AccordionItem = React.forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ className, value, title, icon, disabled = false, showSeparator = true, children, ...props }, ref) => {
    const ctx = React.useContext(AccordionContext);
    if (!ctx) throw new Error("AccordionItem must be used within Accordion");
    const open = ctx.isOpen(value);
    const baseId = React.useId();
    const triggerId = `${baseId}-trigger`;
    const panelId = `${baseId}-panel`;

    const isBordered = ctx.variant === "bordered";
    const isSeparated = isBordered && ctx.separated;
    const isConnected = isBordered && !ctx.separated;

    return (
      <div
        ref={ref}
        data-state={open ? "open" : "closed"}
        data-disabled={disabled ? "" : undefined}
        className={cn(
          "group/item w-full",
          isSeparated && "rounded-radius-2xl border border-border bg-background",
          isConnected && [
            "border-x border-border bg-background",
            "first:rounded-t-radius-2xl first:border-t",
            "last:rounded-b-radius-2xl last:border-b",
          ],
          className
        )}
        {...props}
      >
        <button
          type="button"
          id={triggerId}
          disabled={disabled}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => !disabled && ctx.toggle(value)}
          className={cn(
            "group/trigger flex w-full justify-between text-left outline-none select-none",
            "transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
            "disabled:pointer-events-none disabled:opacity-50",
            !isBordered && [
              "items-center gap-md py-sm",
              showSeparator && !open && "border-b border-border",
              "focus-visible:rounded-radius focus-visible:ring-2 focus-visible:ring-ring",
            ],
            isBordered && [
              "items-start gap-xs p-sm",
              "focus-visible:relative focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-ring",
              isSeparated && (open ? "rounded-t-radius-2xl border-b border-border" : "rounded-radius-2xl"),
              isConnected && [
                "group-first/item:rounded-t-radius-2xl",
                !open && "group-last/item:rounded-b-radius-2xl",
                ctx.showBorder && (open ? "border-b border-border" : "border-b border-border group-last/item:border-b-0"),
              ],
            ]
          )}
        >
          <span className="flex flex-1 items-start gap-xs text-sm font-medium text-foreground">
            {icon && <span className="mt-0.5 inline-flex shrink-0 [&>svg]:size-4">{icon}</span>}
            <span className="group-hover/trigger:underline">{title}</span>
          </span>
          <ChevronDownIcon
            className={cn(
              "size-4 shrink-0 text-foreground transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)]",
              open && "rotate-180"
            )}
          />
        </button>
        {open && (
          <div
            id={panelId}
            role="region"
            aria-labelledby={triggerId}
            className={cn(
              "text-sm text-foreground animate-in fade-in duration-200",
              !isBordered && "pb-sm pt-0",
              isBordered && "px-sm py-xs",
              isSeparated && "rounded-b-radius-2xl",
              isConnected && "group-last/item:rounded-b-radius-2xl"
            )}
          >
            {children}
          </div>
        )}
      </div>
    );
  }
);
AccordionItem.displayName = "AccordionItem";

export { Accordion, AccordionItem };
