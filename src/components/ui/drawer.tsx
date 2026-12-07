import * as React from "react";
import { cn } from "../../lib/utils";
import {
  Portal,
  useA11yIds,
  useControllableOpen,
  useFocusTrap,
  useRegisterPresence,
} from "./overlay";
import { CloseIcon } from "./icons";
import { IconButton } from "./button";
import { ScrollArea } from "./scroll-area";

export type DrawerSwipeDirection = "down" | "up" | "left" | "right";
export type DrawerDirection = "bottom" | "top" | "left" | "right";
export type DrawerSwipeAxis = "x" | "y";
export type DrawerModalMode = boolean | "trap-focus";
export type DrawerSnapPoint = number | string;

/**
 * Drawer — shadcn/ui Base UI 패턴 기반 + P.V UI Kit 디자인 토큰 Drawer (Page `1953:9014`, Node `1962:14345`).
 *
 * ### 구성 (shadcn/ui Base Drawer 1:1 호환)
 * ```tsx
 * <Drawer>
 *   <DrawerTrigger render={<Button variant="outline" />}>Open</DrawerTrigger>
 *   <DrawerContent>
 *     <DrawerHeader>
 *       <DrawerTitle>Title</DrawerTitle>
 *       <DrawerDescription>Description</DrawerDescription>
 *     </DrawerHeader>
 *     <DrawerBody>{/* Scrollable content *\/}</DrawerBody>
 *     <DrawerFooter>
 *       <Button variant="primary">Submit</Button>
 *       <DrawerClose render={<Button variant="outline" />}>Cancel</DrawerClose>
 *     </DrawerFooter>
 *   </DrawerContent>
 * </Drawer>
 * ```
 *
 * ### 주요 기능
 * - **Position (`swipeDirection`)**: `down`(하단, 기본) / `up`(상단) / `left`(좌측) / `right`(우측)
 *   - 호환 alias: `direction` / `side` (`bottom`→`down`, `top`→`up`)
 * - **Swipe Handle (`showSwipeHandle` / `DrawerSwipeHandle`)**: Figma `1962:14340` (`p-xs` 래퍼 + `50×3px` `bg-muted` 바) + 실제 포인터 스와이프 제스처 지원
 * - **Snap Points (`snapPoints`, `snapPoint`, `onSnapPointChange`, `snapToSequentialPoints`)**:
 *   - `0 < n <= 1`: 뷰포트 비율(`dvh`), `n > 1`: `px`, 문자열: `px` / `rem` / `vh` / `dvh`
 *   - 최대 스냅 포인트 도달 시 `data-expanded="true"` 부여
 * - **Nested Drawers**: 내부에 중첩 `<Drawer>`가 열리면 부모는 마운트 유지 + `data-nested-drawer-open="true"`로 자연스럽게 후면 스택
 * - **Modal 모드 (`modal`)**: `true`(기본, 백드롭+포커스트랩+스크롤잠금) / `false`(비모달, 배경 페이지 조작 가능) / `"trap-focus"`(포커스만 트랩, 스크롤/포인터 허용)
 * - **Pointer Dismissal 제어 (`disablePointerDismissal`)**: 외부 클릭/스와이프 닫기 방지
 * - **CSS 변수 & Data 속성**:
 *   - CSS 변수: `--drawer-inset`, `--drawer-bleed-background`, `--drawer-overlay-min-opacity`
 *   - Data 속성: `data-slot`, `data-swipe-direction`, `data-swipe-axis`, `data-snap-points`, `data-expanded`, `data-swiping`, `data-nested-drawer-open`
 *   - 그룹 선택자: `group/drawer-popup` (하위에서 `group-data-[swipe-axis=y]/drawer-popup:` 사용 가능)
 *
 * ### 상태 진리표 (`swipeDirection` × `axis` × 기본 사이즈)
 * | swipeDirection | axis | 앵커 위치 | 기본 사이즈 / 최대 크기 | 기본 라운드 (`--drawer-inset: 0px`) |
 * |----------------|------|-----------|--------------------------|-------------------------------------|
 * | `down`         | `y`  | 하단      | 콘텐츠 높이 (`max-h-[calc(100dvh-6rem)]`) | `rounded-t-radius` (10px) |
 * | `up`           | `y`  | 상단      | 콘텐츠 높이 (`max-h-[calc(100dvh-6rem)]`) | `rounded-b-radius` (10px) |
 * | `right`        | `x`  | 우측      | `w-3/4 sm:max-w-sm` (75% / 24rem) | `rounded-l-radius` (10px) |
 * | `left`         | `x`  | 좌측      | `w-3/4 sm:max-w-sm` (75% / 24rem) | `rounded-r-radius` (10px) |
 *
 * @see https://ui.shadcn.com/docs/components/base/drawer
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1962-14345
 */

