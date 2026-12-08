import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Check, Copy } from "lucide-react";
import { cn } from "../../lib/utils";
import { Button, type ButtonProps } from "./button";

/**
 * CodeBlock — shadcn/ui Code Block 규격 + P.V UI Kit 토큰 기반 코드/터미널/Diff 표시 컴포넌트.
 *
 * 구성 (Composition):
 * ```text
 * CodeBlock
 * ├── CodeBlockHeader
 * │   ├── CodeBlockTitle
 * │   └── CodeBlockActions
 * │       └── CodeBlockCopyButton
 * ├── CodeBlockActions (헤더 없이 직속 배치 시 우측 상단 플로팅)
 * ├── CodeBlockContent
 * │   └── CodeBlockLine
 * └── CodeBlockFooter
 * ```
 *
 * 상태 진리표 (`variant` × `size` × `CodeBlockLine.variant`):
 * | Prop | Value | 렌더 결과 |
 * |------|-------|-----------|
 * | `variant` | `default` | `border-border bg-card`, 헤더 `bg-muted/50` |
 * | `variant` | `destructive` | `border-destructive/40 bg-destructive/5`, 헤더 `bg-destructive/10` |
 * | `size` | `default` | `text-sm` (14px), 여유 패딩 (`px-md`, `py-sm`) |
 * | `size` | `sm` | `text-xs` (12px), 컴팩트 패딩 (`px-sm`, `py-xs`) — 툴/Trace 출력용 |
 * | `CodeBlockLine.variant` | `default` | 기본 투명 배경 |
 * | `CodeBlockLine.variant` | `highlighted` | `bg-primary/10` + 좌측 2px `primary` 강조선 |
 * | `CodeBlockLine.variant` | `added` | `bg-success/15` + 좌측 2px `success` 선 + 비선택 `+` 마커 |
 * | `CodeBlockLine.variant` | `removed` | `bg-destructive/15` + 좌측 2px `destructive` 선 + 비선택 `−` 마커 |
 *
 * 접근성:
 * - `CodeBlockContent` 는 항상 `dir="ltr"` 로 고정 (RTL 페이지에서도 코드는 좌→우로 읽힘).
 * - `CodeBlockContent` 기본 `tabIndex={0}` 으로 키보드 스크롤 가능.
 * - 줄 번호와 Diff 마커(`+`/`−`)는 CSS pseudo-element 로 렌더되어 복사 시 선택에서 자동 제외, 스크린리더에서도 숨김.
 * - 플로팅 `CodeBlockActions` 는 hover 뿐 아니라 `focus-within` 및 터치 기기(`@media(hover:none)`)에서도 표시.
 * - `CodeBlockCopyButton` 은 복사 성공 시 `aria-live="polite"` 리전으로 `"Copied"` 알림.
 */

export type CodeBlockVariant = "default" | "destructive";
export type CodeBlockSize = "default" | "sm";
export type CodeBlockLineVariant = "default" | "added" | "removed" | "highlighted";

