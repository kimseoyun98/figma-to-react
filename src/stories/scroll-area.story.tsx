import {
  ScrollArea,
  ScrollBar,
  type ScrollAreaOrientation,
  type ScrollAreaVisibility,
} from "../components/ui/scroll-area";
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
    {
      type: "select",
      name: "scrollbarVisibility",
      label: "scrollbarVisibility",
      options: ["auto", "hover", "always"],
      default: "auto",
    },
  ],
  render: (args) => {
    const orientation = args.orientation as ScrollAreaOrientation;
    const visibility = args.scrollbarVisibility as ScrollAreaVisibility;

    if (orientation === "horizontal") {
      return (
        <ScrollArea
          bordered={Boolean(args.bordered)}
          orientation="horizontal"
          scrollbarVisibility={visibility}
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
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      );
    }

    if (orientation === "both") {
      return (
        <ScrollArea
          bordered={Boolean(args.bordered)}
          orientation="both"
          scrollbarVisibility={visibility}
          className="h-[220px] w-[320px]"
        >
          <div className="w-[520px] space-y-xs text-sm text-foreground">
            <p className="font-medium">2D Scrollable Matrix</p>
            {TAGS.map((tag, idx) => (
              <div
                key={tag}
                className="flex items-center justify-between border-b border-border py-2xs text-xs text-muted-foreground"
              >
                <span className="font-mono text-foreground">{tag}</span>
                <span>P.V UI Kit · Cross-browser custom overlay scrollbar · row #{idx + 1}</span>
              </div>
            ))}
          </div>
        </ScrollArea>
      );
    }

    return (
      <ScrollArea
        bordered={Boolean(args.bordered)}
        orientation="vertical"
        scrollbarVisibility={visibility}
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
    );
  },
  code: (args) => {
    const orientation = String(args.orientation);
    const vis = String(args.scrollbarVisibility);
    const props = [
      !args.bordered ? "bordered={false}" : "",
      orientation !== "vertical" ? `orientation="${orientation}"` : "",
      vis !== "auto" ? `scrollbarVisibility="${vis}"` : "",
      orientation === "horizontal"
        ? `className="w-[360px]"`
        : orientation === "both"
          ? `className="h-[220px] w-[320px]"`
          : `className="h-[220px] w-[240px]"`,
    ]
      .filter(Boolean)
      .join(" ");

    return [
      `import { ScrollArea, ScrollBar } from "pv-ui-kit";`,
      ``,
      `export function ScrollAreaDemo() {`,
      `  return (`,
      `    <ScrollArea ${props}>`,
      orientation === "horizontal"
        ? `      <div className="flex w-max gap-sm">{/* horizontal items */}</div>\n      <ScrollBar orientation="horizontal" />`
        : `      {/* scrollable content */}`,
      `    </ScrollArea>`,
      `  );`,
      `}`,
    ].join("\n");
  },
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

      {/* 2. Figma Examples: Vertical Tags + Horizontal Photo Gallery + RTL */}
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
            Horizontal Scroll (Gallery · &lt;ScrollBar orientation=&quot;horizontal&quot; /&gt;)
          </span>
          <ScrollArea className="w-[380px] max-w-full">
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
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </div>

        <div className="flex flex-col gap-xs" dir="rtl">
          <span className="text-xs font-semibold text-muted-foreground">
            RTL (스크롤바 좌측 배치)
          </span>
          <ScrollArea className="h-[240px] w-[220px]">
            <p className="mb-sm text-sm font-medium leading-5 text-foreground">العلامات</p>
            <div className="flex flex-col text-sm leading-5 text-foreground">
              {TAGS.slice(0, 10).map((tag, idx) => (
                <div key={tag}>
                  <div className="py-2xs font-mono text-xs">{tag}</div>
                  {idx < 9 && <Separator spacing="regular" />}
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  ),
};
