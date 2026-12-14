import * as React from "react";
import { FileCode2, Terminal, WrapText } from "lucide-react";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
  useHighlightedCode,
  type CodeBlockOption,
  type CodeBlockSize,
  type CodeBlockVariant,
} from "../components/ui/code-block";
import { Button } from "../components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import type { Story } from "../playground/types";

const SAMPLE_TSX = `import { CodeBlock, CodeBlockContent, CodeBlockCopyButton, CodeBlockHeader, CodeBlockTitle, CodeBlockActions } from "pv-ui-kit";

export function TerminalOutput({ output }: { output: string }) {
  return (
    <CodeBlock>
      <CodeBlockHeader>
        <CodeBlockTitle>Terminal</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={output} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent lineNumbers>{output}</CodeBlockContent>
    </CodeBlock>
  );
}`;

const SAMPLE_JSON = `{
  "name": "pv-ui-kit",
  "version": "0.5.0",
  "exports": {
    ".": "./dist/index.js",
    "./styles.css": "./dist/styles.css"
  }
}`;

const SAMPLE_BASH = `# Build library and verify dual ESM/CJS types
npm run build:lib
npx @arethetypeswrong/cli --pack . --exclude-entrypoints ./styles.css`;

const SAMPLE_ANSI = `\x1b[32m✓\x1b[0m \x1b[1m55 passed\x1b[0m \x1b[90m(1m 4s)\x1b[0m
\x1b[36m»\x1b[0m dist/index.js    \x1b[33m434.43 kB\x1b[0m \x1b[90m│ gzip: 88.62 kB\x1b[0m
\x1b[36m»\x1b[0m dist/styles.css  \x1b[33m 63.40 kB\x1b[0m \x1b[90m│ gzip: 11.20 kB\x1b[0m
\x1b[31m✗\x1b[0m \x1b[1m0 errors\x1b[0m \x1b[90m— ready to publish\x1b[0m`;

const SAMPLE_LONG_LOG = Array.from(
  { length: 18 },
  (_, i) =>
    `[14:32:${String(10 + i).padStart(2, "0")}] sync component #${String(i + 1).padStart(2, "0")} — verified tokens & snapshots (0 diff)`
).join("\n");

const SAMPLE_ERROR = `Error: FIGMA_TOKEN is missing or expired (HTTP 401)
    at fetchFigmaVersion (scripts/check-figma-version.mjs:42:11)
    at async main (scripts/check-figma-version.mjs:78:5)`;

const LANGUAGE_TAB_OPTIONS: CodeBlockOption[] = [
  {
    value: "Java",
    language: "java",
    code: `HttpRequest request = HttpRequest.newBuilder()
  .uri(URI.create("https://api.payverse.example/v1/payments/confirm"))
  .header("Authorization", "Basic " + encodedKey)
  .header("Content-Type", "application/json")
  .POST(HttpRequest.BodyPublishers.ofString("{\\"paymentKey\\":\\"pk_123\\",\\"amount\\":15000}"))
  .build();
HttpResponse<String> response = HttpClient.newHttpClient().send(request, HttpResponse.BodyHandlers.ofString());`,
  },
  {
    value: "Node.js",
    language: "javascript",
    code: `const response = await fetch("https://api.payverse.example/v1/payments/confirm", {
  method: "POST",
  headers: {
    Authorization: \`Basic \${encodedKey}\`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ paymentKey: "pk_123", amount: 15000 }),
});
const result = await response.json();`,
  },
  {
    value: "Curl",
    language: "bash",
    code: `curl -X POST https://api.payverse.example/v1/payments/confirm \\
  -H "Authorization: Basic $ENCODED_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"paymentKey":"pk_123","amount":15000}'`,
  },
];

function InteractivePreview({
  variant,
  size,
  lineNumbers,
  wrap,
  showHeader,
  language,
}: {
  variant: CodeBlockVariant;
  size: CodeBlockSize;
  lineNumbers: boolean;
  wrap: boolean;
  showHeader: boolean;
  language: string;
}) {
  const code =
    language === "json"
      ? SAMPLE_JSON
      : language === "bash"
        ? SAMPLE_BASH
        : language === "ansi"
          ? SAMPLE_ANSI
          : SAMPLE_TSX;

  const title =
    language === "json"
      ? "package.json"
      : language === "bash"
        ? "Terminal"
        : language === "ansi"
          ? "Playwright Output"
          : "components/terminal-output.tsx";

  const lines = useHighlightedCode(code, language);

  return (
    <div className="w-full max-w-[600px]">
      <CodeBlock variant={variant} size={size}>
        {showHeader ? (
          <CodeBlockHeader>
            <CodeBlockTitle>
              {language === "bash" || language === "ansi" ? <Terminal /> : <FileCode2 />}
              {title}
            </CodeBlockTitle>
            <CodeBlockActions>
              <CodeBlockCopyButton value={code} />
            </CodeBlockActions>
          </CodeBlockHeader>
        ) : (
          <CodeBlockActions>
            <CodeBlockCopyButton value={code} />
          </CodeBlockActions>
        )}
        <CodeBlockContent lineNumbers={lineNumbers} wrap={wrap}>
          {lines.map((line, i) => (
            <CodeBlockLine key={i}>{line}</CodeBlockLine>
          ))}
        </CodeBlockContent>
      </CodeBlock>
    </div>
  );
}

