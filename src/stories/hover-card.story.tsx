import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "../components/ui/hover-card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { CalendarIcon } from "../components/ui/icons";
import type { Story } from "../playground/types";

export const hoverCardStory: Story = {
  name: "Hover Card",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-9017",
  controls: [
    {
      type: "select",
      name: "side",
      label: "side",
      options: ["bottom", "top", "right", "left"],
      default: "bottom",
    },
    {
      type: "select",
      name: "align",
      label: "align",
      options: ["center", "start", "end"],
      default: "center",
    },
    {
      type: "select",
      name: "sideOffset",
      label: "sideOffset (px)",
      options: ["4", "8", "12", "16"],
      default: "8",
    },
    {
      type: "select",
      name: "openDelay",
      label: "openDelay (ms)",
      options: ["0", "100", "150", "300"],
      default: "150",
    },
    {
      type: "select",
      name: "closeDelay",
      label: "closeDelay (ms)",
      options: ["0", "100", "150", "300"],
      default: "150",
    },
  ],
  code: (args) =>
    `<HoverCard openDelay={${Number(args.openDelay)}} closeDelay={${Number(args.closeDelay)}}>\n` +
    `  <HoverCardTrigger asChild>\n` +
    `    <Button variant="link">@nextjs</Button>\n` +
    `  </HoverCardTrigger>\n` +
    `  <HoverCardContent side="${String(args.side)}" align="${String(args.align)}" sideOffset={${Number(args.sideOffset)}}>\n` +
    `    <div className="flex flex-col gap-2xs">\n` +
    `      <div className="text-sm font-medium text-foreground">@nextjs</div>\n` +
    `      <p className="text-sm text-foreground">\n` +
    `        The React Framework – created and maintained by @vercel.\n` +
    `      </p>\n` +
    `      <div className="text-xs text-muted-foreground">Joined December 2021</div>\n` +
    `    </div>\n` +
    `  </HoverCardContent>\n` +
    `</HoverCard>`,
  render: (args) => (
    <div className="flex min-h-[220px] items-center justify-center p-8">
      <HoverCard
        openDelay={Number(args.openDelay)}
        closeDelay={Number(args.closeDelay)}
      >
        <HoverCardTrigger asChild>
          <Button variant="link" className="underline">
            @nextjs
          </Button>
        </HoverCardTrigger>
        <HoverCardContent
          side={args.side as "top" | "bottom" | "left" | "right"}
          align={args.align as "start" | "center" | "end"}
          sideOffset={Number(args.sideOffset)}
        >
          <div className="flex flex-col gap-2xs">
            <div className="text-sm font-medium text-foreground">@nextjs</div>
            <p className="text-sm font-normal text-foreground">
              The React Framework – created and maintained by @vercel.
            </p>
            <div className="text-xs text-muted-foreground">
              Joined December 2021
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
    </div>
  ),
  gallery: <HoverCardExamples />,
};

function HoverCardExamples() {
  return (
    <div className="flex flex-col gap-xl p-2">
      {/* 1. Figma 1:1 Example (1962:20203) */}
      <section className="flex flex-col gap-sm">
        <div className="flex flex-col gap-2xs">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Figma Example (1962:20203) — 200px · p-xs · shadow-md
          </h4>
          <p className="text-xs text-muted-foreground">
            좌측은 Figma 정적 프리뷰(`inline`), 우측은 마우스 호버/키보드 포커스로 열리는 인터랙티브 예시입니다.
          </p>
        </div>

        <div className="flex flex-wrap items-start gap-2xl">
          {/* 정적 Figma 1:1 프리뷰 */}
          <div className="flex flex-col items-center gap-xs">
            <Button variant="link" className="underline">
              @nextjs
            </Button>
            <HoverCardContent inline>
              <div className="flex flex-col gap-2xs">
                <div className="text-sm font-medium text-foreground">@nextjs</div>
                <p className="text-sm font-normal text-foreground">
                  The React Framework – created and maintained by @vercel.
                </p>
                <div className="text-xs text-muted-foreground">
                  Joined December 2021
                </div>
              </div>
            </HoverCardContent>
          </div>

          {/* 인터랙티브 호버 */}
          <div className="flex flex-col items-start gap-xs pt-2">
            <span className="text-xs text-muted-foreground">마우스를 올려보세요</span>
            <HoverCard openDelay={100} closeDelay={150}>
              <HoverCardTrigger asChild>
                <Button variant="link" className="underline">
                  @nextjs (Interactive)
                </Button>
              </HoverCardTrigger>
              <HoverCardContent side="bottom" align="start">
                <div className="flex flex-col gap-2xs">
                  <div className="text-sm font-medium text-foreground">@nextjs</div>
                  <p className="text-sm font-normal text-foreground">
                    The React Framework – created and maintained by @vercel.
                  </p>
                  <div className="text-xs text-muted-foreground">
                    Joined December 2021
                  </div>
                </div>
              </HoverCardContent>
            </HoverCard>
          </div>
        </div>
      </section>

      {/* 2. 4방향 배치 */}
      <section className="flex flex-col gap-sm border-t border-border pt-lg">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Sides (Top / Bottom / Left / Right)
        </h4>
        <div className="flex flex-wrap items-center gap-md">
          {(["top", "bottom", "left", "right"] as const).map((side) => (
            <HoverCard key={side} openDelay={80} closeDelay={120}>
              <HoverCardTrigger asChild>
                <Button variant="outline" size="sm">
                  side=&quot;{side}&quot;
                </Button>
              </HoverCardTrigger>
              <HoverCardContent side={side} align="center">
                <div className="flex flex-col gap-2xs">
                  <div className="text-sm font-medium text-foreground">
                    {side.toUpperCase()} 방향 카드
                  </div>
                  <p className="text-xs text-muted-foreground">
                    트리거 기준 {side} 방향 8px 간격으로 표시됩니다.
                  </p>
                </div>
              </HoverCardContent>
            </HoverCard>
          ))}
        </div>
      </section>

      {/* 3. Custom Slot — 가맹점 상세 프리뷰 */}
      <section className="flex flex-col gap-sm border-t border-border pt-lg">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Custom Slot — 백오피스 가맹점 프리뷰
        </h4>
        <div className="flex flex-wrap items-start gap-xl">
          <HoverCardContent inline className="w-64 p-sm">
            <div className="flex items-start gap-sm">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-radius-full bg-primary text-xs font-semibold text-primary-foreground">
                PV
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-2xs">
                <div className="flex items-center justify-between gap-xs">
                  <span className="truncate text-sm font-medium text-foreground">
                    페이버스 스토어
                  </span>
                  <Badge variant="primary" size="sm">
                    정상
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  월 거래액 ₩142,500,000 · 자동 정산 D+1 적용 중
                </p>
                <div className="mt-2xs flex items-center gap-2xs text-xs text-muted-foreground">
                  <CalendarIcon className="size-sm shrink-0" />
                  <span>2026년 1월 합류</span>
                </div>
              </div>
            </div>
          </HoverCardContent>
        </div>
      </section>
    </div>
  );
}
