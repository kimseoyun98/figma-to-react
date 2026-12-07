import { Skeleton } from "../components/ui/skeleton";
import type { SkeletonProps } from "../components/ui/skeleton";
import type { Story } from "../playground/types";

const VARIANTS: NonNullable<SkeletonProps["variant"]>[] = [
  "default",
  "avatar",
  "line",
  "object",
];

export const skeletonStory: Story = {
  name: "Skeleton",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1957-49254",
  controls: [
    {
      type: "select",
      name: "variant",
      label: "variant",
      options: VARIANTS,
      default: "default",
    },
    { type: "boolean", name: "animate", label: "animate (pulse)", default: true },
  ],
  code: (args) => {
    const animateProp = args.animate ? "" : " animate={false}";
    if (args.variant === "default") {
      return `import { Skeleton } from "pv-ui-kit";

export function SkeletonDemo() {
  return (
    <div className="flex w-[320px] items-start gap-sm">
      <Skeleton variant="avatar"${animateProp} />
      <div className="flex flex-1 flex-col gap-sm">
        <Skeleton variant="line"${animateProp} />
        <Skeleton variant="object"${animateProp} />
      </div>
    </div>
  );
}`;
    }
    return `import { Skeleton } from "pv-ui-kit";

export function SkeletonDemo() {
  return <Skeleton variant="${String(args.variant)}"${animateProp} />;
}`;
  },
  render: (args) => {
    const variant = args.variant as SkeletonProps["variant"];
    const animate = Boolean(args.animate);
    if (variant === "default") {
      return (
        <div className="flex w-[320px] items-start gap-sm">
          <Skeleton variant="avatar" animate={animate} />
          <div className="flex flex-1 flex-col gap-sm">
            <Skeleton variant="line" animate={animate} />
            <Skeleton variant="object" animate={animate} />
          </div>
        </div>
      );
    }
    return (
      <div className="flex w-[260px] items-center justify-center">
        <Skeleton variant={variant} animate={animate} />
      </div>
    );
  },
  gallery: (
    <div className="flex flex-col gap-xl">
      {/* 1. Figma Skeleton 4종 공식 규격 (1957:49254 / 49259 / 49264 / 49269) */}
      <div className="flex flex-col gap-md">
        <span className="text-xs font-semibold text-muted-foreground">
          Figma Skeleton Primitives (Avatar 48×48 · Line 260×16 · Object 260×132)
        </span>

        <div className="grid max-w-[680px] grid-cols-1 gap-lg sm:grid-cols-2">
          <div className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">
              Skeleton Composite (320×160)
            </span>
            <div className="flex w-[320px] items-start gap-sm">
              <Skeleton variant="avatar" />
              <div className="flex flex-1 flex-col gap-sm">
                <Skeleton variant="line" />
                <Skeleton variant="object" />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-md">
            <div className="flex flex-col gap-xs">
              <span className="text-xs text-muted-foreground">
                Placeholder Avatar (48×48)
              </span>
              <Skeleton variant="avatar" />
            </div>

            <div className="flex flex-col gap-xs">
              <span className="text-xs text-muted-foreground">
                Placeholder Line (h-16px · r-8px)
              </span>
              <Skeleton variant="line" className="w-[260px]" />
            </div>

            <div className="flex flex-col gap-xs">
              <span className="text-xs text-muted-foreground">
                Placeholder Object (h-132px · r-8px)
              </span>
              <Skeleton variant="object" className="w-[260px]" />
            </div>
          </div>
        </div>
      </div>

      {/* 2. 실무 카드 로딩 스켈레톤 */}
      <div className="flex flex-col gap-xs">
        <span className="text-xs font-semibold text-muted-foreground">
          Card Loading Skeleton Example
        </span>
        <div className="flex w-[320px] flex-col gap-sm rounded-radius-xl border border-border bg-card p-md">
          <Skeleton variant="object" className="rounded-radius" />
          <Skeleton variant="line" className="w-2/3" />
          <Skeleton variant="line" className="h-sm w-full" />
          <div className="flex items-center justify-between pt-xs">
            <Skeleton variant="line" className="h-md w-20" />
            <Skeleton className="h-2xl w-20 rounded-radius-md" />
          </div>
        </div>
      </div>
    </div>
  ),
};
