import * as React from "react";
import * as ReactDOM from "react-dom";

export type FloatingAlign = "start" | "center" | "end";
export type FloatingSide = "bottom" | "top";
export type FloatingCloseReason = "outside" | "escape" | "out-of-view";

export interface UseFloatingPanelOptions {
  open: boolean;
  /** 트리거(앵커) 요소 ref */
  triggerRef: React.RefObject<HTMLElement | null>;
  /** 포털로 렌더되는 플로팅 패널 ref */
  contentRef: React.RefObject<HTMLElement | null>;
  /** 보조 앵커 ref (triggerRef가 비어 있을 때 폴백) */
  fallbackAnchorRef?: React.RefObject<HTMLElement | null>;
  /** 바깥 클릭·ESC·트리거 화면 이탈 시 호출 */
  onClose: (reason: FloatingCloseReason) => void;
  /** 트리거와의 주축 간격(px, 기본 4) */
  sideOffset?: number;
  /** 트리거 기준 수평 정렬 (기본 "start") */
  align?: FloatingAlign;
  /** true면 패널 너비를 트리거 너비에 맞춤 (Select / ComboBox) */
  matchTriggerWidth?: boolean;
  /** 뷰포트 가장자리 안전 여백(px, 기본 8) */
  viewportMargin?: number;
}

export interface FloatingPosition {
  top: number;
  left: number;
  width?: number;
  side: FloatingSide;
  scopedDark: boolean;
}

/**
 * 중첩 플로팅 패널(예: Popover 안의 Select)에서 자식 포털 클릭 시
 * 부모 플로팅 패널이 바깥 클릭으로 오인해 닫히지 않도록 추적하는 컨텍스트.
 */
interface FloatingTreeNode {
  contains: (target: Node) => boolean;
}

type RegisterChildFn = (node: FloatingTreeNode) => () => void;

const FloatingTreeContext = React.createContext<RegisterChildFn | null>(null);

/** 열린 플로팅 패널의 ESC 처리 순서를 LIFO로 보장하는 모듈 스택 */
const openFloatingStack: symbol[] = [];

const CLIP_OVERFLOW_RE = /(auto|scroll|hidden|clip)/;

/**
 * 트리거가 뷰포트 또는 스크롤/클리핑 조상(DialogBody ScrollArea 등) 영역
 * 밖으로 완전히 벗어났는지 판정한다.
 */
function isTriggerOutOfView(trigger: HTMLElement, rect: DOMRect): boolean {
  // JSDOM·비표시 요소(0×0)에서는 오탐지 닫힘 방지
  if (rect.width === 0 && rect.height === 0) return false;

  let visTop = 0;
  let visBottom = window.innerHeight;
  let visLeft = 0;
  let visRight = window.innerWidth;

  let parent = trigger.parentElement;
  while (
    parent &&
    parent !== document.body &&
    parent !== document.documentElement
  ) {
    const cs = window.getComputedStyle(parent);
    const clipY = CLIP_OVERFLOW_RE.test(cs.overflowY);
    const clipX = CLIP_OVERFLOW_RE.test(cs.overflowX);
    if (clipY || clipX) {
      const pr = parent.getBoundingClientRect();
      if (clipY) {
        visTop = Math.max(visTop, pr.top);
        visBottom = Math.min(visBottom, pr.bottom);
      }
      if (clipX) {
        visLeft = Math.max(visLeft, pr.left);
        visRight = Math.min(visRight, pr.right);
      }
    }
    parent = parent.parentElement;
  }

  return (
    rect.bottom <= visTop ||
    rect.top >= visBottom ||
    rect.right <= visLeft ||
    rect.left >= visRight
  );
}

/**
 * Select / ComboBox / DatePicker / TimePicker / Popover 공용 포털 포지셔닝 훅.
 *
 * - `document.body` 포털 + `position: fixed` (`z-[60]`, Dialog `z-50` 위)
 * - 트리거 `getBoundingClientRect()` 기준 계산, 하단 공간 부족 시 상단 플립, 가로 뷰포트 클램핑
 * - 캡처 단계 스크롤 + 창 리사이즈 + `ResizeObserver` 추적, 트리거 화면 이탈 시 자동 닫힘
 * - 바깥 클릭 판정에 트리거·포털 패널·중첩 자식 포털을 모두 포함
 * - 캡처 단계 ESC(LIFO)로 최상단 패널만 닫고 부모 Dialog/Sheet/Drawer는 유지
 */
