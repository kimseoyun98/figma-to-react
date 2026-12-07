import * as React from "react";
import { cn } from "../../lib/utils";
import {
  Portal,
  backdropClass,
  useOverlayBehavior,
  useControllableOpen,
  useFocusTrap,
  useA11yIds,
  useRegisterPresence,
} from "./overlay";
import { CloseIcon } from "./icons";
import { IconButton } from "./button";
import { ScrollArea } from "./scroll-area";

/**
 * Dialog — P.V UI Kit Dialog 컴포넌트 (Page `1953:9013`, Node `1953:22846`)
 *
 * - ComponentSets:
 *   - `Dialog (Slots)` (`1953:22846`): `variant`: `"desktop"` (`1953:22847`) | `"desktop-scrollable"` (`1953:22851`) | `"mobile"` (`1953:22856`) | `"mobile-fullscreen"` (`1953:22860`)
 *     - Surface: `rounded-radius-2xl` (16px), `border border-border`, `bg-popover`, `shadow-lg` (`0 4px 6px -4px`, `0 10px 15px -3px`)
 *   - `.Dialog Header` (`1953:22879`): `p-md` (16px), `gap-xs` (8px), Title `text-lg font-medium leading-snug` (18/21.6 w500), Close `16×16`
 *     - `headerVariant`: `"header"` (`1953:22880`) | `"close-only"` (`1953:22884`) | `"icon-button-close"` (`1953:22886`)
 *   - `.Dialog Footer` (`1953:22904`): `bg-muted` (#f5f5f5), `border-t border-border`, `p-md` (16px), `gap-xs` (8px)
 *     - `align`: `"right"` (`1953:22905`) | `"left"` (`1953:22909`) | `"full-width"` (`1953:22913`) | `"mobile"` (`1953:22917`)
 *
 * ### 상태 진리표 (`DialogContent` variant × `DialogFooter` align)
 * | Dialog Variant      | Width / Height                    | Border & Radius                          |
 * |---------------------|-----------------------------------|------------------------------------------|
 * | `desktop`           | `max-w-[448px]`                   | `rounded-radius-2xl border border-border`|
 * | `desktop-scrollable`| `max-w-[448px] max-h-[80vh]`      | `rounded-radius-2xl border border-border`|
 * | `mobile`            | `max-w-[390px]`                   | `rounded-radius-2xl border border-border`|
 * | `mobile-fullscreen` | `h-dvh max-w-none sm:max-w-[390px]`| `rounded-radius-none sm:rounded-radius-2xl` |
 */
interface DialogCtx {
  open: boolean;
  setOpen: (o: boolean) => void;
  role: "dialog" | "alertdialog";
  dismissable: boolean;
  titleId: string;
  descId: string;
  setHasTitle: (v: boolean) => void;
  setHasDesc: (v: boolean) => void;
  labelProps: { "aria-labelledby"?: string; "aria-describedby"?: string };
}
const Ctx = React.createContext<DialogCtx | null>(null);
const useDialog = () => {
  const c = React.useContext(Ctx);
  if (!c) throw new Error("Dialog parts must be used within <Dialog>");
  return c;
};
const useOptionalDialog = () => React.useContext(Ctx);

export interface DialogProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** 내부용: alertdialog 역할 + 바깥클릭 비활성 */
  role?: "dialog" | "alertdialog";
  dismissable?: boolean;
  children?: React.ReactNode;
}

function Dialog({
  open,
  defaultOpen = false,
  onOpenChange,
  role = "dialog",
  dismissable = true,
  children,
}: DialogProps) {
  const [value, setValue] = useControllableOpen(open, defaultOpen, onOpenChange);
  const a11y = useA11yIds();
  return (
    <Ctx.Provider value={{ open: value, setOpen: setValue, role, dismissable, ...a11y }}>
      {children}
    </Ctx.Provider>
  );
}

const DialogTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ onClick, ...props }, ref) => {
  const { setOpen } = useDialog();
  return (
    <button
      ref={ref}
      type="button"
      onClick={(e) => {
        setOpen(true);
        onClick?.(e);
      }}
      {...props}
    />
  );
});
DialogTrigger.displayName = "DialogTrigger";

const DialogClose = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ onClick, ...props }, ref) => {
  const ctx = useOptionalDialog();
  return (
    <button
      ref={ref}
      type="button"
      onClick={(e) => {
        ctx?.setOpen(false);
        onClick?.(e);
      }}
      {...props}
    />
  );
});
DialogClose.displayName = "DialogClose";

export type DialogContentVariant =
  | "desktop"
  | "desktop-scrollable"
  | "mobile"
  | "mobile-fullscreen";

export interface DialogContentProps extends React.HTMLAttributes<HTMLDivElement> {
  showClose?: boolean;
  /** Figma `Dialog (Slots)` Type 변형 */
  variant?: DialogContentVariant;
  /** 포털/백드롭 없이 인라인 패널로 정적 표시 (문서·Example 프리뷰용) */
  inline?: boolean;
}

const VARIANT_CLASSES: Record<DialogContentVariant, string> = {
  desktop: "max-w-[448px] rounded-radius-2xl border border-border",
  "desktop-scrollable":
    "max-w-[448px] max-h-[80vh] rounded-radius-2xl border border-border",
  mobile: "max-w-[390px] rounded-radius-2xl border border-border",
  "mobile-fullscreen":
    "h-dvh max-h-dvh max-w-none rounded-radius-none border-0 sm:h-auto sm:max-h-[85vh] sm:max-w-[390px] sm:rounded-radius-2xl sm:border sm:border-border",
};

