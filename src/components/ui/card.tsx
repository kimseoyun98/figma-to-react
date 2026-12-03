import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * Card — P.V UI Kit Card (Page `1953:9007`, ComponentSets `1953:27107` · `.Card Section` `1953:27135`).
 *
 * Figma 변형 / 스펙 진리표:
 * | Component / Variant | Node ID | Padding | Inner Gap | Radius | Surface / Border / Shadow |
 * | --- | --- | --- | --- | --- | --- |
 * | Card (`Slot count=1/2/3`) | `1953:27108`~`27113` | `0` | `0` | `14px` (`rounded-radius-xl`) | `bg-card`, `border-border` 1px, shadow 없음 |
 * | `.Card Section` `Spacing=Default` | `1953:27136` / `27140` | `16px` (`p-md`) | `16px` (`gap-md`) | — | `Background=False`: 투명 / `True`: `bg-secondary` (`#f5f5f5`) |
 * | `.Card Section` `Spacing=Small` | `1953:27144` / `27148` | `12px` (`p-sm`) | `12px` (`gap-sm`) | — | `Background=False`: 투명 / `True`: `bg-secondary` (`#f5f5f5`) |
 * | `.Card Section` `Spacing=None` | `1953:27152` / `27156` | `0` (`p-0`) | `8px` (`gap-xs`) | — | `Background=False`: 투명 / `True`: `bg-secondary` (`#f5f5f5`) |
 * | Title / Description | Examples `1953:27174`~`27217` | — | `0` | — | Title `16/24 w600` (`text-base`), Description `14/20 w400` (`text-sm text-muted-foreground`) |
 */

export type CardSpacing = "default" | "sm" | "none";

const CardSpacingContext = React.createContext<CardSpacing>("default");

const SECTION_PADDING_CLASSES: Record<CardSpacing, string> = {
  default: "p-md",
  sm: "p-sm",
  none: "p-0",
};

const SECTION_GAP_CLASSES: Record<CardSpacing, string> = {
  default: "gap-md",
  sm: "gap-sm",
  none: "gap-xs",
};

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 하위 섹션에 상속할 기본 패딩 스케일 (기본: `"default"` = 16px) */
  spacing?: CardSpacing;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, spacing = "default", ...props }, ref) => (
    <CardSpacingContext.Provider value={spacing}>
      <div
        ref={ref}
        data-node-id="1953:27107"
        data-spacing={spacing}
        className={cn(
          "flex w-full flex-col overflow-hidden rounded-radius-xl border border-border bg-card text-card-foreground",
          className
        )}
        {...props}
      />
    </CardSpacingContext.Provider>
  )
);
Card.displayName = "Card";

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  spacing?: CardSpacing;
  background?: boolean;
  divider?: boolean;
}

const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, spacing, background = false, divider = false, ...props }, ref) => {
    const inherited = React.useContext(CardSpacingContext);
    const resolved = spacing ?? inherited;
    return (
      <div
        ref={ref}
        className={cn(
          "flex flex-col gap-0",
          SECTION_PADDING_CLASSES[resolved],
          background && "bg-secondary",
          divider && "border-b border-border",
          className
        )}
        {...props}
      />
    );
  }
);
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn("text-base font-semibold text-card-foreground", className)}
      {...props}
    />
  )
);
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn("text-sm text-muted-foreground", className)} {...props} />
));
CardDescription.displayName = "CardDescription";

export interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  spacing?: CardSpacing;
  background?: boolean;
  divider?: boolean;
}

const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, spacing, background = false, divider = false, ...props }, ref) => {
    const inherited = React.useContext(CardSpacingContext);
    const resolved = spacing ?? inherited;
    return (
      <div
        ref={ref}
        className={cn(
          "flex flex-col text-sm text-card-foreground",
          SECTION_PADDING_CLASSES[resolved],
          SECTION_GAP_CLASSES[resolved],
          background && "bg-secondary",
          divider && "border-t border-border",
          className
        )}
        {...props}
      />
    );
  }
);
CardContent.displayName = "CardContent";

export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  spacing?: CardSpacing;
  background?: boolean;
  divider?: boolean;
}

const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, spacing, background = false, divider = false, ...props }, ref) => {
    const inherited = React.useContext(CardSpacingContext);
    const resolved = spacing ?? inherited;
    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center gap-xs",
          SECTION_PADDING_CLASSES[resolved],
          background && "bg-secondary",
          divider && "border-t border-border",
          className
        )}
        {...props}
      />
    );
  }
);
CardFooter.displayName = "CardFooter";

export interface CardSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  /** `.Card Section` Spacing 변형 (`default`: 16px, `sm`: 12px, `none`: 0px) */
  spacing?: CardSpacing;
  /** `.Card Section` Background 변형 (`true`: `bg-secondary` `#f5f5f5`) */
  background?: boolean;
  /** 상단 구분선 표시 여부 (기본: `true`) */
  divider?: boolean;
}

const CardSection = React.forwardRef<HTMLDivElement, CardSectionProps>(
  ({ className, spacing, background = true, divider = true, ...props }, ref) => {
    const inherited = React.useContext(CardSpacingContext);
    const resolved = spacing ?? inherited;
    return (
      <div
        ref={ref}
        data-node-id="1953:27135"
        data-spacing={resolved}
        data-background={background ? "true" : "false"}
        className={cn(
          "flex flex-col text-sm text-card-foreground",
          SECTION_PADDING_CLASSES[resolved],
          SECTION_GAP_CLASSES[resolved],
          divider && "border-t border-border",
          background && "bg-secondary",
          className
        )}
        {...props}
      />
    );
  }
);
CardSection.displayName = "CardSection";

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardSection,
};
