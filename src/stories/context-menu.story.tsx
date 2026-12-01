import * as React from "react";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "../components/ui/context-menu";
import { DownloadIcon, TrashIcon } from "../components/ui/icons";
import type { Story } from "../playground/types";

function InteractiveContextMenuDemo() {
  const [showBookmarks, setShowBookmarks] = React.useState(true);
  const [showFullUrls, setShowFullUrls] = React.useState(false);
  const [person, setPerson] = React.useState("seoyun");
  const [lastAction, setLastAction] = React.useState<string>("없음");

  return (
    <div className="flex w-full max-w-xl flex-col gap-4 p-4">
      <ContextMenu>
        <ContextMenuTrigger className="flex h-44 w-full select-none flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-border bg-card text-center transition-colors hover:bg-secondary/40">
          <span className="text-sm font-medium text-foreground">
            이 영역에서 마우스 오른쪽 버튼을 클릭하세요
          </span>
          <span className="text-xs text-muted-foreground">
            포인터 위치에 P.V UI Kit 컨텍스트 메뉴가 열립니다
          </span>
        </ContextMenuTrigger>

        <ContextMenuContent className="w-60">
          <ContextMenuItem inset onClick={() => setLastAction("뒤로 가기")}>
            뒤로 가기
            <ContextMenuShortcut>⌘[</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem inset disabled>
            앞으로 가기
            <ContextMenuShortcut>⌘]</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem inset onClick={() => setLastAction("새로고침")}>
            새로고침
            <ContextMenuShortcut>⌘R</ContextMenuShortcut>
          </ContextMenuItem>

          <ContextMenuSub>
            <ContextMenuSubTrigger inset>더보기 도구</ContextMenuSubTrigger>
            <ContextMenuSubContent className="w-48">
              <ContextMenuItem
                icon={<DownloadIcon className="size-3.5" />}
                onClick={() => setLastAction("다른 이름으로 저장")}
              >
                다른 이름으로 저장...
                <ContextMenuShortcut>⇧⌘S</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem onClick={() => setLastAction("바로가기 생성")}>
                바로가기 생성
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem onClick={() => setLastAction("개발자 도구")}>
                개발자 도구
              </ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>

          <ContextMenuSeparator />

          <ContextMenuCheckboxItem
            checked={showBookmarks}
            onCheckedChange={(checked) => {
              setShowBookmarks(checked);
              setLastAction(`북마크 바: ${checked ? "표시" : "숨김"}`);
            }}
          >
            북마크 바 표시
            <ContextMenuShortcut>⌘⇧B</ContextMenuShortcut>
          </ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem
            checked={showFullUrls}
            onCheckedChange={(checked) => {
              setShowFullUrls(checked);
              setLastAction(`전체 URL 표시: ${checked ? "켜짐" : "꺼짐"}`);
            }}
          >
            전체 URL 항상 표시
          </ContextMenuCheckboxItem>

          <ContextMenuSeparator />

          <ContextMenuLabel inset>담당자 지정</ContextMenuLabel>
          <ContextMenuRadioGroup
            value={person}
            onValueChange={(val) => {
              setPerson(val);
              setLastAction(`담당자 변경: ${val}`);
            }}
          >
            <ContextMenuRadioItem value="seoyun">김서윤</ContextMenuRadioItem>
            <ContextMenuRadioItem value="minsu">이민수</ContextMenuRadioItem>
          </ContextMenuRadioGroup>

          <ContextMenuSeparator />

          <ContextMenuItem
            destructive
            icon={<TrashIcon className="size-3.5" />}
            onClick={() => setLastAction("항목 삭제")}
          >
            항목 삭제
            <ContextMenuShortcut>⌫</ContextMenuShortcut>
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>

      <div className="flex flex-wrap gap-4 rounded-lg border border-border bg-secondary/40 px-3 py-2 text-xs text-muted-foreground">
        <span>
          최근 액션: <strong className="text-foreground">{lastAction}</strong>
        </span>
        <span>
          북마크 바: <strong className="text-foreground">{showBookmarks ? "ON" : "OFF"}</strong>
        </span>
        <span>
          담당자: <strong className="text-foreground">{person}</strong>
        </span>
      </div>
    </div>
  );
}

export const contextMenuStory: Story = {
  name: "Context Menu",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-9012",
  controls: [],
  render: () => <InteractiveContextMenuDemo />,
};
