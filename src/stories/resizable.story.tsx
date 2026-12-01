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
    <div className="flex w-full max-w-2xl flex-col gap-3">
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
        className="h-64 rounded-xl border border-border bg-card shadow-xs"
      >
        <ResizablePanel defaultSize={35} minSize={20} maxSize={70}>
          <div className="flex h-full flex-col items-center justify-center gap-1 p-4">
            <span className="text-sm font-semibold text-foreground">패널 A</span>
            <span className="font-mono text-xs text-muted-foreground">
              {Math.round(sizes[0] ?? 35)}%
            </span>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle={withHandle} />
        <ResizablePanel defaultSize={65} minSize={30} maxSize={80}>
          <div className="flex h-full flex-col items-center justify-center gap-1 bg-secondary/30 p-4">
            <span className="text-sm font-semibold text-foreground">패널 B</span>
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
      label: "withHandle",
      default: true,
    },
  ],
  render: (args) => (
    <div className="flex w-full items-center justify-center p-4">
      <ResizableInteractiveDemo
        direction={args.direction as "horizontal" | "vertical"}
        withHandle={Boolean(args.withHandle)}
      />
    </div>
  ),
  gallery: (
    <div className="flex flex-col gap-6 p-4">
      <div className="flex flex-col gap-2">
        <h4 className="text-xs font-semibold text-muted-foreground">
          중첩 레이아웃 (좌측 사이드바 + 우측 상하 분할)
        </h4>
        <ResizablePanelGroup
          direction="horizontal"
          className="h-72 max-w-2xl rounded-xl border border-border bg-card shadow-xs"
        >
          <ResizablePanel defaultSize={28} minSize={20} maxSize={45}>
            <div className="flex h-full flex-col justify-between p-4">
              <div>
                <p className="text-xs font-semibold text-foreground">가맹점 목록</p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  총 128건 필터링됨
                </p>
              </div>
              <span className="text-[11px] text-muted-foreground">Sidebar Pane</span>
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={72}>
            <ResizablePanelGroup direction="vertical">
              <ResizablePanel defaultSize={60} minSize={30}>
                <div className="flex h-full flex-col justify-center bg-secondary/20 p-4">
                  <p className="text-xs font-semibold text-foreground">거래 상세 내역</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    상단 메인 컨텐츠 영역 (기본 60%)
                  </p>
                </div>
              </ResizablePanel>
              <ResizableHandle withHandle />
              <ResizablePanel defaultSize={40} minSize={25}>
                <div className="flex h-full flex-col justify-center p-4">
                  <p className="text-xs font-semibold text-foreground">웹훅 / 로그 콘솔</p>
                  <p className="mt-1 font-mono text-[11px] text-muted-foreground">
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
