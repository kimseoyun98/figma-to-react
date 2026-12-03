import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../components/ui/carousel";
import type { Story } from "../playground/types";

const SLIDE_NUMBERS = [1, 2, 3, 4, 5];

function NumberSlideCard({
  num,
  className = "h-[200px]",
}: {
  num: number;
  className?: string;
}) {
  return (
    <div
      className={`flex w-full items-center justify-center rounded-radius border border-border bg-card p-md text-h4 text-card-foreground ${className}`}
    >
      {num}
    </div>
  );
}

export const carouselStory: Story = {
  name: "Carousel",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-9008",
  controls: [
    {
      type: "select",
      name: "orientation",
      label: "Orientation",
      options: ["horizontal", "vertical"],
      default: "horizontal",
    },
    {
      type: "select",
      name: "slidesPerView",
      label: "Slides",
      options: ["1", "2", "3"],
      default: "1",
    },
    {
      type: "select",
      name: "buttonShape",
      label: "Button Shape",
      options: ["circle", "rounded"],
      default: "circle",
    },
    {
      type: "boolean",
      name: "loop",
      label: "Loop",
      default: false,
    },
    {
      type: "boolean",
      name: "showDots",
      label: "Show Dots",
      default: true,
    },
  ],
  render: (args) => {
    const orientation = args.orientation as "horizontal" | "vertical";
    const slidesPerView = Number(args.slidesPerView) as 1 | 2 | 3;
    const buttonShape = args.buttonShape as "circle" | "rounded";
    const loop = Boolean(args.loop);
    const showDots = Boolean(args.showDots);

    return (
      <div className="flex w-full items-center justify-center px-5xl py-4xl">
        <Carousel
          key={`${orientation}-${slidesPerView}-${String(loop)}`}
          orientation={orientation}
          slidesPerView={slidesPerView}
          loop={loop}
          className={
            orientation === "horizontal"
              ? slidesPerView === 1
                ? "w-[240px]"
                : slidesPerView === 2
                  ? "w-[360px]"
                  : "w-full max-w-[588px]"
              : "w-[360px]"
          }
        >
          <CarouselContent className={orientation === "vertical" ? "h-[300px]" : undefined}>
            {SLIDE_NUMBERS.map((num) => (
              <CarouselItem key={num}>
                <NumberSlideCard
                  num={num}
                  className={orientation === "vertical" ? "h-full" : "h-[200px]"}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious shape={buttonShape} />
          <CarouselNext shape={buttonShape} />
          {showDots && <CarouselDots />}
        </Carousel>
      </div>
    );
  },
  code: (args) => {
    const props = [
      args.orientation !== "horizontal" ? `orientation="${String(args.orientation)}"` : "",
      args.slidesPerView !== "1" ? `slidesPerView={${String(args.slidesPerView)}}` : "",
      args.loop ? "loop" : "",
    ]
      .filter(Boolean)
      .join(" ");
    const shapeProp = args.buttonShape !== "circle" ? ` shape="${String(args.buttonShape)}"` : "";

    return `import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,${args.showDots ? "\n  CarouselDots," : ""}
} from "pv-ui-kit";

<Carousel${props ? " " + props : ""}>
  <CarouselContent>
    {[1, 2, 3, 4, 5].map((num) => (
      <CarouselItem key={num}>
        <div className="flex h-[200px] items-center justify-center rounded-radius border border-border bg-card p-md">
          {num}
        </div>
      </CarouselItem>
    ))}
  </CarouselContent>
  <CarouselPrevious${shapeProp} />
  <CarouselNext${shapeProp} />${args.showDots ? "\n  <CarouselDots />" : ""}
</Carousel>`;
  },
  gallery: (
    <div className="flex flex-col gap-3xl">
      {/* 1. Carousel (Horizontal) — Slides 1 / 2 / 3 (Node 1953:26893) */}
      <div className="flex flex-col gap-xl">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Carousel (Horizontal) — Slides 1 · 2 · 3 (Node 1953:26893)
        </h4>

        <div className="flex flex-col gap-xl px-5xl">
          {([1, 2, 3] as const).map((count) => (
            <div key={count} className="flex flex-col gap-xs">
              <span className="text-xs text-muted-foreground">
                Slides: {count} {count === 1 ? "Slide" : "Slides"}
              </span>
              <Carousel
                orientation="horizontal"
                slidesPerView={count}
                className={
                  count === 1
                    ? "w-[238px]"
                    : count === 2
                      ? "w-[320px]"
                      : "w-full max-w-[588px]"
                }
              >
                <CarouselContent>
                  {SLIDE_NUMBERS.map((num) => (
                    <CarouselItem key={num}>
                      <NumberSlideCard num={num} className="h-[180px]" />
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Carousel (Vertical) — Slides 1 / 2 / 3 (Node 1953:26931) */}
      <div className="flex flex-col gap-xl">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Carousel (Vertical) — Slides 1 · 2 · 3 (Node 1953:26931)
        </h4>

        <div className="grid grid-cols-1 gap-3xl py-4xl lg:grid-cols-3">
          {([1, 2, 3] as const).map((count) => (
            <div key={count} className="flex flex-col items-center gap-xs">
              <span className="mb-3xl text-xs text-muted-foreground">Slides: {count}</span>
              <Carousel
                orientation="vertical"
                slidesPerView={count}
                className="w-full max-w-[320px]"
              >
                <CarouselContent className={count === 3 ? "h-[360px]" : "h-[260px]"}>
                  {SLIDE_NUMBERS.map((num) => (
                    <CarouselItem key={num}>
                      <NumberSlideCard num={num} className="h-full" />
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious shape="rounded" />
                <CarouselNext shape="rounded" />
              </Carousel>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
};
