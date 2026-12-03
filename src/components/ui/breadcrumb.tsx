import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Dot } from "lucide-react";
import { cn } from "../../lib/utils";
import { ChevronDownIcon, ChevronRightIcon, MoreHorizontalIcon } from "./icons";

export type BreadcrumbItemState = "default" | "hover" | "active";
export type BreadcrumbItemContent = "label" | "icon";
export type BreadcrumbSeparatorContent = "default" | "custom" | "slash";
export type BreadcrumbSeparatorProp = "chevron" | "dot" | "slash" | React.ReactNode;

/**
 * `.Breadcrumb item` 스타일 변형 (ComponentSet `1953:30848`, Page `1953:9004`).
 *
 * Figma P.V UI Kit 1:1 스펙 (`PUB=2428280273298549984`):
 * - `Content="Label"`: 높이 `20px`, `gap-2xs`(4px), `text-sm font-normal`(14px/20px w400 ls:0),
 *   `Dropdown Menu` 활성화 시 우측 `ChevronDownIcon` `12×12`(`size-sm`)
 * - `Content="Icon"`: `16×16`(`size-md`) 아이콘 슬롯 (기본 `MoreHorizontalIcon` ellipsis 또는 `House` 등 스왑)
 *
 * 상태 진리표 (`content` × `state` → 스타일):
 * | content | state   | 텍스트/아이콘 색상 | 타이포 / 크기 | 비고 |
 * |---------|---------|--------------------|---------------|------|
 * | label   | default | `text-muted-foreground` (#737373) | `text-sm font-normal` (14/20 w400) | 인터랙티브 시 `hover:text-foreground` |
 * | label   | hover   | `text-foreground` (#000000)       | `text-sm font-normal` (14/20 w400) | 호버 시각 상태 |
 * | label   | active  | `text-foreground` (#000000)       | `text-sm font-normal` (14/20 w400) | 현재 경로 (`aria-current="page"`) |
 * | icon    | default | `text-muted-foreground` (#737373) | `size-md` (16×16)                  | 인터랙티브 시 `hover:text-foreground` |
 * | icon    | hover   | `text-foreground` (#000000)       | `size-md` (16×16)                  | 호버/강조 아이콘 (예: Home 아이콘) |
 * | icon    | active  | `text-foreground` (#000000)       | `size-md` (16×16)                  | 확장 상태 (Figma Icon은 Default/Hover 2종) |
 */
const breadcrumbItemVariants = cva(
  "inline-flex items-center whitespace-nowrap rounded-radius-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
  {
    variants: {
      content: {
        label: "gap-2xs text-sm font-normal",
        icon: "size-md justify-center [&>svg]:size-md",
      },
      state: {
        default: "text-muted-foreground",
        hover: "text-foreground",
        active: "text-foreground",
      },
    },
    defaultVariants: {
      content: "label",
      state: "default",
    },
  }
);

/**
 * `.Breadcrumb separator` 스타일 변형 (ComponentSet `1953:30877`, Page `1953:9004`).
 * - 크기: `14×14` (`size-3.5`), 색상: `text-muted-foreground` (#737373)
 * - `content="default"` (`1953:30878`): `ChevronRightIcon` (`14×14`)
 * - `content="custom"` (`1953:30880`): `Dot` (`14×14`) 또는 사용자 정의 노드
 * - `content="slash"`: 레거시 호환 `/` 구분자
 */
const breadcrumbSeparatorVariants = cva(
  "inline-flex size-3.5 shrink-0 select-none items-center justify-center text-muted-foreground [&>svg]:size-3.5",
  {
    variants: {
      content: {
        default: "",
        custom: "",
        slash: "w-auto text-sm font-normal leading-none",
      },
    },
    defaultVariants: {
      content: "default",
    },
  }
);

export interface BreadcrumbItemProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "content">,
    VariantProps<typeof breadcrumbItemVariants> {
  /** Figma "State": `"default"` | `"hover"` | `"active"` */
  state?: BreadcrumbItemState;
  /** Figma "Content": `"label"` | `"icon"` */
  content?: BreadcrumbItemContent;
  /** 링크 URL (지정 시 `<a>` 렌더링) */
  href?: string;
  /** 아이콘 슬롯 (`content="icon"` 시 16×16 단독 아이콘, `content="label"` 시 좌측 아이콘) */
  icon?: React.ReactNode;
  /** Figma "Dropdown Menu" boolean — 우측 `12×12` `ChevronDownIcon` 표시 */
  dropdown?: boolean;
  /** 현재 페이지 여부 (`aria-current="page"` 적용) */
  current?: boolean;
}

/**
 * BreadcrumbItem — Figma `.Breadcrumb item` (ComponentSet `1953:30848`).
 * 단독 요소(`<a>` / `<button>` / `<span>`)로 렌더링되어 `<BreadcrumbList>` 내부와
 * 독립 변형 갤러리 모두에서 유효한 마크업으로 사용할 수 있다.
 */
