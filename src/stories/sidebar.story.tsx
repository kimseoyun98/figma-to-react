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
import type { Story } from "../playground/types";

function InteractiveSidebarDemo() {
  const [activeItem, setActiveItem] = React.useState("dashboard");
  const [settlementOpen, setSettlementOpen] = React.useState(true);
  const [subItem, setSubItem] = React.useState("daily");

  return (
    <div className="w-full h-[620px] rounded-xl border border-border overflow-hidden bg-background shadow-xs flex">
      <SidebarProvider defaultOpen={true}>
        {/* 사이드바 영역 */}
        <Sidebar collapsible="icon">
          {/* 1. Header: 워크스페이스 / 팀 셀렉터 */}
          <SidebarHeader>
            <div className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-secondary/70 cursor-pointer transition-colors">
              <div className="size-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
                PV
              </div>
              <div className="flex flex-col min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
                <span className="text-xs font-semibold text-foreground truncate">
                  Payverse HQ
                </span>
                <span className="text-[11px] text-muted-foreground truncate font-mono">
                  Enterprise Plan
                </span>
              </div>
              <ChevronsUpDownIcon className="size-3.5 text-muted-foreground shrink-0 group-data-[collapsible=icon]:hidden" />
            </div>
          </SidebarHeader>

          {/* 2. Content: 메뉴 그룹 및 항목 */}
          <SidebarContent>
            {/* 플랫폼 그룹 */}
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
                      <CheckCircleIcon className="size-4 shrink-0 text-primary" />
                      <span className="group-data-[collapsible=icon]:hidden">대시보드</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={activeItem === "orders"}
                      onClick={() => setActiveItem("orders")}
                      tooltip="주문/결제 관리"
                    >
                      <FileTextIcon className="size-4 shrink-0" />
                      <span className="group-data-[collapsible=icon]:hidden">주문/결제 관리</span>
                      <SidebarMenuBadge>12</SidebarMenuBadge>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={activeItem === "customers"}
                      onClick={() => setActiveItem("customers")}
                      tooltip="고객 관리"
                    >
                      <UserIcon className="size-4 shrink-0" />
                      <span className="group-data-[collapsible=icon]:hidden">고객 관리</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  {/* 서브메뉴가 있는 항목 */}
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={activeItem === "settlement"}
                      onClick={() => {
                        setActiveItem("settlement");
                        setSettlementOpen(!settlementOpen);
                      }}
                      tooltip="정산 리포트"
                    >
                      <CalendarIcon className="size-4 shrink-0" />
                      <span className="flex-1 group-data-[collapsible=icon]:hidden">
                        정산 리포트
                      </span>
                      <span className="group-data-[collapsible=icon]:hidden">
                        {settlementOpen ? (
                          <ChevronDownIcon className="size-3 text-muted-foreground" />
                        ) : (
                          <ChevronRightIcon className="size-3 text-muted-foreground" />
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

            {/* 관리자 및 설정 그룹 */}
            <SidebarGroup>
              <div className="relative">
                <SidebarGroupLabel>Management</SidebarGroupLabel>
                <SidebarGroupAction title="설정 추가">
                  <PlusIcon size={13} />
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
                      <SettingsIcon className="size-4 shrink-0" />
                      <span className="group-data-[collapsible=icon]:hidden">API 및 웹훅</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={activeItem === "system"}
                      onClick={() => setActiveItem("system")}
                      tooltip="시스템 상태"
                    >
                      <InfoIcon className="size-4 shrink-0" />
                      <span className="group-data-[collapsible=icon]:hidden">시스템 상태</span>
                      <SidebarMenuBadge>정상</SidebarMenuBadge>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          {/* 3. Footer: 사용자 프로필 */}
          <SidebarFooter>
            <div className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-secondary/70 cursor-pointer transition-colors">
              <div className="size-8 rounded-full bg-neutral-200 dark:bg-neutral-800 text-foreground font-semibold text-xs flex items-center justify-center shrink-0">
                SY
              </div>
              <div className="flex flex-col min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
                <span className="text-xs font-semibold text-foreground truncate">
                  김서윤
                </span>
                <span className="text-[11px] text-muted-foreground truncate">
                  seoyun@payverse.io
                </span>
              </div>
              <ChevronsUpDownIcon className="size-3.5 text-muted-foreground shrink-0 group-data-[collapsible=icon]:hidden" />
            </div>
          </SidebarFooter>
        </Sidebar>

        {/* 메인 인셋 컨텐츠 영역 */}
        <SidebarInset>
          {/* 상단 액션바 */}
          <header className="flex h-12 items-center gap-3 border-b border-border px-4 bg-card/60 backdrop-blur-xs">
            <SidebarTrigger />
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-2 text-xs">
              <span className="text-muted-foreground">홈</span>
              <span className="text-muted-foreground">/</span>
              <span className="font-semibold text-foreground capitalize">
                {activeItem}
              </span>
            </div>
          </header>

          {/* 메인 본문 */}
          <div className="flex-1 p-6 flex flex-col gap-4 overflow-y-auto">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-foreground">
                  대시보드 개요
                </h2>
                <p className="text-xs text-muted-foreground">
                  좌측 상단의 사이드바 버튼을 누르거나 <kbd className="font-mono bg-muted px-1.5 py-0.5 rounded text-[11px]">Cmd+B</kbd>로 접기/펼치기 가능합니다.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-xl border border-border bg-card p-4 shadow-xs">
                <span className="text-xs text-muted-foreground">오늘 총 결제액</span>
                <div className="text-xl font-bold mt-1 text-foreground">₩ 14,250,000</div>
                <span className="text-[11px] text-success font-medium mt-1 inline-block">↑ 전일 대비 12.4%</span>
              </div>
              <div className="rounded-xl border border-border bg-card p-4 shadow-xs">
                <span className="text-xs text-muted-foreground">신규 주문 건수</span>
                <div className="text-xl font-bold mt-1 text-foreground">1,248건</div>
                <span className="text-[11px] text-success font-medium mt-1 inline-block">↑ 전일 대비 5.8%</span>
              </div>
              <div className="rounded-xl border border-border bg-card p-4 shadow-xs">
                <span className="text-xs text-muted-foreground">정산 대기액</span>
                <div className="text-xl font-bold mt-1 text-foreground">₩ 3,820,000</div>
                <span className="text-[11px] text-muted-foreground font-medium mt-1 inline-block">금일 18:00 자동 정산</span>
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
};