// 최상단 Drawer만 ESC로 닫히도록 관리하는 모듈 전역 스택
const openDrawerStack: string[] = [];

function normalizeSwipeDirection(
  swipeDirection?: DrawerSwipeDirection,
  direction?: DrawerDirection,
  side?: DrawerDirection
): DrawerSwipeDirection {
  if (swipeDirection) return swipeDirection;
  const legacy = direction ?? side;
  if (legacy === "top") return "up";
  if (legacy === "bottom") return "down";
  if (legacy === "left") return "left";
  if (legacy === "right") return "right";
  return "down";
}

function resolveSnapPointPx(sp: DrawerSnapPoint, viewportH: number): number {
  if (typeof sp === "number") {
    if (sp > 0 && sp <= 1) return sp * viewportH;
    return Math.max(0, sp);
  }
  const trimmed = sp.trim();
  const val = parseFloat(trimmed);
  if (Number.isNaN(val)) return viewportH * 0.5;
  if (trimmed.endsWith("rem")) return val * 16;
  if (trimmed.endsWith("dvh") || trimmed.endsWith("vh")) {
    return (val / 100) * viewportH;
  }
  if (trimmed.endsWith("%")) return (val / 100) * viewportH;
  return val;
}

interface DrawerContextValue {
  drawerId: string;
  open: boolean;
  setOpen: (open: boolean) => void;
  swipeDirection: DrawerSwipeDirection;
  swipeAxis: DrawerSwipeAxis;
  showSwipeHandle: boolean;
  modal: DrawerModalMode;
  disablePointerDismissal: boolean;
  snapPoints?: DrawerSnapPoint[];
  activeSnapPoint: DrawerSnapPoint | null;
  setActiveSnapPoint: (sp: DrawerSnapPoint | null) => void;
  snapToSequentialPoints: boolean;
  isExpanded: boolean;
  nestedOpenCount: number;
  registerNestedOpen: (delta: 1 | -1) => void;
  swipeProgress: number;
  setSwipeProgress: (p: number) => void;
  titleId: string;
  descId: string;
  setHasTitle: (v: boolean) => void;
  setHasDesc: (v: boolean) => void;
  labelProps: { "aria-labelledby"?: string; "aria-describedby"?: string };
}

const DrawerContext = React.createContext<DrawerContextValue | null>(null);

function useDrawerContext(partName: string): DrawerContextValue {
  const ctx = React.useContext(DrawerContext);
  if (!ctx) {
    throw new Error(`${partName} must be used within <Drawer>`);
  }
  return ctx;
}

function useOptionalDrawerContext(): DrawerContextValue | null {
  return React.useContext(DrawerContext);
}

// 중첩 Drawer 시 부모에 알림을 보내기 위한 컨텍스트
const DrawerParentContext = React.createContext<
  ((delta: 1 | -1) => void) | null
>(null);

export interface DrawerProps {
  /** 제어 열림 상태 */
  open?: boolean;
  /** 비제어 초기 열림 상태 */
  defaultOpen?: boolean;
  /** 열림 상태 변경 콜백 */
  onOpenChange?: (open: boolean) => void;
  /** 열림/닫힘 트랜지션 완료 콜백 (shadcn Base UI API) */
  onOpenChangeComplete?: (open: boolean) => void;
  /** 스와이프 방향 (`down` | `up` | `left` | `right`, 기본 `down`) */
  swipeDirection?: DrawerSwipeDirection;
  /** 레거시 Vaul 호환 방향 alias (`bottom` | `top` | `left` | `right`) */
  direction?: DrawerDirection;
  /** 레거시 P.V UI Kit 호환 방향 alias (`bottom` | `top` | `left` | `right`) */
  side?: DrawerDirection;
  /** 스와이프 핸들 표시 여부 (수직 방향 기본 true, 수평 방향 기본 false) */
  showSwipeHandle?: boolean;
  /** 레거시 호환 alias (`showSwipeHandle`과 동일) */
  showHandle?: boolean;
  /** 모달 동작: `true`(기본) | `false`(비모달) | `"trap-focus"` */
  modal?: DrawerModalMode;
  /** 외부 포인터 클릭 및 스와이프로 닫기 비활성화 */
  disablePointerDismissal?: boolean;
  /** 수직 드로어 스냅 포인트 목록 (0~1 비율, px 숫자, 또는 "148px"/"20rem" 문자열) */
  snapPoints?: DrawerSnapPoint[];
  /** 제어 활성 스냅 포인트 */
  snapPoint?: DrawerSnapPoint | null;
  /** 비제어 초기 스냅 포인트 */
  defaultSnapPoint?: DrawerSnapPoint | null;
  /** 스냅 포인트 변경 콜백 */
  onSnapPointChange?: (snapPoint: DrawerSnapPoint | null) => void;
  /** 스와이프 시 스냅 포인트를 한 단계씩 순차 이동 */
  snapToSequentialPoints?: boolean;
  children?: React.ReactNode;
}

