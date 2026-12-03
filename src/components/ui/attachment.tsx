import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { RotateCw } from "lucide-react";
import { cn } from "../../lib/utils";
import { CloseIcon, DownloadIcon, InfoIcon } from "./icons";

export type AttachmentOrientation = "horizontal" | "vertical";
export type AttachmentSize = "default" | "small" | "xsmall";
export type AttachmentState = "default" | "idle" | "error" | "send";
export type AttachmentMediaType = "icon" | "image" | "destructive";
export type AttachmentActionVariant = "ghost" | "secondary";

/**
 * AttachmentCard — P.V UI Kit Attachment (Page `2229:14123`, Frame `2229:15036`).
 * - `Attachment Card Horizontal` (`2229:15062`): `Size` (`default` 56px / `small` 46px / `xsmall` 40px) × `State` (`default` / `idle` / `error` / `send`)
 * - `Attachment Card Vertical` (`2229:15226`): `118×164` (`default` / `idle` / `error`), `118×118` (`send` — 미디어 전용)
 *
 * Figma P.V UI Kit 1:1 스펙 (`PUB=2428280273298549984`):
 * - 공통 카드 표면: `bg-card`(#ffffff), `border border-border`(#e5e5e5), `State=Error` 시 `border-destructive/30`(#dc2626 + #ffffff@0.7)
 * - Horizontal 사이즈:
 *   - `default`: 너비 `290px`, 높이 `56px`, `p-xs`(8px), `gap-xs`(8px), `rounded-radius-xl`(14px), 미디어 `40×40`(`rounded-radius-lg`), 타이틀 `14/20 w600`, 설명 `12/16 w400`
 *   - `small`: 너비 `290px`, 높이 `46px`, `p-1.5`(6px), `gap-2.5`(10px), `rounded-radius-xl`(14px), 미디어 `32×32`(`rounded-radius-lg`), 타이틀 `12/16 w600`, 설명 `12/16 w400`
 *   - `xsmall`: 너비 `290px`, 높이 `40px`, `p-1.5`(6px), `gap-1.5`(6px), `rounded-radius-lg`(10px), 미디어 `28×28`(`rounded-radius-md`), 타이틀 `12/16 w600` (설명 기본 숨김)
 * - Vertical: 너비 `118px`, `p-xs`(8px), `gap-xs`(8px), `rounded-radius-xl`(14px), 미디어 `102×102`(`rounded-radius-lg`, 아이콘 `24×24`), 타이틀 `14/20 w600`, 설명 `12/16 w400`
 *
 * 상태 진리표 (`orientation` × `state` → 스타일·슬롯):
 * | orientation | state   | 테두리                | 미디어 기본 타입  | 타이틀 / 설명 색                         | 기본 액션 슬롯 |
 * |-------------|---------|-----------------------|-------------------|------------------------------------------|----------------|
 * | horizontal  | default | `border-border`       | `icon` / `image`  | `text-foreground` / `text-muted-foreground` | Ghost 2종 (`retry` + `remove`) |
 * | horizontal  | idle    | `border-border`       | `icon` / `image`  | `text-foreground` / `text-muted-foreground` | Ghost 2종 (`retry` + `remove`) |
 * | horizontal  | error   | `border-destructive/30` | `destructive`   | `text-foreground` / `text-destructive`   | Ghost 2종 (`retry` + `remove`) |
 * | horizontal  | send    | `border-border`       | `icon` / `image`  | `text-foreground` / `text-muted-foreground` | Secondary 1종 (`download`) |
 * | vertical    | default/idle | `border-border`  | `icon` / `image`  | `text-foreground` / `text-muted-foreground` | 선택적 오버레이 |
 * | vertical    | error   | `border-destructive/30` | `destructive`   | `text-foreground` / `text-destructive`   | 선택적 오버레이 |
 * | vertical    | send    | `border-border`       | `image` (102×102) | 텍스트 블록 숨김 (`118×118`)              | 없음 |
 *
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=2229-15036
 */
