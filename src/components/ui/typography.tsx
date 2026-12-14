import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

/**
 * Typography & Typeset — P.V UI Kit Typography 파운데이션 (Page `1953:8995`) +
 * shadcn/ui Typography / Typeset 문서·마크다운 컨테이너 컴포넌트.
 *
 * P.V UI Kit 공식 타입 스케일 (`tailwind.config.js` / Figma `1953:8995`):
 * | Variant | Token | Size / Line-Height / Tracking / Weight |
 * |---------|-------|----------------------------------------|
 * | `h1` | `text-h1` | `40px / 40px / -1.5px / 500` |
 * | `h2` | `text-h2` | `26px / 26px / -1px / 500` |
 * | `h3` | `text-h3` | `22px / 26.4px / -0.5px / 500` |
 * | `h4` | `text-h4` | `18px / 21.6px / 0px / 500` |
 * | `lead` | `text-lg` | `18px / 27px / 0px / 400` (`text-muted-foreground`) |
 * | `large` | `text-lg` | `18px / 27px / 0px / 600` |
 * | `p` | `text-base` | `16px / 24px / 0px / 400` |
 * | `body` | `text-sm` | `14px / 20px / 0px / 400` |
 * | `caption` | `text-caption` | `13px / 20.5px / 1px / 400` (`text-muted-foreground`) |
 * | `small` | `text-xs` | `12px / 16px / 0px / 500` |
 * | `muted` | `text-sm` | `14px / 20px / 0px / 400` (`text-muted-foreground`) |
 * | `blockquote` | `text-sm` | 좌측 2px `border-border` 인용구 |
 * | `inlineCode` | `font-mono text-xs` | `Geist Mono` 인라인 코드 칩 |
 * | `list` | `text-sm` | 불릿 리스트 (`list-disc`, 기본 `ul`) |
 * | `orderedList` | `text-sm` | 번호 목록 (`list-decimal`, 기본 `ol`) |
 * | `link` | `text-sm text-primary` | 내부 경로 링크 (`hover:underline`, 기본 `a`) |
 * | `externalLink` | `text-sm text-primary underline decoration-2` | 외부 링크 (기본 `a` — 외부 링크는 `target="_blank" rel="noopener noreferrer"`를 함께 넘긴다) |
 *
 * 문단 간격 토큰: `paragraph-h1` … `paragraph-xs` (Figma `paragraphSpacing`)
 *
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-8995
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=4268-87
 */

export type TypographyVariant =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "p"
  | "body"
  | "lead"
  | "large"
  | "small"
  | "caption"
  | "muted"
  | "blockquote"
  | "inlineCode"
  | "list"
  | "orderedList"
  | "link"
  | "externalLink";

const typographyVariants = cva("font-sans text-foreground", {
  variants: {
    variant: {
      h1: "scroll-m-20 text-h1 tracking-[-1.5px] font-medium",
      h2: "scroll-m-20 text-h2 tracking-[-1px] font-medium",
      h3: "scroll-m-20 text-h3 tracking-[-0.5px] font-medium",
      h4: "scroll-m-20 text-h4 font-medium",
      p: "text-base [&:not(:first-child)]:mt-paragraph-base",
      body: "text-sm",
      lead: "text-lg text-muted-foreground",
      large: "text-lg font-semibold",
      small: "text-xs font-medium leading-4",
      caption: "text-caption text-muted-foreground",
      muted: "text-sm text-muted-foreground",
      blockquote:
        "mt-md border-s-2 border-border ps-md text-sm italic text-muted-foreground",
      inlineCode:
        "relative rounded-radius-sm bg-muted px-1.5 py-3xs font-mono text-xs font-medium text-foreground",
      list: "my-sm ms-lg list-disc text-sm [&>li]:mt-2xs",
      orderedList: "my-sm ms-lg list-decimal text-sm [&>li]:mt-2xs",
      link: "text-sm text-primary underline-offset-4 hover:underline",
      externalLink: "text-sm text-primary underline decoration-2 underline-offset-[3px]",
    },
  },
  defaultVariants: {
    variant: "p",
  },
});