function Drawer({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  onOpenChangeComplete,
  swipeDirection: swipeDirectionProp,
  direction,
  side,
  showSwipeHandle: showSwipeHandleProp,
  showHandle,
  modal = true,
  disablePointerDismissal = false,
  snapPoints,
  snapPoint: controlledSnapPoint,
  defaultSnapPoint,
  onSnapPointChange,
  snapToSequentialPoints = false,
  children,
}: DrawerProps) {
  const drawerId = React.useId();
  const [open, setOpenInternal] = useControllableOpen(
    controlledOpen,
    defaultOpen,
    onOpenChange
  );

  const swipeDirection = normalizeSwipeDirection(
    swipeDirectionProp,
    direction,
    side
  );
  const swipeAxis: DrawerSwipeAxis =
    swipeDirection === "left" || swipeDirection === "right" ? "x" : "y";

  const showSwipeHandle =
    showSwipeHandleProp ?? showHandle ?? swipeAxis === "y";

  // Snap point controlled/uncontrolled state
  const isSnapControlled = controlledSnapPoint !== undefined;
  const [internalSnap, setInternalSnap] = React.useState<DrawerSnapPoint | null>(
    () => defaultSnapPoint ?? snapPoints?.[0] ?? null
  );
  const activeSnapPoint = isSnapControlled
    ? controlledSnapPoint ?? null
    : internalSnap;

  const setActiveSnapPoint = React.useCallback(
    (next: DrawerSnapPoint | null) => {
      if (!isSnapControlled) setInternalSnap(next);
      onSnapPointChange?.(next);
    },
    [isSnapControlled, onSnapPointChange]
  );

  // Reset to initial snap point when reopened
  React.useEffect(() => {
    if (open && snapPoints?.length && !isSnapControlled) {
      setInternalSnap(defaultSnapPoint ?? snapPoints[0]);
    }
  }, [open, snapPoints, defaultSnapPoint, isSnapControlled]);

  // Compute isExpanded (at maximum snap point)
  const isExpanded = React.useMemo(() => {
    if (!snapPoints?.length || activeSnapPoint == null) return false;
    const vh = typeof window !== "undefined" ? window.innerHeight : 900;
    const maxPx = Math.max(
      ...snapPoints.map((sp) => resolveSnapPointPx(sp, vh))
    );
    const curPx = resolveSnapPointPx(activeSnapPoint, vh);
    return Math.abs(curPx - maxPx) <= 1;
  }, [snapPoints, activeSnapPoint]);

  // Nested drawer tracking
  const notifyParent = React.useContext(DrawerParentContext);
  const [nestedOpenCount, setNestedOpenCount] = React.useState(0);
  const registerNestedOpen = React.useCallback((delta: 1 | -1) => {
    setNestedOpenCount((c) => Math.max(0, c + delta));
  }, []);

  React.useEffect(() => {
    if (!open || !notifyParent) return;
    notifyParent(1);
    return () => notifyParent(-1);
  }, [open, notifyParent]);

  // Stack registration for top-most ESC dismissal
  React.useEffect(() => {
    if (!open) return;
    openDrawerStack.push(drawerId);
    return () => {
      const idx = openDrawerStack.lastIndexOf(drawerId);
      if (idx >= 0) openDrawerStack.splice(idx, 1);
    };
  }, [open, drawerId]);

  // onOpenChangeComplete fires after transition duration
  const prevOpenRef = React.useRef(open);
  React.useEffect(() => {
    if (prevOpenRef.current === open) return;
    prevOpenRef.current = open;
    if (!onOpenChangeComplete) return;
    const timer = window.setTimeout(() => {
      onOpenChangeComplete(open);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [open, onOpenChangeComplete]);

  const [swipeProgress, setSwipeProgress] = React.useState(0);
  React.useEffect(() => {
    if (!open) setSwipeProgress(0);
  }, [open]);

  const a11y = useA11yIds();

  const ctxValue = React.useMemo<DrawerContextValue>(
    () => ({
      drawerId,
      open,
      setOpen: setOpenInternal,
      swipeDirection,
      swipeAxis,
      showSwipeHandle,
      modal,
      disablePointerDismissal,
      snapPoints,
      activeSnapPoint,
      setActiveSnapPoint,
      snapToSequentialPoints,
      isExpanded,
      nestedOpenCount,
      registerNestedOpen,
      swipeProgress,
      setSwipeProgress,
      ...a11y,
    }),
    [
      drawerId,
      open,
      setOpenInternal,
      swipeDirection,
      swipeAxis,
      showSwipeHandle,
      modal,
      disablePointerDismissal,
      snapPoints,
      activeSnapPoint,
      setActiveSnapPoint,
      snapToSequentialPoints,
      isExpanded,
      nestedOpenCount,
      registerNestedOpen,
      swipeProgress,
      a11y,
    ]
  );

  return (
    <DrawerContext.Provider value={ctxValue}>
      <DrawerParentContext.Provider value={registerNestedOpen}>
        {children}
      </DrawerParentContext.Provider>
    </DrawerContext.Provider>
  );
}
Drawer.displayName = "Drawer";

// Base UI `render` prop 및 레거시 `asChild` 병합 유틸
function renderPolymorphicButton(
  render: React.ReactElement | undefined,
  asChild: boolean | undefined,
  props: React.ButtonHTMLAttributes<HTMLButtonElement> & {
    "data-slot": string;
  },
  ref: React.ForwardedRef<HTMLButtonElement>
) {
  const { children, onClick, className, ...rest } = props;

  if (render && React.isValidElement<Record<string, unknown>>(render)) {
    const existingOnClick = render.props.onClick as
      | React.MouseEventHandler<HTMLElement>
      | undefined;
    const existingClassName = render.props.className as string | undefined;
    return React.cloneElement(
      render,
      {
        ...rest,
        ref,
        className: cn(existingClassName, className),
        onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
          existingOnClick?.(e);
          onClick?.(e);
        },
      },
      children ?? (render.props.children as React.ReactNode)
    );
  }

  if (asChild && React.isValidElement<Record<string, unknown>>(children)) {
    const existingOnClick = children.props.onClick as
      | React.MouseEventHandler<HTMLElement>
      | undefined;
    const existingClassName = children.props.className as string | undefined;
    return React.cloneElement(children, {
      ...rest,
      ref,
      className: cn(existingClassName, className),
      onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
        existingOnClick?.(e);
        onClick?.(e);
      },
    });
  }

  return (
    <button
      ref={ref}
      type="button"
      className={className}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  );
}

export interface DrawerTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Base UI render prop (예: `<DrawerTrigger render={<Button variant="outline" />}>Open</DrawerTrigger>`) */
  render?: React.ReactElement;
  /** 레거시 Radix/Vaul 호환 asChild prop */
  asChild?: boolean;
}

