import * as React from "react";
import {
  SidebarProvider,
  Sidebar,
  SidebarTrigger,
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
  SidebarMenuBadge,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarSeparator,
} from "../components/ui/sidebar";
import {
  CheckCircleIcon,
  FileTextIcon,
  UserIcon,
  SettingsIcon,
  CalendarIcon,
  InfoIcon,
  PlusIcon,
  ChevronsUpDownIcon,
  ChevronRightIcon,
  ChevronDownIcon,
} from "../components/ui/icons";
import { Kbd } from "../components/ui/kbd";
import type { Story } from "../playground/types";

function InteractiveSidebarDemo() {
  const [activeItem, setActiveItem] = React.useState("dashboard");
  const [settlementOpen, setSettlementOpen] = React.useState(true);
  const [subItem, setSubItem] = React.useState("daily");

  return (
    <div className="flex h-[560px] w-full overflow-hidden rounded-radius border border-border bg-background">
      <SidebarProvider defaultOpen={true}>
        <Sidebar collapsible="icon">
          <SidebarHeader>
            <div className="flex items-center gap-xs rounded-radius-md p-2xs transition-colors hover:bg-sidebar-accent">
              <div className="flex size-2xl shrink-0 items-center justify-center rounded-radius-md bg-sidebar-primary text-xs font-semibold text-sidebar-primary-foreground">
                PV
              </div>
              <div className="flex min-w-0 flex-1 flex-col group-data-[collapsible=icon]:hidden">
                <span className="truncate text-sm font-semibold leading-5 text-foreground">
                  Payverse HQ
                </span>
                <span className="truncate text-xs leading-4 text-muted-foreground">
                  Enterprise Plan
                </span>
              </div>
              <ChevronsUpDownIcon className="size-md shrink-0 text-muted-foreground group-data-[collapsible=icon]:hidden" />
            </div>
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
                    <SidebarMenuButton
                      isActive={activeItem === "settlement"}
                      onClick={() => {
                        setActiveItem("settlement");
                        setSettlementOpen((o) => !o);
                      }}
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
                          <ChevronRightIcon className="size-md text-sidebar-foreground" />
                        )}
                      </span>
                    </SidebarMenuButton>

                    {settlementOpen && (
                      <SidebarMenuSub>
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton
                            isActive={subItem === "daily"}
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
                            isActive={subItem === "monthly"}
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
                            isActive={subItem === "refund"}
                            onClick={() => {
                              setActiveItem("settlement");
                              setSubItem("refund");
                            }}
                          >
                            환불 및 취소 원장
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      </SidebarMenuSub>
                    )}
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarSeparator />

            <SidebarGroup>
              <div className="relative">
                <SidebarGroupLabel>Management</SidebarGroupLabel>
                <SidebarGroupAction title="설정 추가">
                  <PlusIcon />
                </SidebarGroupAction>
              </div>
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
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter>
            <div className="flex items-center gap-xs rounded-radius-md p-2xs transition-colors hover:bg-sidebar-accent">
              <div className="flex size-2xl shrink-0 items-center justify-center rounded-radius-full bg-muted text-xs font-semibold text-foreground">
                SY
              </div>
              <div className="flex min-w-0 flex-1 flex-col group-data-[collapsible=icon]:hidden">
                <span className="truncate text-sm font-medium leading-5 text-foreground">
                  김서연
                </span>
                <span className="truncate text-xs leading-4 text-muted-foreground">
                  seoyeon@payverse.io
                </span>
              </div>
              <ChevronsUpDownIcon className="size-md shrink-0 text-muted-foreground group-data-[collapsible=icon]:hidden" />
            </div>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset>
          <header className="flex h-4xl items-center gap-sm border-b border-border bg-background px-md">
            <SidebarTrigger />
            <div className="h-md w-px bg-border" />
            <div className="flex items-center gap-xs text-xs">
              <span className="text-muted-foreground">홈</span>
              <span className="text-muted-foreground">/</span>
              <span className="font-medium capitalize text-foreground">
                {activeItem}
              </span>
            </div>
          </header>

          <div className="flex flex-1 flex-col gap-md overflow-y-auto p-xl">
            <div>
              <h2 className="text-base font-semibold text-foreground">
                대시보드 개요
              </h2>
              <p className="mt-2xs text-xs text-muted-foreground">
                좌측 상단 토글 버튼 또는 <Kbd>⌘B</Kbd> 단축키로 240px / 52px 모드를 전환할 수 있습니다.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-md sm:grid-cols-3">
              <div className="rounded-radius border border-border bg-card p-md">
                <span className="text-xs text-muted-foreground">오늘 총 결제액</span>
                <div className="mt-2xs text-lg font-semibold text-foreground">
                  ₩ 14,250,000
                </div>
                <span className="mt-2xs inline-block text-xs font-medium text-success">
                  ↑ 전일 대비 12.4%
                </span>
              </div>
              <div className="rounded-radius border border-border bg-card p-md">
                <span className="text-xs text-muted-foreground">신규 주문 건수</span>
                <div className="mt-2xs text-lg font-semibold text-foreground">
                  1,248건
                </div>
                <span className="mt-2xs inline-block text-xs font-medium text-success">
                  ↑ 전일 대비 5.8%
                </span>
              </div>
              <div className="rounded-radius border border-border bg-card p-md">
                <span className="text-xs text-muted-foreground">정산 대기액</span>
                <div className="mt-2xs text-lg font-semibold text-foreground">
                  ₩ 3,820,000
                </div>
                <span className="mt-2xs inline-block text-xs text-muted-foreground">
                  금일 18:00 자동 정산
                </span>
              </div>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}

export const sidebarStory: Story = {
  name: "Sidebar",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=2047-13020",
  controls: [],
  render: () => <InteractiveSidebarDemo />,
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
            Sidebar Badge (Default / Primary)
          </span>
          <div className="flex items-center gap-sm rounded-radius border border-sidebar-border bg-sidebar p-sm">
            <SidebarMenuBadge variant="default" className="ml-0">
              1
            </SidebarMenuBadge>
            <SidebarMenuBadge variant="primary" className="ml-0">
              1
            </SidebarMenuBadge>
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

      {/* 3. 2nd Level & Group Label */}
      <div className="flex flex-wrap gap-xl">
        <div className="flex w-[220px] flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            Sidebar Item / 2nd Level
          </span>
          <div className="rounded-radius border border-sidebar-border bg-sidebar p-sm">
            <SidebarMenuSub className="ml-xs mr-0">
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
            Sidebar Group Label
          </span>
          <div className="flex flex-col rounded-radius border border-sidebar-border bg-sidebar p-xs">
            <SidebarGroupLabel>Sidebar label</SidebarGroupLabel>
            <SidebarGroupLabel>
              <span>Action group</span>
              <SidebarMiniButton aria-label="Add">
                <PlusIcon />
              </SidebarMiniButton>
            </SidebarGroupLabel>
          </div>
        </div>
      </div>
    </div>
  ),
};