const BreadcrumbItem = React.forwardRef<HTMLElement, BreadcrumbItemProps>(
  (
    {
      className,
      state = "default",
      content = "label",
      href,
      icon,
      dropdown = false,
      current,
      onClick,
      children,
      "aria-current": ariaCurrent,
      ...props
    },
    ref
  ) => {
    const isInteractive = Boolean(href || onClick);
    const resolvedAriaCurrent = ariaCurrent ?? (current ? "page" : undefined);

    const classes = cn(
      breadcrumbItemVariants({ content, state }),
      isInteractive && state === "default" && "hover:text-foreground",
      isInteractive && "cursor-pointer",
      className
    );

    const innerContent =
      content === "icon" ? (
        icon ?? children ?? <MoreHorizontalIcon className="size-md" />
      ) : (
        <>
          {icon && (
            <span className="inline-flex shrink-0 [&>svg]:size-md">{icon}</span>
          )}
          {children != null && <span>{children}</span>}
          {dropdown && <ChevronDownIcon className="size-sm shrink-0" />}
        </>
      );

    if (href && !current) {
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          onClick={onClick}
          data-node-id="1953:30848"
          data-state={state}
          data-content={content}
          aria-current={resolvedAriaCurrent}
          className={classes}
          {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {innerContent}
        </a>
      );
    }

    if (onClick) {
      return (
        <button
          ref={ref as React.Ref<HTMLButtonElement>}
          type="button"
          onClick={onClick}
          data-node-id="1953:30848"
          data-state={state}
          data-content={content}
          aria-current={resolvedAriaCurrent}
          className={classes}
          {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
        >
          {innerContent}
        </button>
      );
    }

    return (
      <span
        ref={ref as React.Ref<HTMLSpanElement>}
        data-node-id="1953:30848"
        data-state={state}
        data-content={content}
        aria-current={resolvedAriaCurrent}
        className={classes}
        {...props}
      >
        {innerContent}
      </span>
    );
  }
);
BreadcrumbItem.displayName = "BreadcrumbItem";

export interface BreadcrumbSeparatorProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, "content">,
    VariantProps<typeof breadcrumbSeparatorVariants> {
  /** Figma "Content": `"default"` (ChevronRight 14×14) | `"custom"` (Dot 14×14 또는 children) | `"slash"` (`/`) */
  content?: BreadcrumbSeparatorContent;
}

/**
 * BreadcrumbSeparator — Figma `.Breadcrumb separator` (ComponentSet `1953:30877`).
 */
const BreadcrumbSeparator = React.forwardRef<HTMLSpanElement, BreadcrumbSeparatorProps>(
  ({ className, content = "default", children, ...props }, ref) => {
    const resolvedIcon =
      children ??
      (content === "slash" ? (
        "/"
      ) : content === "custom" ? (
        <Dot className="size-3.5 shrink-0" aria-hidden="true" />
      ) : (
        <ChevronRightIcon className="size-3.5" />
      ));

    return (
      <span
        ref={ref}
        aria-hidden="true"
        data-node-id="1953:30877"
        data-content={content}
        className={cn(breadcrumbSeparatorVariants({ content }), className)}
        {...props}
      >
        {resolvedIcon}
      </span>
    );
  }
);
BreadcrumbSeparator.displayName = "BreadcrumbSeparator";

export interface BreadcrumbListProps extends React.OlHTMLAttributes<HTMLOListElement> {}

/**
 * BreadcrumbList — Figma `Breadcrumb Items` 슬롯 (`1962:13701`, `gap-2xs` 4px).
 */
const BreadcrumbList = React.forwardRef<HTMLOListElement, BreadcrumbListProps>(
  ({ className, ...props }, ref) => (
    <ol
      ref={ref}
      data-node-id="1962:13701"
      className={cn(
        "flex flex-wrap items-center gap-2xs text-sm font-normal text-muted-foreground",
        className
      )}
      {...props}
    />
  )
);
BreadcrumbList.displayName = "BreadcrumbList";

export interface BreadcrumbEllipsisProps
  extends Omit<BreadcrumbItemProps, "content" | "icon" | "dropdown"> {}

/**
 * BreadcrumbEllipsis — 생략 경로 아이콘 항목 (`.Breadcrumb item`, `Content="Icon"`, `MoreHorizontalIcon` 16×16).
 */
const BreadcrumbEllipsis = React.forwardRef<HTMLElement, BreadcrumbEllipsisProps>(
  ({ "aria-label": ariaLabel = "More pages", ...props }, ref) => (
    <BreadcrumbItem
      ref={ref}
      content="icon"
      icon={<MoreHorizontalIcon className="size-md" />}
      aria-label={ariaLabel}
      {...props}
    />
  )
);
BreadcrumbEllipsis.displayName = "BreadcrumbEllipsis";

export interface BreadcrumbItemData {
  /** 항목 텍스트 (`ellipsis` 또는 단독 `icon` 항목일 때는 생략 가능) */
  label?: React.ReactNode;
  /** 링크 URL */
  href?: string;
  /** 클릭 핸들러 (버튼 항목으로 렌더링) */
  onClick?: React.MouseEventHandler<HTMLElement>;
  /** 아이콘 노드 (`label`이 없으면 `Content="Icon"` 16×16 단독 아이콘으로 렌더링) */
  icon?: React.ReactNode;
  /** Figma `.Breadcrumb item` Content 명시 지정 (`"label"` | `"icon"`) */
  content?: BreadcrumbItemContent;
  /** Figma `.Breadcrumb item` State 명시 지정 (생략 시 마지막 항목 `"active"`, 나머지 `"default"`) */
  state?: BreadcrumbItemState;
  /** Figma `Dropdown Menu` boolean — 우측 `12×12` `ChevronDownIcon` 표시 */
  dropdown?: boolean;
  /** 생략(`...`) 아이콘 항목 여부 */
  ellipsis?: boolean;
  /** 아이콘 전용 항목의 접근성 라벨 */
  ariaLabel?: string;
}

export interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  /** 데이터 기반 경로 항목 목록 (생략 시 `children` 컴포저블 모드 사용) */
  items?: BreadcrumbItemData[];
  /** 구분자 스타일: `"chevron"` (기본 14×14), `"dot"` (Figma Custom 14×14), `"slash"` (`/`), 또는 커스텀 ReactNode */
  separator?: BreadcrumbSeparatorProp;
}