const DrawerTrigger = React.forwardRef<HTMLButtonElement, DrawerTriggerProps>(
  ({ render, asChild, onClick, ...props }, ref) => {
    const { open, setOpen } = useDrawerContext("DrawerTrigger");
    return renderPolymorphicButton(
      render,
      asChild,
      {
        ...props,
        "data-slot": "drawer-trigger",
        "aria-expanded": open,
        "aria-haspopup": "dialog",
        onClick: (e) => {
          setOpen(true);
          onClick?.(e);
        },
      },
      ref
    );
  }
);
DrawerTrigger.displayName = "DrawerTrigger";

export interface DrawerCloseProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Base UI render prop (예: `<DrawerClose render={<Button variant="outline" />}>Cancel</DrawerClose>`) */
  render?: React.ReactElement;
  /** 레거시 Radix/Vaul 호환 asChild prop */
  asChild?: boolean;
}

const DrawerClose = React.forwardRef<HTMLButtonElement, DrawerCloseProps>(
  ({ render, asChild, onClick, ...props }, ref) => {
    const ctx = useOptionalDrawerContext();
    return renderPolymorphicButton(
      render,
      asChild,
      {
        ...props,
        "data-slot": "drawer-close",
        onClick: (e) => {
          ctx?.setOpen(false);
          onClick?.(e);
        },
      },
      ref
    );
  }
);
DrawerClose.displayName = "DrawerClose";

export interface DrawerPortalProps {
  children?: React.ReactNode;
}

function DrawerPortal({ children }: DrawerPortalProps) {
  const { open } = useDrawerContext("DrawerPortal");
  if (!open) return null;
  return <Portal>{children}</Portal>;
}
DrawerPortal.displayName = "DrawerPortal";

export interface DrawerOverlayProps
  extends React.HTMLAttributes<HTMLDivElement> {}

const DrawerOverlay = React.forwardRef<HTMLDivElement, DrawerOverlayProps>(
  ({ className, style, onClick, ...props }, ref) => {
    const { setOpen, disablePointerDismissal, swipeProgress } =
      useDrawerContext("DrawerOverlay");

    const dynamicOpacity = Math.max(0, 1 - swipeProgress);

    return (
      <div
        ref={ref}
        data-slot="drawer-overlay"
        aria-hidden="true"
        onClick={(e) => {
          onClick?.(e);
          if (!disablePointerDismissal) {
            setOpen(false);
          }
        }}
        style={{
          opacity: `calc(var(--drawer-overlay-min-opacity, 0) + (1 - var(--drawer-overlay-min-opacity, 0)) * ${dynamicOpacity.toFixed(3)})`,
          ...style,
        }}
        className={cn(
          "fixed inset-0 z-50 bg-backdrop/[0.32] backdrop-blur-sm transition-opacity duration-200 ease-[cubic-bezier(0.2,0,0,1)]",
          className
        )}
        {...props}
      />
    );
  }
);
DrawerOverlay.displayName = "DrawerOverlay";