const codeBlockVariants = cva(
  "group/code-block relative flex min-w-0 max-w-full flex-col overflow-hidden rounded-radius-xl border text-foreground",
  {
    variants: {
      variant: {
        default: "border-border bg-card",
        destructive: "border-destructive/40 bg-destructive/5",
      },
      size: {
        default: "text-sm",
        sm: "text-xs",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

interface CodeBlockContextValue {
  variant: CodeBlockVariant;
  size: CodeBlockSize;
}

const CodeBlockContext = React.createContext<CodeBlockContextValue>({
  variant: "default",
  size: "default",
});

const InsideHeaderContext = React.createContext<boolean>(false);

interface CodeBlockContentContextValue {
  lineNumbers: boolean;
  wrap: boolean;
  size: CodeBlockSize;
}

const CodeBlockContentContext = React.createContext<CodeBlockContentContextValue>({
  lineNumbers: false,
  wrap: false,
  size: "default",
});

export interface CodeBlockProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof codeBlockVariants> {}

const CodeBlock = React.forwardRef<HTMLDivElement, CodeBlockProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const resolvedVariant: CodeBlockVariant = variant ?? "default";
    const resolvedSize: CodeBlockSize = size ?? "default";

    return (
      <CodeBlockContext.Provider value={{ variant: resolvedVariant, size: resolvedSize }}>
        <div
          ref={ref}
          data-slot="code-block"
          data-node-id="4271:159"
          data-variant={resolvedVariant}
          data-size={resolvedSize}
          className={cn(codeBlockVariants({ variant: resolvedVariant, size: resolvedSize }), className)}
          {...props}
        />
      </CodeBlockContext.Provider>
    );
  }
);
CodeBlock.displayName = "CodeBlock";

export interface CodeBlockHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

const CodeBlockHeader = React.forwardRef<HTMLDivElement, CodeBlockHeaderProps>(
  ({ className, ...props }, ref) => {
    const { variant, size } = React.useContext(CodeBlockContext);

    return (
      <InsideHeaderContext.Provider value={true}>
        <div
          ref={ref}
          data-slot="code-block-header"
          className={cn(
            "flex items-center justify-between gap-xs border-b",
            variant === "destructive"
              ? "border-destructive/30 bg-destructive/10"
              : "border-border bg-muted/50",
            size === "sm" ? "min-h-[34px] px-sm py-3xs" : "min-h-[40px] px-md py-2xs",
            className
          )}
          {...props}
        />
      </InsideHeaderContext.Provider>
    );
  }
);
CodeBlockHeader.displayName = "CodeBlockHeader";

export interface CodeBlockTitleProps extends React.HTMLAttributes<HTMLDivElement> {}

const CodeBlockTitle = React.forwardRef<HTMLDivElement, CodeBlockTitleProps>(
  ({ className, ...props }, ref) => {
    const { variant } = React.useContext(CodeBlockContext);

    return (
      <div
        ref={ref}
        data-slot="code-block-title"
        className={cn(
          "flex min-w-0 items-center gap-xs truncate font-mono text-xs font-medium [&>svg]:size-3.5 [&>svg]:shrink-0",
          variant === "destructive" ? "text-destructive" : "text-muted-foreground",
          className
        )}
        {...props}
      />
    );
  }
);
CodeBlockTitle.displayName = "CodeBlockTitle";

export interface CodeBlockActionsProps extends React.HTMLAttributes<HTMLDivElement> {}

const CodeBlockActions = React.forwardRef<HTMLDivElement, CodeBlockActionsProps>(
  ({ className, ...props }, ref) => {
    const inHeader = React.useContext(InsideHeaderContext);
    const { variant } = React.useContext(CodeBlockContext);

    return (
      <div
        ref={ref}
        data-slot="code-block-actions"
        data-floating={inHeader ? undefined : "true"}
        className={cn(
          "flex shrink-0 items-center gap-3xs",
          !inHeader && [
            "absolute end-xs top-xs z-10 rounded-radius-md border p-3xs shadow-xs backdrop-blur-sm transition-opacity duration-150",
            variant === "destructive"
              ? "border-destructive/30 bg-card/95"
              : "border-border bg-card/95",
            "opacity-0 group-hover/code-block:opacity-100 group-focus-within/code-block:opacity-100 [@media(hover:none)]:opacity-100",
          ],
          className
        )}
        {...props}
      />
    );
  }
);
CodeBlockActions.displayName = "CodeBlockActions";

export interface CodeBlockCopyButtonProps extends Omit<ButtonProps, "value"> {
  /** 클립보드에 복사할 텍스트 */
  value: string;
  /** 복사 성공 콜백 */
  onCopy?: () => void;
  /** 복사 완료 아이콘 유지 시간(ms, 기본 1500) */
  timeout?: number;
}

const CodeBlockCopyButton = React.forwardRef<HTMLButtonElement, CodeBlockCopyButtonProps>(
  (
    {
      value,
      onCopy,
      timeout = 1500,
      onClick,
      className,
      variant = "ghost",
      size,
      "aria-label": ariaLabel = "Copy",
      ...props
    },
    ref
  ) => {
    const { size: blockSize } = React.useContext(CodeBlockContext);
    const [copied, setCopied] = React.useState(false);
    const timerRef = React.useRef<number | null>(null);

    React.useEffect(() => {
      return () => {
        if (timerRef.current != null) window.clearTimeout(timerRef.current);
      };
    }, []);

    const handleClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(e);
      if (e.defaultPrevented) return;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(value);
        } else {
          const ta = document.createElement("textarea");
          ta.value = value;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        }
        setCopied(true);
        onCopy?.();
        if (timerRef.current != null) window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => setCopied(false), timeout);
      } catch {
        /* 클립보드 권한 불가 시 무시 */
      }
    };

    const resolvedBtnSize = size ?? "xs";

    return (
      <>
        <Button
          ref={ref}
          type="button"
          variant={variant}
          size={resolvedBtnSize}
          aria-label={ariaLabel}
          title={copied ? "Copied" : ariaLabel}
          onClick={handleClick}
          data-slot="code-block-copy-button"
          data-copied={copied ? "true" : undefined}
          className={cn(
            "p-0 text-muted-foreground hover:text-foreground",
            blockSize === "sm" ? "size-6" : "size-7",
            className
          )}
          {...props}
        >
          {copied ? (
            <Check className="size-3.5 text-success" aria-hidden="true" />
          ) : (
            <Copy className="size-3.5" aria-hidden="true" />
          )}
        </Button>
        <span className="sr-only" role="status" aria-live="polite">
          {copied ? "Copied" : ""}
        </span>
      </>
    );
  }
);
CodeBlockCopyButton.displayName = "CodeBlockCopyButton";