const attachmentCardVariants = cva(
  "group relative border bg-card text-card-foreground transition-colors",
  {
    variants: {
      orientation: {
        horizontal: "flex w-full max-w-[290px] flex-row items-center",
        vertical: "flex w-[118px] flex-col gap-xs rounded-radius-xl p-xs",
      },
      size: {
        default: "",
        small: "",
        xsmall: "",
      },
      state: {
        default: "border-border",
        idle: "border-border",
        error: "border-destructive/30",
        send: "border-border",
      },
    },
    compoundVariants: [
      { orientation: "horizontal", size: "default", className: "gap-xs rounded-radius-xl p-xs" },
      { orientation: "horizontal", size: "small", className: "gap-2.5 rounded-radius-xl p-1.5" },
      { orientation: "horizontal", size: "xsmall", className: "gap-1.5 rounded-radius-lg p-1.5" },
    ],
    defaultVariants: {
      orientation: "horizontal",
      size: "default",
      state: "default",
    },
  }
);

const attachmentMediaVariants = cva(
  "relative flex shrink-0 select-none items-center justify-center overflow-hidden transition-colors",
  {
    variants: {
      variant: {
        horizontal: "",
        vertical: "h-[102px] w-[102px] rounded-radius-lg [&>svg]:size-xl",
      },
      size: {
        default: "",
        small: "",
        xsmall: "",
      },
      type: {
        icon: "bg-secondary text-foreground",
        image: "bg-secondary text-foreground",
        destructive: "bg-destructive/10 text-destructive",
      },
    },
    compoundVariants: [
      {
        variant: "horizontal",
        size: "default",
        className: "size-3xl rounded-radius-lg [&>svg]:size-md",
      },
      {
        variant: "horizontal",
        size: "small",
        className: "size-2xl rounded-radius-lg [&>svg]:size-md",
      },
      {
        variant: "horizontal",
        size: "xsmall",
        className: "size-7 rounded-radius-md [&>svg]:size-3.5",
      },
    ],
    defaultVariants: {
      variant: "horizontal",
      size: "default",
      type: "icon",
    },
  }
);

const attachmentActionVariants = cva(
  "inline-flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-radius-md text-foreground outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-sm",
  {
    variants: {
      variant: {
        ghost: "bg-transparent hover:bg-foreground/5",
        secondary: "bg-secondary hover:bg-secondary/80",
      },
    },
    defaultVariants: {
      variant: "ghost",
    },
  }
);

export interface AttachmentCardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof attachmentCardVariants> {
  /** 배치 방향 (`horizontal` | `vertical`) */
  orientation?: AttachmentOrientation;
  /** 가로형 크기 (`default` 56px | `small` 46px | `xsmall` 40px) */
  size?: AttachmentSize;
  /** 상태 (`default` | `idle` | `error` | `send`) */
  state?: AttachmentState;
  /** 파일 제목 */
  title?: string;
  /** 보조 설명 (예: `"Description · 5.4 MB"`) */
  description?: string;
  /** 이미지 썸네일 URL */
  src?: string;
  /** 미디어 슬롯 타입 (`icon` | `image` | `destructive`) */
  mediaType?: AttachmentMediaType;
  /** 커스텀 미디어 아이콘 */
  mediaIcon?: React.ReactNode;
  /** Figma "Show media" */
  showMedia?: boolean;
  /** Figma "Show description" (`horizontal` + `xsmall` 및 `vertical` + `send`에서는 기본 숨김) */
  showDescription?: boolean;
  /** Figma "Show Actions" */
  showActions?: boolean;
  /** 업로드 진행률(0~100, 선택적 확장 표시) */
  progress?: number;
  /** 재시도/보조 액션 (`Action 2`, `default`/`idle`/`error` 상태) */
  onRetry?: () => void;
  /** 다운로드 액션 (`Action 1`, `send` 상태에서 Secondary 22×22 버튼으로 표시) */
  onDownload?: () => void;
  /** 삭제 액션 (`Action 1`, `default`/`idle`/`error` 상태) */
  onRemove?: () => void;
  /** 커스텀 액션 영역 */
  actions?: React.ReactNode;
}