const DEFAULT_TAG: Record<TypographyVariant, React.ElementType> = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  p: "p",
  body: "p",
  lead: "p",
  large: "div",
  small: "small",
  caption: "span",
  muted: "p",
  blockquote: "blockquote",
  inlineCode: "code",
  list: "ul",
  orderedList: "ol",
  link: "a",
  externalLink: "a",
};

export interface TypographyProps
  extends React.HTMLAttributes<HTMLElement>,
    Pick<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "target" | "rel">,
    VariantProps<typeof typographyVariants> {
  /** 시맨틱 텍스트 스타일 변형 */
  variant?: TypographyVariant;
  /** 기본 HTML 태그를 다른 태그로 덮어쓸 때 지정 */
  as?: React.ElementType;
}

const Typography = React.forwardRef<HTMLElement, TypographyProps>(
  ({ className, variant = "p", as, ...props }, ref) => {
    const resolvedVariant: TypographyVariant = variant ?? "p";
    const Component = as ?? DEFAULT_TAG[resolvedVariant];

    return (
      <Component
        ref={ref}
        data-slot="typography"
        data-variant={resolvedVariant}
        data-node-id="4268:87"
        className={cn(typographyVariants({ variant: resolvedVariant }), className)}
        {...props}
      />
    );
  }
);
Typography.displayName = "Typography";

const TypographyH1 = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h1
    ref={ref}
    data-slot="typography-h1"
    className={cn(typographyVariants({ variant: "h1" }), className)}
    {...props}
  />
));
TypographyH1.displayName = "TypographyH1";

const TypographyH2 = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h2
    ref={ref}
    data-slot="typography-h2"
    className={cn(typographyVariants({ variant: "h2" }), className)}
    {...props}
  />
));
TypographyH2.displayName = "TypographyH2";

const TypographyH3 = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    data-slot="typography-h3"
    className={cn(typographyVariants({ variant: "h3" }), className)}
    {...props}
  />
));
TypographyH3.displayName = "TypographyH3";

const TypographyH4 = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h4
    ref={ref}
    data-slot="typography-h4"
    className={cn(typographyVariants({ variant: "h4" }), className)}
    {...props}
  />
));
TypographyH4.displayName = "TypographyH4";

const TypographyP = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    data-slot="typography-p"
    className={cn(typographyVariants({ variant: "p" }), className)}
    {...props}
  />
));
TypographyP.displayName = "TypographyP";

const TypographyLead = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    data-slot="typography-lead"
    className={cn(typographyVariants({ variant: "lead" }), className)}
    {...props}
  />
));
TypographyLead.displayName = "TypographyLead";

const TypographyLarge = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="typography-large"
    className={cn(typographyVariants({ variant: "large" }), className)}
    {...props}
  />
));
TypographyLarge.displayName = "TypographyLarge";

const TypographySmall = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement>
>(({ className, ...props }, ref) => (
  <small
    ref={ref}
    data-slot="typography-small"
    className={cn(typographyVariants({ variant: "small" }), className)}
    {...props}
  />
));
TypographySmall.displayName = "TypographySmall";

const TypographyCaption = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    data-slot="typography-caption"
    className={cn(typographyVariants({ variant: "caption" }), className)}
    {...props}
  />
));
TypographyCaption.displayName = "TypographyCaption";

const TypographyMuted = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    data-slot="typography-muted"
    className={cn(typographyVariants({ variant: "muted" }), className)}
    {...props}
  />
));
TypographyMuted.displayName = "TypographyMuted";

const TypographyBlockquote = React.forwardRef<
  HTMLQuoteElement,
  React.BlockquoteHTMLAttributes<HTMLQuoteElement>
>(({ className, ...props }, ref) => (
  <blockquote
    ref={ref}
    data-slot="typography-blockquote"
    className={cn(typographyVariants({ variant: "blockquote" }), className)}
    {...props}
  />
));
TypographyBlockquote.displayName = "TypographyBlockquote";

const TypographyInlineCode = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement>
>(({ className, ...props }, ref) => (
  <code
    ref={ref}
    data-slot="typography-inline-code"
    className={cn(typographyVariants({ variant: "inlineCode" }), className)}
    {...props}
  />
));
TypographyInlineCode.displayName = "TypographyInlineCode";

const TypographyList = React.forwardRef<
  HTMLUListElement,
  React.HTMLAttributes<HTMLUListElement>
