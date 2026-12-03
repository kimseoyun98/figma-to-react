import * as React from "react";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
  type CommandGroupLabelSize,
  type CommandItemVisualState,
} from "../components/ui/command";
import { Button } from "../components/ui/button";
import { Kbd } from "../components/ui/kbd";
import {
  CalendarIcon,
  CreditCardIcon,
  DownloadIcon,
  FileIcon,
  FileTextIcon,
  PlusIcon,
  SearchIcon,
  SettingsIcon,
  UserIcon,
} from "../components/ui/icons";
import type { Story } from "../playground/types";

function InteractiveCommandDemo({
  headingSize,
  indented,
  showDescription,
  showShortcut,
}: {
  headingSize: CommandGroupLabelSize;
  indented: boolean;
  showDescription: boolean;
  showShortcut: boolean;
}) {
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
    <div className="flex w-full max-w-xl flex-col gap-md p-md">
      {/* 다이얼로그 실행 트리거 */}
      <div className="flex flex-wrap items-center justify-between gap-sm rounded-radius-xl border border-border bg-card p-sm">
        <div className="flex items-center gap-2xs text-xs text-muted-foreground">
          <span>어디서든</span>
          <Kbd>⌘K</Kbd>
          <span>또는</span>
          <Kbd>Ctrl+K</Kbd>
          <span>로 커맨드 모달을 열 수 있습니다.</span>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setDialogOpen(true)}
          className="gap-xs"
        >
          <SearchIcon size={14} />
          빠른 실행 열기
          <Kbd>⌘K</Kbd>
        </Button>
      </div>

      {/* 인라인 커맨드 팔레트 */}
      <Command className="max-w-md">
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>일치하는 명령어가 없습니다.</CommandEmpty>
          <CommandGroup
            heading="Navigation"
            headingSize={headingSize}
            indented={indented}
          >
            <CommandItem
              value="일별 정산 리포트"
              keywords="settlement calendar daily"
              icon={<CalendarIcon size={16} />}
              description={showDescription ? "최근 30일 정산 요약 보기" : undefined}
              shortcut={showShortcut ? "⌘D" : undefined}
              onSelect={handleSelect}
            >
              일별 정산 리포트
            </CommandItem>
            <CommandItem
              value="결제 내역 조회"
              keywords="payment orders list"
              icon={<FileTextIcon size={16} />}
              description={showDescription ? "승인·취소 거래 내역 필터" : undefined}
              shortcut={showShortcut ? "⌘O" : undefined}
              onSelect={handleSelect}
            >
              결제 내역 조회
            </CommandItem>
            <CommandItem
              value="CSV 원장 다운로드"
              keywords="export csv download"
              icon={<DownloadIcon size={16} />}
              description={showDescription ? "현재 조건으로 CSV 생성" : undefined}
              shortcut={showShortcut ? "⇧⌘E" : undefined}
              onSelect={handleSelect}
            >
              CSV 원장 다운로드
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup
            heading="Actions"
            headingSize={headingSize}
            indented={indented}
          >
            <CommandItem
              value="내 프로필 관리"
              keywords="profile user account"
              icon={<UserIcon size={16} />}
              description={showDescription ? "계정 보안 및 알림 설정" : undefined}
              shortcut={showShortcut ? "⌘P" : undefined}
              onSelect={handleSelect}
            >
              내 프로필 관리
            </CommandItem>
            <CommandItem
              value="결제 수단 및 정산 계좌"
              keywords="billing card account"
              icon={<CreditCardIcon size={16} />}
              description={showDescription ? "정산 계좌·수수료 정책" : undefined}
              shortcut={showShortcut ? "⌘B" : undefined}
              onSelect={handleSelect}
            >
              결제 수단 및 정산 계좌
            </CommandItem>
            <CommandItem
              value="API 키 및 웹훅 설정"
              keywords="settings api webhook"
              icon={<SettingsIcon size={16} />}
              description={showDescription ? "라이브·테스트 키 발급" : undefined}
              shortcut={showShortcut ? "⌘," : undefined}
              onSelect={handleSelect}
            >
              API 키 및 웹훅 설정
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>

      {lastSelected && (
        <div className="rounded-radius-md border border-border bg-muted px-sm py-xs text-xs text-muted-foreground">
          마지막 실행 명령:{" "}
          <strong className="font-medium text-foreground">{lastSelected}</strong>
        </div>
      )}

      {/* 모달형 CommandDialog (Figma Context 1999:15136) */}
      <CommandDialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <CommandInput autoFocus placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>일치하는 항목이 없습니다.</CommandEmpty>
          <CommandGroup heading="Suggestions">
            <CommandItem
              value="Calendar"
              icon={<CalendarIcon size={16} />}
              onSelect={handleSelect}
            >
              Calendar
            </CommandItem>
            <CommandItem
              value="Documents"
              icon={<FileTextIcon size={16} />}
              onSelect={handleSelect}
            >
              Documents
            </CommandItem>
            <CommandItem
              value="Calculator"
              icon={<FileIcon size={16} />}
              disabled
            >
              Calculator
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Settings">
            <CommandItem
              value="Profile"
              icon={<UserIcon size={16} />}
              onSelect={handleSelect}
            >
              Profile
              <CommandShortcut>⌘P</CommandShortcut>
            </CommandItem>
            <CommandItem
              value="Billing"
              icon={<CreditCardIcon size={16} />}
              onSelect={handleSelect}
            >
              Billing
              <CommandShortcut>⌘B</CommandShortcut>
            </CommandItem>
            <CommandItem
              value="Settings"
              icon={<SettingsIcon size={16} />}
              onSelect={handleSelect}
            >
              Settings
              <CommandShortcut>⌘S</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </div>
  );
}

