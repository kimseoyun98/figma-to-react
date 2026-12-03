import * as React from "react";
import { cva } from "class-variance-authority";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "./dialog";
import { Button } from "./button";
import { useControllableOpen } from "./overlay";
import { InfoIcon, TrashIcon } from "./icons";
import { cn } from "../../lib/utils";

export type AlertDialogVariant = "regular" | "destructive";
export type AlertDialogSize = "regular" | "small";
export type AlertDialogFooterOrientation = "horizontal" | "vertical";
export type AlertDialogFooterLayout = "hug" | "fill";

/**
 * AlertDialog — P.V UI Kit Alert Dialog (ComponentSet `1953:32398`, `.Alert Dialog Footer` `1953:32452`, Page `1953:9001`).
 * - `Size=Regular, Variant=Regular` (`1953:32399`, 384px)
 * - `Size=Regular, Variant=Destructive` (`1953:32406`, 384px)
 * - `Size=Small, Variant=Regular` (`1953:32413`, 340px)
 * - `Size=Small, Variant=Destructive` (`1953:32419`, 340px)
 *
 * Figma P.V UI Kit 1:1 스펙 (`PUB=2428280273298549984`):
 * - 카드: `bg-card`(#ffffff), `border-border`(#e5e5e5, 1px), `rounded-radius-xl`(14px), `shadow-lg`, `overflow-hidden`
 * - 너비: `size="regular"` `max-w-sm`(384px), `size="small"` `max-w-[340px]`(340px)
 * - 본문(`AL`): `p-md`(16px), `gap-md`(16px) — `regular`는 가로 배치·좌측 정렬, `small`은 세로 중앙 정렬
 * - 장식 아이콘(`Decorative Icon (OC)`): `size-3xl`(40×40), `rounded-radius-lg`(10px), 내부 아이콘 `size-xl`(24×24)
 *   - `regular`: `bg-secondary text-foreground`(#f5f5f5 / #000000)
 *   - `destructive`: `bg-destructive/15 text-destructive`(#dc2626 15% 틴트 / #dc2626)
 * - 타이포: Title `text-base font-medium text-foreground`(16/24 w500), Description `text-sm font-normal text-muted-foreground`(14/20 w400)
 * - 푸터(`.Alert Dialog Footer` `1953:32452`): `p-md`(16px), `bg-muted`(#f5f5f5), `border-t border-border`, 버튼 간격 `gap-xs`(8px), 버튼 `size="default"`(32px)
 *   - Cancel: `variant="outline"` / Action: `regular` → `variant="primary"`, `destructive` → `variant="destructive"`
 *
 * 상태 진리표 (`size` × `variant` × `footerOrientation` / `footerLayout` → 렌더 결과):
 * | size    | 너비  | 본문 정렬          | 기본 푸터 레이아웃 (`footerLayout`) |
 * |---------|-------|--------------------|------------------------------------|
 * | regular | 384px | 좌측 정렬 (가로 아이콘) | `hug` (우측 정렬, 내용 너비)        |
 * | small   | 340px | 중앙 정렬 (상단 아이콘) | `fill` (가로 50:50 균등 / 세로 100%) |
 *
 * | variant     | 장식 아이콘 배경/색                   | Action 버튼 variant |
 * |-------------|---------------------------------------|---------------------|
 * | regular     | `bg-secondary` / `text-foreground`    | `primary` (#1e3a8a) |
 * | destructive | `bg-destructive/15` / `text-destructive` | `destructive` (틴트 레드) |
 *
 * | footerOrientation | 버튼 배치 (`gap-xs` 8px)            |
 * |-------------------|-------------------------------------|
 * | horizontal (기본) | 좌 Cancel · 우 Action (`hug`/`fill`) |
 * | vertical (모바일) | 상 Cancel · 하 Action (`w-full`)     |
 *
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-32398
 */
const alertDialogPanelVariants = cva(
  "relative flex w-full flex-col overflow-hidden rounded-radius-xl border border-border bg-card text-foreground shadow-lg outline-none",
  {
    variants: {
      size: {
        regular: "max-w-sm",
        small: "max-w-[340px]",
      },
    },
    defaultVariants: { size: "regular" },
  }
);

const alertDialogDecorativeIconVariants = cva(
  "flex size-3xl shrink-0 items-center justify-center rounded-radius-lg [&>svg]:size-xl",
  {
    variants: {
      variant: {
        regular: "bg-secondary text-foreground",
        destructive: "bg-destructive/15 text-destructive",
      },
    },
    defaultVariants: { variant: "regular" },
  }
);

