import * as React from "react";
import { CodeBlock, buildFallbackCode } from "./CodeBlock";
import { Controls } from "./Controls";
import type { Args, Story } from "./types";

/**
 * Playground — 하나의 Story 를 받아 라이브 미리보기 + 컨트롤 패널 + 실행 가능 코드 블록을 그린다.
 * 상단 [미리보기 | 컨트롤] + 하단 [줄번호/구문강조/복사 코드]가 하나의 카드로 결합된다.
 */
export function Playground({ story }: { story: Story }) {
  const initial = React.useMemo<Args>(
    () => Object.fromEntries(story.controls.map((c) => [c.name, c.default])),
    [story]
  );
  const [args, setArgs] = React.useState<Args>(initial);
  const [copied, setCopied] = React.useState(false);

  // 스토리가 바뀌면 args 초기화
  React.useEffect(() => {
    setArgs(initial);
    setCopied(false);
  }, [initial]);

  const onChange = (name: string, value: string | boolean) =>
    setArgs((prev) => ({ ...prev, [name]: value }));

  const codeSnippet = React.useMemo(() => {
    if (typeof story.code === "function") return story.code(args);
    if (typeof story.code === "string") return story.code;
    return buildFallbackCode(story, args);
  }, [story, args]);

  const copyDeepLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      /* 클립보드 권한 불가 시 무시 */
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* 스토리 헤더: 제목 + Figma 원본 바로가기 + 딥링크 복사 */}
      <header className="flex flex-wrap items-center justify-between gap-xs">
        <h1 className="text-lg font-semibold text-foreground">{story.name}</h1>
        <div className="flex items-center gap-xs">
          <button
            type="button"
            onClick={copyDeepLink}
            className="inline-flex items-center gap-1.5 rounded-radius-md border border-border bg-card px-sm py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            title="현재 컴포넌트 스토리북 URL 복사"
          >
            {copied ? "링크 복사됨 ✓" : "딥링크 복사"}
          </button>
          {story.docs ? (
            <a
              href={story.docs}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-radius-md border border-border bg-card px-sm py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
              title="Figma P.V UI Kit 원본 페이지 열기"
            >
              <span>Figma 원본</span>
              <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <>
              <span
                className="inline-flex items-center gap-1.5 rounded-radius-md border border-dashed border-border bg-muted/50 px-sm py-1.5 text-xs font-medium text-muted-foreground"
                title="Figma P.V UI Kit에 아직 등록되지 않은 컴포넌트"
              >
                Figma 없음
              </span>
              {story.externalDocs && (
                <a
                  href={story.externalDocs.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-radius-md border border-border bg-card px-sm py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
                  title={`${story.externalDocs.label} 열기`}
                >
                  <span>{story.externalDocs.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}
            </>
          )}
        </div>
      </header>

      {/* 통합 카드: 상단 [미리보기 | 컨트롤] + 하단 [코드 블록] (드롭다운 클리핑 방지를 위해 바깥 overflow-hidden 금지) */}
      <div className="min-w-0 rounded-radius-xl border border-border bg-card">
        <div className="grid min-w-0 lg:grid-cols-[1fr_300px]">
          {/* 미리보기 캔버스 (데스크톱은 드롭다운·팝오버 클리핑 방지를 위해 overflow-visible 유지, 모바일은 가로 스크롤 허용) */}
          <div
            className="relative z-10 flex min-h-[360px] min-w-0 items-center justify-center rounded-t-radius-xl bg-background p-4 max-md:overflow-x-auto sm:p-8 lg:rounded-tl-radius-xl lg:rounded-tr-none"
            style={{
              backgroundImage:
                "radial-gradient(rgb(var(--foreground) / 0.06) 1px, transparent 1px)",
              backgroundSize: "16px 16px",
            }}
          >
            {story.render(args, onChange)}
          </div>

          {/* 컨트롤 패널 */}
          <aside className="min-w-0 border-t border-border bg-card p-5 lg:rounded-tr-radius-xl lg:border-l lg:border-t-0">
            <Controls controls={story.controls} args={args} onChange={onChange} />
          </aside>
        </div>

        {/* 실행 가능한 복붙 코드 블록 (shadcn/ui 문서 스타일) */}
        <div className="min-w-0 overflow-hidden rounded-b-radius-xl border-t border-border">
          <CodeBlock code={codeSnippet} />
        </div>
      </div>

      {/* Example 섹션 */}
      {story.gallery && (
        <section className="min-w-0">
          <h2 className="mb-4 text-sm font-semibold text-foreground">
            Example
          </h2>
          <div className="min-w-0 max-md:overflow-x-auto">
            {story.gallery}
          </div>
        </section>
      )}
    </div>
  );
}