>(({ className, ...props }, ref) => (
  <ul
    ref={ref}
    data-slot="typography-list"
    className={cn(typographyVariants({ variant: "list" }), className)}
    {...props}
  />
));
TypographyList.displayName = "TypographyList";

const TypographyOrderedList = React.forwardRef<
  HTMLOListElement,
  React.OlHTMLAttributes<HTMLOListElement>
>(({ className, ...props }, ref) => (
  <ol
    ref={ref}
    data-slot="typography-ordered-list"
    className={cn(typographyVariants({ variant: "orderedList" }), className)}
    {...props}
  />
));
TypographyOrderedList.displayName = "TypographyOrderedList";

/** 내부 경로 링크 — Figma `Typography` (`4268:87`, `Variant=link`) */
const TypographyLink = React.forwardRef<
  HTMLAnchorElement,
  React.AnchorHTMLAttributes<HTMLAnchorElement>
>(({ className, ...props }, ref) => (
  <a
    ref={ref}
    data-slot="typography-link"
    className={cn(typographyVariants({ variant: "link" }), className)}
    {...props}
  />
));
TypographyLink.displayName = "TypographyLink";

/**
 * 외부 링크 — Figma `Typography` (`4268:87`, `Variant=externalLink`).
 * 외부 링크는 `target="_blank" rel="noopener noreferrer"`를 함께 넘긴다.
 */
const TypographyExternalLink = React.forwardRef<
  HTMLAnchorElement,
  React.AnchorHTMLAttributes<HTMLAnchorElement>
>(({ className, ...props }, ref) => (
  <a
    ref={ref}
    data-slot="typography-external-link"
    className={cn(typographyVariants({ variant: "externalLink" }), className)}
    {...props}
  />
));
TypographyExternalLink.displayName = "TypographyExternalLink";

/**
 * Typeset — 렌더링된 HTML/Markdown(블로그·문서·채팅 응답)을 P.V UI Kit 토큰으로 자동 스타일링하는 컨테이너.
 * shadcn/ui `Typeset` 원칙을 따라 `margin-block-start` 단방향 흐름(스트리밍 안전)과
 * `not-typeset` / `data-not-typeset` 제외 영역을 지원한다.
 */
export type TypesetPreset = "default" | "docs" | "chat" | "compact";

