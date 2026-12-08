import * as React from "react";
import { cn } from "../../lib/utils";
import {
  CheckCircleIcon,
  AlertCircleIcon,
  AlertTriangleIcon,
  InfoIcon,
  CloseIcon,
} from "./icons";
import { Spinner } from "./spinner";
import { IconButton } from "./button";

/**
 * Toast / Sonner — P.V UI Kit Sonner (Node 2047:14542 & 2047:14610, Page 2047:14487).
 *
 * P.V UI Kit 1:1 스펙:
 * - 카드: w-full max-w-[356px], p-md(16px), rounded-radius(10px), bg-background, border-border, shadow-sm
 * - Sonner Content (2047:14610): Simple / Loading / Line and button / Lines and button
 *   - 가로 간격 gap-sm(12px), 세로 텍스트 간격 gap-2xs(4px)
 *   - Line 1: 14/20px w500 text-foreground, Line 2: 12/16px w400 text-muted-foreground
 *   - Loading: 16×16 Spinner, Content Icon: 20×20
 * - Stack: 1 Level / 2 Levels / 3 Levels × Order: Bottom to Top / Top to Bottom
 */
export interface ToastProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** 알림 제목 (Line 1) */
  title?: React.ReactNode;
  /** 보조 설명 (Line 2) */
  description?: React.ReactNode;
  /** 토스트 유형 */
  type?: "default" | "success" | "info" | "warning" | "error" | "loading";
  /** 커스텀 아이콘 (false 전달 시 아이콘 숨김) */
  icon?: React.ReactNode | false;
  /** 우측 액션 버튼 슬롯 */
  action?: React.ReactNode;
  /** 닫기 핸들러 */
  onClose?: () => void;
  /** 스택 깊이 (P.V UI Kit Stack: 1 / 2 / 3 Levels) */
  stack?: 1 | 2 | 3;
  /** 스택 쌓임 방향 (P.V UI Kit Order: Bottom to Top / Top to Bottom) */
  order?: "bottom-to-top" | "top-to-bottom";
}

const statusIcons: Record<NonNullable<ToastProps["type"]>, React.ReactNode> = {
  default: null,
  success: <CheckCircleIcon className="size-lg text-success" />,
  error: <AlertCircleIcon className="size-lg text-destructive" />,
  warning: <AlertTriangleIcon className="size-lg text-warning" />,
  info: <InfoIcon className="size-lg text-info" />,
  loading: <Spinner size="sm" className="text-foreground" />,
};

const Toast = React.forwardRef<HTMLDivElement, ToastProps>(
  (
    {
      className,
      type = "default",
      title,
      description,
      icon,
      action,
      onClose,
      stack = 1,
      order = "bottom-to-top",
      children,
      ...props
    },
    ref
  ) => {
    let resolvedIcon: React.ReactNode = null;
    if (icon !== false) {
      resolvedIcon = icon ?? statusIcons[type];
    }

    const contentText = title ?? children;
    const subText = title ? (description ?? children) : description;
    const hasSubText = subText != null && subText !== contentText && subText !== "";
    const isLoadingIcon = type === "loading" && icon === undefined;

    const card = (
      <div
        ref={ref}
        role="status"
        aria-live="polite"
        data-slot="sonner"
        data-node-id="2047:14542"
        className={cn(
          "pointer-events-auto relative z-20 flex w-full max-w-[356px] items-center gap-sm rounded-radius border border-border bg-background p-md shadow-sm",
          "transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
          className
        )}
        {...props}
      >
        <div
          className={cn(
            "flex min-w-0 flex-1 gap-sm",
            hasSubText ? "items-start" : "items-center"
          )}
        >
          {resolvedIcon && (
            <span
              data-slot="sonner-icon"
              className={cn(
                "inline-flex shrink-0 items-center justify-center text-foreground",
                isLoadingIcon ? "[&>svg]:size-md" : "[&>svg]:size-lg",
                hasSubText && isLoadingIcon && "mt-3xs"
              )}
            >
              {resolvedIcon}
            </span>
          )}

          <div
            data-slot="sonner-content"
            data-node-id="2047:14610"
            className="flex min-w-0 flex-1 flex-col gap-2xs"
          >
            {contentText != null && (
              <p className="text-sm font-medium leading-5 text-foreground">{contentText}</p>
            )}
            {hasSubText && (
              <p className="text-xs font-normal leading-4 text-muted-foreground">{subText}</p>
            )}
          </div>
        </div>

        {action && (
          <div data-slot="sonner-action" className="shrink-0">
            {action}
          </div>
        )}

        {onClose && (
          <IconButton
            variant="ghost"
            size="xs"
            aria-label="닫기"
            onClick={onClose}
            icon={<CloseIcon className="size-3.5" />}
            className="size-lg rounded-radius-sm text-muted-foreground hover:bg-muted hover:text-foreground [&_svg]:size-3.5"
          />
        )}
      </div>
    );

    const resolvedStack = stack === 2 || stack === 3 ? stack : 1;

    if (resolvedStack <= 1) {
      return card;
    }

    const isBottomToTop = order === "bottom-to-top";

    return (
      <div
        data-slot="sonner-stack"
        data-stack={resolvedStack}
        data-order={order}
        className={cn(
          "relative w-full max-w-[356px]",
          resolvedStack === 2 && (isBottomToTop ? "pt-[15px]" : "pb-[15px]"),
          resolvedStack === 3 && (isBottomToTop ? "pt-[30px]" : "pb-[30px]")
        )}
      >
        {resolvedStack === 3 && (
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute left-md right-md z-0 h-[52px] rounded-radius border border-border bg-background shadow-sm",
              isBottomToTop ? "top-0" : "bottom-0"
            )}
          />
        )}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute left-xs right-xs z-10 h-[52px] rounded-radius border border-border bg-background shadow-sm",
            isBottomToTop
              ? resolvedStack === 3
                ? "top-[15px]"
                : "top-0"
              : resolvedStack === 3
                ? "bottom-[15px]"
                : "bottom-0"
          )}
        />
        {card}
      </div>
    );
  }
);
Toast.displayName = "Toast";

export type SonnerProps = ToastProps;
export { Toast, Toast as Sonner };
