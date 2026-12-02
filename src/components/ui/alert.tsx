import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { InfoIcon, AlertCircleIcon, CloseIcon } from "./icons";

/**
 * Alert — P.V UI Kit Alert (Node 1953:32858, Page 1953:9000).
 *
 * Figma P.V UI Kit 1:1 스펙:
 * - 카드: bg-card(#ffffff), border-border(#e5e5e5), rounded-radius(10px), px-3 py-2(8px 12px)
 * - 레이아웃: Horizontal center, gap-4(16px) / Icon+Content: gap-3(12px) / Content: gap-0.5(2px)
 * - 타이포: Title 14px/20px font-medium(500), Description 14px/20px font-normal(400)
 * - 속성 매핑: Type(neutral|error), Show Title(title), Show Description(description), Icon(icon), Show Button(action)
 *
 * 상태 진리표 (Type → 렌더 결과):
 * | type    | 카드 배경 / 테두리         | 아이콘 색         | Title 색          | Description 색        |
 * |---------|---------------------------|------------------|-------------------|-----------------------|
 * | neutral | bg-card / border-border   | text-foreground  | text-foreground   | text-muted-foreground |
 * | error   | bg-card / border-border   | text-destructive | text-destructive  | text-destructive      |
 *
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-32858
 */
const alertVariants = cva(
  "relative flex w-full items-center justify-between gap-4 rounded-radius border border-border bg-card px-3 py-2 text-sm transition-colors",
  {
    variants: {
      type: {
        neutral:
          "text-foreground [&_[data-alert-icon]]:text-foreground [&_[data-alert-title]]:text-foreground [&_[data-alert-description]]:text-muted-foreground",
        error:
          "text-destructive [&_[data-alert-icon]]:text-destructive [&_[data-alert-title]]:text-destructive [&_[data-alert-description]]:text-destructive",
      },
    },
    defaultVariants: { type: "neutral" },
  }
);

export function StatusIcon({
  type,
}: {
  type: NonNullable<VariantProps<typeof alertVariants>["type"]>;
}) {
  if (type === "error") return <AlertCircleIcon className="size-4" />;
  return <InfoIcon className="size-4" />;
}

export interface AlertProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title">,
    VariantProps<typeof alertVariants> {
  /** 제목 텍스트 (Figma "Show Title" / "Title") */
  title?: React.ReactNode;
  /** 설명 텍스트 (Figma "Show Description" / "Description") */
  description?: React.ReactNode;
  /** 커스텀 아이콘 (Figma "Icon" instance swap, false 전달 시 숨김) */
  icon?: React.ReactNode | false;
  /** 우측 액션 버튼 슬롯 (Figma "Show Button" — Button size="xs" variant="outline" 권장) */
  action?: React.ReactNode;
  /** 선택적 닫기 핸들러 */
  onClose?: () => void;
}

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      className,
      type = "neutral",
      title,
      description,
      icon,
      action,
      onClose,
      children,
      ...props
    },
    ref
  ) => {
    const resolvedType = type ?? "neutral";
    const contentText = title ?? children;
    const subText = title ? (description ?? children) : description;
    const hasRightSlot = Boolean(action || onClose);

    return (
      <div
        ref={ref}
        role="alert"
        data-node-id="1953:32858"
        data-type={resolvedType}
        className={cn(alertVariants({ type: resolvedType }), className)}
        {...props}
      >
        <div className="flex min-w-0 flex-1 items-start gap-3">
          {icon !== false && (
            <span
              data-alert-icon
              className="inline-flex shrink-0 pt-0.5 [&>svg]:size-4"
            >
              {icon ?? <StatusIcon type={resolvedType} />}
            </span>
          )}
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            {contentText != null && (
              <p
                data-alert-title
                className="text-sm font-medium"
              >
                {contentText}
              </p>
            )}
            {subText != null && subText !== contentText && (
              <p
                data-alert-description
                className="text-sm font-normal [&_a]:underline [&_a]:underline-offset-2"
              >
                {subText}
              </p>
            )}
          </div>
        </div>

        {hasRightSlot && (
          <div className="flex shrink-0 items-center gap-2">
            {action}
            {onClose && (
              <button
                type="button"
                aria-label="알림 닫기"
                onClick={onClose}
                className="-mr-1 rounded-radius-sm p-1 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <CloseIcon className="size-3.5" />
              </button>
            )}
          </div>
        )}
      </div>
    );
  }
);
Alert.displayName = "Alert";

export { Alert, alertVariants };
