import { ScrollArea, ScrollBar } from "../components/ui/scroll-area";
import { Separator } from "../components/ui/separator";
import type { Story } from "../playground/types";

const TAGS = Array.from({ length: 16 }, (_, i) => `v1.2.0-beta.${48 - i}`);

const ARTWORKS = [
  { artist: "Ornella Binni", title: "Alpine Ridge", tone: "from-primary/20 to-muted" },
  { artist: "Tom Byrom", title: "Coastal Mist", tone: "from-chart-2/25 to-muted" },
  { artist: "Vladimir Malyavko", title: "Nordic Pine", tone: "from-chart-4/25 to-muted" },
  { artist: "Elena Rostova", title: "Desert Dusk", tone: "from-chart-1/35 to-muted" },
];

export const scrollAreaStory: Story = {
  name: "Scroll Area",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-14936",
  controls: [
    { type: "boolean", name: "bordered", label: "bordered", default: true },
    {
      type: "select",
      name: "orientation",
      label: "orientation",
      options: ["vertical", "horizontal", "both"],
      default: "vertical",
    },
  ],
  render: (args) =>
    args.orientation === "horizontal" ? (
      <ScrollArea
        bordered={Boolean(args.bordered)}
        orientation="horizontal"
        className="w-[360px]"
      >
        <div className="flex w-max gap-sm pb-2xs">
          {ARTWORKS.map((art) => (
            <figure key={art.artist} className="w-[140px] shrink-0">
              <div
                className={`h-[160px] w-full rounded-radius-md bg-gradient-to-br ${art.tone}`}
              />
              <figcaption className="mt-xs text-xs text-muted-foreground">
                Photo by <span className="font-medium text-foreground">{art.artist}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </ScrollArea>
    ) : (
      <ScrollArea
        bordered={Boolean(args.bordered)}
        orientation={args.orientation as "vertical" | "horizontal" | "both"}
        className="h-[220px] w-[240px]"
      >
        <p className="mb-sm text-sm font-medium leading-5 text-foreground">Tags</p>
        <div className="flex flex-col text-sm leading-5 text-foreground">
          {TAGS.map((tag, idx) => (
            <div key={tag}>
              <div className="py-2xs">{tag}</div>
              {idx < TAGS.length - 1 && <Separator spacing="regular" />}
            </div>
          ))}
        </div>
      </ScrollArea>
    ),
  gallery: (
    <div className="flex flex-col gap-xl">
      {/* 1. Figma Scrollbar 프리미티브 (1953:14936) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold text-muted-foreground">
          Scrollbar Primitive (Vertical 6×48 · Horizontal 48×6)
        </span>
        <div className="flex items-center gap-2xl">
          <div className="flex flex-col items-center gap-xs">
            <ScrollBar orientation="vertical" />
            <span className="text-xs text-muted-foreground">Vertical</span>
          </div>
          <div className="flex flex-col items-center gap-xs">
            <ScrollBar orientation="horizontal" />
            <span className="text-xs text-muted-foreground">Horizontal</span>
          </div>
        </div>
      </div>

      {/* 2. Figma Examples: Vertical Tags + Horizontal Photo Gallery */}
      <div className="flex flex-wrap items-start gap-xl">
        <div className="flex flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            Vertical Scroll (Tags)
          </span>
          <ScrollArea className="h-[240px] w-[220px]">
            <p className="mb-sm text-sm font-medium leading-5 text-foreground">Tags</p>
            <div className="flex flex-col text-sm leading-5 text-foreground">
              {TAGS.map((tag, idx) => (
                <div key={tag}>
                  <div className="py-2xs">{tag}</div>
                  {idx < TAGS.length - 1 && <Separator spacing="regular" />}
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>

        <div className="flex flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            Horizontal Scroll (Gallery)
          </span>
          <ScrollArea orientation="horizontal" className="w-[380px] max-w-full">
            <div className="flex w-max gap-sm pb-2xs">
              {ARTWORKS.map((art) => (
                <figure key={art.artist} className="w-[150px] shrink-0">
                  <div
                    className={`h-[180px] w-full rounded-radius-md bg-gradient-to-br ${art.tone}`}
                  />
                  <figcaption className="mt-xs text-xs text-muted-foreground">
                    Photo by <span className="font-medium text-foreground">{art.artist}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  ),
};
