import * as React from "react";
import { cn } from "../../lib/utils";
import { useFloatingPanel } from "../../lib/floating";
import { useControllableOpen, useFocusTrap, useA11yIds, useRegisterPresence } from "./overlay";

/**
 * Popover — P.V UI Kit Popover 컴포넌트 (Page `1953:9024`, 세트 `4268:1008`, 변형 `4268:733`·`4268:829`·`4268:925`).
 * 트리거 근처에 떠서 임의 콘텐츠(폼/텍스트 등)를 담는 비모달 플로팅 패널.
 *
 * Figma 스펙:
 * - 패널 (변형 `4268:733`·`4268:829`·`4268:925`): `w-[280px]`, `p-md` (16px), `gap-md` (16px), `rounded-radius-xl` (14px), `border border-border`, `bg-popover`, `shadow-md`
 * - `PopoverHeader`: `gap-2xs` (4px)
 * - `PopoverTitle`: `text-sm font-medium leading-5 text-foreground` (14/20px w500)
 * - `PopoverDescription`: `text-sm font-normal leading-5 text-muted-foreground` (14/20px w400)
 * - 정렬: `align="start" | "center" | "end"` (Figma `Popover - Start / Center / End`)
 *
 * 동작/접근성: 트리거 `aria-haspopup="dialog"` + `aria-expanded` + `aria-controls`. 클릭 토글,
 * 바깥 클릭/ESC 로 닫힘(ESC 는 트리거로 포커스 복귀). 패널 `role="dialog"` + `aria-labelledby`/`aria-describedby`.
 */
interface PopoverCtx {
  open: boolean;
  setOpen: (o: boolean) => void;
  panelId: string;
  triggerRef: React.MutableRefObject<HTMLButtonElement | null>;
  rootRef: React.MutableRefObject<HTMLDivElement | null>;
  titleId: string;
  descId: string;
  setHasTitle: (v: boolean) => void;
  setHasDesc: (v: boolean) => void;
  labelProps: { "aria-labelledby"?: string; "aria-describedby"?: string };
}
const Ctx = React.createContext<PopoverCtx | null>(null);
const usePopover = () => {
  const c = React.useContext(Ctx);
  if (!c) throw new Error("Popover parts must be used within <Popover>");
  return c;
};

export interface PopoverProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const Popover = React.forwardRef<HTMLDivElement, PopoverProps>(
  ({ open, defaultOpen = false, onOpenChange, className, children, ...props }, ref) => {
    const [value, setValue] = useControllableOpen(open, defaultOpen, onOpenChange);
    const a11y = useA11yIds();
    const panelId = React.useId();
    const triggerRef = React.useRef<HTMLButtonElement | null>(null);
    const rootRef = React.useRef<HTMLDivElement | null>(null);
    const mergeRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        rootRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
      },
      [ref]
    );

    return (
      <Ctx.Provider value={{ open: value, setOpen: setValue, panelId, triggerRef, rootRef, ...a11y }}>
        <div
          ref={mergeRef}
          data-slot="popover"
          data-node-id="4268:1008"
          className={cn("relative inline-block", className)}
          {...props}
        >
          {children}
        </div>
      </Ctx.Provider>
    );
  }
);
Popover.displayName = "Popover";

export interface PopoverTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  render?: React.ReactElement;
}

const PopoverTrigger = React.forwardRef<HTMLButtonElement, PopoverTriggerProps>(
  ({ asChild, render, onClick, children, ...props }, ref) => {
    const { open, setOpen, panelId, triggerRef } = usePopover();
    const mergeRef = React.useCallback(
      (node: HTMLButtonElement | null) => {
        triggerRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) (ref as React.MutableRefObject<HTMLButtonElement | null>).current = node;
      },
      [ref, triggerRef]
    );

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      setOpen(!open);
      onClick?.(e);
    };

    const customElement = render ?? (asChild && React.isValidElement(children) ? children : null);
    if (customElement) {
      const child = customElement as React.ReactElement<any>;
      return React.cloneElement(child, {
        ref: mergeRef,
        "data-slot": "popover-trigger",
        "data-state": open ? "open" : "closed",
        "aria-haspopup": "dialog",
        "aria-expanded": open,
        "aria-controls": open ? panelId : undefined,
        onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
          child.props?.onClick?.(e);
          handleClick(e);
        },
        ...(render && children !== undefined ? { children } : {}),
      });
    }

    return (
      <button
        ref={mergeRef}
        type="button"
        data-slot="popover-trigger"
        data-state={open ? "open" : "closed"}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={handleClick}
        {...props}
      >
        {children}
      </button>
    );
  }
);
PopoverTrigger.displayName = "PopoverTrigger";

