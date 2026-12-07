import { useState } from "react";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "../components/ui/resizable";
import type { Story } from "../playground/types";

function ResizableInteractiveDemo({
  direction,
  withHandle,
}: {
  direction: "horizontal" | "vertical";
  withHandle: boolean;
}) {
  const [sizes, setSizes] = useState<number[]>([35, 65]);

  return (
    <div className="flex w-full max-w-2xl flex-col gap-sm">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>핸들을 드래그하거나 포커스 후 화살표 키로 비율을 조절하세요.</span>
        <span className="font-mono text-foreground">
          {sizes.map((s) => `${Math.round(s)}%`).join(" / ")}
        </span>
      </div>
      <ResizablePanelGroup
        key={direction}
        direction={direction}
        onLayout={setSizes}
        className="h-64 rounded-radius border border-border bg-background"
      >
        <ResizablePanel defaultSize={35} minSize={20} maxSize={70}>
          <div className="flex h-full flex-col items-center justify-center gap-2xs p-md">
            <span className="text-sm font-medium text-foreground">
              {direction === "horizontal" ? "Sidebar" : "Header"}
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              {Math.round(sizes[0] ?? 35)}%
            </span>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle={withHandle} />
        <ResizablePanel defaultSize={65} minSize={30} maxSize={80}>
          <div className="flex h-full flex-col items-center justify-center gap-2xs p-md">
            <span className="text-sm font-medium text-foreground">Content</span>
            <span className="font-mono text-xs text-muted-foreground">
              {Math.round(sizes[1] ?? 65)}%
            </span>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}

export const resizableStory: Story = {
  name: "Resizable",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-9026",
  controls: [
    {
      type: "select",
      name: "direction",
      label: "direction",
      options: ["horizontal", "vertical"],
      default: "horizontal",
    },
    {
      type: "boolean",
      name: "withHandle",
      label: "withHandle (4×24 Pill)",
      default: true,
    },
  ],
  code: (args) => {
    const handleProp = args.withHandle ? " withHandle" : "";
    return `import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "pv-ui-kit";

export function ResizableDemo() {
  return (
    <ResizablePanelGroup
      direction="${String(args.direction)}"
      className="h-64 rounded-radius border border-border"
    >
      <ResizablePanel defaultSize={35} minSize={20}>
        <div className="flex h-full items-center justify-center">Sidebar</div>
      </ResizablePanel>
      <ResizableHandle${handleProp} />
      <ResizablePanel defaultSize={65} minSize={30}>
        <div className="flex h-full items-center justify-center">Content</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`;
  },
  render: (args) => (
    <div className="flex w-full items-center justify-center p-md">
      <ResizableInteractiveDemo
        direction={args.direction as "horizontal" | "vertical"}
        withHandle={Boolean(args.withHandle)}
      />
    </div>
  ),
  gallery: (
    <div className="flex flex-col gap-xl">
      {/* 1. Figma Horizontal / Vertical Handle 비교 (1953:15016) */}
      <div className="grid max-w-3xl grid-cols-1 gap-lg md:grid-cols-2">
        <div className="flex flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            Horizontal (Sidebar / Content)
          </span>
          <ResizablePanelGroup
            direction="horizontal"
            className="h-[180px] rounded-radius border border-border bg-background"
          >
            <ResizablePanel defaultSize={35} minSize={20}>
              <div className="flex h-full items-center justify-center text-sm font-medium text-foreground">
                Sidebar
              </div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={65} minSize={30}>
              <div className="flex h-full items-center justify-center text-sm font-medium text-foreground">
                Content
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>

        <div className="flex flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            Vertical (Header / Content)
          </span>
          <ResizablePanelGroup
            direction="vertical"
            className="h-[180px] rounded-radius border border-border bg-background"
          >
            <ResizablePanel defaultSize={35} minSize={20}>
              <div className="flex h-full items-center justify-center text-sm font-medium text-foreground">
                Header
              </div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={65} minSize={30}>
              <div className="flex h-full items-center justify-center text-sm font-medium text-foreground">
                Content
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </div>

      {/* 2. 중첩 레이아웃 */}
      <div className="flex flex-col gap-xs">
        <span className="text-xs font-semibold text-muted-foreground">
          Nested Layout (Sidebar + Two / Three)
        </span>
        <ResizablePanelGroup
          direction="horizontal"
          className="h-64 max-w-3xl rounded-radius border border-border bg-background"
        >
          <ResizablePanel defaultSize={30} minSize={20} maxSize={45}>
            <div className="flex h-full flex-col justify-between p-md">
              <div>
                <p className="text-sm font-medium text-foreground">가맹점 목록</p>
                <p className="mt-2xs text-xs text-muted-foreground">총 128건 필터링됨</p>
              </div>
              <span className="text-xs text-muted-foreground">One</span>
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={70}>
            <ResizablePanelGroup direction="vertical">
              <ResizablePanel defaultSize={55} minSize={25}>
                <div className="flex h-full flex-col justify-center bg-muted/40 p-md">
                  <p className="text-sm font-medium text-foreground">거래 상세 내역</p>
                  <p className="mt-2xs text-xs text-muted-foreground">상단 메인 컨텐츠 영역</p>
                </div>
              </ResizablePanel>
              <ResizableHandle withHandle />
              <ResizablePanel defaultSize={45} minSize={25}>
                <div className="flex h-full flex-col justify-center p-md">
                  <p className="text-sm font-medium text-foreground">웹훅 / 로그 콘솔</p>
                  <p className="mt-2xs font-mono text-xs text-muted-foreground">
                    [200 OK] POST /v1/settlements/dispatch
                  </p>
                </div>
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  ),
};
