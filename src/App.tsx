import * as React from "react";
import { Search, X } from "lucide-react";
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

export default function App() {
  const [active, setActive] = React.useState<number>(findStoryIndexFromUrl);
  const [dark, setDark] = React.useState<boolean>(readDarkFromUrl);
  const [query, setQuery] = React.useState("");
  const searchInputRef = React.useRef<HTMLInputElement>(null);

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

  // 단축키 (`/` 또는 `⌘K` / `Ctrl+K`)로 사이드바 검색 포커스
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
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
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredFoundation = normalizedQuery
    ? foundationIndices.filter((i) =>
        STORIES[i].name.toLowerCase().includes(normalizedQuery)
      )
    : foundationIndices;
  const filteredComponents = normalizedQuery
    ? componentIndices.filter((i) =>
        STORIES[i].name.toLowerCase().includes(normalizedQuery)
      )
    : componentIndices;

  const story = STORIES[active];

  const renderNavItem = (idx: number) => {
    const s = STORIES[idx];
    return (
      <button
        key={s.name}
        type="button"
        onClick={() => setActive(idx)}
        className={`w-full text-left px-2.5 py-1.5 rounded-radius-sm text-xs font-medium transition-colors ${
          active === idx
            ? "bg-primary text-primary-foreground font-semibold"
            : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        }`}
      >
        {s.name}
      </button>
    );
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background text-foreground">
      {/* 컴포넌트 목록 사이드바 */}
      <aside className="w-64 shrink-0 border-r border-border bg-sidebar flex flex-col">
        {/* 헤더 */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <div>
            <span className="font-semibold text-sm">P.V UI Kit</span>
            <span className="ml-1.5 text-xs text-muted-foreground font-mono">
              v0.5.0
            </span>
          </div>
          <button
            type="button"
            onClick={() => setDark((d) => !d)}
            className="rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground text-xs"
            title="다크 모드 전환"
          >
            {dark ? "☀️" : "🌙"}
          </button>
        </div>

        {/* 사이드바 검색 */}
        <div className="px-2.5 pt-2.5 pb-1.5">
          <div className="relative flex items-center">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute start-2.5 size-3.5 text-muted-foreground"
            />
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  setQuery("");
                  searchInputRef.current?.blur();
                }
              }}
              placeholder="검색... (/)"
              aria-label="컴포넌트 및 파운데이션 검색"
              className="h-8 w-full rounded-radius-md border border-input bg-card ps-8 pe-7 text-xs text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-foreground/30 focus:ring-2 focus:ring-ring"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="검색어 지우기"
                className="absolute end-1.5 rounded-radius-sm p-0.5 text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* 섹션별 목록 (Foundation / Components) */}
        <nav className="flex-1 overflow-y-auto px-2 pb-3 pt-1 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-radius-full [&::-webkit-scrollbar-thumb]:bg-border hover:[&::-webkit-scrollbar-thumb]:bg-ring">
          {filteredFoundation.length > 0 && (
            <div className="mb-3">
              <div className="flex items-center justify-between px-2.5 pb-1 pt-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                <span>Foundation</span>
                <span className="font-mono">{filteredFoundation.length}</span>
              </div>
              <div className="space-y-0.5">
                {filteredFoundation.map(renderNavItem)}
              </div>
            </div>
          )}

          {filteredComponents.length > 0 && (
            <div>
              <div className="flex items-center justify-between px-2.5 pb-1 pt-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                <span>Components</span>
                <span className="font-mono">{filteredComponents.length}</span>
              </div>
              <div className="space-y-0.5">
                {filteredComponents.map(renderNavItem)}
              </div>
            </div>
          )}

          {filteredFoundation.length === 0 && filteredComponents.length === 0 && (
            <p className="px-2.5 py-6 text-center text-xs text-muted-foreground">
              &ldquo;{query}&rdquo; 검색 결과 없음
            </p>
          )}
        </nav>

        {/* 푸터 */}
        <div className="px-4 py-2 border-t border-border text-[11px] text-muted-foreground font-mono">
          Foundation {FOUNDATION_STORIES.length} · Components {COMPONENT_STORIES.length}
        </div>
      </aside>

      {/* 메인 뷰: Playground */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto p-6">
        <Playground story={story} />
      </main>
    </div>
  );
}