function WrapToggleExample() {
  const [wrap, setWrap] = React.useState(false);
  const longLine = `GET /v1/files/nWWbXWk6UCKXHM28os0NTd/nodes?ids=1953:29720,1953:22846&version=2428967498120854686 — 200 OK (184ms, payload 42.8 kB)`;

  return (
    <CodeBlock>
      <CodeBlockHeader>
        <CodeBlockTitle>
          <Terminal />
          Request Log
        </CodeBlockTitle>
        <CodeBlockActions>
          <Button
            variant="ghost"
            size="xs"
            aria-label="Wrap lines"
            aria-pressed={wrap}
            onClick={() => setWrap((v) => !v)}
            className="size-7 p-0 text-muted-foreground hover:text-foreground"
            title={wrap ? "Disable wrap" : "Wrap lines"}
          >
            <WrapText className="size-3.5" />
          </Button>
          <CodeBlockCopyButton value={longLine} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent wrap={wrap}>{longLine}</CodeBlockContent>
    </CodeBlock>
  );
}

function ShowMoreExample() {
  const [expanded, setExpanded] = React.useState(false);
  const contentId = React.useId();

  return (
    <CodeBlock>
      <CodeBlockHeader>
        <CodeBlockTitle>sync-pipeline.log</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={SAMPLE_LONG_LOG} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent
        id={contentId}
        lineNumbers
        className={expanded ? "max-h-[260px]" : "max-h-[120px] overflow-y-hidden"}
      >
        {SAMPLE_LONG_LOG}
      </CodeBlockContent>
      <CodeBlockFooter className="justify-center">
        <Button
          variant="ghost"
          size="xs"
          aria-expanded={expanded}
          aria-controls={contentId}
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? "Show less" : "Show more"}
        </Button>
      </CodeBlockFooter>
    </CodeBlock>
  );
}

