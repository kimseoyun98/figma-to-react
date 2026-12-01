# P.V UI Kit (`bo-ui-kit`)

Figma **P.V UI Kit** 디자인 시스템에서 추출·구현한 **React + TypeScript UI 컴포넌트 라이브러리 & 인터랙티브 플레이그라운드**입니다.  
Tailwind CSS 디자인 토큰, SEED 모션 커브(`cubic-bezier(0.2, 0, 0, 1)`), Lucide 모듈러 아이콘, 다크 모드를 기본 지원합니다.

```bash
npm i bo-ui-kit        # peer: react, react-dom >= 18
```

## 빠른 시작

### 라이브러리 사용

```tsx
import { Button, Field, Input } from "bo-ui-kit";
import "bo-ui-kit/styles.css"; // 디자인 토큰 + 컴포넌트 스타일 (앱 진입점에서 1회)

export default function App() {
  return (
    <Field label="이메일" required>
      <Input placeholder="you@example.com" />
    </Field>
  );
}
```

> `styles.css`는 앱에서 **한 번만** import하면 되며, 소비 앱에 Tailwind CSS를 별도로 설치·설정하지 않아도 동작합니다.

### 로컬 플레이그라운드 실행

```bash
npm install
npm run dev            # http://localhost:5173/
npm run typecheck      # TypeScript 타입 검사
npm run build          # 앱 빌드 검증
npm run build:lib      # ESM/CJS + .d.ts + styles.css 라이브러리 빌드
```

## 주요 특징

- **P.V UI Kit 100% 반영** — Figma `P.V UI Kit`의 모든 활성 컴포넌트(70개 매니페스트 항목, 53개 플레이그라운드 스토리) 구현 완료 (`[OFF]` 아카이브 제외).
- **Tailwind 불필요 (소비 앱 기준)** — `bo-ui-kit/styles.css`에 디자인 토큰과 컴포넌트 스타일이 포함되며 전역 preflight 충돌이 없습니다.
- **ESM · CommonJS · TypeScript** — 듀얼 번들 및 `.d.ts` 타입 선언 제공.
- **다크 모드 & 테마 커스터마이징** — 루트에 `class="dark"` 적용으로 다크 모드 전환, CSS 변수(`--primary`, `--radius`, `--border` 등) 재정의 가능.
- **접근성 & 모션** — `forwardRef`, `className` 합성, 키보드 내비게이션, ARIA 속성, SEED 150ms/200ms 트랜지션 기본 적용.
- **제로 의존성 차트 & 리사이즈 패널** — 외부 차트 라이브러리 없이 반응형 SVG `BarChart` / `LineChart` / `PieChart` 및 포인터·키보드 드래그 `Resizable` 제공.

## 컴포넌트 목록

### 1. 입력 & 폼 (Inputs & Forms)

| 컴포넌트 | 주요 export |
|---|---|
| Input / Input Group | `Input`, `InputGroup`, `InputGroupAddon`, `InputGroupText`, `InputGroupButton` |
| Input OTP | `InputOTP`, `InputOTPSlot`, `InputOTPSeparator` |
| Textarea | `Textarea` |
| Number Field | `NumberField` |
| File Input | `FileInput` |
| Checkbox / Checkbox Group | `Checkbox`, `CheckboxGroup` |
| Radio Group | `RadioGroup`, `RadioGroupItem` |
| Switch | `Switch` |
| Slider | `Slider` |
| Select | `Select` |
| Combobox | `Combobox` |
| Autocomplete | `Autocomplete` |
| Calendar / Date Picker | `Calendar`, `DatePicker` |
| Field / Fieldset / Label / Form | `Field`, `Fieldset`, `Label`, `Form`, `FormItem`, `FormLabel`, `FormControl`, `FormDescription`, `FormMessage` |

### 2. 액션 & 컨트롤 (Actions & Controls)

| 컴포넌트 | 주요 export |
|---|---|
| Button / Action Button | `Button`, `ActionButton` |
| Toggle / Toggle Group | `Toggle`, `ToggleGroup`, `ToggleGroupItem` |
| Segmented Control | `SegmentedControl` |
| Toolbar | `Toolbar`, `ToolbarButton`, `ToolbarSeparator`, `ToolbarGroup` |
| Command | `Command`, `CommandInput`, `CommandList`, `CommandEmpty`, `CommandGroup`, `CommandItem`, `CommandSeparator`, `CommandShortcut`, `CommandDialog` |

### 3. 내비게이션 (Navigation)

