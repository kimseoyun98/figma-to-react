import * as React from "react";
import { Check, Copy } from "lucide-react";
import type { Args, Story } from "./types";

type TokenKind =
  | "plain"
  | "keyword"
  | "string"
  | "comment"
  | "tag"
  | "attr"
  | "number"
  | "punct";

interface Token {
  kind: TokenKind;
  text: string;
}

const KEYWORDS = new Set([
  "import",
  "export",
  "from",
  "default",
  "function",
  "return",
  "const",
  "let",
  "var",
  "type",
  "interface",
  "as",
  "true",
  "false",
  "null",
  "undefined",
]);

/**
 * 무의존 경량 TSX 라인 토크나이저.
 * 라이브러리 번들에 무거운 하이라이터를 넣지 않고도 shadcn/ui 문서 수준의 코드 가독성을 제공한다.
 */
function tokenizeLine(line: string): Token[] {
  const tokens: Token[] = [];
  const regex =
    /(\/\/.*$|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|<\/?[A-Za-z][A-Za-z0-9.]*|\b[A-Za-z_][A-Za-z0-9_-]*(?==)|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b|[{}()[\]<>.,;:=/?]+)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ kind: "plain", text: line.slice(lastIndex, match.index) });
    }
    const text = match[0];
    let kind: TokenKind = "plain";

    if (text.startsWith("//") || text.startsWith("/*")) {
      kind = "comment";
    } else if (text.startsWith('"') || text.startsWith("'") || text.startsWith("`")) {
      kind = "string";
    } else if (text.startsWith("<")) {
      // `<` 또는 `</` 기호와 태그명을 분리해 태그명만 강조
      const prefix = text.startsWith("</") ? "</" : "<";
      tokens.push({ kind: "punct", text: prefix });
      tokens.push({ kind: "tag", text: text.slice(prefix.length) });
      lastIndex = regex.lastIndex;
      continue;
    } else if (/^\d/.test(text)) {
      kind = "number";
    } else if (KEYWORDS.has(text)) {
      kind = "keyword";
    } else if (line[regex.lastIndex] === "=" && /^[A-Za-z_][A-Za-z0-9_-]*$/.test(text)) {
      kind = "attr";
    } else if (/^[{}()[\]<>.,;:=/?]+$/.test(text)) {
      kind = "punct";
    }

    tokens.push({ kind, text });
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < line.length) {
    tokens.push({ kind: "plain", text: line.slice(lastIndex) });
  }
  return tokens;
}

const TOKEN_CLASS: Record<TokenKind, string> = {
  plain: "text-foreground",
  keyword: "text-destructive",
  string: "text-primary",
  comment: "text-tertiary-foreground italic",
  tag: "text-foreground font-medium",
  attr: "text-info-foreground",
  number: "text-warning-foreground",
  punct: "text-muted-foreground",
};

/** 스토리 이름(예: "Alert Dialog", "Avatar & Avatar Group") → PascalCase 컴포넌트 심볼 */
function toComponentSymbol(storyName: string): string {
  const primary = storyName.split("&")[0].trim();
  const pascal = primary
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
  return pascal || "Component";
}

/**
 * `story.code` 가 별도 지정되지 않은 스토리를 위한 복붙 가능한 기본 코드 생성기.
 * Controls 의 현재 args 를 반영해 `import { ... } from "pv-ui-kit"` + JSX 를 만든다.
 */
export function buildFallbackCode(story: Story, args: Args): string {
  const symbol = toComponentSymbol(story.name);
  const propEntries: string[] = [];

  for (const c of story.controls) {
    const val = args[c.name];
    if (c.type === "boolean") {
      if (val === true) propEntries.push(c.name);
      else if (val === false && c.default === true) propEntries.push(`${c.name}={false}`);
    } else if (typeof val === "string" && val.length > 0) {
      propEntries.push(`${c.name}=${JSON.stringify(val)}`);
    }
  }

  let jsx: string;
  if (propEntries.length === 0) {
    jsx = `  return <${symbol} />;`;
  } else if (propEntries.length <= 2 && propEntries.join(" ").length <= 48) {
    jsx = `  return <${symbol} ${propEntries.join(" ")} />;`;
  } else {
    jsx = [
      `  return (`,
      `    <${symbol}`,
      ...propEntries.map((p) => `      ${p}`),
      `    />`,
      `  );`,
    ].join("\n");
  }

  return [
    `import { ${symbol} } from "pv-ui-kit";`,
    ``,
    `export function ${symbol}Demo() {`,
    jsx,
    `}`,
  ].join("\n");
}

interface CodeBlockProps {
  code: string;
  /** 기본 접힘 기준 줄 수 (초과 시 접기/펼치기 제공) */
  collapseLines?: number;
}

/**
 * CodeBlock — shadcn/ui 문서 스타일 코드 블록.
 * 좌측 줄 번호, TSX 구문 강조, 우측 상단 원클릭 복사, 긴 코드 접기/펼치기를 제공한다.
 */
export function CodeBlock({ code, collapseLines = 12 }: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false);
  const [expanded, setExpanded] = React.useState(false);

  const trimmed = code.replace(/\s+$/, "");
  const lines = React.useMemo(() => trimmed.split("\n"), [trimmed]);
  const isCollapsible = lines.length > collapseLines;
  const visibleLines = isCollapsible && !expanded ? lines.slice(0, collapseLines) : lines;

  React.useEffect(() => {
    setCopied(false);
  }, [trimmed]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(trimmed);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      /* 클립보드 권한 불가 시 무시 */
    }
  };

  return (
    <div className="relative bg-secondary/40 font-mono text-xs leading-relaxed">
      {/* 우측 상단 복사 아이콘 버튼 */}
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "코드 복사됨" : "코드 복사"}
        title={copied ? "복사됨" : "코드 복사"}
        className="absolute right-3 top-3 z-10 inline-flex size-7 items-center justify-center rounded-radius-sm border border-border bg-card text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
      >
        {copied ? <Check className="size-3.5 text-success" /> : <Copy className="size-3.5" />}
      </button>

      {/* 코드 영역 (줄 번호 select-none) */}
      <div className="overflow-x-auto px-4 py-4 pr-12">
        <pre className="m-0">
          <code>
            {visibleLines.map((line, i) => (
              <div key={i} className="flex">
                <span
                  aria-hidden="true"
                  className="mr-4 w-6 shrink-0 select-none text-right text-tertiary-foreground"
                >
                  {i + 1}
                </span>
                <span className="whitespace-pre">
                  {line.length === 0
                    ? " "
                    : tokenizeLine(line).map((tok, j) => (
                        <span key={j} className={TOKEN_CLASS[tok.kind]}>
                          {tok.text}
                        </span>
                      ))}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>

      {/* 접힌 상태 하단 페이드 + 전체 보기/접기 토글 */}
      {isCollapsible && (
        <div
          className={
            expanded
              ? "flex justify-center border-t border-border bg-secondary/30 py-2"
              : "relative -mt-10 flex justify-center bg-gradient-to-t from-card via-card/90 to-transparent pb-3 pt-8"
          }
        >
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className="rounded-radius-md border border-border bg-card px-sm py-1 font-sans text-xs font-medium text-foreground shadow-2xs transition-colors hover:bg-secondary"
          >
            {expanded ? "코드 접기" : `코드 전체 보기 (${lines.length}줄)`}
          </button>
        </div>
      )}
    </div>
  );
}