export interface AlertDialogSharedProps {
  /** 제목 텍스트 (Figma "Title") */
  title: React.ReactNode;
  /** 설명 텍스트 (Figma "Text") */
  description?: React.ReactNode;
  /** 취소 버튼 라벨 */
  cancelText?: React.ReactNode;
  /** 확인/실행 버튼 라벨 */
  actionText?: React.ReactNode;
  /** 확인 버튼 콜백 */
  onAction?: () => void;
  /** 취소 버튼 콜백 */
  onCancel?: () => void;
  /** Figma "Variant": `"regular"` | `"destructive"` (기본 `"regular"`) */
  variant?: AlertDialogVariant;
  /** 하위 호환 별칭 — `true`일 때 `variant="destructive"`로 동작 */
  destructive?: boolean;
  /** Figma "Size": `"regular"`(384px, 좌측 정렬) | `"small"`(340px, 중앙 정렬). 기본 `"regular"` */
  size?: AlertDialogSize;
  /** Figma "Show decorative icon" (기본 `false`) */
  showIcon?: boolean;
  /** 커스텀 장식 아이콘 (24×24 권장, 전달 시 `showIcon`과 함께 또는 단독 표시) */
  icon?: React.ReactNode;
  /** Figma `.Alert Dialog Footer` "Orientation": `"horizontal"` | `"vertical"` (기본 `"horizontal"`) */
  footerOrientation?: AlertDialogFooterOrientation;
  /** Figma `.Alert Dialog Footer` "Layout": `"hug"` | `"fill"` (미지정 시 `small`→`"fill"`, `regular`→`"hug"`) */
  footerLayout?: AlertDialogFooterLayout;
  /** 패널에 병합되는 클래스 */
  className?: string;
  /** 본문 추가 콘텐츠 */
  children?: React.ReactNode;
}

export interface AlertDialogProps extends AlertDialogSharedProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export interface AlertDialogPanelProps
  extends AlertDialogSharedProps,
    Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {}

function renderAlertDialogInner({
  title,
  description,
  cancelText,
  actionText,
  onAction,
  onCancel,
  resolvedVariant,
  size,
  showIcon,
  icon,
  footerOrientation,
  resolvedFooterLayout,
  children,
  inDialog,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  cancelText: React.ReactNode;
  actionText: React.ReactNode;
  onAction?: () => void;
  onCancel?: () => void;
  resolvedVariant: AlertDialogVariant;
  size: AlertDialogSize;
  showIcon: boolean;
  icon?: React.ReactNode;
  footerOrientation: AlertDialogFooterOrientation;
  resolvedFooterLayout: AlertDialogFooterLayout;
  children?: React.ReactNode;
  inDialog: boolean;
}) {
  const shouldShowIcon = showIcon || icon != null;
  const decorativeIcon = shouldShowIcon ? (
    <span
      data-alert-dialog-icon
      className={alertDialogDecorativeIconVariants({ variant: resolvedVariant })}
    >
      {icon ??
        (resolvedVariant === "destructive" ? (
          <TrashIcon size={24} />
        ) : (
          <InfoIcon size={24} />
        ))}
    </span>
  ) : null;

  const titleClass = cn(
    "text-base font-medium leading-6 tracking-normal text-foreground",
    size === "small" ? "text-center" : "text-left"
  );
  const descClass = cn(
    "text-sm font-normal text-muted-foreground",
    size === "small" ? "text-center" : "text-left"
  );

  const titleNode = inDialog ? (
    <DialogTitle data-alert-dialog-title className={titleClass}>
      {title}
    </DialogTitle>
  ) : (
    <h2 data-alert-dialog-title className={titleClass}>
      {title}
    </h2>
  );

  const descNode =
    description != null ? (
      inDialog ? (
        <DialogDescription data-alert-dialog-description className={descClass}>
          {description}
        </DialogDescription>
      ) : (
        <p data-alert-dialog-description className={descClass}>
          {description}
        </p>
      )
    ) : null;

  const isVerticalFooter = footerOrientation === "vertical";
  const isFillFooter = isVerticalFooter || resolvedFooterLayout === "fill";
  const buttonStretchClass = isVerticalFooter
    ? "w-full"
    : isFillFooter
      ? "flex-1"
      : undefined;

  return (
    <>
      {size === "small" ? (
        <div
          data-alert-dialog-body
          className="flex flex-col items-center gap-md p-md text-center"
        >
          {decorativeIcon}
          {titleNode}
          {descNode}
          {children}
        </div>
      ) : (
        <div
          data-alert-dialog-body
          className="flex flex-row items-start gap-md p-md"
        >
          {decorativeIcon}
          <div className="flex min-w-0 flex-1 flex-col gap-md text-left">
            {titleNode}
            {descNode}
            {children}
          </div>
        </div>
      )}

      <div
        data-alert-dialog-footer
        data-node-id="1953:32452"
        className="border-t border-border bg-muted p-md"
      >
        <div
          data-alert-dialog-actions
          className={cn(
            "flex gap-xs",
            isVerticalFooter
              ? "flex-col"
              : isFillFooter
                ? "flex-row items-center"
                : "flex-row items-center justify-end"
          )}
        >
          <Button
            variant="outline"
            size="default"
            className={buttonStretchClass}
            onClick={onCancel}
          >
            {cancelText}
          </Button>
          <Button
            variant={resolvedVariant === "destructive" ? "destructive" : "primary"}
            size="default"
            className={buttonStretchClass}
            onClick={onAction}
          >
            {actionText}
          </Button>
        </div>
      </div>
    </>
  );
}

