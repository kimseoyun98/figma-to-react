import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { CloseIcon } from "./icons";

export type EmptyVariant =
  | "default"
  | "outline"
  | "background"
  | "outline-dashed"
  | "dashed";

/**
 * Empty — P.V UI Kit Empty (ComponentSet `1999:15672`, Page `1999:15542`).
 *
 * 빈 상태(empty state) 플레이스홀더.
 *
 * Figma P.V UI Kit 1:1 스펙 (`PUB=2428280273298549984`):
 * - 공통 레이아웃: `flex flex-col items-center justify-center gap-md p-2xl rounded-radius-xl text-center`
 *   - 패딩: `32px`(`p-2xl`), 섹션 간격: `16px`(`gap-md`), 코너: `14px`(`rounded-radius-xl`)
 * - `Variant` (4종 + 호환 alias `dashed`):
 *   | variant        | 배경/테두리 |
 *   |----------------|-------------|
 *   | default        | 투명, 테두리 없음 |
 *   | outline        | `bg-card border border-border` (1px 실선, 그림자 없음) |
 *   | background     | `bg-muted` (`#f5f5f5`) |
 *   | outline-dashed | `bg-card border border-dashed border-border` (1px 점선) |
 *   | dashed         | `outline-dashed` 호환 alias |
 * - 슬롯 구조:
 *   - `media`: 상단 자유 미디어 슬롯 (`Avatar`, `AvatarGroup`, 커스텀 `Slot` 등 래퍼 없이 직접 렌더)
 *   - `icon`: 상단 장식 아이콘 슬롯 (`32×32` `rounded-radius-sm bg-muted`, 내부 `20×20` 아이콘; `icon={null}` 시 숨김)
 *   - `title`: `text-base font-medium text-foreground` (`16/24 w500`)
 *   - `description`: `text-sm font-normal text-muted-foreground` (`14/20 w400`), 제목과 `gap-2xs`(4px)
 *   - `children`: 중앙 정렬 버튼 그룹 (`flex flex-wrap items-center justify-center gap-xs`)
 *   - `link`: 버튼 그룹 하단 보조 링크 액션 (`Button variant="link"` 등)
 *
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1999-15672
 */
const emptyVariants = cva(
  "flex flex-col items-center justify-center gap-md rounded-radius-xl p-2xl text-center transition-colors",
  {
    variants: {
      variant: {
        default: "",
        outline: "border border-border bg-card",
        background: "bg-muted",
        "outline-dashed": "border border-dashed border-border bg-card",
        dashed: "border border-dashed border-border bg-card",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface EmptyProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title">,
    VariantProps<typeof emptyVariants> {
  /** 상단 커스텀 미디어 슬롯 (Avatar, AvatarGroup, 커스텀 요소 등 래퍼 없이 직접 렌더) */
  media?: React.ReactNode;
  /** 상단 장식 아이콘 (32×32 rounded-radius-sm bg-muted 박스 내부에 렌더; null 전달 시 숨김) */
  icon?: React.ReactNode;
  /** 제목 (16/24 w500) */
  title?: React.ReactNode;
  /** 제목 커스텀 클래스 (예: 404 예시의 `text-primary`) */
  titleClassName?: string;
  /** 설명 문구 (14/20 w400) */
  description?: React.ReactNode;
  /** 설명 표시 여부 */
  showDescription?: boolean;
  /** 액션 버튼 행 표시 여부 */
  showButtons?: boolean;
  /** 버튼 그룹 하단 보조 링크 액션 (Figma Empty 하단 `Link` 슬롯) */
  link?: React.ReactNode;
}

const Empty = React.forwardRef<HTMLDivElement, EmptyProps>(
  (
    {
      className,
      variant,
      media,
      icon,
      title,
      titleClassName,
      description,
      showDescription = true,
      showButtons = true,
      link,
      children,
      ...props
    },
    ref
  ) => {
    const showDefaultIconBox = media === undefined && icon !== null;

    return (
      <div
        ref={ref}
        className={cn(emptyVariants({ variant }), className)}
        data-node-id="1999:15672"
        {...props}
      >
        {/* Media Slot */}
        {media !== undefined ? (
          media !== null ? (
            <div className="flex items-center justify-center">{media}</div>
          ) : null
        ) : showDefaultIconBox ? (
          <div className="flex size-2xl items-center justify-center rounded-radius-sm bg-muted text-foreground [&_svg]:size-lg">
            {icon ?? <CloseIcon className="size-lg text-muted-foreground" />}
          </div>
        ) : null}

        {/* Content Header */}
        {title != null || (showDescription && description != null) ? (
          <div className="flex flex-col items-center gap-2xs self-stretch">
            {title != null ? (
              <div
                className={cn(
                  "text-base font-medium text-foreground",
                  titleClassName
                )}
              >
                {title}
              </div>
            ) : null}
            {showDescription && description != null ? (
              <div className="text-sm font-normal text-muted-foreground">
                {description}
              </div>
            ) : null}
          </div>
        ) : null}

        {/* Button Group / Custom Content */}
        {showButtons && children != null ? (
          <div className="flex flex-wrap items-center justify-center gap-xs">
            {children}
          </div>
        ) : null}

        {/* Bottom Link Slot */}
        {link != null ? (
          <div className="flex items-center justify-center">{link}</div>
        ) : null}
      </div>
    );
  }
);
Empty.displayName = "Empty";

export { Empty, emptyVariants };
