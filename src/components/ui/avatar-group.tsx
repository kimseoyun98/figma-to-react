import * as React from "react";
import { cn } from "../../lib/utils";
import { Avatar, avatarVariants, type AvatarProps } from "./avatar";
import { PlusIcon } from "./icons";

/**
 * AvatarGroup / Avatar Stack — P.V UI Kit Avatar Stack (Page `1953:9002`):
 * - `Avatar Stack` (`1953:32217`): `Size=Small` (`1953:32218`), `Size=Regular` (`1953:32229`)
 * - `Avatar Stack With Count` (`1957:49297`): `max` 초과 시 `+N` `Avatar Placeholder` 카운터 표시
 * - `Avatar Stack With Icon` (`1957:49320`): 우측 `+` 액션 버튼(`onAdd` / `actionIcon` / `action`) 표시
 *
 * Figma P.V UI Kit 1:1 스펙 (`PUB=2428280273298549984`):
 * - 겹침 간격: `gap: -8px` (`-ml-xs`) — Small/Default/Large 공통
 * - 아바타 분리선: `ring-1 ring-background` (Figma Holder 1px `#ffffff` stroke)
 * - `With Count`: `bg-secondary border border-border text-muted-foreground` (`+N`)
 * - `With Icon`: `bg-secondary border border-border text-muted-foreground` + `PlusIcon`
 *
 * 상태 진리표 (`max` / `onAdd` / `action` → 우측 슬롯):
 * | max 초과 | onAdd / actionIcon / action | 우측 슬롯 렌더 |
 * |----------|-----------------------------|----------------|
 * | O        | X                           | `+N` 카운터 아바타 (`1957:49297`) |
 * | X        | O                           | `+` 아이콘 버튼 또는 커스텀 액션 (`1957:49320`) |
 * | O        | O                           | `+N` 카운터 + 우측 아이콘 버튼 모두 표시 |
 *
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-32217
 */
export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 그룹 공통 아바타 크기 (`sm` 24px / `default` 32px / `lg` 40px) */
  size?: AvatarProps["size"];
  /** 표시할 최대 개수 — 초과 시 `+N` 카운터 표시 (Figma `Avatar Stack With Count` `1957:49297`) */
  max?: number;
  /** 우측 `+` 아이콘 버튼 클릭 핸들러 (Figma `Avatar Stack With Icon` `1957:49320`) */
  onAdd?: () => void;
  /** 우측 `+` 버튼 접근성 라벨 (기본 `"구성원 추가"`) */
  addLabel?: string;
  /** 우측 아이콘 버튼 커스텀 아이콘 (기본 `<PlusIcon />`) */
  actionIcon?: React.ReactNode;
  /** 우측 커스텀 액션 슬롯 */
  action?: React.ReactNode;
}

const AvatarGroup = React.forwardRef<HTMLDivElement, AvatarGroupProps>(
  (
    {
      className,
      size = "default",
      max,
      onAdd,
      addLabel = "구성원 추가",
      actionIcon,
      action,
      children,
      ...props
    },
    ref
  ) => {
    const items = React.Children.toArray(children).filter(
      React.isValidElement
    ) as React.ReactElement<AvatarProps>[];
    const shown = max != null ? items.slice(0, max) : items;
    const rest = max != null ? items.length - shown.length : 0;
    const hasActionButton = Boolean(onAdd || actionIcon);

    const nodeId =
      hasActionButton || action
        ? "1957:49320"
        : rest > 0
          ? "1957:49297"
          : "1953:32217";

    return (
      <div
        ref={ref}
        data-node-id={nodeId}
        data-size={size ?? "default"}
        className={cn(
          "inline-flex items-center [&>*:not(:first-child)]:-ml-xs",
          className
        )}
        {...props}
      >
        {shown.map((child, i) =>
          React.cloneElement(child, {
            key: child.key ?? i,
            ring: true,
            size: child.props.size ?? size,
          })
        )}
        {rest > 0 && <Avatar size={size} ring fallback={`+${rest}`} />}
        {hasActionButton && (
          <button
            type="button"
            data-avatar-group-action
            aria-label={addLabel}
            onClick={onAdd}
            className={cn(
              avatarVariants({ size, shape: "circle" }),
              "border border-border bg-secondary text-muted-foreground ring-1 ring-background transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            )}
          >
            {actionIcon ?? <PlusIcon className="size-1/2" />}
          </button>
        )}
        {action}
      </div>
    );
  }
);
AvatarGroup.displayName = "AvatarGroup";

export { AvatarGroup };
