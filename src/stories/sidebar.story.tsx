import * as React from "react";
import { Avatar } from "../components/ui/avatar";
import { Breadcrumb } from "../components/ui/breadcrumb";
import { Card, CardContent } from "../components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../components/ui/collapsible";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../components/ui/menu";
import { Separator } from "../components/ui/separator";
import {
  SidebarProvider,
  Sidebar,
  SidebarTrigger,
  SidebarRail,
  SidebarInset,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarMiniButton,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarSeparator,
  type SidebarProps,
} from "../components/ui/sidebar";
import {
  ActivityIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  CreditCardIcon,
  EyeIcon,
  FileTextIcon,
  UserIcon,
  SettingsIcon,
  CalendarIcon,
  InfoIcon,
  PlusIcon,
  MoreHorizontalIcon,
  ChevronsUpDownIcon,
  ChevronRightIcon,
  ChevronDownIcon,
  TrashIcon,
} from "../components/ui/icons";
import { Kbd } from "../components/ui/kbd";
import type { Story } from "../playground/types";

const WORKSPACES = [
  { id: "hq", name: "Payverse HQ", plan: "Enterprise Plan", initials: "PV" },
  { id: "sandbox", name: "Payverse Sandbox", plan: "Staging Env", initials: "SB" },
  { id: "global", name: "Payverse Global", plan: "Multi-Currency", initials: "GL" },
] as const;

const NAV_LABELS: Record<string, string> = {
  dashboard: "대시보드",
  orders: "주문/결제 관리",
  customers: "고객 관리",
  settlement: "정산 리포트",
  settings: "API 및 웹훅",
  system: "시스템 상태",
};

const SUB_LABELS: Record<string, string> = {
  daily: "일별 정산 현황",
  monthly: "월별 마감 리포트",
  refund: "환불 및 취소 원장",
};

interface InteractiveSidebarDemoProps {
  variant?: SidebarProps["variant"];
  collapsible?: SidebarProps["collapsible"];
  side?: SidebarProps["side"];
  dir?: "ltr" | "rtl";
}