/**
 * AlertDialogPanel — 모달 포털 없이 AlertDialog 카드만 단독 렌더링할 때 사용(갤러리·정적 프리뷰 등).
 */
const AlertDialogPanel = React.forwardRef<HTMLDivElement, AlertDialogPanelProps>(
  (
    {
      title,
      description,
      cancelText = "Cancel",
      actionText = "Continue",
      onAction,
      onCancel,
      variant,
      destructive = false,
      size = "regular",
      showIcon = false,
      icon,
      footerOrientation = "horizontal",
      footerLayout,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const resolvedVariant: AlertDialogVariant =
      variant ?? (destructive ? "destructive" : "regular");
    const resolvedFooterLayout: AlertDialogFooterLayout =
      footerLayout ?? (size === "small" ? "fill" : "hug");

    return (
      <div
        ref={ref}
        data-node-id="1953:32398"
        data-size={size}
        data-variant={resolvedVariant}
        className={cn(alertDialogPanelVariants({ size }), className)}
        {...props}
      >
        {renderAlertDialogInner({
          title,
          description,
          cancelText,
          actionText,
          onAction,
          onCancel,
          resolvedVariant,
          size,
          showIcon,
          icon,
          footerOrientation,
          resolvedFooterLayout,
          children,
          inDialog: false,
        })}
      </div>
    );
  }
);
AlertDialogPanel.displayName = "AlertDialogPanel";

const AlertDialog = React.forwardRef<HTMLDivElement, AlertDialogProps>(
  (
    {
      open,
      defaultOpen = false,
      onOpenChange,
      title,
      description,
      cancelText = "취소",
      actionText = "확인",
      onAction,
      onCancel,
      variant,
      destructive = false,
      size = "regular",
      showIcon = false,
      icon,
      footerOrientation = "horizontal",
      footerLayout,
      className,
      children,
    },
    ref
  ) => {
    const [o, setO] = useControllableOpen(open, defaultOpen, onOpenChange);
    const resolvedVariant: AlertDialogVariant =
      variant ?? (destructive ? "destructive" : "regular");
    const resolvedFooterLayout: AlertDialogFooterLayout =
      footerLayout ?? (size === "small" ? "fill" : "hug");

    return (
      <Dialog open={o} onOpenChange={setO} role="alertdialog" dismissable={false}>
        <DialogContent
          ref={ref}
          showClose={false}
          data-node-id="1953:32398"
          data-size={size}
          data-variant={resolvedVariant}
          className={cn(alertDialogPanelVariants({ size }), className)}
        >
          {renderAlertDialogInner({
            title,
            description,
            cancelText,
            actionText,
            onAction: () => {
              onAction?.();
              setO(false);
            },
            onCancel: () => {
              onCancel?.();
              setO(false);
            },
            resolvedVariant,
            size,
            showIcon,
            icon,
            footerOrientation,
            resolvedFooterLayout,
            children,
            inDialog: true,
          })}
        </DialogContent>
      </Dialog>
    );
  }
);
AlertDialog.displayName = "AlertDialog";

export {
  AlertDialog,
  AlertDialogPanel,
  alertDialogPanelVariants,
  alertDialogDecorativeIconVariants,
};