/**
 * Breadcrumb — P.V UI Kit Breadcrumb (Component `1962:13741`, Page `1953:9004`).
 * - 하위 컴포넌트: `.Breadcrumb item` (`1953:30848`), `.Breadcrumb separator` (`1953:30877`)
 *
 * Figma P.V UI Kit 1:1 스펙 (`PUB=2428280273298549984`):
 * - 컨테이너: 가로 정렬, `gap-2xs`(4px), 높이 `20px`
 * - 텍스트: `text-sm font-normal`(Pretendard Variable `14px/20px`, weight `400`, `ls: 0`)
 * - 비활성 항목: `text-muted-foreground`(#737373), 호버/활성 항목: `text-foreground`(#000000)
 * - 구분자: 기본 `ChevronRightIcon` `14×14`, 커스텀 `Dot` `14×14` (`text-muted-foreground`)
 * - 아이콘 항목: `16×16`(`size-md`), 드롭다운 화살표: `12×12`(`size-sm`)
 *
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-9004
 */
const Breadcrumb = React.forwardRef<HTMLElement, BreadcrumbProps>(
  ({ className, items, separator = "chevron", children, ...props }, ref) => {
    const renderSeparator = () => {
      if (separator === "chevron") {
        return <BreadcrumbSeparator content="default" />;
      }
      if (separator === "dot") {
        return <BreadcrumbSeparator content="custom" />;
      }
      if (separator === "slash") {
        return <BreadcrumbSeparator content="slash" />;
      }
      return <BreadcrumbSeparator content="custom">{separator}</BreadcrumbSeparator>;
    };

    return (
      <nav
        ref={ref}
        aria-label="breadcrumb"
        data-node-id="1962:13741"
        className={cn("flex items-center", className)}
        {...props}
      >
        {items ? (
          <BreadcrumbList>
            {items.map((item, i) => {
              const isLast = i === items.length - 1;
              const resolvedState: BreadcrumbItemState =
                item.state ?? (isLast ? "active" : "default");
              const isIconOnly =
                item.content === "icon" ||
                Boolean(item.ellipsis) ||
                (item.label == null && Boolean(item.icon));
              const resolvedContent: BreadcrumbItemContent = isIconOnly ? "icon" : "label";
              const resolvedIcon = item.ellipsis ? (
                <MoreHorizontalIcon className="size-md" />
              ) : (
                item.icon
              );

              return (
                <React.Fragment key={i}>
                  <li className="inline-flex items-center">
                    <BreadcrumbItem
                      state={resolvedState}
                      content={resolvedContent}
                      href={item.href}
                      onClick={item.onClick}
                      icon={resolvedIcon}
                      dropdown={item.dropdown}
                      current={isLast && resolvedState === "active"}
                      aria-label={
                        item.ariaLabel ?? (item.ellipsis ? "More pages" : undefined)
                      }
                    >
                      {item.label}
                    </BreadcrumbItem>
                  </li>
                  {!isLast && (
                    <li
                      role="presentation"
                      aria-hidden="true"
                      className="inline-flex items-center"
                    >
                      {renderSeparator()}
                    </li>
                  )}
                </React.Fragment>
              );
            })}
          </BreadcrumbList>
        ) : (
          children
        )}
      </nav>
    );
  }
);
Breadcrumb.displayName = "Breadcrumb";

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
  breadcrumbItemVariants,
  breadcrumbSeparatorVariants,
};

