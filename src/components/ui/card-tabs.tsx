import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

/**
 * CardTabs — P.V UI Kit Card Tab (`4382:614`) & Card Tabs (`4382:615`, Page `1953:9037`).
 * MDX 문서의 `CardTabs` / `ImageCardTabs`를 단일 컴포넌트로 처리하는 선택형 카드 탭
 * (`imageSrc` 유무로 텍스트 카드와 이미지 카드를 전환).
 *
 * 상태 진리표 (`state` × `imageSrc` × `description` → 렌더 결과):
 * | State | 배경 / 테두리 / 효과 |
 * |-------|---------------------|
 * | `Inactive` (`data-state="inactive"`) | `bg-card`, `border-border` (1px), 효과 없음 |
 * | `Hover` (`:hover`) | `bg-accent`, `border-border` |
 * | `Active` (`data-state="active"`) | `bg-card`, `border-primary` + `shadow-[inset_0_0_0_1px_rgb(var(--primary))]` (레이아웃 밀림 없는 2px 테두리) |
 * | `Focus` (`:focus-visible`) | `ring-2 ring-ring` |
 *
 * | Prop | 값 | 렌더 결과 |
 * |------|----|-----------|
 * | `imageSrc` | 미지정 | 텍스트 묶음(`title` + 선택 `description`)만 렌더 |
 * | `imageSrc` | URL 문자열 | 상단 16:9 썸네일(`aspect-video w-full rounded-radius-md bg-muted object-cover`) + 하단 텍스트 묶음 |
 * | `description` | 미지정 / 지정 | 지정 시 `title` 아래 `gap-2xs` 간격으로 `text-xs text-muted-foreground` 렌더 |
 *
 * 접근성:
 * - WAI-ARIA `role="tablist"` / `role="tab"` / `role="tabpanel"` 및 `aria-selected`, `aria-controls`, `aria-labelledby` 연결.
 * - 방향키(`ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown`/`Home`/`End`) 로빙 탭인덱스 및 즉시 활성화 지원.
 *
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=4382-614
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=4382-615
 */

interface CardTabsContextValue {
  value?: string;
  setValue: (v: string) => void;
  baseId: string;
  firstTabValue?: string;
  setFirstTabValue: (v: string | undefined) => void;
}

const idSafe = (v: string) => v.replace(/\s+/g, "_");
const CardTabsContext = React.createContext<CardTabsContextValue | null>(null);

const useCardTabs = () => {
  const ctx = React.useContext(CardTabsContext);
  if (!ctx) throw new Error("CardTabs components must be used within <CardTabs>");
  return ctx;
};

export interface CardTabsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** 현재 선택된 탭 값 (제어) */
  value?: string;
  /** 초기 선택 탭 값 (비제어, 미지정 시 아무 패널도 열리지 않은 초기 상태 지원) */
  defaultValue?: string;
  /** 선택 탭 변경 콜백 */
  onValueChange?: (value: string) => void;
}

/** CardTabs 루트 컨테이너 (Figma `Card Tabs` `4382:615`). */
const CardTabs = React.forwardRef<HTMLDivElement, CardTabsProps>(
  ({ className, value, defaultValue, onValueChange, children, ...props }, ref) => {
    const isControlled = value !== undefined;
    const [internal, setInternal] = React.useState(defaultValue);
    const [firstTabValue, setFirstTabValue] = React.useState<string | undefined>(undefined);
    const current = isControlled ? value : internal;
    const baseId = React.useId();

    const setValue = React.useCallback(
      (nextValue: string) => {
        if (!isControlled) setInternal(nextValue);
        onValueChange?.(nextValue);
      },
      [isControlled, onValueChange]
    );

    return (
      <CardTabsContext.Provider
        value={{
          value: current,
          setValue,
          baseId,
          firstTabValue,
          setFirstTabValue,
        }}
      >
        <div
          ref={ref}
          data-slot="card-tabs"
          data-node-id="4382:615"
          className={cn("flex flex-col gap-md", className)}
          {...props}
        >
          {children}
        </div>
      </CardTabsContext.Provider>
    );
  }
);
CardTabs.displayName = "CardTabs";

export type CardTabsListProps = React.HTMLAttributes<HTMLDivElement>;