function HighlightedLinesExample() {
  const snippet = [
    `export function Button({ variant = "primary", ...props }) {`,
    `  return (`,
    `    <button`,
    `      data-node-id="1953:29720"`,
    `      className={cn(buttonVariants({ variant }), props.className)}`,
    `    />`,
    `  );`,
    `}`,
  ];
  const highlighted = useHighlightedCode(snippet.join("\n"), "tsx");

  return (
    <CodeBlock>
      <CodeBlockHeader>
        <CodeBlockTitle>src/components/ui/button.tsx</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={snippet.join("\n")} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent lineNumbers startLine={42}>
        {highlighted.map((line, i) => (
          <CodeBlockLine key={i} variant={i === 3 || i === 4 ? "highlighted" : "default"}>
            {line}
          </CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  );
}

function DiffExample() {
  const raw = `const primary = "rgb(30, 58, 138)";`;
  return (
    <CodeBlock>
      <CodeBlockHeader>
        <CodeBlockTitle>examples/consumer/smoke.mjs</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={raw} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent lineNumbers startLine={61}>
        <CodeBlockLine>{"// styles.css 토큰 검증"}</CodeBlockLine>
        <CodeBlockLine variant="removed">
          {`assertEq("Default 버튼", d.defaultButtonBg, "rgb(24, 24, 27)");`}
        </CodeBlockLine>
        <CodeBlockLine variant="added">
          {`assertEq("Default 버튼", d.defaultButtonBg, "rgb(30, 58, 138)");`}
        </CodeBlockLine>
        <CodeBlockLine>{`assertTrue("Progress/Input/Label 렌더", d.hasProgress);`}</CodeBlockLine>
      </CodeBlockContent>
    </CodeBlock>
  );
}

function AnsiExample() {
  const lines = useHighlightedCode(SAMPLE_ANSI, "ansi");
  return (
    <CodeBlock size="sm">
      <CodeBlockHeader>
        <CodeBlockTitle>
          <Terminal />
          ANSI Terminal Output
        </CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={SAMPLE_ANSI.replace(/\x1b\[[0-9;]*m/g, "")} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent>
        {lines.map((line, i) => (
          <CodeBlockLine key={i}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  );
}

function TabsCodeExample() {
  const tsxLines = useHighlightedCode(SAMPLE_TSX, "tsx");
  const jsonLines = useHighlightedCode(SAMPLE_JSON, "json");

  return (
    <Tabs defaultValue="tsx" className="w-full">
      <TabsList>
        <TabsTrigger value="tsx">usage.tsx</TabsTrigger>
        <TabsTrigger value="json">package.json</TabsTrigger>
      </TabsList>
      <TabsContent value="tsx" className="mt-xs">
        <CodeBlock>
          <CodeBlockActions>
            <CodeBlockCopyButton value={SAMPLE_TSX} />
          </CodeBlockActions>
          <CodeBlockContent lineNumbers>
            {tsxLines.map((line, i) => (
              <CodeBlockLine key={i}>{line}</CodeBlockLine>
            ))}
          </CodeBlockContent>
        </CodeBlock>
      </TabsContent>
      <TabsContent value="json" className="mt-xs">
        <CodeBlock>
          <CodeBlockActions>
            <CodeBlockCopyButton value={SAMPLE_JSON} />
          </CodeBlockActions>
          <CodeBlockContent lineNumbers>
            {jsonLines.map((line, i) => (
              <CodeBlockLine key={i}>{line}</CodeBlockLine>
            ))}
          </CodeBlockContent>
        </CodeBlock>
      </TabsContent>
    </Tabs>
  );
}

export const codeBlockStory: Story = {
  name: "Code Block",
  externalDocs: {
    label: "shadcn/ui 문서",
    url: "https://ui.shadcn.com/docs/components/base/code-block",
  },
  controls: [
    {
      type: "select",
      name: "variant",
      label: "variant",
      options: ["default", "destructive"],
      default: "default",
    },
    {
      type: "select",
      name: "size",
      label: "size",
      options: ["default", "sm"],
      default: "default",
    },
    {
      type: "select",
      name: "language",
      label: "language",
      options: ["tsx", "json", "bash", "ansi"],
      default: "tsx",
    },
    { type: "boolean", name: "showHeader", label: "header", default: true },
    { type: "boolean", name: "lineNumbers", label: "lineNumbers", default: true },
    { type: "boolean", name: "wrap", label: "wrap", default: false },
  ],
  render: (args) => (
    <InteractivePreview
      variant={args.variant as CodeBlockVariant}
      size={args.size as CodeBlockSize}
      language={String(args.language)}
      showHeader={Boolean(args.showHeader)}
      lineNumbers={Boolean(args.lineNumbers)}
      wrap={Boolean(args.wrap)}
    />
  ),
  code: (args) => {
    const hasHeader = Boolean(args.showHeader);
    const props = [
      args.variant !== "default" ? `variant="${args.variant}"` : "",
      args.size !== "default" ? `size="${args.size}"` : "",
    ]
      .filter(Boolean)
      .join(" ");
    const contentProps = [
      args.lineNumbers ? "lineNumbers" : "",
      args.wrap ? "wrap" : "",
    ]
      .filter(Boolean)
      .join(" ");

    return [
      `import {`,
      `  CodeBlock,`,
      hasHeader ? `  CodeBlockHeader,` : "",
      hasHeader ? `  CodeBlockTitle,` : "",
      `  CodeBlockActions,`,
      `  CodeBlockCopyButton,`,
      `  CodeBlockContent,`,
      `  CodeBlockLine,`,
      `  useHighlightedCode,`,
      `} from "pv-ui-kit";`,
      ``,
      `export function CodeBlockDemo({ code }: { code: string }) {`,
      `  const lines = useHighlightedCode(code, "${args.language}");`,
      ``,
      `  return (`,
      `    <CodeBlock${props ? ` ${props}` : ""}>`,
      ...(hasHeader
        ? [
            `      <CodeBlockHeader>`,
            `        <CodeBlockTitle>example.${args.language}</CodeBlockTitle>`,
            `        <CodeBlockActions>`,
            `          <CodeBlockCopyButton value={code} />`,
            `        </CodeBlockActions>`,
            `      </CodeBlockHeader>`,
          ]
        : [
            `      <CodeBlockActions>`,
            `        <CodeBlockCopyButton value={code} />`,
            `      </CodeBlockActions>`,
          ]),
      `      <CodeBlockContent${contentProps ? ` ${contentProps}` : ""}>`,
      `        {lines.map((line, index) => (`,
      `          <CodeBlockLine key={index}>{line}</CodeBlockLine>`,
      `        ))}`,
      `      </CodeBlockContent>`,
      `    </CodeBlock>`,
      `  );`,
      `}`,
    ]
      .filter(Boolean)
      .join("\n");
  },
  gallery: (
    <div className="flex flex-col gap-2xl">
      {/* 1. Basic & Floating Actions */}
      <div className="grid gap-lg lg:grid-cols-2">
        <div className="flex flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            Basic (Plain String)
          </span>
          <CodeBlock>
            <CodeBlockContent>{`npm i pv-ui-kit`}</CodeBlockContent>
          </CodeBlock>
        </div>
        <div className="flex flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            Floating Actions (Hover / Focus)
          </span>
          <CodeBlock>
            <CodeBlockActions>
              <CodeBlockCopyButton value={SAMPLE_BASH} />
            </CodeBlockActions>
            <CodeBlockContent>{SAMPLE_BASH}</CodeBlockContent>
          </CodeBlock>
        </div>
      </div>

      {/* 2. Header Actions (Wrap Toggle) & Destructive */}
      <div className="grid gap-lg lg:grid-cols-2">
        <div className="flex flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            Actions (Wrap Toggle + Copy)
          </span>
          <WrapToggleExample />
        </div>
        <div className="flex flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            Destructive (Error Output · size="sm")
          </span>
          <CodeBlock variant="destructive" size="sm">
            <CodeBlockHeader>
              <CodeBlockTitle>
                <Terminal />
                Stderr
              </CodeBlockTitle>
              <CodeBlockActions>
                <CodeBlockCopyButton value={SAMPLE_ERROR} />
              </CodeBlockActions>
            </CodeBlockHeader>
            <CodeBlockContent wrap>{SAMPLE_ERROR}</CodeBlockContent>
          </CodeBlock>
        </div>
      </div>

      {/* 3. Highlighted Lines (Start Line) & Diff */}
      <div className="grid gap-lg lg:grid-cols-2">
        <div className="flex flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            Highlighted Lines &amp; Start Line (42~)
          </span>
          <HighlightedLinesExample />
        </div>
        <div className="flex flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            Diff (Added / Removed Markers Excluded on Copy)
          </span>
          <DiffExample />
        </div>
      </div>

      {/* 4. Show More & ANSI Terminal Output */}
      <div className="grid gap-lg lg:grid-cols-2">
        <div className="flex flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            Height &amp; Show More Footer
          </span>
          <ShowMoreExample />
        </div>
        <div className="flex flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            ANSI Terminal Output (size="sm")
          </span>
          <AnsiExample />
        </div>
      </div>

      {/* 5. Built-in Language Tabs (Figma Show tabs · Java / Node.js / Curl) */}
      <div className="flex flex-col gap-xs">
        <span className="text-xs font-semibold text-muted-foreground">
          Language Tabs (Figma Show tabs — Java / Node.js / Curl)
        </span>
        <CodeBlock options={LANGUAGE_TAB_OPTIONS} lineNumbers>
          <CodeBlockHeader>
            <CodeBlockTitle>
              <FileCode2 />
              결제 승인 API 요청
            </CodeBlockTitle>
            <CodeBlockActions>
              <CodeBlockCopyButton />
            </CodeBlockActions>
          </CodeBlockHeader>
        </CodeBlock>
      </div>

      {/* 6. Tabs & RTL */}
      <div className="grid gap-lg lg:grid-cols-2">
        <div className="flex flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            Tabs Integration
          </span>
          <TabsCodeExample />
        </div>
        <div className="flex flex-col gap-xs" dir="rtl">
          <span className="text-xs font-semibold text-muted-foreground">
            RTL (헤더는 RTL, 코드 본문은 항상 LTR 고정)
          </span>
          <CodeBlock>
            <CodeBlockHeader>
              <CodeBlockTitle>app/api/route.ts</CodeBlockTitle>
              <CodeBlockActions>
                <CodeBlockCopyButton value={`export async function GET() { return Response.json({ ok: true }); }`} />
              </CodeBlockActions>
            </CodeBlockHeader>
            <CodeBlockContent lineNumbers>
              {`export async function GET() {\n  return Response.json({ ok: true });\n}`}
            </CodeBlockContent>
          </CodeBlock>
        </div>
      </div>
    </div>
  ),
};
