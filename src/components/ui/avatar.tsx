import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { UserIcon } from "./icons";

export type AvatarStatus = "online" | "busy" | "offline";

/**
 * Avatar — P.V UI Kit Avatar (Page `1953:9002`):
 * - `Avatar Placeholder` (`1953:32067`): `Small` (`1953:32074`, 24×24), `Default` (`1953:32071`, 32×32), `Large` (`1953:32068`, 40×40)
 * - `Avatar With Status Badge` (`1953:32090`): `Small` (`1953:32115`), `Default` (`1953:32091`), `Large` (`1953:32103`)
 * - `Avatar With Icon` (`1953:32140`): `Small` (`1953:32167`), `Default` (`1953:32141`), `Large` (`1953:32154`)
 * - `Avatar` Image (`1953:32193`): `Small` (`1953:32194`), `Default` (`1953:32196`), `Large` (`1953:32198`)
 *
 * Figma P.V UI Kit 1:1 스펙 (`PUB=2428280273298549984`):
 * - 크기: `sm`/`xs` `size-xl`(24×24), `default`/`md` `size-2xl`(32×32), `lg` `size-3xl`(40×40), 확장 `xl`(48px)/`2xl`(56px)
 * - 형태: `circle` `rounded-radius-full`(9999px) / `square` `rounded-radius-lg`(10px)
 * - Placeholder(`1953:32067`): `bg-secondary`(#f5f5f5), `border border-border`(#e5e5e5, 1px), 텍스트 `text-muted-foreground`(#737373) `font-normal`(400)
 *   - 타이포: `sm` `text-xs`(12/16), `default` `text-sm`(14/20), `lg` `text-base`(16/24)
 * - Status Badge(`1953:32090`): 우하단 컷아웃 링(`ring-2 ring-background`), `sm` 6×6 / `default` 8×8 / `lg` 10×10
 * - Icon Badge(`1953:32140`): 우하단 `bg-primary text-primary-foreground ring-2 ring-background`, `sm` 6×6 / `default` 8×8 / `lg` 10×10
 * - 그룹 겹침 분리선(`ring`): `ring-1 ring-background` (Figma Holder 1px `#ffffff` stroke)
 *
 * 상태 진리표 (`size` × 콘텐츠 / 뱃지 → 렌더 결과):
 * | size    | 아바타 크기 | 텍스트 토큰 | 뱃지(Status/Icon) 크기 |
 * |---------|-------------|-------------|------------------------|
 * | sm / xs | 24×24       | `text-xs`   | 6×6 (`size-1.5`)       |
 * | default | 32×32       | `text-sm`   | 8×8 (`size-xs`)        |
 * | lg      | 40×40       | `text-base` | 10×10 (`size-2.5`)     |
 * | xl      | 48×48       | `text-lg`   | 12×12 (`size-sm`)      |
 * | 2xl     | 56×56       | `text-lg`   | 14×14 (`size-3.5`)     |
 *
 * | 콘텐츠 우선순위 | 렌더 결과 |
 * |-----------------|-----------|
 * | 유효한 `src`    | `<img>` `size-full object-cover` (외곽 테두리 생략) |
 * | `fallback`      | `bg-secondary border border-border text-muted-foreground font-normal` |
 * | 둘 다 없음      | `bg-secondary border border-border` + `UserIcon` |
 *
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-32193
 */
const avatarVariants = cva(
  "relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden bg-secondary font-normal text-muted-foreground",
  {
    variants: {
      size: {
        xs: "size-xl text-xs",
        sm: "size-xl text-xs",
        default: "size-2xl text-sm",
        md: "size-2xl text-sm",
        lg: "size-3xl text-base",
        xl: "size-4xl text-lg",
        "2xl": "size-14 text-lg",
      },
      shape: {
        circle: "rounded-radius-full",
        square: "rounded-radius-lg",
      },
    },
    defaultVariants: { size: "default", shape: "circle" },
  }
);

export interface AvatarProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof avatarVariants> {
  src?: string;
  alt?: string;
  /** 이미지 미지정/로드 실패 시 표시할 이니셜 또는 요소 (Figma `Avatar Placeholder` `1953:32067`) */
  fallback?: React.ReactNode;
  /** 그룹 겹침 분리용 링 (Figma Holder 1px `#ffffff` stroke) */
  ring?: boolean;
  /** 온라인/오프라인 상태 뱃지 점 (Figma `Avatar With Status Badge` `1953:32090`) */
  status?: AvatarStatus;
  /** 우하단 원형 프라이머리 아이콘 뱃지 (Figma `Avatar With Icon` `1953:32140`) */
  badgeIcon?: React.ReactNode;
}

const statusColors: Record<AvatarStatus, string> = {
  online: "bg-success",
  busy: "bg-destructive",
  offline: "bg-tertiary-foreground",
};

function getBadgeSizeClass(size: AvatarProps["size"]) {
  if (size === "xs" || size === "sm") return "size-1.5 [&>svg]:size-1";
  if (size === "lg") return "size-2.5 [&>svg]:size-xs";
  if (size === "xl") return "size-sm [&>svg]:size-2.5";
  if (size === "2xl") return "size-3.5 [&>svg]:size-3";
  return "size-xs [&>svg]:size-1.5";
}

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  (
    {
      className,
      size = "default",
      shape = "circle",
      src,
      alt,
      fallback,
      ring,
      status,
      badgeIcon,
      ...props
    },
    ref
  ) => {
    const [errored, setErrored] = React.useState(false);

    React.useEffect(() => {
      setErrored(false);
    }, [src]);

    const showImage = Boolean(src) && !errored;
    const nodeId = badgeIcon
      ? "1953:32140"
      : status
        ? "1953:32090"
        : showImage
          ? "1953:32193"
          : "1953:32067";

    return (
      <div className="relative inline-flex shrink-0">
        <div
          ref={ref}
          data-node-id={nodeId}
          data-size={size ?? "default"}
          className={cn(
            avatarVariants({ size, shape }),
            !showImage && "border border-border",
            ring && "ring-1 ring-background",
            className
          )}
          {...props}
        >
          {showImage ? (
            <img
              src={src}
              alt={alt}
              className="size-full object-cover"
              onError={() => setErrored(true)}
            />
          ) : fallback != null ? (
            <span data-avatar-fallback className="leading-none">
              {fallback}
            </span>
          ) : (
            <UserIcon className="size-1/2 text-muted-foreground" />
          )}
        </div>

        {badgeIcon ? (
          <span
            data-avatar-badge-icon
            aria-hidden="true"
            className={cn(
              "absolute bottom-0 right-0 inline-flex items-center justify-center rounded-radius-full bg-primary text-primary-foreground ring-2 ring-background",
              getBadgeSizeClass(size)
            )}
          >
            {badgeIcon}
          </span>
        ) : (
          status && (
            <span
              data-avatar-status={status}
              aria-hidden="true"
              className={cn(
                "absolute bottom-0 right-0 rounded-radius-full ring-2 ring-background",
                statusColors[status],
                getBadgeSizeClass(size)
              )}
            />
          )
        )}
      </div>
    );
  }
);
Avatar.displayName = "Avatar";

export { Avatar, avatarVariants };