export const AttachmentCard = React.forwardRef<HTMLDivElement, AttachmentCardProps>(
  (
    {
      orientation = "horizontal",
      size = "default",
      state = "default",
      title = "Attachment title",
      description = "Description · 5.4 MB",
      src,
      mediaType,
      mediaIcon,
      showMedia = true,
      showDescription,
      showActions = true,
      progress,
      onRetry,
      onDownload,
      onRemove,
      actions,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const isHorizontal = orientation === "horizontal";
    const isVerticalSend = !isHorizontal && state === "send";

    // Figma 진리표에 따라 Error 상태의 비-이미지 미디어는 자동으로 destructive 틴트 적용
    const resolvedMediaType: AttachmentMediaType =
      mediaType ??
      (src
        ? "image"
        : state === "error"
          ? "destructive"
          : isVerticalSend
            ? "image"
            : "icon");

    const resolvedShowDescription =
      showDescription ?? (isHorizontal ? size !== "xsmall" : !isVerticalSend);

    if (children) {
      return (
        <div
          ref={ref}
          data-node-id={isHorizontal ? "2229:15062" : "2229:15226"}
          data-state={state}
          data-orientation={orientation}
          data-size={size}
          className={cn(attachmentCardVariants({ orientation, size, state }), className)}
          {...props}
        >
          {children}
        </div>
      );
    }

    const renderHorizontalActions = () => {
      if (!isHorizontal || !showActions) return null;
      if (actions) {
        return <AttachmentActions>{actions}</AttachmentActions>;
      }
      if (state === "send") {
        if (!onDownload) return null;
        return (
          <AttachmentActions>
            <AttachmentAction
              variant="secondary"
              icon={<DownloadIcon />}
              onClick={(e) => {
                e.stopPropagation();
                onDownload();
              }}
              aria-label="Download"
            />
          </AttachmentActions>
        );
      }
      const secondaryActionHandler = onRetry ?? onDownload;
      if (!secondaryActionHandler && !onRemove) return null;
      return (
        <AttachmentActions>
          {secondaryActionHandler && (
            <AttachmentAction
              variant="ghost"
              icon={onRetry ? <RotateCw /> : <DownloadIcon />}
              onClick={(e) => {
                e.stopPropagation();
                secondaryActionHandler();
              }}
              aria-label={onRetry ? "Retry" : "Download"}
            />
          )}
          {onRemove && (
            <AttachmentAction
              variant="ghost"
              icon={<CloseIcon />}
              onClick={(e) => {
                e.stopPropagation();
                onRemove();
              }}
              aria-label="Remove"
            />
          )}
        </AttachmentActions>
      );
    };

    const renderVerticalOverlayActions = () => {
      if (isHorizontal || isVerticalSend || !showActions) return null;
      if (!actions && !onRetry && !onDownload && !onRemove) return null;
      return (
        <div className="absolute right-2xs top-2xs flex items-center gap-0">
          {actions ?? (
            <>
              {(onRetry ?? onDownload) && (
                <AttachmentAction
                  variant="secondary"
                  icon={onRetry ? <RotateCw /> : <DownloadIcon />}
                  onClick={(e) => {
                    e.stopPropagation();
                    (onRetry ?? onDownload)?.();
                  }}
                  aria-label={onRetry ? "Retry" : "Download"}
                />
              )}
              {onRemove && (
                <AttachmentAction
                  variant="secondary"
                  icon={<CloseIcon />}
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemove();
                  }}
                  aria-label="Remove"
                />
              )}
            </>
          )}
        </div>
      );
    };

    const titleSizeClass =
      !isHorizontal || size === "default" ? "text-sm font-semibold" : "text-xs font-semibold";

    return (
      <div
        ref={ref}
        data-node-id={isHorizontal ? "2229:15062" : "2229:15226"}
        data-state={state}
        data-orientation={orientation}
        data-size={size}
        className={cn(attachmentCardVariants({ orientation, size, state }), className)}
        {...props}
      >
        {showMedia && (
          <AttachmentMedia
            type={resolvedMediaType}
            size={size}
            variant={orientation}
            src={src}
            icon={mediaIcon}
          >
            {renderVerticalOverlayActions()}
          </AttachmentMedia>
        )}

        {!isVerticalSend && (
          <AttachmentContent>
            <span className={cn("truncate text-foreground", titleSizeClass)}>{title}</span>
            {resolvedShowDescription && (
              <span
                className={cn(
                  "truncate text-xs font-normal",
                  state === "error" ? "text-destructive" : "text-muted-foreground"
                )}
              >
                {state === "send" && typeof progress === "number"
                  ? `Uploading ${progress}%`
                  : description}
              </span>
            )}
            {state === "send" && typeof progress === "number" && (
              <div className="mt-3xs h-2xs w-full overflow-hidden rounded-radius-full bg-secondary">
                <div
                  className="h-full bg-primary transition-all duration-200"
                  style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
                />
              </div>
            )}
          </AttachmentContent>
        )}

        {renderHorizontalActions()}
      </div>
    );
  }
);
AttachmentCard.displayName = "AttachmentCard";

