import * as React from "react";
import { BarChart3, Component, Layers } from "lucide-react";
import { Button, IconButton, buttonVariants } from "./components/ui/button";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./components/ui/command";
import { Kbd } from "./components/ui/kbd";
import { Separator } from "./components/ui/separator";
import { cn } from "./lib/utils";
import { Playground } from "./playground/Playground";
import type { Story } from "./playground/types";
import { foundationColorsStory } from "./stories/foundation-colors.story";
import { foundationShadowsStory } from "./stories/foundation-shadows.story";
import { foundationSpacingStory } from "./stories/foundation-spacing.story";
import { accordionStory } from "./stories/accordion.story";
import { alertStory } from "./stories/alert.story";
import { alertDialogStory } from "./stories/alert-dialog.story";
import { aspectRatioStory } from "./stories/aspect-ratio.story";
import { attachmentStory } from "./stories/attachment.story";
import { avatarStory } from "./stories/avatar.story";
import { badgeStory } from "./stories/badge.story";
import { breadcrumbStory } from "./stories/breadcrumb.story";
import { buttonStory } from "./stories/button.story";
import { buttonGroupStory } from "./stories/button-group.story";
import { calendarStory } from "./stories/calendar.story";
import { cardStory } from "./stories/card.story";
import { carouselStory } from "./stories/carousel.story";
import { chartStory } from "./stories/chart.story";
import { checkboxStory } from "./stories/checkbox.story";
import { codeBlockStory } from "./stories/code-block.story";
import { collapsibleStory } from "./stories/collapsible.story";
import { comboboxStory } from "./stories/combobox.story";
import { commandStory } from "./stories/command.story";
import { contextMenuStory } from "./stories/context-menu.story";
import { datePickerStory } from "./stories/date-picker.story";
import { dialogStory } from "./stories/dialog.story";
import { drawerStory } from "./stories/drawer.story";
import { emptyStory } from "./stories/empty.story";
import { fieldStory } from "./stories/field.story";
import { fileInputStory } from "./stories/file-input.story";
import { hoverCardStory } from "./stories/hover-card.story";
import { inputStory } from "./stories/input.story";
import { inputOtpStory } from "./stories/input-otp.story";
import { itemStory } from "./stories/item.story";
import { kbdStory } from "./stories/kbd.story";
import { labelStory } from "./stories/label.story";
import { markerStory } from "./stories/marker.story";
import { menuStory } from "./stories/menu.story";
import { menubarStory } from "./stories/menubar.story";
import { nativeSelectStory } from "./stories/native-select.story";
import { navigationMenuStory } from "./stories/navigation-menu.story";
import { paginationStory } from "./stories/pagination.story";
import { popoverStory } from "./stories/popover.story";
import { progressStory } from "./stories/progress.story";
import { radioGroupStory } from "./stories/radio-group.story";
import { resizableStory } from "./stories/resizable.story";
import { scrollAreaStory } from "./stories/scroll-area.story";
import { selectStory } from "./stories/select.story";
import { separatorStory } from "./stories/separator.story";
import { sheetStory } from "./stories/sheet.story";
import { sidebarStory } from "./stories/sidebar.story";
import { skeletonStory } from "./stories/skeleton.story";
import { sliderStory } from "./stories/slider.story";
import { spinnerStory } from "./stories/spinner.story";
import { switchStory } from "./stories/switch.story";
import { tableStory } from "./stories/table.story";
import { tabsStory } from "./stories/tabs.story";
import { textareaStory } from "./stories/textarea.story";
import { toastStory } from "./stories/toast.story";
import { toggleStory } from "./stories/toggle.story";
import { tooltipStory } from "./stories/tooltip.story";
import { typographyStory } from "./stories/typography.story";

const GITHUB_REPO_URL = "https://github.com/kimseoyun98/figma-to-react";
const KIT_VERSION = "v0.5.0";

// P.V UI Kit 파운데이션 (Figma Foundation 계층: Colors · Typography · Spacing & Radius · Shadows)
const FOUNDATION_STORIES: Story[] = [
  foundationColorsStory,
  typographyStory,
  foundationSpacingStory,
  foundationShadowsStory,
];

