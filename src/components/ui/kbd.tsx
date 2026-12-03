import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

/**
 * Kbd — P.V UI Kit Kbd & Kbd combo 컴포넌트 (Page `1953:9020`, Nodes `2255:18110`, `1957:52466`).
 *
 * ### Figma 1:1 스펙 (`PUB=2428280273298549984`)
 * - Container (`2255:18110`):
 *   - 높이 `h-lg` (`20px`), `min-w-[16px]`, 패딩 `px-2xs py-3xs` (`2px 4px`), `gap-2xs` (`4px`), `rounded-radius-sm` (`6px`)
 *   - 타이포: `text-xs font-normal leading-4` (`12/16px`, w400), `text-muted-foreground` (`#737373`)
 * - Variants:
 *   - `default` (`Style=Default`): `bg-muted text-muted-foreground` (`#f5f5f5`)
 *   - `alt` / `outline` (`Style=Alt`): `border border-border bg-card text-muted-foreground` (`#ffffff`, `#e5e5e5`)
 *   - `ghost`: `bg-transparent text-muted-foreground`
 * - `KbdGroup` / `KbdCombo` (`1957:52466`): `inline-flex items-center gap-2xs` (`4px`)로 키 조합(`Ctrl + B`) 표시
 *
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=2255-18110
 */
const kbdVariants = cva(
  "inline-flex h-lg min-w-md select-none items-center justify-center gap-2xs rounded-radius-sm text-xs font-normal leading-4 text-muted-foreground transition-colors [&_svg]:size-3",
  {
    variants: {
      variant: {
        default: "bg-muted text-muted-foreground",
        alt: "border border-border bg-card text-muted-foreground",
        outline: "border border-border bg-card text-muted-foreground",
        ghost: "bg-transparent text-muted-foreground",
      },
      isIcon: {
        true: "px-2xs py-3xs",
        false: "px-2xs py-3xs",
      },
    },
    defaultVariants: {
      variant: "default",
      isIcon: false,
    },
  }
);

export interface KbdProps
  extends React.HTMLAttributes<HTMLElement>,
    Omit<VariantProps<typeof kbdVariants>, "variant"> {
  variant?: "default" | "alt" | "outline" | "ghost";
  /** 구버전 호환용: false 면 ghost */
  background?: boolean;
}

const Kbd = React.forwardRef<HTMLElement, KbdProps>(
  ({ className, variant, background, isIcon, ...props }, ref) => {
    const resolvedVariant =
      variant ?? (background === false ? "ghost" : "default");

    return (
      <kbd
        ref={ref}
        data-slot="kbd"
        data-node-id="2255:18110"
        data-variant={resolvedVariant}
        className={cn(
          kbdVariants({ variant: resolvedVariant, isIcon }),
          className
        )}
        {...props}
      />
    );
  }
);
Kbd.displayName = "Kbd";

export interface KbdComboProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** 키 배열 전달 시 `+` 구분자로 자동 렌더링 */
  keys?: React.ReactNode[];
  /** 키 스타일 */
  variant?: KbdProps["variant"];
  /** 구분자 (기본 `"+"`) */
  separator?: React.ReactNode;
}

/**
 * KbdCombo (`KbdGroup`) — Figma `kbd combo` (`1957:52466`, `gap=4px`) 1:1 구현.
 */
const KbdCombo = React.forwardRef<HTMLSpanElement, KbdComboProps>(
  (
    {
      className,
      keys,
      variant = "default",
      separator = "+",
      children,
      ...props
    },
    ref
  ) => (
    <span
      ref={ref}
      data-slot="kbd-combo"
      data-node-id="1957:52466"
      className={cn(
        "inline-flex items-center gap-2xs text-xs text-muted-foreground",
        className
      )}
      {...props}
    >
      {keys
        ? keys.map((k, idx) => (
            <React.Fragment key={idx}>
              {idx > 0 && separator != null ? (
                <span className="select-none text-xs text-foreground">
                  {separator}
                </span>
              ) : null}
              <Kbd variant={variant}>{k}</Kbd>
            </React.Fragment>
          ))
        : children}
    </span>
  )
);
KbdCombo.displayName = "KbdCombo";

export { Kbd, KbdCombo, KbdCombo as KbdGroup, kbdVariants };