const PopoverClose = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ onClick, ...props }, ref) => {
    const { setOpen } = usePopover();
    return (
      <button
        ref={ref}
        type="button"
        data-slot="popover-close"
        onClick={(e) => {
          setOpen(false);
          onClick?.(e);
        }}
        {...props}
      />
    );
  }
);
PopoverClose.displayName = "PopoverClose";

export interface PopoverContentProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 트리거 기준 가로 정렬 (기본 start) */
  align?: "start" | "center" | "end";
  /** 문서/갤러리 정적 미리보기용 흐름 배치 (포커스 트랩 생략) */
  inline?: boolean;
}

const PopoverContent = React.forwardRef<HTMLDivElement, PopoverContentProps>(
  ({ className, align = "start", inline = false, style, onClick, onKeyDown, children, ...props }, ref) => {
    const { open, setOpen, panelId, triggerRef, rootRef, labelProps } = usePopover();
    const panelRef = React.useRef<HTMLDivElement | null>(null);
    const mergeRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        panelRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
      },
      [ref]
    );

    const { floatingStyle, side, scopedDark, renderPortal } = useFloatingPanel({
      open: !inline && open,
      triggerRef,
      fallbackAnchorRef: rootRef,
      contentRef: panelRef,
      onClose: (reason) => {
        setOpen(false);
        if (reason === "escape") triggerRef.current?.focus();
      },
      sideOffset: 8,
      align,
      matchTriggerWidth: false,
    });

    useFocusTrap(!inline && open, panelRef);
    if (!inline && !open) return null;

    const panel = (
      <div
        ref={mergeRef}
        role="dialog"
        id={panelId}
        tabIndex={inline ? undefined : -1}
        data-slot="popover-content"
        data-side={inline ? undefined : side}
        data-node-id={align === "center" ? "4268:829" : align === "end" ? "4268:925" : "4268:733"}
        {...labelProps}
        style={inline ? style : { ...floatingStyle, ...style }}
        onClick={(e) => {
          if (!inline) e.stopPropagation();
          onClick?.(e);
        }}
        onKeyDown={(e) => {
          if (!inline && e.key === "Escape") {
            e.stopPropagation();
            setOpen(false);
          }
          onKeyDown?.(e);
        }}
        className={cn(
          !inline && scopedDark && "dark",
          "flex w-[280px] flex-col gap-md rounded-radius-xl border border-border bg-popover p-md text-popover-foreground outline-none",
          inline
            ? "mt-xs"
            : "fixed z-[60] shadow-md transition-opacity duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );

    return inline ? panel : renderPortal(panel);
  }
);
PopoverContent.displayName = "PopoverContent";

/** Figma Header 프레임(제목+설명, gap 4) */
const PopoverHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div data-slot="popover-header" className={cn("flex flex-col gap-2xs", className)} {...props} />
);

const PopoverTitle = ({ className, id, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => {
  const { titleId, setHasTitle } = usePopover();
  useRegisterPresence(setHasTitle);
  return (
    <h2
      id={id ?? titleId}
      data-slot="popover-title"
      className={cn("text-sm font-medium leading-5 text-foreground", className)}
      {...props}
    />
  );
};

const PopoverDescription = ({ className, id, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => {
  const { descId, setHasDesc } = usePopover();
  useRegisterPresence(setHasDesc);
  return (
    <p
      id={id ?? descId}
      data-slot="popover-description"
      className={cn("text-sm font-normal leading-5 text-muted-foreground", className)}
      {...props}
    />
  );
};

export { Popover, PopoverTrigger, PopoverClose, PopoverContent, PopoverHeader, PopoverTitle, PopoverDescription };
