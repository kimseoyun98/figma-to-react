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
  ],
  render: (args) => (
    <div className="flex min-h-[220px] items-center justify-center p-8">
      <HoverCard openDelay={150} closeDelay={150}>
        <HoverCardTrigger>
          <Button variant="ghost" className="font-semibold underline-offset-4 hover:underline">
            @payverse
          </Button>
        </HoverCardTrigger>
        <HoverCardContent
          side={args.side as "top" | "bottom" | "left" | "right"}
          align={args.align as "start" | "center" | "end"}
        >
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
              PV
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-1.5">
                <h4 className="text-sm font-semibold text-foreground">@payverse</h4>
                <Badge variant="secondary" size="sm">공식</Badge>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                P.V UI Kit — 백오피스 및 핀테크 서비스를 위한 통합 디자인 시스템.
              </p>
              <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <CalendarIcon className="size-3.5" />
                <span>2026년 1월 합류</span>
              </div>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
    </div>
  ),
  gallery: (
    <div className="flex flex-col gap-6 p-4">
      <div className="text-xs text-muted-foreground">
        아래 링크에 마우스를 올리면 상세 카드가 표시됩니다:
      </div>
      <div className="flex flex-wrap items-center gap-6">
        <HoverCard defaultOpen>
          <HoverCardTrigger>
            <span className="text-sm font-medium text-primary underline underline-offset-4">
              가맹점 #PV-0891
            </span>
          </HoverCardTrigger>
          <HoverCardContent side="bottom" align="start" className="w-64">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-foreground">페이버스 스토어</span>
                <Badge variant="primary" size="sm">정상 운영</Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                월 거래액 ₩142,500,000 · 자동 정산 D+1 적용 중
              </p>
            </div>
          </HoverCardContent>
        </HoverCard>
      </div>
    </div>
  ),
};