export interface DrawerSwipeHandleProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** 수직/수평 바 방향 강제 지정 (미지정 시 컨텍스트 축 자동 추론) */
  axis?: DrawerSwipeAxis;
}

const DrawerSwipeHandle = React.forwardRef<
  HTMLDivElement,
  DrawerSwipeHandleProps
>(({ className, axis: axisProp, ...props }, ref) => {
  const ctx = useOptionalDrawerContext();
  const axis = axisProp ?? ctx?.swipeAxis ?? "y";

  return (
    <div
      ref={ref}
      data-slot="drawer-swipe-handle"
      data-node-id="1962:14340"
      aria-hidden="true"
      className={cn(
        "flex shrink-0 cursor-grab items-center justify-center touch-none select-none active:cursor-grabbing",
        axis === "y" ? "w-full p-xs" : "h-full p-xs",
        className
      )}
      {...props}
    >
      <div
        data-node-id="1962:14341"
        className={cn(
          "rounded-radius-full bg-muted transition-colors",
          axis === "y" ? "h-[3px] w-[50px]" : "h-[50px] w-[3px]"
        )}
      />
    </div>
  );
});
DrawerSwipeHandle.displayName = "DrawerSwipeHandle";

// 레거시/Figma 호환 별칭
const DrawerHandle = DrawerSwipeHandle;

const DIRECTION_POSITION_CLASSES: Record<DrawerSwipeDirection, string> = {
  down: "inset-x-0 bottom-0 w-full max-h-[calc(100dvh-6rem)] rounded-t-radius border-t border-border",
  up: "inset-x-0 top-0 w-full max-h-[calc(100dvh-6rem)] rounded-b-radius border-b border-border",
  right: "inset-y-0 right-0 h-full w-3/4 sm:max-w-sm rounded-l-radius border-l border-border",
  left: "inset-y-0 left-0 h-full w-3/4 sm:max-w-sm rounded-r-radius border-r border-border",
};

const INLINE_RADIUS_CLASSES: Record<DrawerSwipeDirection, string> = {
  down: "rounded-t-radius",
  up: "rounded-b-radius",
  right: "rounded-l-radius",
  left: "rounded-r-radius",
};

export interface DrawerContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** 포털/백드롭 없이 정적 인라인 프리뷰 표시 (문서·Example용) */
  inline?: boolean;
  /** inline 모드에서 방향 지정 (기본 `down`) */
  swipeDirection?: DrawerSwipeDirection;
  /** 여백 있는 플로팅 인셋 패널 */
  inset?: boolean;
  /** 우상단 닫기(×) 버튼 표시 여부 */
  showClose?: boolean;
  /** 스와이프 핸들 개별 오버라이드 (미지정 시 `<Drawer showSwipeHandle>` 따름) */
  showSwipeHandle?: boolean;
  /** 열림 시 자동 포커스 이동 여부 (기본 true, `false` 시 초기 포커스 생략 — Base UI API) */
  initialFocus?: boolean;
}

