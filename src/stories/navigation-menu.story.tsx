import * as React from "react";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "../components/ui/navigation-menu";
import {
  SettingsIcon,
  InfoIcon,
  UserIcon,
  CheckCircleIcon,
  FileTextIcon,
} from "../components/ui/icons";
import type { Story } from "../playground/types";

function InteractiveNavMenu() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="flex min-h-[320px] flex-col items-start gap-6 p-4">
      <NavigationMenu>
        <NavigationMenuList>
          {/* Item 1: Dropdown */}
          <NavigationMenuItem>
            <NavigationMenuTrigger
              isOpen={openIndex === 0}
              onClick={() => toggle(0)}
            >
              제품 소개
            </NavigationMenuTrigger>
            <NavigationMenuContent isOpen={openIndex === 0} className="w-[320px]">
              <div className="flex flex-col gap-1">
                <NavigationMenuLink
                  href="#"
                  title="디자인 시스템 (P.V UI Kit)"
                  description="일관된 사용자 경험을 위한 공식 React 컴포넌트 라이브러리"
                  leftIcon={<CheckCircleIcon size={16} className="text-primary" />}
                />
                <NavigationMenuLink
                  href="#"
                  title="Figma MCP 파이프라인"
                  description="피그마 디자인 토큰 및 레이아웃을 코드로 자동 동기화"
                  leftIcon={<FileTextIcon size={16} />}
                />
                <NavigationMenuLink
                  href="#"
                  title="인터랙션 연구소"
                  description="SEED 규격 햅틱 애니메이션 및 마이크로 모션 랩"
                  leftIcon={<SettingsIcon size={16} />}
                />
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>

          {/* Item 2: Dropdown */}
          <NavigationMenuItem>
            <NavigationMenuTrigger
              isOpen={openIndex === 1}
              onClick={() => toggle(1)}
            >
              솔루션
            </NavigationMenuTrigger>
            <NavigationMenuContent isOpen={openIndex === 1} className="w-[280px]">
              <div className="flex flex-col gap-1">
                <NavigationMenuLink
                  href="#"
                  title="엔터프라이즈 결제"
                  description="대규모 결제 트래픽을 위한 고성능 모듈"
                  leftIcon={<InfoIcon size={16} />}
                />
                <NavigationMenuLink
                  href="#"
                  title="파트너사 연동"
                  description="간편 API 및 웹훅 연동 가이드"
                  leftIcon={<UserIcon size={16} />}
                />
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>

          {/* Item 3: Simple link */}
          <NavigationMenuItem>
            <NavigationMenuLink href="#">문서</NavigationMenuLink>
          </NavigationMenuItem>

          {/* Item 4: Simple link */}
          <NavigationMenuItem>
            <NavigationMenuLink href="#">고객지원</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}

export const navigationMenuStory: Story = {
  name: "Navigation Menu",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=2078-520",
  controls: [],
  render: () => <InteractiveNavMenu />,
  gallery: (
    <div className="flex flex-col gap-12 max-w-2xl">
      {/* 1. Header Bar Example */}
      <div>
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          1. Header Navigation Bar (GNB)
        </h4>
        <div className="flex items-center justify-between rounded-xl border border-border bg-card p-3 shadow-xs">
          <div className="flex items-center gap-6">
            <span className="font-bold text-sm tracking-tight text-foreground">PAYVERSE</span>
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger isOpen={false}>서비스</NavigationMenuTrigger>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger isOpen={false}>리소스</NavigationMenuTrigger>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink href="#">가격안내</NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" className="rounded-lg px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted">
              로그인
            </button>
            <button type="button" className="rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90">
              시작하기
            </button>
          </div>
        </div>
      </div>

      {/* 2. Menu Item Variants */}
      <div>
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          2. Flyout Menu Items (Title + Description + Icon)
        </h4>
        <div className="flex flex-col gap-1.5 w-[320px] rounded-xl border border-border bg-popover p-2 shadow-md">
          <NavigationMenuLink
            href="#"
            title="대시보드 개요"
            description="실시간 매출 및 주문 상태를 한눈에 파악합니다."
            leftIcon={<CheckCircleIcon size={16} className="text-primary" />}
          />
          <NavigationMenuLink
            href="#"
            title="정산 및 환불 내역"
            description="일별/월별 정산 리포트 및 자동 송금 관리"
            leftIcon={<FileTextIcon size={16} />}
          />
          <NavigationMenuLink
            href="#"
            title="API 보안 키 관리"
            description="REST API 인증 키 발급 및 권한 설정"
            leftIcon={<SettingsIcon size={16} />}
          />
        </div>
      </div>
    </div>
  ),
};