export interface CodeBlockContentProps extends React.HTMLAttributes<HTMLPreElement> {
  /** 긴 줄 자동 줄바꿈 여부 (기본 false: 가로 스크롤) */
  wrap?: boolean;
  /** 줄 번호 표시 여부 (문자열 child 자동 분할) */
  lineNumbers?: boolean;
  /** 줄 번호 시작값 (기본 1) */
  startLine?: number;
  /** 키보드 포커스·스크롤용 tabIndex (기본 0) */
  tabIndex?: number;
}

const CodeBlockContent = React.forwardRef<HTMLPreElement, CodeBlockContentProps>(
  (
    {
      className,
      wrap = false,
      lineNumbers = false,
      startLine = 1,
      tabIndex = 0,
      children,
      style,
      ...props
    },
    ref
  ) => {
    const { size } = React.useContext(CodeBlockContext);

    const isStringChild = typeof children === "string";
    const normalizedString = isStringChild ? children.replace(/\n$/, "") : null;
    const stringLines = React.useMemo(
      () => (normalizedString !== null && lineNumbers ? normalizedString.split("\n") : null),
      [normalizedString, lineNumbers]
    );

    const lineCount = stringLines
      ? stringLines.length
      : isStringChild
        ? normalizedString!.split("\n").length
        : React.Children.count(children);

    const maxLineNumber = Math.max(1, startLine + Math.max(lineCount, 1) - 1);
    const gutterCh = Math.max(2, String(maxLineNumber).length);

    const isLineMode = stringLines !== null || !isStringChild;

    return (
      <CodeBlockContentContext.Provider value={{ lineNumbers, wrap, size }}>
        <pre
          ref={ref}
          dir="ltr"
          tabIndex={tabIndex}
          data-slot="code-block-content"
          data-wrap={wrap ? "true" : undefined}
          data-line-numbers={lineNumbers ? "true" : undefined}
          className={cn(
            "m-0 font-mono leading-relaxed text-foreground outline-none",
            "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
            wrap ? "overflow-x-hidden whitespace-pre-wrap break-words" : "overflow-x-auto whitespace-pre",
            size === "sm" ? "py-xs text-xs" : "py-sm text-xs sm:text-[13px]",
            !isLineMode && (size === "sm" ? "px-sm" : "px-md"),
            "[&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar]:w-1.5",
            "[&::-webkit-scrollbar-track]:bg-transparent",
            "[&::-webkit-scrollbar-thumb]:rounded-radius-full [&::-webkit-scrollbar-thumb]:bg-border hover:[&::-webkit-scrollbar-thumb]:bg-ring",
            className
          )}
          style={style}
          {...props}
        >
          <code
            data-slot="code-block-code"
            className={cn(
              "block font-mono",
              isLineMode && !wrap && "min-w-full w-max"
            )}
            style={
              {
                counterReset: `cb-line ${startLine - 1}`,
                "--cb-gutter": `${gutterCh}ch`,
              } as React.CSSProperties
            }
          >
            {stringLines ? (
              stringLines.map((line, idx) => (
                <CodeBlockLine key={idx}>{line}</CodeBlockLine>
              ))
            ) : isStringChild ? (
              normalizedString
            ) : (
              children
            )}
          </code>
        </pre>
      </CodeBlockContentContext.Provider>
    );
  }
);
CodeBlockContent.displayName = "CodeBlockContent";