function InteractiveSidebarDemo({
  variant = "sidebar",
  collapsible = "icon",
  side = "left",
  dir = "ltr",
}: InteractiveSidebarDemoProps) {
  const [workspaceId, setWorkspaceId] = React.useState<(typeof WORKSPACES)[number]["id"]>("hq");
  const [activeItem, setActiveItem] = React.useState("dashboard");
  const [settlementOpen, setSettlementOpen] = React.useState(true);
  const [mgmtOpen, setMgmtOpen] = React.useState(true);
  const [subItem, setSubItem] = React.useState("daily");

  const workspace = WORKSPACES.find((w) => w.id === workspaceId) ?? WORKSPACES[0];
  const effectiveSide = dir === "rtl" ? "right" : side;
  const renderSidebarAfterInset = dir === "ltr" && effectiveSide === "right";

  const breadcrumbItems =
    activeItem === "settlement"
      ? [
          { label: "홈", onClick: () => setActiveItem("dashboard") },
          { label: NAV_LABELS.settlement, onClick: () => setSettlementOpen(true) },
          { label: SUB_LABELS[subItem] ?? subItem },
        ]
      : [
          { label: "홈", onClick: () => setActiveItem("dashboard") },
          { label: NAV_LABELS[activeItem] ?? activeItem },
        ];

  const sidebarNode = (
    <Sidebar
      variant={variant}
      collapsible={collapsible}
      side={effectiveSide}
      dir={dir}
    >
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu dir={dir}>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  tooltip={workspace.name}
                  className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                >
                  <Avatar
                    size="default"
                    shape="square"
                    fallback={workspace.initials}
                    className="rounded-radius-md border-transparent bg-sidebar-primary text-xs font-semibold text-sidebar-primary-foreground"
                  />
                  <div className="flex min-w-0 flex-1 flex-col group-data-[collapsible=icon]:hidden">
                    <span className="truncate text-sm font-semibold leading-5 text-foreground">
                      {workspace.name}
                    </span>
                    <span className="truncate text-xs leading-4 text-muted-foreground">
                      {workspace.plan}
                    </span>
                  </div>
                  <ChevronsUpDownIcon className="size-md shrink-0 text-muted-foreground group-data-[collapsible=icon]:hidden" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                side={effectiveSide === "right" ? "left" : "right"}
                align="start"
                spacing="2px"
                className="min-w-[224px]"
              >
                <DropdownMenuGroup>
                  <DropdownMenuLabel size="sm">워크스페이스</DropdownMenuLabel>
                  {WORKSPACES.map((ws, index) => (
                    <DropdownMenuItem
                      key={ws.id}
                      shortcut={`⌘${index + 1}`}
                      leftDecoration={
                        <Avatar
                          size="xs"
                          shape="square"
                          fallback={ws.initials}
                          className={
                            ws.id === workspace.id
                              ? "rounded-radius-sm border-transparent bg-sidebar-primary text-[10px] font-semibold text-sidebar-primary-foreground"
                              : "rounded-radius-sm border border-border bg-background text-[10px] font-semibold text-foreground"
                          }
                        />
                      }
                      className={
                        ws.id === workspace.id
                          ? "bg-muted/60 font-medium"
                          : undefined
                      }
                      onSelect={() => setWorkspaceId(ws.id)}
                    >
                      {ws.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem
                    leftDecoration={
                      <span className="inline-flex size-lg items-center justify-center rounded-radius-sm border border-border bg-background text-muted-foreground">
                        <PlusIcon size={12} />
                      </span>
                    }
                    className="text-muted-foreground"
                  >
                    워크스페이스 추가
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Platform</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activeItem === "dashboard"}
                  onClick={() => setActiveItem("dashboard")}
                  tooltip="대시보드"
                >
                  <CheckCircleIcon />
                  <span className="truncate group-data-[collapsible=icon]:hidden">
                    대시보드
                  </span>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activeItem === "orders"}
                  onClick={() => setActiveItem("orders")}
                  tooltip="주문/결제 관리"
                >
                  <FileTextIcon />
                  <span className="truncate group-data-[collapsible=icon]:hidden">
                    주문/결제 관리
                  </span>
                  <SidebarMenuBadge variant="primary">12</SidebarMenuBadge>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activeItem === "customers"}
                  onClick={() => setActiveItem("customers")}
                  tooltip="고객 관리"
                >
                  <UserIcon />
                  <span className="truncate group-data-[collapsible=icon]:hidden">
                    고객 관리
                  </span>
                  <SidebarMenuBadge variant="default">3</SidebarMenuBadge>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <Collapsible
                  open={settlementOpen}
                  onOpenChange={setSettlementOpen}
                  className="gap-3xs"
                >
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton
                      isActive={activeItem === "settlement"}
                      onClick={() => setActiveItem("settlement")}
                      tooltip="정산 리포트"
                    >
                      <CalendarIcon />
                      <span className="flex-1 truncate group-data-[collapsible=icon]:hidden">
                        정산 리포트
                      </span>
                      <span className="group-data-[collapsible=icon]:hidden">
                        {settlementOpen ? (
                          <ChevronDownIcon className="size-md text-sidebar-foreground" />
                        ) : (
                          <ChevronRightIcon className="size-md text-sidebar-foreground rtl:rotate-180" />
                        )}
                      </span>
                    </SidebarMenuButton>
                  </CollapsibleTrigger>

                  <CollapsibleContent>
                    <SidebarMenuSub variant="plain">
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton
                          isActive={activeItem === "settlement" && subItem === "daily"}
                          onClick={() => {
                            setActiveItem("settlement");
                            setSubItem("daily");
                          }}
                        >
                          일별 정산 현황
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton
                          isActive={activeItem === "settlement" && subItem === "monthly"}
                          onClick={() => {
                            setActiveItem("settlement");
                            setSubItem("monthly");
                          }}
                        >
                          월별 마감 리포트
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton
                          isActive={activeItem === "settlement" && subItem === "refund"}
                          onClick={() => {
                            setActiveItem("settlement");
                            setSubItem("refund");
                          }}
                        >
                          환불 및 취소 원장
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </Collapsible>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator />

        <Collapsible
          open={mgmtOpen}
          onOpenChange={setMgmtOpen}
          className="group/collapsible gap-0"
        >
          <SidebarGroup>
            <SidebarGroupLabel
              render={<CollapsibleTrigger />}
              className="cursor-pointer hover:bg-sidebar-accent"
            >
              <span>Management</span>
              <ChevronDownIcon
                className={
                  mgmtOpen
                    ? "size-sm rotate-180 transition-transform"
                    : "size-sm transition-transform"
                }
              />
            </SidebarGroupLabel>
            <CollapsibleContent>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={activeItem === "settings"}
                      onClick={() => setActiveItem("settings")}
                      tooltip="API 및 웹훅"
                    >
                      <SettingsIcon />
                      <span className="truncate group-data-[collapsible=icon]:hidden">
                        API 및 웹훅
                      </span>
                    </SidebarMenuButton>
                    <DropdownMenu dir={dir}>
                      <DropdownMenuTrigger asChild>
                        <SidebarMenuAction
                          showOnHover
                          aria-label="API 및 웹훅 더보기"
                          className="data-[state=open]:bg-sidebar-accent data-[state=open]:opacity-100"
                        >
                          <MoreHorizontalIcon />
                        </SidebarMenuAction>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        side={effectiveSide === "right" ? "left" : "right"}
                        align="start"
                        spacing="2px"
                        className="min-w-[180px]"
                      >
                        <DropdownMenuItem
                          icon={<EyeIcon size={14} className="text-muted-foreground" />}
                          onSelect={() => setActiveItem("settings")}
                        >
                          API 키 보기
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          icon={<ArrowRightIcon size={14} className="text-muted-foreground" />}
                          onSelect={() => setActiveItem("settings")}
                        >
                          웹훅 이벤트 공유
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          variant="destructive"
                          icon={<TrashIcon size={14} />}
                        >
                          웹훅 비활성화
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={activeItem === "system"}
                      onClick={() => setActiveItem("system")}
                      tooltip="시스템 상태"
                    >
                      <InfoIcon />
                      <span className="truncate group-data-[collapsible=icon]:hidden">
                        시스템 상태
                      </span>
                      <SidebarMenuBadge variant="default">1</SidebarMenuBadge>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu dir={dir}>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  tooltip="김서연"
                  className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                >
                  <Avatar
                    size="default"
                    shape="circle"
                    fallback="SY"
                    status="online"
                  />
                  <div className="flex min-w-0 flex-1 flex-col group-data-[collapsible=icon]:hidden">
                    <span className="truncate text-sm font-medium leading-5 text-foreground">
                      김서연
                    </span>
                    <span className="truncate text-xs leading-4 text-muted-foreground">
                      seoyeon@payverse.io
                    </span>
                  </div>
                  <ChevronsUpDownIcon className="size-md shrink-0 text-muted-foreground group-data-[collapsible=icon]:hidden" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                side={effectiveSide === "right" ? "left" : "right"}
                align="end"
                spacing="2px"
                className="min-w-[224px]"
              >
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="p-0 font-normal">
                    <div className="flex w-full items-center gap-xs px-xs py-1.5 text-start">
                      <Avatar
                        size="default"
                        shape="circle"
                        fallback="SY"
                        status="online"
                      />
                      <div className="flex min-w-0 flex-1 flex-col leading-tight">
                        <span className="truncate text-sm font-medium text-foreground">
                          김서연
                        </span>
                        <span className="truncate text-xs text-muted-foreground">
                          seoyeon@payverse.io
                        </span>
                      </div>
                    </div>
                  </DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem
                    icon={<ActivityIcon size={14} className="text-muted-foreground" />}
                    onSelect={() => setActiveItem("dashboard")}
                  >
                    Enterprise 플랜 업그레이드
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem
                    icon={<UserIcon size={14} className="text-muted-foreground" />}
                    onSelect={() => setActiveItem("customers")}
                  >
                    계정 설정
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    icon={<CreditCardIcon size={14} className="text-muted-foreground" />}
                    onSelect={() => setActiveItem("settlement")}
                  >
                    결제 및 청구
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    icon={<SettingsIcon size={14} className="text-muted-foreground" />}
                    onSelect={() => setActiveItem("settings")}
                  >
                    워크스페이스 설정
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  variant="destructive"
                  icon={<ArrowRightIcon size={14} />}
                >
                  로그아웃
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      {collapsible !== "none" && <SidebarRail />}
    </Sidebar>
  );

  const insetNode = (
    <SidebarInset>
      <header className="flex h-4xl items-center gap-sm border-b border-border bg-background px-md">
        {collapsible !== "none" && (
          <>
            <SidebarTrigger />
            <Separator orientation="vertical" className="h-md" />
          </>
        )}
        <Breadcrumb separator="slash" items={breadcrumbItems} />
      </header>

      <div className="flex flex-1 flex-col gap-md overflow-y-auto p-xl">
        <div>
          <h2 className="text-base font-semibold text-foreground">
            {workspace.name} · {NAV_LABELS[activeItem] ?? activeItem}
          </h2>
          <p className="mt-2xs text-xs text-muted-foreground">
            좌측 상단 토글 버튼 또는 <Kbd>⌘B</Kbd> 단축키로 사이드바를 전환할 수 있습니다.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-md sm:grid-cols-3">
          <Card spacing="default">
            <CardContent className="gap-2xs">
              <span className="text-xs text-muted-foreground">오늘 총 결제액</span>
              <div className="text-lg font-semibold text-foreground">
                ₩ 14,250,000
              </div>
              <span className="text-xs font-medium text-success">
                ↑ 전일 대비 12.4%
              </span>
            </CardContent>
          </Card>
          <Card spacing="default">
            <CardContent className="gap-2xs">
              <span className="text-xs text-muted-foreground">신규 주문 건수</span>
              <div className="text-lg font-semibold text-foreground">
                1,248건
              </div>
              <span className="text-xs font-medium text-success">
                ↑ 전일 대비 5.8%
              </span>
            </CardContent>
          </Card>
          <Card spacing="default">
            <CardContent className="gap-2xs">
              <span className="text-xs text-muted-foreground">정산 대기액</span>
              <div className="text-lg font-semibold text-foreground">
                ₩ 3,820,000
              </div>
              <span className="text-xs text-muted-foreground">
                금일 18:00 자동 정산
              </span>
            </CardContent>
          </Card>
        </div>
      </div>
    </SidebarInset>
  );

  return (
    <div
      dir={dir}
      className="flex h-[560px] w-full overflow-hidden rounded-radius border border-border bg-background"
    >
      <SidebarProvider defaultOpen={true} dir={dir}>
        {renderSidebarAfterInset ? (
          <>
            {insetNode}
            {sidebarNode}
          </>
        ) : (
          <>
            {sidebarNode}
            {insetNode}
          </>
        )}
      </SidebarProvider>
    </div>
  );
}

function RtlSidebarPreview() {
  const [active, setActive] = React.useState("home");

  const items = [
    { id: "home", label: "الرئيسية", icon: <CheckCircleIcon /> },
    { id: "orders", label: "الطلبات والفواتير", icon: <FileTextIcon />, badge: "12" },
    { id: "users", label: "العملاء", icon: <UserIcon /> },
    { id: "settings", label: "الإعدادات", icon: <SettingsIcon /> },
  ];

  return (
    <div
      dir="rtl"
      className="flex h-[320px] w-full max-w-[760px] overflow-hidden rounded-radius border border-border bg-background"
    >
      <SidebarProvider defaultOpen={true} keyboardShortcut={false} dir="rtl">
        <Sidebar dir="rtl" side="right" collapsible="icon">
          <SidebarHeader>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size="lg" tooltip="Payverse">
                  <Avatar
                    size="default"
                    shape="square"
                    fallback="PV"
                    className="rounded-radius-md border-transparent bg-sidebar-primary text-xs font-semibold text-sidebar-primary-foreground"
                  />
                  <div className="flex min-w-0 flex-1 flex-col group-data-[collapsible=icon]:hidden">
                    <span className="truncate text-sm font-semibold text-foreground">
                      Payverse MENA
                    </span>
                    <span className="truncate text-xs text-muted-foreground">
                      مساحة العمل
                    </span>
                  </div>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>التنقل الرئيسي</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {items.map((item) => (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        isActive={active === item.id}
                        onClick={() => setActive(item.id)}
                        tooltip={item.label}
                      >
                        {item.icon}
                        <span className="truncate group-data-[collapsible=icon]:hidden">
                          {item.label}
                        </span>
                        {item.badge && (
                          <SidebarMenuBadge variant="primary">
                            {item.badge}
                          </SidebarMenuBadge>
                        )}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        <SidebarInset>
          <header className="flex h-4xl items-center gap-sm border-b border-border bg-background px-md">
            <SidebarTrigger aria-label="تبديل الشريط الجانبي" />
            <Separator orientation="vertical" className="h-md" />
            <Breadcrumb
              separator="slash"
              items={[
                { label: "الرئيسية", onClick: () => setActive("home") },
                {
                  label: items.find((i) => i.id === active)?.label ?? active,
                },
              ]}
            />
          </header>
          <div className="flex flex-1 flex-col gap-sm p-lg text-start">
            <h3 className="text-sm font-semibold text-foreground">
              تخطيط RTL للشريط الجانبي
            </h3>
            <p className="text-xs text-muted-foreground">
              يدعم المكون الاتجاه من اليمين إلى اليسار مع انعكاس الأيقونة والتلميحات تلقائياً.
            </p>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}

export const sidebarStory: Story = {
  name: "Sidebar",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=2047-13020",
  controls: [
    {
      type: "select",
      name: "variant",
      label: "Variant",
      options: ["sidebar", "floating", "inset"],
      default: "sidebar",
    },
    {
      type: "select",
      name: "collapsible",
      label: "Collapsible",
      options: ["icon", "offcanvas", "none"],
      default: "icon",
    },
    {
      type: "select",
      name: "side",
      label: "Side",
      options: ["left", "right"],
      default: "left",
    },
    {
      type: "select",
      name: "dir",
      label: "Direction (LTR / RTL)",
      options: ["ltr", "rtl"],
      default: "ltr",
    },
  ],
  code: (args) => `import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  SidebarRail,
} from "pv-ui-kit";

export function SidebarDemo() {
  return (
    <SidebarProvider${args.dir === "rtl" ? ' dir="rtl"' : ""}>
      <Sidebar variant="${args.variant}" collapsible="${args.collapsible}" side="${args.dir === "rtl" ? "right" : args.side}"${args.dir === "rtl" ? ' dir="rtl"' : ""}>
        <SidebarHeader />
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Platform</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive tooltip="대시보드">
                  대시보드
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter />
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <SidebarTrigger />
      </SidebarInset>
    </SidebarProvider>
  );
}`,
  render: (args) => (
    <InteractiveSidebarDemo
      variant={args.variant as SidebarProps["variant"]}
      collapsible={args.collapsible as SidebarProps["collapsible"]}
      side={args.side as SidebarProps["side"]}
      dir={args.dir as "ltr" | "rtl"}
    />
  ),
  gallery: (
    <div className="flex flex-col gap-xl">
      {/* 1. Collapsed Item + Badge + Mini Button */}
      <div className="flex flex-wrap gap-2xl">
        <div className="flex flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            Sidebar Item / Collapsed (36×36)
          </span>
          <div className="flex items-center gap-sm rounded-radius border border-sidebar-border bg-sidebar p-sm">
            <SidebarMenuButton collapsed tooltip="Regular">
              <FileTextIcon />
            </SidebarMenuButton>
            <SidebarMenuButton collapsed isActive tooltip="Active">
              <FileTextIcon />
            </SidebarMenuButton>
          </div>
        </div>

        <div className="flex flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            Sidebar Badge &amp; Logo (Light / Dark)
          </span>
          <div className="flex flex-wrap items-center gap-sm">
            <div className="flex items-center gap-sm rounded-radius border border-sidebar-border bg-sidebar p-sm">
              <Avatar
                size="default"
                shape="square"
                fallback="PV"
                className="rounded-radius-md border-transparent bg-sidebar-primary text-xs font-semibold text-sidebar-primary-foreground"
              />
              <SidebarMenuBadge variant="default" className="ms-0">
                1
              </SidebarMenuBadge>
              <SidebarMenuBadge variant="primary" className="ms-0">
                1
              </SidebarMenuBadge>
            </div>
            <div className="dark flex items-center gap-sm rounded-radius border border-sidebar-border bg-sidebar p-sm text-sidebar-foreground">
              <Avatar
                size="default"
                shape="square"
                fallback="PV"
                className="rounded-radius-md border-transparent bg-sidebar-primary text-xs font-semibold text-sidebar-primary-foreground"
              />
              <SidebarMenuBadge variant="default" className="ms-0">
                1
              </SidebarMenuBadge>
              <SidebarMenuBadge variant="primary" className="ms-0">
                1
              </SidebarMenuBadge>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            .Sidebar Mini Button (16×16)
          </span>
          <div className="flex items-center gap-sm rounded-radius border border-sidebar-border bg-sidebar p-sm">
            <SidebarMiniButton aria-label="Default">
              <PlusIcon />
            </SidebarMiniButton>
            <SidebarMiniButton active aria-label="Hover & Active">
              <PlusIcon />
            </SidebarMiniButton>
          </div>
        </div>
      </div>

      {/* 2. Sidebar Item / Expanded / 1st Level (States × Types) */}
      <div className="flex flex-col gap-xs">
        <span className="text-xs font-semibold text-muted-foreground">
          Sidebar Item / Expanded / 1st Level (Default · Active · Focus · Active Focus)
        </span>
        <div className="grid max-w-[760px] grid-cols-1 gap-xs rounded-radius border border-sidebar-border bg-sidebar p-md sm:grid-cols-2 lg:grid-cols-4">
          {(
            [
              { label: "Default", isActive: false, focused: false },
              { label: "Active", isActive: true, focused: false },
              { label: "Focus", isActive: false, focused: true },
              { label: "Active Focus", isActive: true, focused: true },
            ] as const
          ).map((st) => (
            <div key={st.label} className="flex flex-col gap-xs">
              <span className="px-xs text-xs text-muted-foreground">{st.label}</span>
              <SidebarMenuButton isActive={st.isActive} focused={st.focused}>
                <FileTextIcon />
                <span className="flex-1 truncate">Label</span>
              </SidebarMenuButton>
              <SidebarMenuButton isActive={st.isActive} focused={st.focused}>
                <FileTextIcon />
                <span className="flex-1 truncate">Expanded</span>
                <ChevronDownIcon />
              </SidebarMenuButton>
              <SidebarMenuButton isActive={st.isActive} focused={st.focused}>
                <FileTextIcon />
                <span className="flex-1 truncate">Collapsed</span>
                <ChevronRightIcon />
              </SidebarMenuButton>
              <SidebarMenuButton isActive={st.isActive} focused={st.focused}>
                <FileTextIcon />
                <span className="flex-1 truncate">Badge</span>
                <SidebarMenuBadge variant="default">1</SidebarMenuBadge>
              </SidebarMenuButton>
            </div>
          ))}
        </div>
      </div>

      {/* 3. 2nd Level · Group Label · Menu Action · Menu Skeleton */}
      <div className="flex flex-wrap gap-xl">
        <div className="flex w-[220px] flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            Sidebar Item / 2nd Level (Plain)
          </span>
          <div className="rounded-radius border border-sidebar-border bg-sidebar p-sm">
            <SidebarMenuSub variant="plain">
              <SidebarMenuSubItem>
                <SidebarMenuSubButton>Default item</SidebarMenuSubButton>
              </SidebarMenuSubItem>
              <SidebarMenuSubItem>
                <SidebarMenuSubButton isActive>Active item</SidebarMenuSubButton>
              </SidebarMenuSubItem>
            </SidebarMenuSub>
          </div>
        </div>

        <div className="flex w-[220px] flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            Sidebar Item / 2nd Level (Line)
          </span>
          <div className="rounded-radius border border-sidebar-border bg-sidebar p-sm">
            <SidebarMenuSub variant="line" className="ms-xs me-0">
              <SidebarMenuSubItem>
                <SidebarMenuSubButton>Default item</SidebarMenuSubButton>
              </SidebarMenuSubItem>
              <SidebarMenuSubItem>
                <SidebarMenuSubButton isActive>Active item</SidebarMenuSubButton>
              </SidebarMenuSubItem>
            </SidebarMenuSub>
          </div>
        </div>

        <div className="flex w-[220px] flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            Sidebar Group Label & Action
          </span>
          <div className="flex flex-col rounded-radius border border-sidebar-border bg-sidebar p-xs">
            <SidebarGroupLabel>Sidebar label</SidebarGroupLabel>
            <div className="relative">
              <SidebarGroupLabel>Action group</SidebarGroupLabel>
              <SidebarGroupAction aria-label="Add project">
                <PlusIcon />
              </SidebarGroupAction>
            </div>
          </div>
        </div>

        <div className="flex w-[220px] flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            SidebarMenuAction (Hover / Active)
          </span>
          <div className="rounded-radius border border-sidebar-border bg-sidebar p-xs">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive>
                  <FileTextIcon />
                  <span className="truncate">Active Item</span>
                </SidebarMenuButton>
                <SidebarMenuAction showOnHover aria-label="더보기">
                  <MoreHorizontalIcon />
                </SidebarMenuAction>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <SettingsIcon />
                  <span className="truncate">Hover to reveal</span>
                </SidebarMenuButton>
                <SidebarMenuAction showOnHover aria-label="설정 추가">
                  <PlusIcon />
                </SidebarMenuAction>
              </SidebarMenuItem>
            </SidebarMenu>
          </div>
        </div>

        <div className="flex w-[220px] flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            SidebarMenuSkeleton (Loading)
          </span>
          <div className="rounded-radius border border-sidebar-border bg-sidebar p-xs">
            <SidebarMenu>
              {Array.from({ length: 4 }).map((_, i) => (
                <SidebarMenuItem key={i}>
                  <SidebarMenuSkeleton showIcon />
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </div>
        </div>
      </div>

      {/* 4. RTL Support Preview */}
      <div className="flex flex-col gap-xs">
        <span className="text-xs font-semibold text-muted-foreground">
          RTL Sidebar (dir=&quot;rtl&quot; side=&quot;right&quot;)
        </span>
        <RtlSidebarPreview />
      </div>
    </div>
  ),
};