const DrawerContent = React.forwardRef<HTMLDivElement, DrawerContentProps>(
  (
    {
      className,
      style,
      children,
      inline = false,
      swipeDirection: inlineDirProp,
      inset = false,
      showClose = false,
      showSwipeHandle: showSwipeHandleOverride,
      initialFocus = true,
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel,
      ...props
    },
    ref
  ) => {
    const ctx = useOptionalDrawerContext();
    const panelRef = React.useRef<HTMLDivElement | null>(null);

    const mergeRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        panelRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) {
          (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
        }
      },
      [ref]
    );

    const open = inline ? true : (ctx?.open ?? false);
    const swipeDirection = inline
      ? (inlineDirProp ?? ctx?.swipeDirection ?? "down")
      : (ctx?.swipeDirection ?? "down");
    const swipeAxis: DrawerSwipeAxis =
      swipeDirection === "left" || swipeDirection === "right" ? "x" : "y";
    const showSwipeHandle =
      showSwipeHandleOverride ?? ctx?.showSwipeHandle ?? swipeAxis === "y";
    const modal = ctx?.modal ?? true;
    const disablePointerDismissal = ctx?.disablePointerDismissal ?? false;
    const snapPoints = ctx?.snapPoints;
    const activeSnapPoint = ctx?.activeSnapPoint ?? null;
    const isExpanded = ctx?.isExpanded ?? false;
    const nestedOpenCount = ctx?.nestedOpenCount ?? 0;

    const drawerId = ctx?.drawerId;
    const setOpen = ctx?.setOpen;
    const nestedOpenCountRef = React.useRef(nestedOpenCount);
    nestedOpenCountRef.current = nestedOpenCount;

    // modal===true일 때만 body 스크롤 잠금 (swipeProgress 등 잦은 변경과 분리)
    React.useEffect(() => {
      if (inline || !open || modal !== true) return;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }, [inline, open, modal]);

    // ESC 닫기 — 최상단 Drawer만 닫히도록 보호 (중첩 자식 Drawer가 열려 있으면 부모 유지)
    React.useEffect(() => {
      if (inline || !open || !drawerId || !setOpen) return;
      const onKey = (e: KeyboardEvent) => {
        if (e.key !== "Escape") return;
        if (nestedOpenCountRef.current > 0) return;
        const topId = openDrawerStack[openDrawerStack.length - 1];
        if (topId === drawerId) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          setOpen(false);
        }
      };
      document.addEventListener("keydown", onKey);
      return () => {
        document.removeEventListener("keydown", onKey);
      };
    }, [inline, open, drawerId, setOpen]);

    // 포커스 트랩 (modal===true 또는 modal==="trap-focus", initialFocus!==false)
    useFocusTrap(
      !inline && open && initialFocus && (modal === true || modal === "trap-focus"),
      panelRef
    );

    // Swipe drag state
    const dragState = React.useRef<{
      active: boolean;
      pointerId: number;
      startX: number;
      startY: number;
      startTime: number;
      startHeight: number;
    } | null>(null);

    const [isSwiping, setIsSwiping] = React.useState(false);
    const [dragDelta, setDragDelta] = React.useState(0);

    React.useEffect(() => {
      if (!open) {
        setIsSwiping(false);
        setDragDelta(0);
        dragState.current = null;
      }
    }, [open]);

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerDown?.(e);
      if (inline || !ctx) return;
      // 인터랙티브 컨트롤 클릭 시 드래그 시작 방지
      const target = e.target as HTMLElement | null;
      if (
        target?.closest(
          "button, input, textarea, select, a, [role='slider'], [data-no-drag]"
        ) &&
        !target.closest('[data-slot="drawer-swipe-handle"]')
      ) {
        return;
      }
      // 스크롤 가능한 본문이 이미 스크롤되어 있으면 드래그 대신 스크롤 유지
      const scrollable = target?.closest("[data-drawer-scrollable]");
      if (
        scrollable &&
        scrollable.scrollTop > 0 &&
        !target?.closest('[data-slot="drawer-swipe-handle"]')
      ) {
        return;
      }
      const rect = panelRef.current?.getBoundingClientRect();
      dragState.current = {
        active: true,
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        startTime: performance.now(),
        startHeight: rect?.height ?? 320,
      };
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Synthetic events without pointer capture support
      }
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerMove?.(e);
      const st = dragState.current;
      if (!st?.active || !ctx) return;
      const dx = e.clientX - st.startX;
      const dy = e.clientY - st.startY;
      const raw = swipeAxis === "y" ? dy : dx;

      if (!isSwiping && Math.abs(raw) < 4) return;
      if (!isSwiping) setIsSwiping(true);

      // dismiss 방향 부호 정규화 (+가 닫힘 방향)
      const dismissDelta =
        swipeDirection === "down"
          ? dy
          : swipeDirection === "up"
            ? -dy
            : swipeDirection === "right"
              ? dx
              : -dx;

      if (snapPoints?.length && swipeAxis === "y") {
        // 스냅 포인트가 있으면 양방향(확장/축소) 드래그 허용
        setDragDelta(dismissDelta);
        const vh = window.innerHeight || 900;
        const minPx = Math.min(
          ...snapPoints.map((sp) => resolveSnapPointPx(sp, vh))
        );
        const nextH = st.startHeight - dismissDelta;
        const progress = nextH < minPx ? Math.min(1, (minPx - nextH) / Math.max(120, minPx)) : 0;
        ctx.setSwipeProgress(progress);
      } else {
        // 일반 드로어: 닫힘 방향은 1:1 이동, 반대 방향은 저항감(rubber band) 적용
        const clamped = dismissDelta < 0 ? dismissDelta * 0.18 : dismissDelta;
        setDragDelta(clamped);
        const refSize =
          swipeAxis === "y"
            ? Math.max(180, st.startHeight)
            : Math.max(240, panelRef.current?.getBoundingClientRect().width ?? 320);
        ctx.setSwipeProgress(Math.max(0, Math.min(1, clamped / refSize)));
      }
    };

    const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
      const st = dragState.current;
      if (!st?.active || !ctx) return;
      dragState.current = null;
      try {
        if (e.currentTarget.hasPointerCapture(st.pointerId)) {
          e.currentTarget.releasePointerCapture(st.pointerId);
        }
      } catch {
        // ignore
      }

      const elapsed = Math.max(1, performance.now() - st.startTime);
      const velocity = dragDelta / elapsed; // px/ms (+는 닫힘 방향)

      if (snapPoints?.length && swipeAxis === "y") {
        const vh = window.innerHeight || 900;
        const resolved = snapPoints
          .map((sp) => ({ sp, px: resolveSnapPointPx(sp, vh) }))
          .sort((a, b) => a.px - b.px);
        const targetH = st.startHeight - dragDelta;
        const minPx = resolved[0].px;

        if (!disablePointerDismissal && (targetH < minPx - 80 || (velocity > 0.65 && targetH < minPx))) {
          setIsSwiping(false);
          setDragDelta(0);
          ctx.setSwipeProgress(0);
          ctx.setOpen(false);
          return;
        }

        if (ctx.snapToSequentialPoints && activeSnapPoint != null) {
          const curIdx = resolved.findIndex((r) => r.sp === activeSnapPoint);
          if (curIdx >= 0) {
            if (dragDelta < -32 && curIdx < resolved.length - 1) {
              ctx.setActiveSnapPoint(resolved[curIdx + 1].sp);
            } else if (dragDelta > 32 && curIdx > 0) {
              ctx.setActiveSnapPoint(resolved[curIdx - 1].sp);
            }
          }
        } else {
          let closest = resolved[0];
          let bestDist = Infinity;
          for (const item of resolved) {
            const dist = Math.abs(item.px - targetH);
            if (dist < bestDist) {
              bestDist = dist;
              closest = item;
            }
          }
          ctx.setActiveSnapPoint(closest.sp);
        }
      } else {
        if (!disablePointerDismissal && (dragDelta > 80 || velocity > 0.5)) {
          setIsSwiping(false);
          setDragDelta(0);
          ctx.setSwipeProgress(0);
          ctx.setOpen(false);
          return;
        }
      }

      setIsSwiping(false);
      setDragDelta(0);
      ctx.setSwipeProgress(0);
    };

    // 인라인 정적 렌더 모드 (문서·Example용)
    if (inline) {
      return (
        <div
          ref={mergeRef}
          data-slot="drawer-content"
          data-node-id="1962:14345"
          data-swipe-direction={swipeDirection}
          data-swipe-axis={swipeAxis}
          className={cn(
            "group/drawer-popup flex w-full flex-col overflow-hidden bg-card text-card-foreground shadow-lg",
            inset
              ? "rounded-radius border border-border"
              : INLINE_RADIUS_CLASSES[swipeDirection],
            className
          )}
          style={style}
          {...props}
        >
          {showSwipeHandle && swipeDirection === "down" ? (
            <DrawerSwipeHandle axis="y" />
          ) : null}
          {children}
          {showSwipeHandle && swipeDirection === "up" ? (
            <DrawerSwipeHandle axis="y" />
          ) : null}
        </div>
      );
    }

    if (!open || !ctx) return null;

    // 스냅 포인트 높이 계산
    let snapHeightStyle: React.CSSProperties = {};
    if (snapPoints?.length && swipeAxis === "y" && activeSnapPoint != null) {
      const vh = typeof window !== "undefined" ? window.innerHeight : 900;
      const basePx = resolveSnapPointPx(activeSnapPoint, vh);
      const maxPx = Math.max(
        ...snapPoints.map((sp) => resolveSnapPointPx(sp, vh))
      );
      const liveH = isSwiping
        ? Math.max(80, Math.min(maxPx, basePx - dragDelta))
        : basePx;
      snapHeightStyle = {
        height: `${Math.round(liveH)}px`,
        maxHeight: "100dvh",
      };
    }

    // 스와이프 중 transform (스냅 포인트 없는 일반 드로어)
    let transformStyle: string | undefined;
    if (isSwiping && !(snapPoints?.length && swipeAxis === "y")) {
      if (swipeDirection === "down") transformStyle = `translateY(${dragDelta}px)`;
      else if (swipeDirection === "up") transformStyle = `translateY(${-dragDelta}px)`;
      else if (swipeDirection === "right") transformStyle = `translateX(${dragDelta}px)`;
      else if (swipeDirection === "left") transformStyle = `translateX(${-dragDelta}px)`;
    }

    const insetClass = inset
      ? swipeDirection === "down"
        ? "inset-x-md bottom-md w-auto rounded-radius border border-border"
        : swipeDirection === "up"
          ? "inset-x-md top-md w-auto rounded-radius border border-border"
          : swipeDirection === "right"
            ? "inset-y-md right-md h-auto rounded-radius border border-border"
            : "inset-y-md left-md h-auto rounded-radius border border-border"
      : "";

    const handleSideLeft = showSwipeHandle && swipeDirection === "right";
    const handleSideRight = showSwipeHandle && swipeDirection === "left";

    return (
      <DrawerPortal>
        {modal === true ? <DrawerOverlay /> : null}
        <div
          ref={mergeRef}
          role="dialog"
          aria-modal={modal === true ? true : undefined}
          tabIndex={-1}
          data-slot="drawer-content"
          data-node-id="1962:14345"
          data-swipe-direction={swipeDirection}
          data-swipe-axis={swipeAxis}
          data-snap-points={snapPoints?.length ? "true" : undefined}
          data-expanded={isExpanded ? "true" : undefined}
          data-swiping={isSwiping ? "true" : undefined}
          data-nested-drawer-open={nestedOpenCount > 0 ? "true" : undefined}
          {...ctx.labelProps}
          onClick={(e) => e.stopPropagation()}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={(e) => {
            onPointerUp?.(e);
            finishDrag(e);
          }}
          onPointerCancel={(e) => {
            onPointerCancel?.(e);
            finishDrag(e);
          }}
          style={{
            ...snapHeightStyle,
            ...(transformStyle ? { transform: transformStyle } : {}),
            ...style,
          }}
          className={cn(
            "group/drawer-popup fixed z-50 flex overflow-hidden bg-card text-card-foreground shadow-lg outline-none",
            swipeAxis === "y" ? "flex-col" : "flex-row",
            !isSwiping &&
              "transition-[transform,height,opacity,filter] duration-200 ease-[cubic-bezier(0.2,0,0,1)]",
            DIRECTION_POSITION_CLASSES[swipeDirection],
            insetClass,
            nestedOpenCount > 0 &&
              (swipeDirection === "down"
                ? "scale-[0.96] -translate-y-3 brightness-95"
                : swipeDirection === "up"
                  ? "scale-[0.96] translate-y-3 brightness-95"
                  : swipeDirection === "right"
                    ? "scale-[0.96] -translate-x-3 brightness-95"
                    : "scale-[0.96] translate-x-3 brightness-95"),
            className
          )}
          {...props}
        >
          {showSwipeHandle && swipeDirection === "down" ? (
            <DrawerSwipeHandle axis="y" />
          ) : null}
          {handleSideLeft ? <DrawerSwipeHandle axis="x" /> : null}

          <div className="relative flex min-h-0 min-w-0 flex-1 flex-col">
            {showClose ? (
              <IconButton
                variant="ghost"
                size="sm"
                pill
                aria-label="닫기"
                onClick={() => ctx.setOpen(false)}
                icon={<CloseIcon className="size-md" />}
                className="absolute right-md top-md z-10 text-muted-foreground hover:bg-muted hover:text-foreground"
              />
            ) : null}
            {children}
          </div>

          {handleSideRight ? <DrawerSwipeHandle axis="x" /> : null}
          {showSwipeHandle && swipeDirection === "up" ? (
            <DrawerSwipeHandle axis="y" />
          ) : null}
        </div>
      </DrawerPortal>
    );
  }
);
DrawerContent.displayName = "DrawerContent";

const DrawerHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="drawer-header"
    className={cn(
      "flex shrink-0 flex-col gap-2xs p-md group-data-[swipe-axis=y]/drawer-popup:text-center sm:group-data-[swipe-axis=y]/drawer-popup:text-left",
      className
    )}
    {...props}
  />
));
DrawerHeader.displayName = "DrawerHeader";

const DrawerTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, id, ...props }, ref) => {
  const ctx = useOptionalDrawerContext();
  useRegisterPresence(ctx?.setHasTitle ?? noopPresence);
  return (
    <h2
      ref={ref}
      id={id ?? ctx?.titleId}
      data-slot="drawer-title"
      className={cn(
        "text-base font-semibold leading-6 text-foreground",
        className
      )}
      {...props}
    />
  );
});
DrawerTitle.displayName = "DrawerTitle";

const DrawerDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, id, ...props }, ref) => {
  const ctx = useOptionalDrawerContext();
  useRegisterPresence(ctx?.setHasDesc ?? noopPresence);
  return (
    <p
      ref={ref}
      id={id ?? ctx?.descId}
      data-slot="drawer-description"
      className={cn("text-sm font-normal leading-5 text-muted-foreground", className)}
      {...props}
    />
  );
});
DrawerDescription.displayName = "DrawerDescription";

const DrawerBody = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => (
  <ScrollArea
    ref={ref}
    bordered={false}
    scrollbarVisibility="hover"
    data-slot="drawer-body"
    data-node-id="1962:14342"
    className="min-h-0 flex-auto"
    contentClassName={cn("flex flex-col gap-xs px-md py-xs", className)}
    viewportProps={{ "data-drawer-scrollable": "", tabIndex: -1 }}
    {...props}
  >
    {children}
  </ScrollArea>
));
DrawerBody.displayName = "DrawerBody";

const DrawerFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="drawer-footer"
    className={cn("mt-auto flex shrink-0 flex-col gap-xs p-md", className)}
    {...props}
  />
));
DrawerFooter.displayName = "DrawerFooter";

function noopPresence(_v: boolean) {
  // inline preview without <Drawer> root
}

export {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerSwipeHandle,
  DrawerHandle,
  DrawerHeader,
  DrawerBody,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
};
