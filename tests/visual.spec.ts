import { test, expect } from "@playwright/test";

/**
 * P.V UI Kit 각 컴포넌트 스토리의 플레이그라운드(미리보기 + 컨트롤 + 갤러리)를 스냅샷 비교.
 * baseline 갱신: `npm run test:visual:update`
 */
const STORIES = [
  "Accordion",
  "Alert",
  "Alert Dialog",
  "Aspect Ratio",
  "Attachment",
  "Avatar & Avatar Group",
  "Badge",
  "Breadcrumb",
  "Button",
  "Button Group",
  "Calendar",
  "Card",
  "Carousel",
  "Chart",
  "Checkbox & Checkbox Group",
  "Collapsible",
  "Combobox",
  "Command",
  "Context Menu",
  "Date Picker",
  "Dialog",
  "Drawer",
  "Empty",
  "Field",
  "Input File",
  "Hover Card",
  "Input & Input Group",
  "Input OTP",
  "Item",
  "Kbd",
  "Label",
  "Marker",
  "Dropdown Menu",
  "Menubar",
  "Navigation Menu",
  "Pagination",
  "Popover",
  "Progress",
  "Radio & Radio Group",
  "Resizable",
  "Scroll Area",
  "Select & Combobox",
  "Separator",
  "Sheet",
  "Sidebar",
  "Skeleton",
  "Slider",
  "Spinner",
  "Switch",
  "Table & Data Table",
  "Tabs",
  "Textarea",
  "Sonner",
  "Toggle & Toggle Group",
  "Tooltip",
] as const;

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  // Pretendard(CDN) 폰트 로드 완료까지 대기 → 폰트 미로딩으로 인한 diff 방지
  await page.evaluate(() => document.fonts.ready);
});

for (const name of STORIES) {
  test(`${name} 플레이그라운드 시각 스냅샷`, async ({ page }) => {
    await page
      .locator('nav[aria-label="컴포넌트 목록"]')
      .getByRole("button", { name, exact: true })
      .click();
    await page.waitForTimeout(400); // 탭 전환 렌더 안정화
    await expect(page.locator("main").first()).toHaveScreenshot(`${name}.png`, {
      fullPage: false,
    });
  });

  // 다크 모드 시각 회귀 (옵트인: VISUAL_DARK=1 npm run test:visual)
  // Linux baseline 에 다크 스냅샷을 생성한 뒤 CI 에서 활성화한다.
  if (process.env.VISUAL_DARK === "1") {
    test(`${name} 플레이그라운드 다크 모드 시각 스냅샷`, async ({ page }) => {
      await page.goto("/?theme=dark");
      await page.evaluate(() => document.fonts.ready);
      await page
        .locator('nav[aria-label="컴포넌트 목록"]')
        .getByRole("button", { name, exact: true })
        .click();
      await page.waitForTimeout(400);
      await expect(page.locator("main").first()).toHaveScreenshot(`${name}-dark.png`, {
        fullPage: false,
      });
    });
  }
}