// P.V UI Kit 공식 UI 컴포넌트 목록
const COMPONENT_STORIES: Story[] = [
  accordionStory,
  alertStory,
  alertDialogStory,
  aspectRatioStory,
  attachmentStory,
  avatarStory,          // Avatar & Avatar Group 통합
  badgeStory,
  breadcrumbStory,
  buttonStory,
  buttonGroupStory,
  calendarStory,
  cardStory,
  carouselStory,
  chartStory,
  checkboxStory,        // Checkbox & Checkbox Group 통합
  codeBlockStory,
  collapsibleStory,
  comboboxStory,
  commandStory,
  contextMenuStory,
  datePickerStory,
  dialogStory,
  drawerStory,
  emptyStory,
  fieldStory,
  fileInputStory,
  hoverCardStory,
  inputStory,           // Input & Input Group 통합
  inputOtpStory,
  itemStory,
  kbdStory,
  labelStory,
  markerStory,
  menuStory,            // Dropdown Menu
  menubarStory,
  nativeSelectStory,
  navigationMenuStory,
  paginationStory,
  popoverStory,
  progressStory,
  radioGroupStory,      // Radio & Radio Group 통합
  resizableStory,
  scrollAreaStory,
  selectStory,
  separatorStory,
  sheetStory,
  sidebarStory,
  skeletonStory,
  sliderStory,
  spinnerStory,
  switchStory,
  tableStory,           // Table & Data Table 통합
  tabsStory,
  textareaStory,
  toastStory,
  toggleStory,          // Toggle & Toggle Group 통합
  tooltipStory,
];

const STORIES: Story[] = [...FOUNDATION_STORIES, ...COMPONENT_STORIES];

const foundationIndices = FOUNDATION_STORIES.map((_, i) => i);
const componentIndices = COMPONENT_STORIES.map((_, i) => FOUNDATION_STORIES.length + i).sort(
  (a, b) => STORIES[a].name.localeCompare(STORIES[b].name)
);
const chartIndex = STORIES.findIndex((s) => s === chartStory);
const firstComponentIndex =
  componentIndices.find((i) => i !== chartIndex) ?? FOUNDATION_STORIES.length;

type TopSection = "components" | "foundation" | "charts";

function getTopSection(idx: number): TopSection {
  if (idx === chartIndex) return "charts";
  if (idx < FOUNDATION_STORIES.length) return "foundation";
  return "components";
}

/** 스토리 이름을 URL 딥링크용 슬러그로 변환 (예: "Avatar & Avatar Group" → "avatar-avatar-group") */
function toStorySlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function findStoryIndexFromUrl(): number {
  if (typeof window === "undefined") return 0;
  const param = new URLSearchParams(window.location.search).get("story");
  if (!param) return 0;
  const normalized = toStorySlug(param);
  const idx = STORIES.findIndex(
    (s) => toStorySlug(s.name) === normalized || s.name.toLowerCase() === param.toLowerCase()
  );
  return idx >= 0 ? idx : 0;
}

function readDarkFromUrl(): boolean {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).get("theme") === "dark";
}

function GitHubMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={cn("size-4 shrink-0", className)}
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

/** 다크/라이트 모드 전환 하프-서클 아이콘 (shadcn/ui ModeSwitcher 규격) */
function ThemeModeIcon({ dark }: { dark: boolean }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn(
        "size-4 transition-transform duration-200",
        dark && "rotate-180"
      )}
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
      <path d="M12 3l0 18" />
      <path d="M12 9l4.65 -4.65" />
      <path d="M12 14.3l7.37 -7.37" />
      <path d="M12 19.6l8.85 -8.85" />
    </svg>
  );
}

