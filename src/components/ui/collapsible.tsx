import * as React from "react";
import { cn } from "../../lib/utils";
import { ChevronDownIcon } from "./icons";

/**
 * Collapsible — P.V UI Kit Collapsible (Page `1953:9010`, Frame `1953:25887`).
 *
 * Figma 스펙:
 * - Collapsible은 단독 시각 컴포넌트가 아닌 인터랙티브 펼침/접힘 동작 프리미티브이며,
 *   Figma 페이지에서는 4개 패턴으로 문서화된다:
 *   1. `Demo` (`1953:25893` / `1953:25907`): Order #4189 + Ghost IconButton(`ChevronsUpDown`) + 항상 표시 행 + CollapsibleContent
 *   2. `Basic` (`1953:25930` / `1953:25938`): Card 내부 펼침 시 `bg-muted` 배경 전환 패널
 *   3. `Settings Panel` (`1953:25953` / `1953:25966`): Card + 입력 필드 행 + Outline IconButton 토글
 *   4. `File Tree` (`1953:26024` / `1953:26079`): 중첩 폴더 트리 펼침/접힘
 *
 * ### 상태 진리표 (Truth Table)
 * | State  | `data-state` | `aria-expanded` | `CollapsibleContent` |
 * |--------|--------------|-----------------|----------------------|
 * | Closed | `"closed"`   | `false`         | 숨김 (`hidden`/미렌더) |
 * | Open   | `"open"`     | `true`          | 표시                 |
 * | Disabled | 유지       | 현재 상태 유지   | 토글 불가 (`opacity-50`) |
 *
 * ### 사용 방식
 * 1. **조합형 (권장, Figma 1:1)**: `<Collapsible><CollapsibleTrigger>...</CollapsibleTrigger><CollapsibleContent>...</CollapsibleContent></Collapsible>`
 * 2. **축약형 (하위 호환)**: `<Collapsible title="고급 설정">내용</Collapsible>`
 */

interface CollapsibleContextValue {
  open: boolean;
  disabled: boolean;
  contentId: string;
  toggle: () => void;
}

const CollapsibleContext = React.createContext<CollapsibleContextValue | null>(
  null
);

export function useCollapsible() {
  const ctx = React.useContext(CollapsibleContext);
  if (!ctx) {
    throw new Error("Collapsible subcomponents must be used within <Collapsible>");
  }
  return ctx;
}

export interface CollapsibleProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** 축약형 사용 시 트리거에 표시할 제목 (미지정 시 CollapsibleTrigger / CollapsibleContent 조합 사용) */
  title?: React.ReactNode;
  /** 제어 모드 열림 상태 */
  open?: boolean;
  /** 비제어 모드 초기 열림 상태 */
  defaultOpen?: boolean;
  /** 열림 상태 변경 콜백 */
  onOpenChange?: (open: boolean) => void;
  /** 토글 비활성화 */
  disabled?: boolean;
}

const Collapsible = React.forwardRef<HTMLDivElement, CollapsibleProps>(
  (
    {
      className,
      title,
      open,
      defaultOpen = false,
      onOpenChange,
      disabled = false,
      children,
      ...props
    },
    ref
  ) => {
    const isControlled = open !== undefined;
    const [internal, setInternal] = React.useState(defaultOpen);
    const isOpen = isControlled ? open : internal;
    const contentId = React.useId();

    const toggle = React.useCallback(() => {
      if (disabled) return;
      const next = !isOpen;
      if (!isControlled) setInternal(next);
      onOpenChange?.(next);
    }, [disabled, isControlled, isOpen, onOpenChange]);

    return (
      <CollapsibleContext.Provider
        value={{ open: isOpen, disabled, contentId, toggle }}
      >
        <div
          ref={ref}
          data-node-id="1953:9010"
          data-state={isOpen ? "open" : "closed"}
          data-disabled={disabled ? "" : undefined}
          className={cn("flex w-full flex-col gap-xs", className)}
          {...props}
        >
          {title !== undefined ? (
            <>
              <CollapsibleTrigger
                className={cn(
                  "flex w-full items-center justify-between gap-xs rounded-radius-md py-xs text-left text-sm font-medium text-foreground",
                  "transition-colors hover:text-primary"
                )}
              >
                <span className="min-w-0 flex-1">{title}</span>
                <ChevronDownIcon
                  size={16}
                  className={cn(
                    "shrink-0 text-muted-foreground transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)]",
                    isOpen && "rotate-180 text-foreground"
                  )}
                />
              </CollapsibleTrigger>
              <CollapsibleContent className="text-sm text-muted-foreground">
                {children}
              </CollapsibleContent>
            </>
          ) : (
            children
          )}
        </div>
      </CollapsibleContext.Provider>
    );
  }
);
Collapsible.displayName = "Collapsible";

export interface CollapsibleTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** 자식 엘리먼트를 트리거로 직접 사용 (버튼 중첩 방지) */
  asChild?: boolean;
}

const CollapsibleTrigger = React.forwardRef<
  HTMLButtonElement,
  CollapsibleTriggerProps
>(({ className, asChild = false, onClick, disabled, children, ...props }, ref) => {
  const ctx = useCollapsible();
  const isDisabled = disabled ?? ctx.disabled;

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    if (!e.defaultPrevented && !isDisabled) {
      ctx.toggle();
    }
  };

  if (asChild && React.isValidElement(children)) {
    const child = children as React.ReactElement<Record<string, unknown>>;
    return React.cloneElement(child, {
      "aria-expanded": ctx.open,
      "aria-controls": ctx.contentId,
      "data-state": ctx.open ? "open" : "closed",
      disabled: isDisabled,
      onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
        if (typeof child.props.onClick === "function") {
          (child.props.onClick as (ev: React.MouseEvent<HTMLButtonElement>) => void)(e);
        }
        handleClick(e);
      },
    });
  }

  return (
    <button
      ref={ref}
      type="button"
      aria-expanded={ctx.open}
      aria-controls={ctx.contentId}
      data-state={ctx.open ? "open" : "closed"}
      disabled={isDisabled}
      onClick={handleClick}
      className={cn(
        "outline-none focus-visible:ring-[3px] focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
});
CollapsibleTrigger.displayName = "CollapsibleTrigger";

export interface CollapsibleContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** 닫힘 상태에서도 DOM을 유지하고 hidden 속성으로 제어 */
  forceMount?: boolean;
}

const CollapsibleContent = React.forwardRef<
  HTMLDivElement,
  CollapsibleContentProps
>(({ className, forceMount = false, children, ...props }, ref) => {
  const ctx = useCollapsible();

  if (!ctx.open && !forceMount) {
    return null;
  }

  return (
    <div
      ref={ref}
      id={ctx.contentId}
      data-state={ctx.open ? "open" : "closed"}
      hidden={!ctx.open}
      className={cn(
        ctx.open && "animate-in fade-in duration-150",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});
CollapsibleContent.displayName = "CollapsibleContent";

export { Collapsible, CollapsibleTrigger, CollapsibleContent };
