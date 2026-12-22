import { Avatar, personColor } from "../components/ui/avatar";
import { AvatarGroup } from "../components/ui/avatar-group";
import type { AvatarPersonColor, AvatarProps } from "../components/ui/avatar";
import { PlusIcon } from "../components/ui/icons";
import type { Story } from "../playground/types";

const SIZES: NonNullable<AvatarProps["size"]>[] = ["sm", "default", "lg", "xl"];
const PEOPLE = ["CN", "PV", "JH", "SK", "MK"];
const PERSON_INITIALS = ["김", "이", "박", "최", "정", "강", "조", "윤"];
const PERSON_COLOR_OPTIONS: ("none" | AvatarPersonColor)[] = [
  "none",
  "person-1",
  "person-2",
  "person-3",
  "person-4",
  "person-5",
  "person-6",
  "person-7",
  "person-8",
];

/** Figma Avatar Image (`1953:32193`) 재현용 중립 솔리드 데이터 이미지 */
const SAMPLE_AVATAR_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%23737373'/%3E%3C/svg%3E";

export const avatarStory: Story = {
  name: "Avatar & Avatar Group",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-32193",
  controls: [
    { type: "select", name: "size", label: "Size", options: SIZES, default: "default" },
    { type: "select", name: "shape", label: "Shape", options: ["circle", "square"], default: "circle" },
    {
      type: "select",
      name: "color",
      label: "Person Color",
      options: PERSON_COLOR_OPTIONS,
      default: "none",
    },
    {
      type: "select",
      name: "status",
      label: "Status Badge",
      options: ["none", "online", "busy", "offline"],
      default: "none",
    },
    { type: "boolean", name: "showBadgeIcon", label: "Badge Icon (1953:32140)", default: false },
    { type: "text", name: "fallback", label: "Fallback", default: "CN" },
  ],
  render: (args) => (
    <div className="flex h-24 items-center justify-center">
      <Avatar
        size={args.size as AvatarProps["size"]}
        shape={args.shape as AvatarProps["shape"]}
        color={args.color === "none" ? undefined : (args.color as AvatarPersonColor)}
        status={args.status === "none" ? undefined : (args.status as AvatarProps["status"])}
        badgeIcon={args.showBadgeIcon ? <PlusIcon strokeWidth={3} /> : undefined}
        fallback={String(args.fallback) || undefined}
      />
    </div>
  ),
  code: (args) => {
    const imports = args.showBadgeIcon ? ["Avatar", "PlusIcon"] : ["Avatar"];
    const props = [
      args.size !== "default" ? `size="${String(args.size)}"` : "",
      args.shape !== "circle" ? `shape="${String(args.shape)}"` : "",
      args.color !== "none" ? `color="${String(args.color)}"` : "",
      args.status !== "none" && !args.showBadgeIcon ? `status="${String(args.status)}"` : "",
      args.showBadgeIcon ? `badgeIcon={<PlusIcon strokeWidth={3} />}` : "",
      args.fallback ? `fallback=${JSON.stringify(String(args.fallback))}` : "",
    ].filter(Boolean);

    return `import { ${imports.join(", ")} } from "pv-ui-kit";

export function AvatarDemo() {
  return (
    <Avatar${props.length ? `\n      ${props.join("\n      ")}\n    ` : " "}/>
  );
}`;
  },
  gallery: (
    <div className="flex flex-col gap-2xl">
      {/* 1. Avatar Placeholder (1953:32067) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Avatar Placeholder (Small 24px / Default 32px / Large 40px, Node 1953:32067)
        </span>
        <div className="flex items-center gap-md">
          <Avatar size="sm" fallback="CN" />
          <Avatar size="default" fallback="CN" />
          <Avatar size="lg" fallback="CN" />
          <Avatar size="default" />
          <Avatar size="default" shape="square" fallback="SQ" />
        </div>
      </div>

      {/* 2. Avatar With Status Badge (1953:32090) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Avatar With Status Badge (Small / Default / Large × Online / Busy / Offline, Node 1953:32090)
        </span>
        <div className="flex items-center gap-md">
          <Avatar size="sm" fallback="CN" status="online" />
          <Avatar size="default" fallback="CN" status="online" />
          <Avatar size="lg" fallback="CN" status="online" />
          <Avatar size="default" fallback="CN" status="busy" />
          <Avatar size="default" fallback="CN" status="offline" />
        </div>
      </div>

      {/* 3. Avatar With Icon (1953:32140) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Avatar With Icon (Small / Default / Large, Node 1953:32140)
        </span>
        <div className="flex items-center gap-md">
          <Avatar size="sm" fallback="CN" badgeIcon={<PlusIcon strokeWidth={3} />} />
          <Avatar size="default" fallback="CN" badgeIcon={<PlusIcon strokeWidth={3} />} />
          <Avatar size="lg" fallback="CN" badgeIcon={<PlusIcon strokeWidth={3} />} />
        </div>
      </div>

      {/* 4. Avatar Image (1953:32193) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Avatar Image (Small / Default / Large, Node 1953:32193)
        </span>
        <div className="flex items-center gap-md">
          <Avatar size="sm" src={SAMPLE_AVATAR_SVG} alt="Small avatar" />
          <Avatar size="default" src={SAMPLE_AVATAR_SVG} alt="Default avatar" />
          <Avatar size="lg" src={SAMPLE_AVATAR_SVG} alt="Large avatar" />
        </div>
      </div>

      {/* 5. Person Color Fallback Palette (8색 × Light / Dark) */}
      <div className="flex flex-col gap-sm border-t border-border pt-md">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Person Colors — 8색 × Light / Dark (이니셜 폴백 · personColor(index))
        </span>
        <div className="flex flex-col gap-md">
          {(["light", "dark"] as const).map((theme) => (
            <div
              key={theme}
              className={
                theme === "dark"
                  ? "dark flex flex-col gap-sm rounded-radius-xl border border-border bg-background p-md text-foreground"
                  : "flex flex-col gap-sm rounded-radius-xl border border-border bg-background p-md text-foreground"
              }
            >
              <span className="text-xs font-medium text-muted-foreground">
                {theme === "dark"
                  ? "Dark Theme (.dark — 라이트와 동일, WCAG AA ≥ 4.5:1)"
                  : "Light Theme (:root — 600/700, WCAG AA ≥ 4.5:1)"}
              </span>
              <div className="flex flex-wrap items-center gap-md">
                {PERSON_INITIALS.map((initial, i) => {
                  const color = personColor(i);
                  return (
                    <div key={color} className="flex flex-col items-center gap-2xs">
                      <Avatar size="default" color={color} fallback={initial} />
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {color}
                      </span>
                    </div>
                  );
                })}
                <div className="flex flex-col items-center gap-2xs">
                  <Avatar
                    size="default"
                    color="person-1"
                    src={SAMPLE_AVATAR_SVG}
                    alt="Image priority"
                    fallback="김"
                  />
                  <span className="font-mono text-[10px] text-muted-foreground">
                    src 우선
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 6–8. Avatar Stack (1953:32217) / With Count (1957:49297) / With Icon (1957:49320) */}
      <div className="flex flex-col gap-sm border-t border-border pt-md">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Avatar Stack (1953:32217) · With Count (1957:49297) · With Icon (1957:49320)
        </span>
        <div className="flex flex-col gap-md">
          {(["sm", "default", "lg"] as const).map((sz) => (
            <div key={sz} className="flex flex-wrap items-center gap-xl">
              <span className="w-16 text-xs text-muted-foreground">{sz}</span>
              <AvatarGroup size={sz}>
                {PEOPLE.slice(0, 3).map((p) => (
                  <Avatar key={p} src={SAMPLE_AVATAR_SVG} alt={p} fallback={p} />
                ))}
              </AvatarGroup>
              <AvatarGroup size={sz} max={2}>
                {PEOPLE.map((p) => (
                  <Avatar key={p} src={SAMPLE_AVATAR_SVG} alt={p} fallback={p} />
                ))}
              </AvatarGroup>
              <AvatarGroup size={sz} onAdd={() => undefined}>
                {PEOPLE.slice(0, 2).map((p) => (
                  <Avatar key={p} src={SAMPLE_AVATAR_SVG} alt={p} fallback={p} />
                ))}
              </AvatarGroup>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
};