export default function App() {
  const [active, setActive] = React.useState<number>(findStoryIndexFromUrl);
  const [dark, setDark] = React.useState<boolean>(readDarkFromUrl);
  const [searchOpen, setSearchOpen] = React.useState(false);

  const lastComponentRef = React.useRef<number>(
    getTopSection(active) === "components" ? active : firstComponentIndex
  );
  const lastFoundationRef = React.useRef<number>(
    getTopSection(active) === "foundation" ? active : 0
  );
  const foundationSectionRef = React.useRef<HTMLDivElement>(null);
  const componentsSectionRef = React.useRef<HTMLDivElement>(null);
  const mainRef = React.useRef<HTMLElement>(null);

  const activeSection = getTopSection(active);

  React.useEffect(() => {
    if (activeSection === "components") lastComponentRef.current = active;
    if (activeSection === "foundation") lastFoundationRef.current = active;
  }, [active, activeSection]);

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  // URL 쿼리(?story=...&theme=dark)와 현재 스토리·테마 상태 동기화 (Figma ↔ 스토리북 딥링크)
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    params.set("story", toStorySlug(STORIES[active].name));
    if (dark) params.set("theme", "dark");
    else params.delete("theme");
    const nextUrl = `${window.location.pathname}?${params.toString()}${window.location.hash}`;
    window.history.replaceState(null, "", nextUrl);
  }, [active, dark]);

  React.useEffect(() => {
    const onPopState = () => {
      setActive(findStoryIndexFromUrl());
      setDark(readDarkFromUrl());
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // 단축키 (`⌘K` / `Ctrl+K` / `/`)로 문서 검색 모달 열기
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((open) => !open);
        return;
      }
      if (
        e.key === "/" &&
        !(e.target instanceof HTMLInputElement) &&
        !(e.target instanceof HTMLTextAreaElement) &&
        !(e.target instanceof HTMLSelectElement) &&
        !(e.target instanceof HTMLElement && e.target.isContentEditable)
      ) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const selectStory = React.useCallback((idx: number) => {
    setActive(idx);
    setSearchOpen(false);
    mainRef.current?.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  const handleTopNav = (section: TopSection) => {
    if (section === "charts") {
      if (chartIndex >= 0) selectStory(chartIndex);
      return;
    }
    if (section === "foundation") {
      selectStory(lastFoundationRef.current);
      requestAnimationFrame(() =>
        foundationSectionRef.current?.scrollIntoView({ block: "start", behavior: "smooth" })
      );
      return;
    }
    selectStory(lastComponentRef.current);
    requestAnimationFrame(() =>
      componentsSectionRef.current?.scrollIntoView({ block: "start", behavior: "smooth" })
    );
  };

  const story = STORIES[active];

  const renderSidebarItem = (idx: number) => {
    const s = STORIES[idx];
    const isActive = active === idx;
    return (
      <button
        key={s.name}
        type="button"
        onClick={() => selectStory(idx)}
        className={cn(
          "w-full rounded-radius-sm px-2.5 py-1.5 text-left text-xs font-medium transition-colors",
          isActive
            ? "bg-primary font-semibold text-primary-foreground"
            : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        )}
      >
        {s.name}
      </button>
    );
  };

  const TOP_NAV_ITEMS: { id: TopSection; label: string }[] = [
    { id: "components", label: "컴포넌트" },
    { id: "foundation", label: "파운데이션" },
    { id: "charts", label: "차트" },
  ];

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-background text-foreground">
      {/* 글로벌 상단 헤더 (shadcn/ui 문서 헤더 구성 + P.V UI Kit 토큰/컴포넌트 조합) */}
      <header className="sticky top-0 z-40 flex h-14 shrink-0 items-center justify-between gap-md border-b border-border bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/80 sm:px-6">
        {/* 좌측: 브랜드 + 주 네비게이션 (컴포넌트 · 파운데이션 · 차트) */}
        <div className="flex min-w-0 items-center gap-md sm:gap-lg">
          <button
            type="button"
            onClick={() => handleTopNav("components")}
            className="flex shrink-0 items-center gap-xs rounded-radius-md px-1 py-1 text-left transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="inline-flex size-6 items-center justify-center rounded-radius-sm bg-primary text-[11px] font-bold tracking-tight text-primary-foreground">
              PV
            </span>
            <span className="hidden text-sm font-semibold tracking-tight text-foreground sm:inline">
              P.V UI Kit
            </span>
          </button>

          <nav aria-label="주 네비게이션" className="flex items-center gap-3xs sm:gap-2xs">
            {TOP_NAV_ITEMS.map((item) => {
              const isCurrent = activeSection === item.id;
              return (
                <Button
                  key={item.id}
                  variant="ghost"
                  size="sm"
                  aria-current={isCurrent ? "page" : undefined}
                  onClick={() => handleTopNav(item.id)}
                  className={cn(
                    "h-8 px-2.5 text-sm transition-colors",
                    isCurrent
                      ? "font-semibold text-foreground"
                      : "font-medium text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.label}
                </Button>
              );
            })}
          </nav>
        </div>

        {/* 우측: 문서 검색 | GitHub | 다크·라이트 모드 전환 */}
        <div className="flex shrink-0 items-center gap-xs">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="문서 검색 열기"
            className="flex h-8 w-40 items-center justify-between gap-sm rounded-radius-lg bg-muted/70 px-sm text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-56 md:w-64"
          >
            <span className="truncate">Search documentation...</span>
            <span className="hidden shrink-0 items-center gap-3xs sm:inline-flex">
              <Kbd variant="outline" className="h-[18px] min-w-[18px] px-1 text-[10px]">
                ⌘
              </Kbd>
              <Kbd variant="outline" className="h-[18px] min-w-[18px] px-1 text-[10px]">
                K
              </Kbd>
            </span>
          </button>

          <Separator orientation="vertical" className="mx-3xs h-4" />

          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub 저장소 열기"
            title="GitHub 저장소 열기"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "h-8 gap-1.5 px-2 text-xs text-muted-foreground hover:text-foreground"
            )}
          >
            <GitHubMark className="text-foreground" />
            <span className="hidden font-mono text-xs tabular-nums sm:inline">
              {KIT_VERSION}
            </span>
          </a>

          <Separator orientation="vertical" className="mx-3xs h-4" />

          <IconButton
            variant="ghost"
            size="sm"
            onClick={() => setDark((d) => !d)}
            aria-label={dark ? "라이트 모드로 전환" : "다크 모드로 전환"}
            title={dark ? "라이트 모드로 전환" : "다크 모드로 전환"}
            icon={<ThemeModeIcon dark={dark} />}
            className="size-8 text-foreground"
          />
        </div>
      </header>

      {/* 본문 영역: 좌측 사이드바(컴포넌트·파운데이션) + 메인 Playground */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {activeSection !== "charts" && (
          <aside className="flex w-60 shrink-0 flex-col border-r border-border bg-sidebar">
            <nav
              aria-label="컴포넌트 목록"
              className="flex-1 overflow-y-auto px-2.5 py-3 [&::-webkit-scrollbar-thumb]:rounded-radius-full [&::-webkit-scrollbar-thumb]:bg-border hover:[&::-webkit-scrollbar-thumb]:bg-ring [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar]:w-1.5"
            >
              <div ref={foundationSectionRef} className="mb-4">
                <div className="flex items-center justify-between px-2.5 pb-1.5 pt-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  <span>Foundation</span>
                  <span className="font-mono">{foundationIndices.length}</span>
                </div>
                <div className="space-y-0.5">{foundationIndices.map(renderSidebarItem)}</div>
              </div>

              <div ref={componentsSectionRef}>
                <div className="flex items-center justify-between px-2.5 pb-1.5 pt-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  <span>Components</span>
                  <span className="font-mono">{componentIndices.length}</span>
                </div>
                <div className="space-y-0.5">{componentIndices.map(renderSidebarItem)}</div>
              </div>
            </nav>

            <div className="border-t border-border px-4 py-2 font-mono text-[11px] text-muted-foreground">
              Foundation {FOUNDATION_STORIES.length} · Components {COMPONENT_STORIES.length}
            </div>
          </aside>
        )}

        <main
          ref={mainRef}
          className="flex min-w-0 flex-1 flex-col overflow-y-auto p-6"
        >
          <div className={cn("w-full", activeSection === "charts" && "mx-auto max-w-6xl")}>
            <Playground story={story} />
          </div>
        </main>
      </div>

      {/* 문서 검색 CommandDialog (⌘K / Search documentation...) */}
      <CommandDialog open={searchOpen} onOpenChange={setSearchOpen}>
        <CommandInput placeholder="컴포넌트, 파운데이션, 차트 검색..." autoFocus />
        <CommandList className="max-h-[360px]">
          <CommandEmpty>검색 결과가 없습니다.</CommandEmpty>
          <CommandGroup heading="파운데이션">
            {foundationIndices.map((idx) => (
              <CommandItem
                key={STORIES[idx].name}
                value={STORIES[idx].name}
                keywords="foundation token 파운데이션"
                icon={<Layers className="size-4 text-muted-foreground" />}
                onSelect={() => selectStory(idx)}
              >
                {STORIES[idx].name}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="차트">
            {chartIndex >= 0 && (
              <CommandItem
                value={STORIES[chartIndex].name}
                keywords="chart area bar line pie donut radar radial tooltip 차트 그래프"
                icon={<BarChart3 className="size-4 text-muted-foreground" />}
                onSelect={() => selectStory(chartIndex)}
              >
                Chart (Area · Bar · Line · Pie · Radar · Radial · Tooltips)
              </CommandItem>
            )}
          </CommandGroup>
          <CommandGroup heading="컴포넌트">
            {componentIndices
              .filter((idx) => idx !== chartIndex)
              .map((idx) => (
                <CommandItem
                  key={STORIES[idx].name}
                  value={STORIES[idx].name}
                  keywords="component ui 컴포넌트"
                  icon={<Component className="size-4 text-muted-foreground" />}
                  onSelect={() => selectStory(idx)}
                >
                  {STORIES[idx].name}
                </CommandItem>
              ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </div>
  );
}