const ITEM_STATES: { state: CommandItemVisualState; label: string }[] = [
  { state: "default", label: "Default" },
  { state: "hover", label: "Hover" },
  { state: "active", label: "Active" },
  { state: "disabled", label: "Disabled" },
];

export const commandStory: Story = {
  name: "Command",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1999-14964",
  controls: [
    {
      type: "select",
      name: "headingSize",
      label: "Group Label Size",
      options: ["small", "regular"],
      default: "small",
    },
    {
      type: "boolean",
      name: "indented",
      label: "Group Label Indented",
      default: false,
    },
    {
      type: "boolean",
      name: "showDescription",
      label: "Show Line 2",
      default: false,
    },
    {
      type: "boolean",
      name: "showShortcut",
      label: "Show Right Decoration",
      default: true,
    },
  ],
  code: (args) => {
    const headingSizeProp =
      args.headingSize === "regular" ? ' headingSize="regular"' : "";
    const indentedProp = args.indented ? " indented" : "";
    const descProp = args.showDescription
      ? '\n        description="최근 30일 정산 요약 보기"'
      : "";
    const shortcutProp = args.showShortcut ? '\n        shortcut="⌘D"' : "";
    return `import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
} from "pv-ui-kit";
import { CalendarIcon } from "pv-ui-kit";

<Command>
  <CommandInput placeholder="Type a command or search..." />
  <CommandList>
    <CommandEmpty>일치하는 명령어가 없습니다.</CommandEmpty>
    <CommandGroup heading="Navigation"${headingSizeProp}${indentedProp}>
      <CommandItem
        value="일별 정산 리포트"
        icon={<CalendarIcon size={16} />}${descProp}${shortcutProp}
      >
        일별 정산 리포트
      </CommandItem>
    </CommandGroup>
    <CommandSeparator />
  </CommandList>
</Command>`;
  },
  render: (args) => (
    <InteractiveCommandDemo
      headingSize={
        args.headingSize === "regular" ? "regular" : "small"
      }
      indented={Boolean(args.indented)}
      showDescription={Boolean(args.showDescription)}
      showShortcut={Boolean(args.showShortcut)}
    />
  ),
  gallery: (
    <div className="flex w-full max-w-4xl flex-col gap-xl p-sm">
      {/* 1. Command Group Label (1999:15041) — Type × Indented 2×2 */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          1. Command Group Label (1999:15041 — Type × Indented)
        </h4>
        <div className="grid grid-cols-1 gap-sm sm:grid-cols-2">
          <div className="rounded-radius-lg border border-border bg-card p-xs">
            <div className="mb-2xs text-xs text-muted-foreground">
              Small / Indented: False (32px, 12/16 w500)
            </div>
            <CommandGroupLabel size="small" indented={false}>
              Group label
            </CommandGroupLabel>
          </div>
          <div className="rounded-radius-lg border border-border bg-card p-xs">
            <div className="mb-2xs text-xs text-muted-foreground">
              Small / Indented: True (pl-3xl 40px)
            </div>
            <CommandGroupLabel size="small" indented>
              Group label
            </CommandGroupLabel>
          </div>
          <div className="rounded-radius-lg border border-border bg-card p-xs">
            <div className="mb-2xs text-xs text-muted-foreground">
              Regular / Indented: False (36px, 14/20 w500)
            </div>
            <CommandGroupLabel size="regular" indented={false}>
              Group label
            </CommandGroupLabel>
          </div>
          <div className="rounded-radius-lg border border-border bg-card p-xs">
            <div className="mb-2xs text-xs text-muted-foreground">
              Regular / Indented: True (pl-3xl 40px)
            </div>
            <CommandGroupLabel size="regular" indented>
              Group label
            </CommandGroupLabel>
          </div>
        </div>
      </section>

      {/* 2. Command Item (1999:15083) — 4 States × 4 Configurations */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          2. Command Item (1999:15083 — Default / Hover / Active / Disabled)
        </h4>
        <div className="grid grid-cols-1 gap-md lg:grid-cols-2">
          <div className="flex flex-col gap-2xs rounded-radius-xl border border-border bg-card p-sm">
            <span className="mb-2xs text-xs font-medium text-muted-foreground">
              Default (Icon + Line 1 + Right decoration)
            </span>
            {ITEM_STATES.map(({ state, label }) => (
              <CommandItem
                key={`base-${state}`}
                value={`base-${state}`}
                state={state}
                icon={<PlusIcon size={16} />}
                shortcut="[Text]"
              >
                {label} — Line 1
              </CommandItem>
            ))}
          </div>

          <div className="flex flex-col gap-2xs rounded-radius-xl border border-border bg-card p-sm">
            <span className="mb-2xs text-xs font-medium text-muted-foreground">
              Show line 2: On (Line 1 + Line 2 + Right decoration)
            </span>
            {ITEM_STATES.map(({ state, label }) => (
              <CommandItem
                key={`line2-${state}`}
                value={`line2-${state}`}
                state={state}
                icon={<PlusIcon size={16} />}
                description="Line 2"
                shortcut="[Text]"
              >
                {label} — Line 1
              </CommandItem>
            ))}
          </div>

          <div className="flex flex-col gap-2xs rounded-radius-xl border border-border bg-card p-sm">
            <span className="mb-2xs text-xs font-medium text-muted-foreground">
              Show icon: Off
            </span>
            {ITEM_STATES.map(({ state, label }) => (
              <CommandItem
                key={`noicon-${state}`}
                value={`noicon-${state}`}
                state={state}
                shortcut="[Text]"
              >
                {label} — Line 1
              </CommandItem>
            ))}
          </div>

          <div className="flex flex-col gap-2xs rounded-radius-xl border border-border bg-card p-sm">
            <span className="mb-2xs text-xs font-medium text-muted-foreground">
              Show right decoration: Off
            </span>
            {ITEM_STATES.map(({ state, label }) => (
              <CommandItem
                key={`noright-${state}`}
                value={`noright-${state}`}
                state={state}
                icon={<PlusIcon size={16} />}
              >
                {label} — Line 1
              </CommandItem>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Figma Examples (1999:15089) */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          3. Figma Examples (With Icons &amp; Shortcuts / Minimal)
        </h4>
        <div className="grid grid-cols-1 items-start gap-md md:grid-cols-2">
          <Command>
            <CommandInput placeholder="Type a command or search..." />
            <CommandList>
              <CommandGroup heading="Group title">
                <CommandItem value="ex1-calendar" icon={<CalendarIcon size={16} />}>
                  Calendar
                </CommandItem>
                <CommandItem value="ex1-docs" icon={<FileTextIcon size={16} />}>
                  Documents
                </CommandItem>
                <CommandItem
                  value="ex1-calc"
                  icon={<FileIcon size={16} />}
                  disabled
                >
                  Calculator
                </CommandItem>
              </CommandGroup>
              <CommandSeparator />
              <CommandGroup heading="Group title">
                <CommandItem
                  value="ex1-profile"
                  icon={<UserIcon size={16} />}
                  shortcut="[Text]"
                >
                  Profile
                </CommandItem>
                <CommandItem
                  value="ex1-billing"
                  icon={<CreditCardIcon size={16} />}
                  shortcut="[Text]"
                >
                  Billing
                </CommandItem>
                <CommandItem
                  value="ex1-settings"
                  icon={<SettingsIcon size={16} />}
                  shortcut="[Text]"
                >
                  Settings
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>

          <Command>
            <CommandInput placeholder="Type a command or search..." />
            <CommandList>
              <CommandGroup heading="Group title">
                <CommandItem value="ex2-calendar">Calendar</CommandItem>
                <CommandItem value="ex2-docs">Documents</CommandItem>
                <CommandItem value="ex2-calc">Calculator</CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </div>
      </section>
    </div>
  ),
};
