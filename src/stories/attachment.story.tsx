import {
  AttachmentCard,
  AttachmentMedia,
  type AttachmentMediaType,
  type AttachmentOrientation,
  type AttachmentSize,
  type AttachmentState,
} from "../components/ui/attachment";
import type { Story } from "../playground/types";

const SIZES: AttachmentSize[] = ["default", "small", "xsmall"];
const STATES: AttachmentState[] = ["default", "idle", "error", "send"];
const MEDIA_TYPES: AttachmentMediaType[] = ["image", "icon", "destructive"];

const SAMPLE_THUMB =
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=240&auto=format&fit=crop&q=80";

export const attachmentStory: Story = {
  name: "Attachment",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=2229-15036",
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
      name: "size",
      label: "Size",
      options: SIZES,
      default: "default",
    },
    {
      type: "select",
      name: "state",
      label: "State",
      options: STATES,
      default: "default",
    },
    {
      type: "select",
      name: "mediaType",
      label: "Media Type",
      options: MEDIA_TYPES,
      default: "icon",
    },
    {
      type: "text",
      name: "title",
      label: "Title",
      default: "Attachment title",
    },
    {
      type: "text",
      name: "description",
      label: "Description",
      default: "Description · 5.4 MB",
    },
    { type: "boolean", name: "showMedia", label: "Show media", default: true },
    { type: "boolean", name: "showDescription", label: "Show description", default: true },
    { type: "boolean", name: "showActions", label: "Show actions", default: true },
  ],
  render: (args) => {
    const state = args.state as AttachmentState;
    const mediaType = args.mediaType as AttachmentMediaType;
    return (
      <AttachmentCard
        orientation={args.orientation as AttachmentOrientation}
        size={args.size as AttachmentSize}
        state={state}
        mediaType={state === "error" && mediaType === "icon" ? "destructive" : mediaType}
        title={String(args.title)}
        description={String(args.description)}
        showMedia={Boolean(args.showMedia)}
        showDescription={Boolean(args.showDescription)}
        showActions={Boolean(args.showActions)}
        src={mediaType === "image" ? SAMPLE_THUMB : undefined}
        onRetry={() => {}}
        onDownload={() => {}}
        onRemove={() => {}}
      />
    );
  },
  code: (args) => {
    const props = [
      args.orientation !== "horizontal" ? `orientation="${String(args.orientation)}"` : "",
      args.size !== "default" ? `size="${String(args.size)}"` : "",
      args.state !== "default" ? `state="${String(args.state)}"` : "",
      args.mediaType !== "icon" ? `mediaType="${String(args.mediaType)}"` : "",
      `title="${String(args.title)}"`,
      `description="${String(args.description)}"`,
      !args.showMedia ? "showMedia={false}" : "",
      !args.showDescription ? "showDescription={false}" : "",
      !args.showActions ? "showActions={false}" : "",
      args.state === "send" ? "onDownload={() => {}}" : "onRetry={() => {}}\n      onRemove={() => {}}",
    ].filter(Boolean);

    return `import { AttachmentCard } from "pv-ui-kit";

export function AttachmentDemo() {
  return (
    <AttachmentCard
      ${props.join("\n      ")}
    />
  );
}`;
  },
  gallery: (
    <div className="flex flex-col gap-2xl">
      {/* 1. Attachment Card Horizontal — Size (3) × State (4) (Node 2229:15062) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Attachment Card Horizontal — Size (3) × State (Default / Idle / Error / Send, Node 2229:15062)
        </span>
        <div className="flex flex-col gap-md">
          {SIZES.map((sz) => (
            <div key={sz} className="flex flex-col gap-xs">
              <span className="font-mono text-xs text-muted-foreground">size: {sz}</span>
              <div className="grid grid-cols-1 gap-sm sm:grid-cols-2 xl:grid-cols-4">
                {STATES.map((st) => (
                  <AttachmentCard
                    key={`${sz}-${st}`}
                    orientation="horizontal"
                    size={sz}
                    state={st}
                    onRetry={() => {}}
                    onDownload={() => {}}
                    onRemove={() => {}}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Attachment Media Horizontal (Node 2229:15194) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Attachment Media Horizontal — Type (Image / Icon / Icon Destructive) × Size (Node 2229:15194)
        </span>
        <div className="flex flex-wrap items-center gap-lg">
          {MEDIA_TYPES.map((type) => (
            <div key={`mh-${type}`} className="flex items-center gap-xs">
              <span className="w-20 font-mono text-xs text-muted-foreground">{type}</span>
              {SIZES.map((sz) => (
                <AttachmentMedia key={`mh-${type}-${sz}`} variant="horizontal" type={type} size={sz} />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Attachment Card Vertical — 4 States (Node 2229:15226) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Attachment Card Vertical — Default / Idle / Error / Send (Node 2229:15226)
        </span>
        <div className="flex flex-wrap items-start gap-md">
          {STATES.map((st) => (
            <div key={`v-${st}`} className="flex flex-col items-start gap-2xs">
              <span className="font-mono text-xs capitalize text-muted-foreground">{st}</span>
              <AttachmentCard orientation="vertical" state={st} showActions={false} />
            </div>
          ))}
        </div>
      </div>

      {/* 4. Attachment Media Vertical (Node 2229:15257) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Attachment Media Vertical — Image / Icon / Icon Destructive (Node 2229:15257)
        </span>
        <div className="flex flex-wrap items-start gap-md">
          {MEDIA_TYPES.map((type) => (
            <div key={`mv-${type}`} className="flex flex-col items-start gap-2xs">
              <span className="font-mono text-xs text-muted-foreground">{type}</span>
              <AttachmentMedia variant="vertical" type={type} />
            </div>
          ))}
        </div>
      </div>

      {/* 5. Figma Examples */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Figma Examples
        </span>
        <div className="flex flex-wrap items-start gap-md">
          <AttachmentCard
            orientation="horizontal"
            size="default"
            onRetry={() => {}}
            onRemove={() => {}}
          />
          <AttachmentCard orientation="vertical" state="send" showActions={false} />
          <AttachmentCard orientation="vertical" state="default" showActions={false} />
          <AttachmentCard
            orientation="horizontal"
            size="default"
            src={SAMPLE_THUMB}
            onRetry={() => {}}
            onRemove={() => {}}
          />
          <AttachmentCard
            orientation="horizontal"
            size="default"
            src={SAMPLE_THUMB}
            onRemove={() => {}}
          />
        </div>
      </div>
    </div>
  ),
};