const DialogContent = React.forwardRef<HTMLDivElement, DialogContentProps>(
  (
    {
      className,
      showClose = true,
      variant = "desktop",
      inline = false,
      children,
      ...props
    },
    ref
  ) => {
    const ctx = useOptionalDialog();
    const open = inline ? true : Boolean(ctx?.open);
    const dismissable = ctx?.dismissable ?? true;
    const role = ctx?.role ?? "dialog";
    const labelProps = ctx?.labelProps ?? {};

    const panelRef = React.useRef<HTMLDivElement | null>(null);
    const mergeRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        panelRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
      },
      [ref]
    );
    useOverlayBehavior(!inline && open, () => dismissable && ctx?.setOpen(false));
    useFocusTrap(!inline && open, panelRef);
    if (!open) return null;

    const panel = (
      <div
        ref={mergeRef}
        role={inline ? undefined : role}
        aria-modal={inline ? undefined : true}
        tabIndex={inline ? undefined : -1}
        data-node-id="1953:22846"
        data-variant={variant}
        {...labelProps}
        onClick={(e) => {
          if (!inline) e.stopPropagation();
          props.onClick?.(e);
        }}
        className={cn(
          "relative flex w-full flex-col overflow-hidden bg-popover text-popover-foreground shadow-lg outline-none",
          VARIANT_CLASSES[variant],
          !inline &&
            "animate-in fade-in-0 zoom-in-95 duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
          className
        )}
        {...props}
      >
        {showClose && (
          <IconButton
            variant="ghost"
            size="xs"
            aria-label="닫기"
            onClick={() => ctx?.setOpen(false)}
            icon={<CloseIcon size={16} />}
            className="absolute right-md top-md size-lg border-0 text-foreground hover:bg-muted active:bg-foreground/[0.08] [&_svg]:size-md"
          />
        )}
        {children}
      </div>
    );

    if (inline) return panel;

    return (
      <Portal>
        <div
          className={cn(
            backdropClass,
            "flex items-center justify-center bg-backdrop/50 p-md backdrop-blur-sm",
            variant === "mobile-fullscreen" && "p-0 sm:p-md",
            "animate-in fade-in-0 duration-150"
          )}
          onClick={() => dismissable && ctx?.setOpen(false)}
        >
          {panel}
        </div>
      </Portal>
    );
  }
);
DialogContent.displayName = "DialogContent";

export interface DialogHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma `.Dialog Header` (`1953:22879`) Type 변형 */
  headerVariant?: "header" | "close-only" | "icon-button-close";
}

const DialogHeader = ({
  className,
  headerVariant = "header",
  ...props
}: DialogHeaderProps) => (
  <div
    data-node-id="1953:22879"
    data-variant={headerVariant}
    className={cn(
      "flex shrink-0 flex-col gap-xs p-md",
      headerVariant !== "header" && "min-h-[52px] items-end justify-center",
      className
    )}
    {...props}
  />
);

/** 본문 영역 (scrollable variant 시 자동 스크롤) */
const DialogBody = ({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <ScrollArea
    bordered={false}
    scrollbarVisibility="hover"
    data-slot="dialog-body"
    className="min-h-0 flex-auto text-sm text-foreground"
    contentClassName={cn("px-md pb-md", className)}
    viewportProps={{ tabIndex: -1 }}
    {...props}
  >
    {children}
  </ScrollArea>
);

const DialogTitle = ({
  className,
  id,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) => {
  const ctx = useOptionalDialog();
  const noop = React.useCallback(() => {}, []);
  useRegisterPresence(ctx?.setHasTitle ?? noop);
  return (
    <h2
      id={id ?? ctx?.titleId}
      data-node-id="1953:22882"
      className={cn(
        "pr-xl text-lg font-medium leading-snug text-foreground",
        className
      )}
      {...props}
    />
  );
};

const DialogDescription = ({
  className,
  id,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) => {
  const ctx = useOptionalDialog();
  const noop = React.useCallback(() => {}, []);
  useRegisterPresence(ctx?.setHasDesc ?? noop);
  return (
    <p
      id={id ?? ctx?.descId}
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
};

export type DialogFooterAlign = "right" | "left" | "full-width" | "mobile";

export interface DialogFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma `.Dialog Footer` (`1953:22904`) 버튼 정렬 변형 */
  align?: DialogFooterAlign;
}

const FOOTER_ALIGN_CLASSES: Record<DialogFooterAlign, string> = {
  right: "flex-row items-center justify-end",
  left: "flex-row items-center justify-start",
  "full-width": "flex-row items-center [&>*]:flex-1",
  mobile: "flex-col [&>*]:w-full",
};

const DialogFooter = ({
  className,
  align = "right",
  ...props
}: DialogFooterProps) => (
  <div
    data-node-id="1953:22904"
    data-align={align}
    className={cn(
      "flex shrink-0 gap-xs border-t border-border bg-muted p-md",
      FOOTER_ALIGN_CLASSES[align],
      className
    )}
    {...props}
  />
);

export {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogBody,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
};
