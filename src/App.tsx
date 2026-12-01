import * as React from "react";
import { Playground } from "./playground/Playground";
import type { Story } from "./playground/types";
import { actionButtonStory } from "./stories/action-button.story";
import { checkboxStory } from "./stories/checkbox.story";
import { inputStory } from "./stories/input.story";
import { labelStory } from "./stories/label.story";
import { fieldStory } from "./stories/field.story";
import { selectStory } from "./stories/select.story";
import { switchStory } from "./stories/switch.story";
import { separatorStory } from "./stories/separator.story";
import { skeletonStory } from "./stories/skeleton.story";
import { spinnerStory } from "./stories/spinner.story";
import { textareaStory } from "./stories/textarea.story";
import { avatarStory } from "./stories/avatar.story";
import { badgeStory } from "./stories/badge.story";
import { radioGroupStory } from "./stories/radio-group.story";
import { segmentedControlStory } from "./stories/segmented-control.story";
import { tabsStory } from "./stories/tabs.story";
import { accordionStory } from "./stories/accordion.story";
import { collapsibleStory } from "./stories/collapsible.story";
import { breadcrumbStory } from "./stories/breadcrumb.story";
import { alertStory } from "./stories/alert.story";
import { toastStory } from "./stories/toast.story";
import { tooltipStory } from "./stories/tooltip.story";
import { dialogStory } from "./stories/dialog.story";
import { alertDialogStory } from "./stories/alert-dialog.story";
import { sheetStory } from "./stories/sheet.story";
import { progressStory } from "./stories/progress.story";
import { aspectRatioStory } from "./stories/aspect-ratio.story";
import { cardStory } from "./stories/card.story";
import { popoverStory } from "./stories/popover.story";
import { paginationStory } from "./stories/pagination.story";
import { formStory } from "./stories/form.story";
import { toggleStory } from "./stories/toggle.story";
import { toolbarStory } from "./stories/toolbar.story";
import { comboboxStory } from "./stories/combobox.story";
import { autocompleteStory } from "./stories/autocomplete.story";
import { numberFieldStory } from "./stories/number-field.story";
import { meterStory } from "./stories/meter.story";
import { compactPaginationStory } from "./stories/compact-pagination.story";
import { fieldsetStory } from "./stories/fieldset.story";
import { loaderStory } from "./stories/loader.story";
import { attachmentStory } from "./stories/attachment.story";
import { itemStory } from "./stories/item.story";
import { markerStory } from "./stories/marker.story";
import { navigationMenuStory } from "./stories/navigation-menu.story";
import { menubarStory } from "./stories/menubar.story";
import { sidebarStory } from "./stories/sidebar.story";
import { tableStory } from "./stories/table.story";
import { commandStory } from "./stories/command.story";
import { contextMenuStory } from "./stories/context-menu.story";
import { hoverCardStory } from "./stories/hover-card.story";
import { carouselStory } from "./stories/carousel.story";
import { resizableStory } from "./stories/resizable.story";
import { chartStory } from "./stories/chart.story";

// P.V UI Kit 공식 구조와 통합된 정예 컴포넌트 목록 (단일 + 그룹 통합)
const STORIES: Story[] = [
  actionButtonStory,
  inputStory,             // Input & Input Group 통합
  textareaStory,
  numberFieldStory,
  checkboxStory,          // Checkbox & Checkbox Group 통합
  radioGroupStory,        // Radio & Radio Group 통합
  toggleStory,            // Toggle & Toggle Group 통합
  switchStory,
  selectStory,
  comboboxStory,
  autocompleteStory,
  fieldStory,
  labelStory,
  itemStory,              // Item (List Item / Row / Slots)
  markerStory,            // Marker (Guide / Button / Spinner / Link Marker)
  navigationMenuStory,    // Navigation Menu (GNB / Triggers / Dropdown Items)
  menubarStory,           // Menubar (Desktop Application Menu Bar)
  sidebarStory,           // Sidebar (App Navigation / Groups / Submenus / Collapsible)
  tableStory,             // Table & Data Table 통합
  commandStory,           // Command (⌘K Search Palette & Dialog)
  contextMenuStory,       // Context Menu (Right-click Menu / Submenu / Checkbox / Radio)
  hoverCardStory,         // Hover Card (Rich Hover Preview Card)
  carouselStory,          // Carousel (Horizontal / Vertical / Multi-slide / Dots)
  resizableStory,         // Resizable (Split Panels & Nested Layouts)
  chartStory,             // Chart (Bar / Line / Area / Donut / Pie)
  formStory,
  fieldsetStory,
  dialogStory,
  alertDialogStory,
  sheetStory,
  popoverStory,
  tooltipStory,
  toastStory,
  tabsStory,
  segmentedControlStory,
  breadcrumbStory,
  paginationStory,
  compactPaginationStory,
  toolbarStory,
  cardStory,
  attachmentStory,        // Attachment (Horizontal / Vertical Cards & Media)
  separatorStory,
  badgeStory,
  avatarStory,            // Avatar & Avatar Group 통합
  accordionStory,
  collapsibleStory,
  alertStory,
  spinnerStory,
  loaderStory,
  progressStory,
  meterStory,
  skeletonStory,
  aspectRatioStory,
];

// 사이드바 표시용 인덱스 순서 (알파벳 정렬)
const navOrder = STORIES.map((_, i) => i).sort((a, b) =>
  STORIES[a].name.localeCompare(STORIES[b].name)
);

export default function App() {
  const [active, setActive] = React.useState(0);
  const [dark, setDark] = React.useState(false);

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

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
              v0.4.1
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
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Playground story={story} />
      </main>
    </div>
  );
}