const codeBlockLineVariants = cva("block min-h-[1.6em]", {
  variants: {
    variant: {
      default: "",
      highlighted: "bg-primary/10 shadow-[inset_2px_0_0_0_rgb(var(--primary))]",
      added: "bg-success/15 shadow-[inset_2px_0_0_0_rgb(var(--success))]",
      removed: "bg-destructive/15 shadow-[inset_2px_0_0_0_rgb(var(--destructive))]",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export interface CodeBlockLineProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof codeBlockLineVariants> {}

const CodeBlockLine = React.forwardRef<HTMLSpanElement, CodeBlockLineProps>(
  ({ className, variant = "default", children, ...props }, ref) => {
    const { lineNumbers, size } = React.useContext(CodeBlockContentContext);
    const resolvedVariant: CodeBlockLineVariant = variant ?? "default";

    const isEmpty =
      children === "" ||
      children === null ||
      children === undefined ||
      (Array.isArray(children) && children.length === 0);

    return (
      <span
        ref={ref}
        data-slot="code-block-line"
        data-node-id="4270:78"
        data-variant={resolvedVariant !== "default" ? resolvedVariant : undefined}
        className={cn(
          codeBlockLineVariants({ variant: resolvedVariant }),
          size === "sm" ? "px-sm" : "px-md",
          lineNumbers && [
            "[counter-increment:cb-line]",
            "before:mr-sm before:inline-block before:w-[var(--cb-gutter,2ch)] before:select-none before:text-right before:tabular-nums before:text-tertiary-foreground before:content-[counter(cb-line)]",
          ],
          className
        )}
        {...props}
      >
        {(resolvedVariant === "added" || resolvedVariant === "removed") && (
          <span
            aria-hidden="true"
            data-slot="code-block-diff-marker"
            className={cn(
              "mr-xs inline-block w-[1.2ch] select-none font-semibold",
              resolvedVariant === "added"
                ? "text-success before:content-['+']"
                : "text-destructive before:content-['−']"
            )}
          />
        )}
        {isEmpty ? "\n" : children}
      </span>
    );
  }
);
CodeBlockLine.displayName = "CodeBlockLine";

export interface CodeBlockFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

const CodeBlockFooter = React.forwardRef<HTMLDivElement, CodeBlockFooterProps>(
  ({ className, ...props }, ref) => {
    const { variant, size } = React.useContext(CodeBlockContext);

    return (
      <div
        ref={ref}
        data-slot="code-block-footer"
        className={cn(
          "flex items-center gap-xs border-t",
          variant === "destructive"
            ? "border-destructive/30 bg-destructive/10"
            : "border-border bg-muted/40",
          size === "sm" ? "px-sm py-3xs" : "px-md py-2xs",
          className
        )}
        {...props}
      />
    );
  }
);
CodeBlockFooter.displayName = "CodeBlockFooter";

/* ───────────────────────────────────────────────────────────────────────────
 * Syntax Highlighting & ANSI Renderer (Zero-WASM, Streaming-Friendly)
 *
 * 지원 언어: bash/sh, css, diff, html, javascript/js, json, jsx, markdown/md,
 * python/py, sql, tsx, typescript/ts, yaml/yml, ansi
 * 모든 색상은 P.V UI Kit 시맨틱 토큰만 사용해 라이트/다크 자동 대응.
 * ─────────────────────────────────────────────────────────────────────────── */

type HighlightTokenKind =
  | "plain"
  | "keyword"
  | "string"
  | "comment"
  | "number"
  | "property"
  | "tag"
  | "punct"
  | "added"
  | "removed"
  | "heading";

const HIGHLIGHT_TOKEN_CLASS: Record<HighlightTokenKind, string> = {
  plain: "text-foreground",
  keyword: "text-destructive font-medium",
  string: "text-primary",
  comment: "text-tertiary-foreground italic",
  number: "text-warning-foreground",
  property: "text-info-foreground",
  tag: "text-foreground font-medium",
  punct: "text-muted-foreground",
  added: "text-success",
  removed: "text-destructive",
  heading: "text-primary font-semibold",
};

const LANGUAGE_ALIASES: Record<string, string> = {
  ts: "typescript",
  typescript: "typescript",
  tsx: "tsx",
  js: "javascript",
  javascript: "javascript",
  jsx: "jsx",
  json: "json",
  bash: "bash",
  sh: "bash",
  shell: "bash",
  zsh: "bash",
  css: "css",
  html: "html",
  xml: "html",
  python: "python",
  py: "python",
  sql: "sql",
  yaml: "yaml",
  yml: "yaml",
  markdown: "markdown",
  md: "markdown",
  diff: "diff",
  ansi: "ansi",
};

const JS_KEYWORDS = new Set([
  "import", "export", "from", "default", "function", "return", "const", "let", "var",
  "type", "interface", "enum", "class", "extends", "implements", "new", "async", "await",
  "if", "else", "for", "while", "switch", "case", "break", "continue", "try", "catch",
  "finally", "throw", "typeof", "keyof", "in", "of", "as", "satisfies", "readonly",
  "true", "false", "null", "undefined", "void",
]);

const PY_KEYWORDS = new Set([
  "def", "class", "return", "import", "from", "as", "if", "elif", "else", "for", "while",
  "in", "not", "and", "or", "is", "with", "try", "except", "finally", "raise", "async",
  "await", "lambda", "pass", "yield", "True", "False", "None",
]);

const SQL_KEYWORDS = new Set([
  "SELECT", "FROM", "WHERE", "INSERT", "INTO", "VALUES", "UPDATE", "SET", "DELETE",
  "CREATE", "TABLE", "ALTER", "DROP", "JOIN", "LEFT", "RIGHT", "INNER", "OUTER", "ON",
  "GROUP", "BY", "ORDER", "ASC", "DESC", "LIMIT", "OFFSET", "AND", "OR", "NOT", "NULL",
  "AS", "DISTINCT", "COUNT", "SUM", "AVG", "MIN", "MAX", "HAVING", "PRIMARY", "KEY",
]);

const BASH_KEYWORDS = new Set([
  "if", "then", "else", "elif", "fi", "for", "do", "done", "while", "case", "esac",
  "export", "local", "echo", "cd", "npm", "npx", "pnpm", "yarn", "git", "node", "curl", "gh",
]);

const ANSI_COLOR_CLASS: Record<number, string> = {
  30: "text-muted-foreground",
  31: "text-destructive",
  32: "text-success",
  33: "text-warning-foreground",
  34: "text-primary",
  35: "text-chart-4",
  36: "text-info-foreground",
  37: "text-foreground",
  90: "text-tertiary-foreground",
  91: "text-destructive",
  92: "text-success-foreground",
  93: "text-warning",
  94: "text-chart-2",
  95: "text-chart-3",
  96: "text-chart-1",
  97: "text-foreground",
};

function renderAnsiLine(line: string): React.ReactNode {
  // eslint-disable-next-line no-control-regex
  const regex = /\x1b\[([0-9;]*)m/g;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let colorClass = "";
  let bold = false;
  let dim = false;
  let italic = false;
  let underline = false;
  let match: RegExpExecArray | null;
  let seg = 0;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      const text = line.slice(lastIndex, match.index);
      const cls = cn(
        colorClass,
        bold && "font-semibold",
        dim && "opacity-60",
        italic && "italic",
        underline && "underline"
      );
      nodes.push(cls ? <span key={seg++} className={cls}>{text}</span> : text);
    }
    const codes = (match[1] || "0").split(";").map((n) => Number(n || 0));
    for (const c of codes) {
      if (c === 0) {
        colorClass = "";
        bold = false;
        dim = false;
        italic = false;
        underline = false;
      } else if (c === 1) bold = true;
      else if (c === 2) dim = true;
      else if (c === 3) italic = true;
      else if (c === 4) underline = true;
      else if (c === 22) {
        bold = false;
        dim = false;
      } else if (c === 39) colorClass = "";
      else if (ANSI_COLOR_CLASS[c]) colorClass = ANSI_COLOR_CLASS[c];
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < line.length) {
    const text = line.slice(lastIndex);
    const cls = cn(
      colorClass,
      bold && "font-semibold",
      dim && "opacity-60",
      italic && "italic",
      underline && "underline"
    );
    nodes.push(cls ? <span key={seg++} className={cls}>{text}</span> : text);
  }

  return nodes.length === 0 ? "" : nodes;
}

function tokenizeGenericLine(line: string, lang: string): React.ReactNode {
  if (!line) return "";

  if (lang === "ansi") return renderAnsiLine(line);

  if (lang === "diff") {
    if (line.startsWith("+") && !line.startsWith("+++")) {
      return <span className={HIGHLIGHT_TOKEN_CLASS.added}>{line}</span>;
    }
    if (line.startsWith("-") && !line.startsWith("---")) {
      return <span className={HIGHLIGHT_TOKEN_CLASS.removed}>{line}</span>;
    }
    if (line.startsWith("@@")) {
      return <span className={HIGHLIGHT_TOKEN_CLASS.heading}>{line}</span>;
    }
    return line;
  }

  if (lang === "markdown") {
    if (/^#{1,6}\s/.test(line)) {
      return <span className={HIGHLIGHT_TOKEN_CLASS.heading}>{line}</span>;
    }
    if (/^```/.test(line)) {
      return <span className={HIGHLIGHT_TOKEN_CLASS.comment}>{line}</span>;
    }
  }

  if (lang === "yaml") {
    const trimmed = line.trimStart();
    if (trimmed.startsWith("#")) {
      return <span className={HIGHLIGHT_TOKEN_CLASS.comment}>{line}</span>;
    }
    const kv = line.match(/^(\s*-?\s*)([A-Za-z0-9_.-]+)(:)(\s*)(.*)$/);
    if (kv) {
      return (
        <>
          {kv[1]}
          <span className={HIGHLIGHT_TOKEN_CLASS.property}>{kv[2]}</span>
          <span className={HIGHLIGHT_TOKEN_CLASS.punct}>{kv[3]}</span>
          {kv[4]}
          {kv[5] ? tokenizeGenericLine(kv[5], "json") : null}
        </>
      );
    }
  }

  const regex =
    lang === "python" || lang === "bash"
      ? /(#.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\$[A-Za-z_][A-Za-z0-9_]*|--?[A-Za-z0-9-]+|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b|[{}()[\].,;:=|&<>+-]+)/g
      : lang === "sql"
        ? /(--.*$|'(?:''|[^'])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b|[(),.;=*<>+-]+)/g
        : lang === "css"
          ? /(\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|--[A-Za-z0-9-]+|#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw|s|ms)?\b|[.@]?[A-Za-z_-][A-Za-z0-9_-]*(?=\s*:)|\b[A-Za-z_-][A-Za-z0-9_-]*\b|[{}():;,]+)/g
          : /(\/\/.*$|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"(?=\s*:)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|<\/?[A-Za-z][A-Za-z0-9.-]*|\b[A-Za-z_][A-Za-z0-9_-]*(?==)|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b|[{}()[\]<>.,;:=/?+-]+)/g;

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(line.slice(lastIndex, match.index));
    }
    const text = match[0];
    let kind: HighlightTokenKind = "plain";

    if (
      text.startsWith("//") ||
      text.startsWith("/*") ||
      ((lang === "python" || lang === "bash") && text.startsWith("#")) ||
      (lang === "sql" && text.startsWith("--"))
    ) {
      kind = "comment";
    } else if (text.startsWith('"') || text.startsWith("'") || text.startsWith("`")) {
      if (lang === "json" && line.slice(regex.lastIndex).trimStart().startsWith(":")) {
        kind = "property";
      } else {
        kind = "string";
      }
    } else if ((lang === "tsx" || lang === "jsx" || lang === "html") && text.startsWith("<")) {
      const prefix = text.startsWith("</") ? "</" : "<";
      nodes.push(
        <span key={key++} className={HIGHLIGHT_TOKEN_CLASS.punct}>
          {prefix}
        </span>
      );
      nodes.push(
        <span key={key++} className={HIGHLIGHT_TOKEN_CLASS.tag}>
          {text.slice(prefix.length)}
        </span>
      );
      lastIndex = regex.lastIndex;
      continue;
    } else if (lang === "bash" && (text.startsWith("$") || text.startsWith("-"))) {
      kind = "property";
    } else if (lang === "css" && (text.startsWith("--") || line.slice(regex.lastIndex).trimStart().startsWith(":"))) {
      kind = "property";
    } else if (/^\d/.test(text)) {
      kind = "number";
    } else if (
      (lang === "python" && PY_KEYWORDS.has(text)) ||
      (lang === "sql" && SQL_KEYWORDS.has(text.toUpperCase())) ||
      (lang === "bash" && BASH_KEYWORDS.has(text)) ||
      ((lang === "typescript" || lang === "tsx" || lang === "javascript" || lang === "jsx" || lang === "json") &&
        JS_KEYWORDS.has(text))
    ) {
      kind = "keyword";
    } else if (
      (lang === "tsx" || lang === "jsx" || lang === "html") &&
      line[regex.lastIndex] === "=" &&
      /^[A-Za-z_][A-Za-z0-9_-]*$/.test(text)
    ) {
      kind = "property";
    } else if (/^[{}()[\]<>.,;:=/?|&+-]+$/.test(text)) {
      kind = "punct";
    }

    nodes.push(
      kind === "plain" ? (
        text
      ) : (
        <span key={key++} className={HIGHLIGHT_TOKEN_CLASS[kind]}>
          {text}
        </span>
      )
    );
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex));
  }
  return nodes;
}

/**
 * highlightCode — 서버/비동기 환경에서도 사용 가능한 구문 강조 함수.
 * 지원하지 않는 언어는 `null` 을 반환해 평문 폴백을 허용한다.
 */
async function highlightCode(
  code: string,
  language: string
): Promise<React.ReactNode[] | null> {
  const normalizedLang = LANGUAGE_ALIASES[language.toLowerCase()];
  if (!normalizedLang) return null;
  const trimmed = code.replace(/\n$/, "");
  return trimmed.split("\n").map((line) => tokenizeGenericLine(line, normalizedLang));
}

/**
 * useHighlightedCode — 스트리밍 친화 라인 단위 구문 강조 훅.
 * 변경되지 않은 이전 줄의 노드를 캐시해 새 줄이 추가될 때만 증분 토크나이징한다.
 */
function useHighlightedCode(code: string, language: string): React.ReactNode[] {
  const cacheRef = React.useRef<{
    lang: string;
    rawLines: string[];
    nodes: React.ReactNode[];
  }>({ lang: "", rawLines: [], nodes: [] });

  return React.useMemo(() => {
    const normalizedLang = LANGUAGE_ALIASES[language.toLowerCase()] ?? "";
    const trimmed = code.replace(/\n$/, "");
    const nextRaw = trimmed.split("\n");

    if (!normalizedLang) {
      return nextRaw;
    }

    const prev = cacheRef.current;
    const sameLang = prev.lang === normalizedLang;
    const nextNodes: React.ReactNode[] = new Array(nextRaw.length);

    for (let i = 0; i < nextRaw.length; i++) {
      if (sameLang && i < prev.rawLines.length && prev.rawLines[i] === nextRaw[i]) {
        nextNodes[i] = prev.nodes[i];
      } else {
        nextNodes[i] = tokenizeGenericLine(nextRaw[i], normalizedLang);
      }
    }

    cacheRef.current = { lang: normalizedLang, rawLines: nextRaw, nodes: nextNodes };
    return nextNodes;
  }, [code, language]);
}

export {
  CodeBlock,
  CodeBlockHeader,
  CodeBlockTitle,
  CodeBlockActions,
  CodeBlockCopyButton,
  CodeBlockContent,
  CodeBlockLine,
  CodeBlockFooter,
  codeBlockVariants,
  codeBlockLineVariants,
  highlightCode,
  useHighlightedCode,
};