| 컴포넌트 | 주요 export |
|---|---|
| Tabs | `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` |
| Navigation Menu | `NavigationMenu`, `NavigationMenuList`, `NavigationMenuItem`, `NavigationMenuTrigger`, `NavigationMenuContent`, `NavigationMenuLink` |
| Menubar | `Menubar`, `MenubarMenu`, `MenubarTrigger`, `MenubarContent`, `MenubarItem`, `MenubarCheckboxItem`, `MenubarRadioGroup`, `MenubarRadioItem`, `MenubarSub`, `MenubarSubTrigger`, `MenubarSubContent`, `MenubarSeparator`, `MenubarLabel`, `MenubarShortcut` |
| Sidebar | `SidebarProvider`, `Sidebar`, `SidebarTrigger`, `SidebarRail`, `SidebarInset`, `SidebarHeader`, `SidebarFooter`, `SidebarContent`, `SidebarGroup`, `SidebarGroupLabel`, `SidebarGroupAction`, `SidebarGroupContent`, `SidebarMenu`, `SidebarMenuItem`, `SidebarMenuButton`, `SidebarMenuBadge`, `SidebarMenuSub`, `SidebarMenuSubItem`, `SidebarMenuSubButton`, `SidebarSeparator`, `useSidebar` |
| Breadcrumb | `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator`, `BreadcrumbEllipsis` |
| Pagination / Compact Pagination | `Pagination`, `CompactPagination` |

### 4. 레이아웃 & 패널 (Layout & Panels)

| 컴포넌트 | 주요 export |
|---|---|
| Card | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` |
| Accordion | `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent` |
| Collapsible | `Collapsible`, `CollapsibleTrigger`, `CollapsibleContent` |
| Resizable | `ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle` |
| Carousel | `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselPrevious`, `CarouselNext`, `CarouselDots`, `useCarousel` |
| Scroll Area | `ScrollArea` |
| Separator | `Separator` |
| Aspect Ratio | `AspectRatio` |

### 5. 데이터 표시 & 시각화 (Data Display & Charts)

| 컴포넌트 | 주요 export |
|---|---|
| Table | `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableCaption` |
| Data Table | `DataTable` |
| Chart | `ChartContainer`, `ChartLegend`, `BarChart`, `LineChart`, `PieChart` |
| Item | `Item`, `ItemTitle`, `ItemDescription` |
| Attachment | `AttachmentCard`, `AttachmentMedia`, `AttachmentAction`, `AttachmentActions`, `AttachmentContent`, `AttachmentTitle`, `AttachmentDescription` |
| Avatar / Avatar Group | `Avatar`, `AvatarGroup` |
| Badge | `Badge` |
| Marker | `Marker` |
| Kbd | `Kbd` |
| Empty | `Empty` |

### 6. 오버레이 & 피드백 (Overlays & Feedback)

| 컴포넌트 | 주요 export |
|---|---|
| Dialog / Alert Dialog | `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogFooter`, `DialogTitle`, `DialogDescription`, `AlertDialog`, ... |
| Sheet / Drawer | `Sheet`, `Drawer` |
| Popover | `Popover`, `PopoverTrigger`, `PopoverContent` |
| Hover Card | `HoverCard`, `HoverCardTrigger`, `HoverCardContent` |
| Tooltip | `Tooltip` |
| Dropdown Menu | `Menu` |
| Context Menu | `ContextMenu`, `ContextMenuTrigger`, `ContextMenuContent`, `ContextMenuItem`, `ContextMenuCheckboxItem`, `ContextMenuRadioGroup`, `ContextMenuRadioItem`, `ContextMenuSub`, `ContextMenuSubTrigger`, `ContextMenuSubContent`, `ContextMenuLabel`, `ContextMenuSeparator`, `ContextMenuShortcut` |
| Alert | `Alert`, `AlertTitle`, `AlertDescription` |
| Toast | `Toast`, `Toaster`, `useToast` |
| Progress / Meter | `Progress`, `Meter` |
| Spinner / Loader / Skeleton | `Spinner`, `Loader`, `Skeleton` |

## 사용 예시

```tsx
import {
  DataTable,
  ChartContainer,
  BarChart,
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "bo-ui-kit";

// 반응형 막대 차트
<ChartContainer
  title="월별 결제 거래액"
  series={[{ key: "card", label: "신용카드", color: "#1e3a8a" }]}
>
  <BarChart
    data={[
      { month: "1월", card: 420 },
      { month: "2월", card: 510 },
    ]}
    xKey="month"
    series={[{ key: "card", label: "신용카드", color: "#1e3a8a" }]}
  />
</ChartContainer>

// 분할 리사이즈 패널
<ResizablePanelGroup direction="horizontal" className="h-64 rounded-xl border">
  <ResizablePanel defaultSize={35} minSize={20}>좌측 패널</ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize={65}>우측 패널</ResizablePanel>
</ResizablePanelGroup>
```

## 요구사항

- **React 18+** (`react`, `react-dom` peer dependency)

## 라이선스

MIT © eromnet