const typesetVariants = cva(
  [
    "font-sans text-foreground",
    // 단방향 흐름(스트리밍 시 이전 블록 스타일 흔들림 방지) + not-typeset 제외
    "[&>:where(*+*)]:mt-[var(--typeset-flow,1.1em)]",
    "[&_:where(h1):not(.not-typeset,.not-typeset_*)]:text-h1 [&_:where(h1):not(.not-typeset,.not-typeset_*)]:font-medium",
    "[&_:where(h2):not(.not-typeset,.not-typeset_*)]:text-h2 [&_:where(h2):not(.not-typeset,.not-typeset_*)]:font-medium [&_:where(h2):not(.not-typeset,.not-typeset_*)]:border-b [&_:where(h2):not(.not-typeset,.not-typeset_*)]:border-border [&_:where(h2):not(.not-typeset,.not-typeset_*)]:pb-xs",
    "[&_:where(h3):not(.not-typeset,.not-typeset_*)]:text-h3 [&_:where(h3):not(.not-typeset,.not-typeset_*)]:font-medium",
    "[&_:where(h4):not(.not-typeset,.not-typeset_*)]:text-h4 [&_:where(h4):not(.not-typeset,.not-typeset_*)]:font-medium",
    "[&_:where(p):not(.not-typeset,.not-typeset_*)]:leading-[var(--typeset-leading,1.7)]",
    "[&_:where(a):not(.not-typeset,.not-typeset_*)]:font-medium [&_:where(a):not(.not-typeset,.not-typeset_*)]:text-primary [&_:where(a):not(.not-typeset,.not-typeset_*)]:underline [&_:where(a):not(.not-typeset,.not-typeset_*)]:underline-offset-4",
    "[&_:where(blockquote):not(.not-typeset,.not-typeset_*)]:border-s-2 [&_:where(blockquote):not(.not-typeset,.not-typeset_*)]:border-border [&_:where(blockquote):not(.not-typeset,.not-typeset_*)]:ps-md [&_:where(blockquote):not(.not-typeset,.not-typeset_*)]:italic [&_:where(blockquote):not(.not-typeset,.not-typeset_*)]:text-muted-foreground",
    "[&_:where(ul):not(.not-typeset,.not-typeset_*)]:ms-lg [&_:where(ul):not(.not-typeset,.not-typeset_*)]:list-disc [&_:where(ul>li):not(.not-typeset,.not-typeset_*)]:mt-2xs",
    "[&_:where(ol):not(.not-typeset,.not-typeset_*)]:ms-lg [&_:where(ol):not(.not-typeset,.not-typeset_*)]:list-decimal [&_:where(ol>li):not(.not-typeset,.not-typeset_*)]:mt-2xs",
    "[&_:where(code):not(pre_code,.not-typeset,.not-typeset_*)]:rounded-radius-sm [&_:where(code):not(pre_code,.not-typeset,.not-typeset_*)]:bg-muted [&_:where(code):not(pre_code,.not-typeset,.not-typeset_*)]:px-1.5 [&_:where(code):not(pre_code,.not-typeset,.not-typeset_*)]:py-3xs [&_:where(code):not(pre_code,.not-typeset,.not-typeset_*)]:font-mono [&_:where(code):not(pre_code,.not-typeset,.not-typeset_*)]:text-[0.875em]",
    "[&_:where(hr):not(.not-typeset,.not-typeset_*)]:border-border",
    "[&_:where(strong):not(.not-typeset,.not-typeset_*)]:font-semibold",
    "[&_:where(table):not(.not-typeset,.not-typeset_*)]:w-full [&_:where(table):not(.not-typeset,.not-typeset_*)]:border-collapse [&_:where(table):not(.not-typeset,.not-typeset_*)]:text-sm",
    "[&_:where(th):not(.not-typeset,.not-typeset_*)]:border-b [&_:where(th):not(.not-typeset,.not-typeset_*)]:border-border [&_:where(th):not(.not-typeset,.not-typeset_*)]:px-sm [&_:where(th):not(.not-typeset,.not-typeset_*)]:py-xs [&_:where(th):not(.not-typeset,.not-typeset_*)]:text-start [&_:where(th):not(.not-typeset,.not-typeset_*)]:font-semibold",
    "[&_:where(td):not(.not-typeset,.not-typeset_*)]:border-t [&_:where(td):not(.not-typeset,.not-typeset_*)]:border-border [&_:where(td):not(.not-typeset,.not-typeset_*)]:px-sm [&_:where(td):not(.not-typeset,.not-typeset_*)]:py-xs",
  ],
  {
    variants: {
      preset: {
        default: "text-sm [--typeset-leading:1.7] [--typeset-flow:1.15em]",
        docs: "text-[15px] [--typeset-leading:1.75] [--typeset-flow:1.35em]",
        chat: "text-sm [--typeset-leading:1.6] [--typeset-flow:0.9em]",
        compact: "text-xs [--typeset-leading:1.55] [--typeset-flow:0.75em]",
      },
    },
    defaultVariants: {
      preset: "default",
    },
  }
);

export interface TypesetProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof typesetVariants> {
  /** 문서/채팅 리듬 프리셋 (`default` | `docs` | `chat` | `compact`) */
  preset?: TypesetPreset;
}

const Typeset = React.forwardRef<HTMLDivElement, TypesetProps>(
  ({ className, preset = "default", ...props }, ref) => (
    <div
      ref={ref}
      data-slot="typeset"
      data-preset={preset ?? "default"}
      className={cn(typesetVariants({ preset: preset ?? "default" }), className)}
      {...props}
    />
  )
);
Typeset.displayName = "Typeset";

export {
  Typography,
  TypographyH1,
  TypographyH2,
  TypographyH3,
  TypographyH4,
  TypographyP,
  TypographyLead,
  TypographyLarge,
  TypographySmall,
  TypographyCaption,
  TypographyMuted,
  TypographyBlockquote,
  TypographyInlineCode,
  TypographyList,
  TypographyOrderedList,
  TypographyLink,
  TypographyExternalLink,
  Typeset,
  typographyVariants,
  typesetVariants,
};