export interface AttachmentMediaProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof attachmentMediaVariants> {
  /** 미디어 타입 (`icon` | `image` | `destructive`) */
  type?: AttachmentMediaType;
  /** 가로형 크기 (`default` 40px | `small` 32px | `xsmall` 28px) */
  size?: AttachmentSize;
  /** 방향 (`horizontal` | `vertical` 102×102) */
  variant?: AttachmentOrientation;
  /** 이미지 URL (`type="image"` 에서 생략 시 체크무늬 플레이스홀더 표시) */
  src?: string;
  /** 아이콘 노드 (기본 Figma `InfoIcon`) */
  icon?: React.ReactNode;
}

/**
 * AttachmentMedia — Figma `Attachment Media Horizontal` (`2229:15194`) & `Attachment Media Vertical` (`2229:15257`).
 */
export const AttachmentMedia = React.forwardRef<HTMLDivElement, AttachmentMediaProps>(
  (
    {
      type = "icon",
      size = "default",
      variant = "horizontal",
      src,
      icon,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const isImage = Boolean(src || type === "image");

    return (
      <div
        ref={ref}
        data-node-id={variant === "vertical" ? "2229:15257" : "2229:15194"}
        data-type={type}
        data-variant={variant}
        data-size={size}
        className={cn(attachmentMediaVariants({ variant, size, type }), className)}
        {...props}
      >
        {isImage ? (
          src ? (
            <img
              src={src}
              alt="attachment preview"
              className="h-full w-full object-cover"
            />
          ) : (
            <div
              aria-hidden="true"
              className="h-full w-full bg-[repeating-conic-gradient(rgb(var(--border))_0%_25%,rgb(var(--card))_0%_50%)] bg-[length:12px_12px]"
            />
          )
        ) : (
          icon ?? <InfoIcon />
        )}
        {children}
      </div>
    );
  }
);
AttachmentMedia.displayName = "AttachmentMedia";

export interface AttachmentActionProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof attachmentActionVariants> {
  /** 아이콘 노드 (`12×12`) */
  icon?: React.ReactNode;
  /** Figma 버튼 스타일: `"ghost"` (기본) | `"secondary"` (`State=Send` 다운로드 버튼) */
  variant?: AttachmentActionVariant;
}

/**
 * AttachmentAction — 첨부 카드 우측 `22×22` Extra small 아이콘 버튼 (`Icon Button xs`).
 */
export const AttachmentAction = React.forwardRef<
  HTMLButtonElement,
  AttachmentActionProps
>(({ icon, variant = "ghost", className, children, ...props }, ref) => (
  <button
    ref={ref}
    type="button"
    data-variant={variant}
    className={cn(attachmentActionVariants({ variant }), className)}
    {...props}
  >
    {icon ?? children}
  </button>
));
AttachmentAction.displayName = "AttachmentAction";

/** AttachmentActions — 첨부 카드 우측 액션 버튼 컨테이너 (`gap-0`). */
export const AttachmentActions = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("ml-auto flex shrink-0 items-center gap-0", className)}
    {...props}
  />
));
AttachmentActions.displayName = "AttachmentActions";

/** AttachmentContent — 제목/설명 텍스트 스택 (`gap-3xs` 2px). */
export const AttachmentContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex min-w-0 flex-1 flex-col justify-center gap-3xs", className)}
    {...props}
  />
));
AttachmentContent.displayName = "AttachmentContent";

/** AttachmentTitle — 첨부 제목 (`14/20 w600`, `text-foreground`). */
export const AttachmentTitle = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    className={cn("truncate text-sm font-semibold text-foreground", className)}
    {...props}
  />
));
AttachmentTitle.displayName = "AttachmentTitle";

/** AttachmentDescription — 첨부 설명 (`12/16 w400`, `text-muted-foreground`). */
export const AttachmentDescription = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    className={cn("truncate text-xs font-normal text-muted-foreground", className)}
    {...props}
  />
));
AttachmentDescription.displayName = "AttachmentDescription";

