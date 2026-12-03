import { AspectRatio, ASPECT_RATIO_PRESETS } from "../components/ui/aspect-ratio";
import type { AspectRatioProps } from "../components/ui/aspect-ratio";
import type { Story } from "../playground/types";

/** 확장 비율 프리셋 (Figma 공식 4종 + 추가 실무 비율) */
const EXTRA_RATIOS = ["4:3", "16:10", "3:2", "2:3"] as const;
const ALL_RATIOS = [...ASPECT_RATIO_PRESETS, ...EXTRA_RATIOS] as const;

/** 콘텐츠 플레이스홀더 */
function Placeholder({ label }: { label: string }) {
  return (
    <div className="flex size-full items-center justify-center bg-gradient-to-br from-secondary via-accent to-primary/20">
      <span className="text-xs font-medium text-foreground">{label}</span>
    </div>
  );
}

export const aspectRatioStory: Story = {
  name: "Aspect Ratio",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-31310",
  controls: [
    {
      type: "select",
      name: "ratio",
      label: "Aspect (ratio)",
      options: [...ALL_RATIOS],
      default: "16:9",
    },
    { type: "boolean", name: "showContent", label: "Show Content (Placeholder)", default: false },
    { type: "boolean", name: "mask", label: "Mask (하단 페이드)", default: false },
  ],
  render: (args) => (
    <div className="w-[320px]">
      <AspectRatio
        ratio={args.ratio as AspectRatioProps["ratio"]}
        mask={Boolean(args.mask)}
      >
        {args.showContent ? <Placeholder label={String(args.ratio)} /> : undefined}
      </AspectRatio>
    </div>
  ),
  code: (args) => {
    const props = [
      `ratio="${String(args.ratio)}"`,
      args.mask ? "mask" : "",
    ].filter(Boolean);
    if (!args.showContent) {
      return `import { AspectRatio } from "pv-ui-kit";

export function AspectRatioDemo() {
  return (
    <div className="w-[320px]">
      <AspectRatio ${props.join(" ")} />
    </div>
  );
}`;
    }
    return `import { AspectRatio } from "pv-ui-kit";

export function AspectRatioDemo() {
  return (
    <div className="w-[320px]">
      <AspectRatio ${props.join(" ")}>
        <img src="/cover.jpg" alt="Preview" />
      </AspectRatio>
    </div>
  );
}`;
  },
  gallery: <AspectRatioGallery />,
};

function AspectRatioGallery() {
  return (
    <div className="flex flex-col gap-2xl">
      {/* Figma 공식 4종 Variants (Node 1953:31310) — Shade 기본 렌더 */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Figma Variants — Aspect (16:9 / 1:1 / 9:16 / 21:9, Node 1953:31310)
        </span>
        <div className="grid grid-cols-2 items-start gap-md md:grid-cols-4">
          {ASPECT_RATIO_PRESETS.map((r) => (
            <div key={r} className="flex flex-col gap-xs">
              <span className="text-xs text-muted-foreground">Aspect: {r}</span>
              <AspectRatio ratio={r} />
            </div>
          ))}
        </div>
      </div>

      {/* 확장 실무 비율 + 콘텐츠 삽입 */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Extended Ratios &amp; Content
        </span>
        <div className="grid grid-cols-2 items-start gap-md md:grid-cols-4">
          {EXTRA_RATIOS.map((r) => (
            <AspectRatio key={r} ratio={r}>
              <Placeholder label={r} />
            </AspectRatio>
          ))}
        </div>
      </div>

      {/* Mask(하단 페이드) & 숫자 비율 */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Mask &amp; Numeric Ratio
        </span>
        <div className="grid grid-cols-2 items-start gap-md md:grid-cols-4">
          <AspectRatio ratio="16:9" mask>
            <Placeholder label="16:9 + mask" />
          </AspectRatio>
          <AspectRatio ratio="1:1" mask>
            <Placeholder label="1:1 + mask" />
          </AspectRatio>
          <AspectRatio ratio={21 / 9}>
            <Placeholder label="21 / 9 (number)" />
          </AspectRatio>
          <AspectRatio ratio="9:16" mask>
            <Placeholder label="9:16 + mask" />
          </AspectRatio>
        </div>
      </div>
    </div>
  );
}