export function useFloatingPanel({
  open,
  triggerRef,
  contentRef,
  fallbackAnchorRef,
  onClose,
  sideOffset = 4,
  align = "start",
  matchTriggerWidth = false,
  viewportMargin = 8,
}: UseFloatingPanelOptions) {
  const [pos, setPos] = React.useState<FloatingPosition | null>(null);
  const onCloseRef = React.useRef(onClose);
  onCloseRef.current = onClose;

  const parentRegister = React.useContext(FloatingTreeContext);
  const childNodesRef = React.useRef<Set<FloatingTreeNode>>(new Set());

  const registerChild = React.useCallback<RegisterChildFn>((node) => {
    childNodesRef.current.add(node);
    return () => {
      childNodesRef.current.delete(node);
    };
  }, []);

  const containsTarget = React.useCallback(
    (target: Node): boolean => {
      if (triggerRef.current?.contains(target)) return true;
      if (fallbackAnchorRef?.current?.contains(target)) return true;
      if (contentRef.current?.contains(target)) return true;
      for (const child of childNodesRef.current) {
        if (child.contains(target)) return true;
      }
      return false;
    },
    [triggerRef, fallbackAnchorRef, contentRef]
  );

  // 중첩 플로팅 패널이면 부모 트리에 등록
  React.useEffect(() => {
    if (!open || !parentRegister) return;
    return parentRegister({ contains: containsTarget });
  }, [open, parentRegister, containsTarget]);

  const updatePosition = React.useCallback(
    (closeIfOutOfView: boolean) => {
      if (typeof window === "undefined") return;
      const trigger = triggerRef.current ?? fallbackAnchorRef?.current ?? null;
      const content = contentRef.current;
      if (!trigger || !content) return;

      const t = trigger.getBoundingClientRect();
      if (closeIfOutOfView && isTriggerOutOfView(trigger, t)) {
        onCloseRef.current("out-of-view");
        return;
      }

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const cw = matchTriggerWidth ? t.width : content.offsetWidth;
      const ch = content.offsetHeight;

      const spaceBelow = vh - t.bottom - sideOffset - viewportMargin;
      const spaceAbove = t.top - sideOffset - viewportMargin;
      const side: FloatingSide =
        ch > spaceBelow && spaceAbove > spaceBelow ? "top" : "bottom";

      let top =
        side === "bottom" ? t.bottom + sideOffset : t.top - sideOffset - ch;
      top = Math.max(
        viewportMargin,
        Math.min(top, Math.max(viewportMargin, vh - ch - viewportMargin))
      );

      let left = t.left;
      if (!matchTriggerWidth) {
        if (align === "center") left = t.left + (t.width - cw) / 2;
        else if (align === "end") left = t.right - cw;
      }
      left = Math.max(
        viewportMargin,
        Math.min(left, Math.max(viewportMargin, vw - cw - viewportMargin))
      );

      const width = matchTriggerWidth ? t.width : undefined;
      const scopedDark = Boolean(
        trigger.closest(".dark") &&
          !document.documentElement.classList.contains("dark")
      );

      setPos((prev) => {
        if (
          prev &&
          Math.abs(prev.top - top) < 0.5 &&
          Math.abs(prev.left - left) < 0.5 &&
          prev.width === width &&
          prev.side === side &&
          prev.scopedDark === scopedDark
        ) {
          return prev;
        }
        return { top, left, width, side, scopedDark };
      });
    },
    [
      triggerRef,
      fallbackAnchorRef,
      contentRef,
      matchTriggerWidth,
      sideOffset,
      viewportMargin,
      align,
    ]
  );

  // 위치 계산 + 스크롤(capture) + 리사이즈 + ResizeObserver
  React.useLayoutEffect(() => {
    if (!open) {
      setPos(null);
      return;
    }

    updatePosition(false);

    const onScroll = (e: Event) => {
      // 패널 내부 스크롤(옵션 목록 스크롤)은 위치 재계산/닫힘 대상에서 제외
      if (
        contentRef.current &&
        e.target instanceof Node &&
        contentRef.current.contains(e.target)
      ) {
        return;
      }
      updatePosition(true);
    };
    const onResize = () => updatePosition(true);

    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onResize);

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => updatePosition(false))
        : null;
    if (ro) {
      const trigger = triggerRef.current ?? fallbackAnchorRef?.current;
      if (trigger) ro.observe(trigger);
      if (contentRef.current) ro.observe(contentRef.current);
    }

    return () => {
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onResize);
      ro?.disconnect();
    };
  }, [open, updatePosition, triggerRef, fallbackAnchorRef, contentRef]);

  // 바깥 클릭(mousedown) + 캡처 단계 ESC(LIFO — Dialog/Sheet/Drawer보다 먼저 가로챔)
  React.useEffect(() => {
    if (!open) return;

    const stackId = Symbol("floating-panel");
    openFloatingStack.push(stackId);

    const onMouseDown = (e: MouseEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (containsTarget(target)) return;
      onCloseRef.current("outside");
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (openFloatingStack[openFloatingStack.length - 1] !== stackId) return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      onCloseRef.current("escape");
    };

    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown, true);
    return () => {
      const idx = openFloatingStack.lastIndexOf(stackId);
      if (idx >= 0) openFloatingStack.splice(idx, 1);
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown, true);
    };
  }, [open, containsTarget]);

  const floatingStyle: React.CSSProperties = pos
    ? {
        position: "fixed",
        top: `${pos.top}px`,
        left: `${pos.left}px`,
        ...(pos.width !== undefined ? { width: `${pos.width}px` } : {}),
      }
    : {
        position: "fixed",
        top: "0px",
        left: "0px",
        visibility: "hidden",
        pointerEvents: "none",
      };

  const renderPortal = React.useCallback(
    (children: React.ReactNode) => {
      if (typeof document === "undefined") return null;
      return ReactDOM.createPortal(
        <FloatingTreeContext.Provider value={registerChild}>
          {children}
        </FloatingTreeContext.Provider>,
        document.body
      );
    },
    [registerChild]
  );

  return {
    pos,
    floatingStyle,
    side: pos?.side ?? ("bottom" as FloatingSide),
    scopedDark: pos?.scopedDark ?? false,
    renderPortal,
  };
}
