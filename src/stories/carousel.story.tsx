import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../components/ui/carousel";
import { Badge } from "../components/ui/badge";
import type { Story } from "../playground/types";

const SLIDES = [
  {
    id: 1,
    tag: "정산 리포트",
    title: "2026년 1분기 거래 요약",
    metric: "₩4.82억",
    desc: "전 분기 대비 승인 거래액 +18.4% 상승",
  },
  {
    id: 2,
    tag: "리스크 모니터링",
    title: "이상 거래 탐지율",
    metric: "99.94%",
    desc: "실시간 FDS 룰 엔진 정상 가동 중",
  },
  {
    id: 3,
    tag: "가맹점 관리",
    title: "신규 입점 가맹점",
    metric: "1,284개",
    desc: "자동 심사 승인 평균 소요 시간 14분",
  },
  {
    id: 4,
    tag: "API 헬스",
    title: "결제 게이트웨이 응답",
    metric: "42ms",
    desc: "최근 30일 가동률 99.99%",
  },
  {
    id: 5,
    tag: "정산 자동화",
    title: "D+1 정산 처리율",
    metric: "100%",
    desc: "예약 이체 24,190건 오류 없이 완료",
  },
];

export const carouselStory: Story = {
  name: "Carousel",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-9008",
  controls: [
    {
      type: "select",
      name: "orientation",
      label: "orientation",
      options: ["horizontal", "vertical"],
      default: "horizontal",
    },
    {
      type: "select",
      name: "slidesPerView",
      label: "slidesPerView",
      options: ["1", "2", "3"],
      default: "1",
    },
    {
      type: "boolean",
      name: "loop",
      label: "loop",
      default: false,
    },
    {
      type: "boolean",
      name: "showDots",
      label: "showDots",
      default: true,
    },
  ],
  render: (args) => {
    const orientation = args.orientation as "horizontal" | "vertical";
    const slidesPerView = Number(args.slidesPerView) as 1 | 2 | 3;
    const loop = Boolean(args.loop);
    const showDots = Boolean(args.showDots);

    return (
      <div className="flex w-full items-center justify-center px-14 py-12">
        <Carousel
          key={`${orientation}-${slidesPerView}-${String(loop)}`}
          orientation={orientation}
          slidesPerView={slidesPerView}
          loop={loop}
          className={orientation === "horizontal" ? "w-full max-w-xl" : "w-full max-w-sm"}
        >
          <CarouselContent className={orientation === "vertical" ? "h-56" : undefined}>
            {SLIDES.map((item) => (
              <CarouselItem key={item.id}>
                <div className="flex h-full min-h-[156px] flex-col justify-between rounded-xl border border-border bg-card p-5 shadow-xs">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="secondary" size="sm">
                      {item.tag}
                    </Badge>
                    <span className="font-mono text-xs text-muted-foreground">
                      0{item.id} / 0{SLIDES.length}
                    </span>
                  </div>
                  <div className="mt-3">
                    <p className="text-xs text-muted-foreground">{item.title}</p>
                    <p className="mt-1 text-2xl font-bold tracking-tight text-foreground">
                      {item.metric}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
          {showDots && <CarouselDots />}
        </Carousel>
      </div>
    );
  },
  gallery: (
    <div className="flex flex-col gap-10 px-12 py-4">
      <div className="flex flex-col gap-2">
        <h4 className="text-xs font-semibold text-muted-foreground">
          단일 슬라이드 (slidesPerView = 1, loop)
        </h4>
        <Carousel slidesPerView={1} loop className="w-full max-w-md">
          <CarouselContent>
            {SLIDES.slice(0, 3).map((item) => (
              <CarouselItem key={item.id}>
                <div className="flex h-36 flex-col justify-center rounded-xl border border-border bg-secondary/50 p-5 text-center">
                  <span className="text-xs text-muted-foreground">{item.title}</span>
                  <span className="mt-1 text-2xl font-bold text-foreground">
                    {item.metric}
                  </span>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
          <CarouselDots />
        </Carousel>
      </div>

      <div className="flex flex-col gap-2">
        <h4 className="text-xs font-semibold text-muted-foreground">
          멀티 카드 슬라이드 (slidesPerView = 3)
        </h4>
        <Carousel slidesPerView={3} className="w-full max-w-2xl">
          <CarouselContent>
            {SLIDES.map((item) => (
              <CarouselItem key={item.id}>
                <div className="flex h-32 flex-col justify-between rounded-xl border border-border bg-card p-4 shadow-xs">
                  <span className="text-[11px] font-medium text-muted-foreground">
                    {item.tag}
                  </span>
                  <span className="text-lg font-bold text-foreground">{item.metric}</span>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
          <CarouselDots />
        </Carousel>
      </div>
    </div>
  ),
};
