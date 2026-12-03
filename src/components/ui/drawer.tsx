import * as React from "react";
import {
  Sheet,
  SheetContent,
  type SheetContentProps,
  SheetTrigger,
  SheetClose,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "./sheet";
import { cn } from "../../lib/utils";

/**
 * Drawer — P.V UI Kit Drawer 컴포넌트 (Page `1953:9014`, Node `1962:14345`)
 *
 * - Figma 스펙 (`1962:14345`):
 *   - Surface: 화면 하단 플러시(`inset=false` 기본), 상단 라운드 `rounded-t-radius` (`[10, 10, 0, 0]`), `bg-card` (#ffffff), `shadow-lg`
 *   - Drag Handle (`1962:14340` / `1962:14341`): 래퍼 `p-xs` (8px -> 총 19px), 핸들 바 `w-[50px] h-[3px] rounded-radius-full bg-muted` (#f5f5f5)
 *   - Content Slot (`1962:14342`): `p-xs` (8px), `gap-xs` (8px)
 *
 * ### 상태 진리표 (`side` × `inset` × `showHandle`)
 * | side     | 기본 라운드 (flush)   | 드래그 핸들 표시       |
 * |----------|-----------------------|------------------------|
 * | `bottom` | `rounded-t-radius`    | `showHandle=true` 표시 |
 * | `top`    | `rounded-b-radius`    | 미표시                 |
 * | `left`   | `rounded-r-radius`    | 미표시                 |
 * | `right`  | `rounded-l-radius`    | 미표시                 |
 */
export interface DrawerProps extends Omit<SheetContentProps, "side"> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  side?: SheetContentProps["side"];
  /** 드래그 핸들 표시 여부 (기본 true) */
  showHandle?: boolean;
  /** 포털/백드롭 없이 정적 인라인 프리뷰 표시 (문서·Example용) */
  inline?: boolean;
}

const DrawerHandle = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-node-id="1962:14340"
    aria-hidden="true"
    className={cn("flex w-full shrink-0 items-center justify-center p-xs", className)}
    {...props}
  >
    <div
      data-node-id="1962:14341"
      className="h-[3px] w-[50px] rounded-radius-full bg-muted"
    />
  </div>
));
DrawerHandle.displayName = "DrawerHandle";

const DrawerBody = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-node-id="1962:14342"
    className={cn("flex flex-1 flex-col gap-xs p-xs", className)}
    {...props}
  />
));
DrawerBody.displayName = "DrawerBody";

const FLUSH_SIDE_RADIUS: Record<NonNullable<SheetContentProps["side"]>, string> = {
  bottom: "rounded-t-radius",
  top: "rounded-b-radius",
  left: "rounded-r-radius",
  right: "rounded-l-radius",
};

const Drawer = React.forwardRef<HTMLDivElement, DrawerProps>(
  (
    {
      open,
      defaultOpen,
      onOpenChange,
      side = "bottom",
      inset = false,
      showClose = false,
      showHandle = true,
      inline = false,
      className,
      children,
      ...contentProps
    },
    ref
  ) => {
    if (inline) {
      return (
        <div
          ref={ref}
          data-node-id="1962:14345"
          className={cn(
            "flex w-full flex-col overflow-hidden bg-card text-card-foreground shadow-lg",
            inset ? "rounded-radius border border-border" : FLUSH_SIDE_RADIUS[side],
            className
          )}
          {...contentProps}
        >
          {showHandle && side === "bottom" && <DrawerHandle />}
          {children}
        </div>
      );
    }

    return (
      <Sheet open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
        <SheetContent
          ref={ref}
          side={side}
          inset={inset}
          showClose={showClose}
          data-node-id="1962:14345"
          className={cn(
            "shadow-lg",
            !inset && FLUSH_SIDE_RADIUS[side],
            !inset && side === "bottom" && "border-t-0",
            className
          )}
          {...contentProps}
        >
          {showHandle && side === "bottom" && <DrawerHandle />}
          {children}
        </SheetContent>
      </Sheet>
    );
  }
);
Drawer.displayName = "Drawer";

export {
  Drawer,
  DrawerHandle,
  DrawerBody,
  SheetTrigger as DrawerTrigger,
  SheetClose as DrawerClose,
  SheetHeader as DrawerHeader,
  SheetTitle as DrawerTitle,
  SheetDescription as DrawerDescription,
  SheetFooter as DrawerFooter,
};
