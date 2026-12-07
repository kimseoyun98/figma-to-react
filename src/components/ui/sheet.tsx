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
 * Sheet — P.V UI Kit Sheet (Node `1953:14738`, Page `1953:9029`).
 *
 * Figma 스펙:
 * - 너비: 기본 `342px` (`max-w-[342px]`), 배경 `bg-background` (`#ffffff`), 그림자 `shadow-lg` (`0 10px 15px -3px / 0 4px 6px -4px`)
 * - `Scrollable=True` (`1953:14739`):
 *   - `.Dialog Header` (`1953:14740`): `p-md` (16px), 우측 상단 닫기 `Lucide / x` (`16×16`, `size-md`)
 *   - `Slot` (`1953:14741`): `flex-1 overflow-y-auto p-xs` 스크롤 본문
 *   - `.Dialog Footer` (`1953:14743`): `p-md` (16px), `gap-xs` (8px), `bg-muted` (`#f5f5f5`), `border-t border-border` (`#e5e5e5`)
 * - `Scrollable=False` (`1953:14744`): 헤더/푸터 구분 없는 단순 컨테이너 (`gap-xl`, `overflow-hidden`)
 * - 4방향 (`right` | `left` | `top` | `bottom`) + `inset` 플로팅 옵션 + 포커스 트랩 / ESC 닫기
 */
interface SheetCtx {
  open: boolean;
  setOpen: (o: boolean) => void;
  titleId: string;
  descId: string;
  setHasTitle: (v: boolean) => void;
  setHasDesc: (v: boolean) => void;
  labelProps: { "aria-labelledby"?: string; "aria-describedby"?: string };
}
const Ctx = React.createContext<SheetCtx | null>(null);
const useSheet = () => {
  const c = React.useContext(Ctx);
  if (!c) throw new Error("Sheet parts must be used within <Sheet>");
  return c;
};

export interface SheetProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
}
function Sheet({ open, defaultOpen = false, onOpenChange, children }: SheetProps) {
  const [value, setValue] = useControllableOpen(open, defaultOpen, onOpenChange);
  const a11y = useA11yIds();
  return (
    <Ctx.Provider value={{ open: value, setOpen: setValue, ...a11y }}>
      {children}
    </Ctx.Provider>
  );
}

const SheetTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ onClick, ...props }, ref) => {
  const { setOpen } = useSheet();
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
SheetTrigger.displayName = "SheetTrigger";

const SheetClose = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ onClick, ...props }, ref) => {
  const { setOpen } = useSheet();
  return (
    <button
      ref={ref}
      type="button"
      onClick={(e) => {
        setOpen(false);
        onClick?.(e);
      }}
      {...props}
    />
  );
});
SheetClose.displayName = "SheetClose";

type Side = "left" | "right" | "top" | "bottom";
const flush: Record<Side, string> = {
  right: "inset-y-0 right-0 h-full w-full max-w-[342px] border-l border-border",
  left: "inset-y-0 left-0 h-full w-full max-w-[342px] border-r border-border",
  top: "inset-x-0 top-0 w-full max-h-[80vh] border-b border-border",
  bottom: "inset-x-0 bottom-0 w-full max-h-[80vh] border-t border-border",
};
const insetPos: Record<Side, string> = {
  right: "inset-y-md right-md w-full max-w-[342px] rounded-radius border border-border",
  left: "inset-y-md left-md w-full max-w-[342px] rounded-radius border border-border",
  top: "inset-x-md top-md max-h-[80vh] rounded-radius border border-border",
  bottom: "inset-x-md bottom-md max-h-[80vh] rounded-radius border border-border",
};

export interface SheetContentProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: Side;
  /** 여백 있는 플로팅 패널 */
  inset?: boolean;
  /** 본문 스크롤 레이아웃 (Figma `Scrollable: True / False`) */
  scrollable?: boolean;
  showClose?: boolean;
}
const SheetContent = React.forwardRef<HTMLDivElement, SheetContentProps>(
  (
    {
      className,
      side = "right",
      inset = false,
      scrollable = true,
      showClose = true,
      children,
      ...props
    },
    ref
  ) => {
    const { open, setOpen, labelProps } = useSheet();
    const panelRef = React.useRef<HTMLDivElement | null>(null);
    const mergeRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        panelRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
      },
      [ref]
    );
    useOverlayBehavior(open, () => setOpen(false));
    useFocusTrap(open, panelRef);
    if (!open) return null;
    return (
      <Portal>
        <div
          data-slot="sheet-overlay"
          className={cn(
            backdropClass,
            "flex bg-backdrop/50 transition-opacity duration-200 ease-[cubic-bezier(0.2,0,0,1)]"
          )}
          onClick={() => setOpen(false)}
        >
          <div
            ref={mergeRef}
            role="dialog"
            aria-modal="true"
            tabIndex={-1}
            data-slot="sheet-content"
            data-side={side}
            data-scrollable={scrollable ? "true" : "false"}
            data-node-id={scrollable ? "1953:14739" : "1953:14744"}
            {...labelProps}
            onClick={(e) => e.stopPropagation()}
            className={cn(
              "fixed flex flex-col bg-background text-foreground shadow-lg outline-none",
              scrollable ? "overflow-hidden" : "overflow-auto gap-xl",
              "transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)]",
              inset ? insetPos[side] : flush[side],
              className
            )}
            {...props}
          >
            {showClose && (
              <IconButton
                variant="ghost"
                size="sm"
                aria-label="닫기"
                data-slot="sheet-close"
                onClick={() => setOpen(false)}
                icon={<CloseIcon className="size-md" />}
                className="absolute right-md top-md z-10 size-xl text-muted-foreground hover:bg-muted hover:text-foreground"
              />
            )}
            {children}
          </div>
        </div>
      </Portal>
    );
  }
);
SheetContent.displayName = "SheetContent";

const SheetHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="sheet-header"
      data-node-id="1953:14740"
      className={cn("flex shrink-0 flex-col gap-2xs p-md pr-3xl", className)}
      {...props}
    />
  )
);
SheetHeader.displayName = "SheetHeader";

const SheetBody = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <ScrollArea
      ref={ref}
      bordered={false}
      scrollbarVisibility="hover"
      data-slot="sheet-body"
      data-node-id="1953:14741"
      className="min-h-0 flex-auto"
      contentClassName={cn("px-md py-xs", className)}
      viewportProps={{ tabIndex: -1 }}
      {...props}
    >
      {children}
    </ScrollArea>
  )
);
SheetBody.displayName = "SheetBody";

const SheetTitle = ({ className, id, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => {
  const { titleId, setHasTitle } = useSheet();
  useRegisterPresence(setHasTitle);
  return (
    <h2
      id={id ?? titleId}
      data-slot="sheet-title"
      className={cn("text-base font-semibold leading-6 text-foreground", className)}
      {...props}
    />
  );
};

const SheetDescription = ({
  className,
  id,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) => {
  const { descId, setHasDesc } = useSheet();
  useRegisterPresence(setHasDesc);
  return (
    <p
      id={id ?? descId}
      data-slot="sheet-description"
      className={cn("text-sm leading-5 text-muted-foreground", className)}
      {...props}
    />
  );
};

const SheetFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="sheet-footer"
      data-node-id="1953:14743"
      className={cn(
        "mt-auto flex shrink-0 items-center justify-end gap-xs border-t border-border bg-muted p-md",
        className
      )}
      {...props}
    />
  )
);
SheetFooter.displayName = "SheetFooter";

export {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetBody,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
};
