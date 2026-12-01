import * as React from "react";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "../components/ui/command";
import { Button } from "../components/ui/button";
import {
  CalendarIcon,
  FileTextIcon,
  SearchIcon,
  SettingsIcon,
  UserIcon,
  DownloadIcon,
} from "../components/ui/icons";
import type { Story } from "../playground/types";

function InteractiveCommandDemo() {
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [lastSelected, setLastSelected] = React.useState<string | null>(null);

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setDialogOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const handleSelect = (val: string) => {
    setLastSelected(val);
    setDialogOpen(false);
  };

  return (
    <div className="flex w-full max-w-xl flex-col gap-6 p-4">
      {/* 1. 다이얼로그 실행 트리거 */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-3">
        <div className="text-xs text-muted-foreground">
          어디서든 <kbd className="rounded bg-secondary px-1.5 py-0.5 font-mono text-[11px] text-foreground">⌘K</kbd> 또는{" "}
          <kbd className="rounded bg-secondary px-1.5 py-0.5 font-mono text-[11px] text-foreground">Ctrl+K</kbd> 를 눌러 모달형 커맨드 팔레트를 열 수 있습니다.
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setDialogOpen(true)}
          className="h-8 gap-2 text-xs"
        >
          <SearchIcon className="size-3.5" />
          빠른 실행 열기
          <kbd className="rounded bg-secondary px-1 text-[10px] font-mono text-muted-foreground">⌘K</kbd>
        </Button>
      </div>

      {/* 2. 인라인 커맨드 팔레트 */}
      <Command className="max-w-md">
        <CommandInput placeholder="메뉴, 정산, 설정 명령어 검색..." />
        <CommandList>
          <CommandEmpty>일치하는 명령어가 없습니다.</CommandEmpty>
          <CommandGroup heading="빠른 이동">
            <CommandItem
              value="일별 정산 리포트"
              keywords="settlement calendar daily"
              icon={<CalendarIcon className="size-4" />}
              onSelect={handleSelect}
            >
              일별 정산 리포트
              <CommandShortcut>⌘D</CommandShortcut>
            </CommandItem>
            <CommandItem
              value="결제 내역 조회"
              keywords="payment orders list"
              icon={<FileTextIcon className="size-4" />}
              onSelect={handleSelect}
            >
              결제 내역 조회
              <CommandShortcut>⌘O</CommandShortcut>
            </CommandItem>
            <CommandItem
              value="CSV 원장 다운로드"
              keywords="export csv download"
              icon={<DownloadIcon className="size-4" />}
              onSelect={handleSelect}
            >
              CSV 원장 다운로드
              <CommandShortcut>⇧⌘E</CommandShortcut>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="계정 및 설정">
            <CommandItem
              value="내 프로필 관리"
              keywords="profile user account"
              icon={<UserIcon className="size-4" />}
              onSelect={handleSelect}
            >
              내 프로필 관리
              <CommandShortcut>⌘P</CommandShortcut>
            </CommandItem>
            <CommandItem
              value="API 키 및 웹훅 설정"
              keywords="settings api webhook"
              icon={<SettingsIcon className="size-4" />}
              onSelect={handleSelect}
            >
              API 키 및 웹훅 설정
              <CommandShortcut>⌘,</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>

      {lastSelected && (
        <div className="rounded-lg border border-border bg-secondary/50 px-3 py-2 text-xs text-muted-foreground">
          마지막 실행 명령: <strong className="text-foreground">{lastSelected}</strong>
        </div>
      )}

      {/* 3. 모달형 CommandDialog */}
      <CommandDialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <CommandInput autoFocus placeholder="실행할 명령을 입력하세요..." />
        <CommandList>
          <CommandEmpty>일치하는 항목이 없습니다.</CommandEmpty>
          <CommandGroup heading="추천 명령">
            <CommandItem
              value="대시보드로 이동"
              icon={<CalendarIcon className="size-4" />}
              onSelect={handleSelect}
            >
              대시보드로 이동
            </CommandItem>
            <CommandItem
              value="신규 가맹점 등록"
              icon={<UserIcon className="size-4" />}
              onSelect={handleSelect}
            >
              신규 가맹점 등록
            </CommandItem>
            <CommandItem
              value="시스템 환경설정"
              icon={<SettingsIcon className="size-4" />}
              onSelect={handleSelect}
            >
              시스템 환경설정
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </div>
  );
}

export const commandStory: Story = {
  name: "Command",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1999-14964",
  controls: [],
  render: () => <InteractiveCommandDemo />,
};
