import * as React from "react";
import { Playground } from "./playground/Playground";
import type { Story } from "./playground/types";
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

// P.V UI Kit 공식 컴포넌트 목록 (BO UI Kit 레거시 완전 제거)
const STORIES: Story[] = [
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
  typographyStory,
];

// 사이드바 표시용 인덱스 순서 (알파벳 정렬)
const navOrder = STORIES.map((_, i) => i).sort((a, b) =>
  STORIES[a].name.localeCompare(STORIES[b].name)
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

  const story = STORIES[active];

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
            onClick={() => setDark((d) => !d)}
            className="rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground text-xs"
            title="다크 모드 전환"
          >
            {dark ? "☀️" : "🌙"}
          </button>
        </div>

        {/* 카테고리/목록 */}
        <nav className="flex-1 overflow-y-auto p-2 space-y-0.5">
          {navOrder.map((idx) => {
            const s = STORIES[idx];
            return (
              <button
                key={s.name}
                onClick={() => setActive(idx)}
                className={`w-full text-left px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  active === idx
                    ? "bg-primary text-primary-foreground font-semibold"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                }`}
              >
                {s.name}
              </button>
            );
          })}
        </nav>

        {/* 푸터 */}
        <div className="px-4 py-2 border-t border-border text-[11px] text-muted-foreground font-mono">
          총 {STORIES.length}개 컴포넌트
        </div>
      </aside>

      {/* 메인 뷰: Playground */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto p-6">
        <Playground story={story} />
      </main>
    </div>
  );
}