/** CardTabs 카드 묶음 컨테이너 (`role="tablist"`, Figma `4382:615`). */
const CardTabsList = React.forwardRef<HTMLDivElement, CardTabsListProps>(
  ({ className, children, ...props }, ref) => {
    const { setFirstTabValue } = useCardTabs();
    const listRef = React.useRef<HTMLDivElement | null>(null);

    const assignRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        listRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref]
    );

    React.useEffect(() => {
      const first = listRef.current?.querySelector<HTMLButtonElement>(
        '[role="tab"]:not([disabled])'
      );
      setFirstTabValue(first?.dataset.value);
    }, [children, setFirstTabValue]);

    return (
      <div
        ref={assignRef}
        role="tablist"
        data-slot="card-tabs-list"
        data-node-id="4382:615"
        className={cn("flex flex-wrap gap-sm", className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);
CardTabsList.displayName = "CardTabsList";

const cardTabsTriggerVariants = cva(
  [
    "flex w-60 flex-col gap-sm rounded-radius-lg border border-border bg-card p-md text-left",
    "transition-colors hover:bg-accent",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
    "disabled:pointer-events-none disabled:opacity-50",
    "data-[state=active]:border-primary data-[state=active]:shadow-[inset_0_0_0_1px_rgb(var(--primary))]",
  ],
  {
    variants: {},
  }
);

export interface CardTabsTriggerProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title">,
    VariantProps<typeof cardTabsTriggerVariants> {
  /** 탭 식별 값 */
  value: string;
  /** 카드 제목 */
  title: React.ReactNode;
  /** 카드 설명 (선택) */
  description?: React.ReactNode;
  /** 상단 썸네일 이미지 경로 (`ImageCardTabs` 용도, 선택) */
  imageSrc?: string;
  /** 상단 썸네일 이미지 대체 텍스트 (미지정 시 문자열 `title` 또는 빈 문자열) */
  imageAlt?: string;
}

/** CardTabs 개별 선택 카드 (`role="tab"`, Figma `Card Tab` `4382:614`). */
const CardTabsTrigger = React.forwardRef<HTMLButtonElement, CardTabsTriggerProps>(
  (
    {
      className,
      value,
      title,
      description,
      imageSrc,
      imageAlt,
      children,
      onClick,
      onKeyDown,
      ...props
    },
    ref
  ) => {
    const { value: current, setValue, baseId, firstTabValue } = useCardTabs();
    const active = current === value;
    const isTabStop =
      current !== undefined
        ? active
        : firstTabValue === undefined || firstTabValue === value;

    return (
      <button
        ref={ref}
        type="button"
        role="tab"
        id={`${baseId}-tab-${idSafe(value)}`}
        aria-selected={active}
        aria-controls={`${baseId}-panel-${idSafe(value)}`}
        tabIndex={isTabStop ? 0 : -1}
        data-slot="card-tabs-trigger"
        data-node-id="4382:614"
        data-state={active ? "active" : "inactive"}
        data-value={value}
        onClick={(e) => {
          onClick?.(e);
          if (!e.defaultPrevented) setValue(value);
        }}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.defaultPrevented) return;
          const list = e.currentTarget.closest('[role="tablist"]');
          if (!list) return;
          const tabs = Array.from(
            list.querySelectorAll<HTMLButtonElement>('[role="tab"]:not([disabled])')
          );
          const idx = tabs.indexOf(e.currentTarget);
          let next: HTMLButtonElement | undefined;
          if (e.key === "ArrowRight" || e.key === "ArrowDown") {
            next = tabs[(idx + 1) % tabs.length];
          } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
            next = tabs[(idx - 1 + tabs.length) % tabs.length];
          } else if (e.key === "Home") {
            next = tabs[0];
          } else if (e.key === "End") {
            next = tabs[tabs.length - 1];
          }
          if (!next) return;
          e.preventDefault();
          next.focus();
          if (next.dataset.value != null) setValue(next.dataset.value);
        }}
        className={cn(cardTabsTriggerVariants(), className)}
        {...props}
      >
        {imageSrc && (
          <img
            src={imageSrc}
            alt={imageAlt ?? (typeof title === "string" ? title : "")}
            data-slot="card-tabs-image"
            className="aspect-video w-full rounded-radius-md bg-muted object-cover"
          />
        )}
        <span data-slot="card-tabs-body" className="flex flex-col gap-2xs">
          <span
            data-slot="card-tabs-title"
            className="text-sm font-medium text-foreground"
          >
            {title}
          </span>
          {description != null && (
            <span
              data-slot="card-tabs-description"
              className="text-xs text-muted-foreground"
            >
              {description}
            </span>
          )}
        </span>
        {children}
      </button>
    );
  }
);
CardTabsTrigger.displayName = "CardTabsTrigger";

export interface CardTabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 연결될 탭 값 */
  value: string;
}

/** CardTabs 선택된 탭의 패널 콘텐츠 (`role="tabpanel"`). */
const CardTabsContent = React.forwardRef<HTMLDivElement, CardTabsContentProps>(
  ({ className, value, ...props }, ref) => {
    const { value: current, baseId } = useCardTabs();
    if (current !== value) return null;

    return (
      <div
        ref={ref}
        role="tabpanel"
        data-slot="card-tabs-content"
        data-state="active"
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
CardTabsContent.displayName = "CardTabsContent";

export {
  CardTabs,
  CardTabsList,
  CardTabsTrigger,
  CardTabsContent,
  cardTabsTriggerVariants,
};
