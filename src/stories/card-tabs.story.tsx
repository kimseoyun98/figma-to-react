import {
  CardTabs,
  CardTabsContent,
  CardTabsList,
  CardTabsTrigger,
} from "../components/ui/card-tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import type { Story } from "../playground/types";

function createPreviewSvgDataUri(label: string, accent: string): string {
  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180">`,
    `<rect width="320" height="180" fill="#f5f5f5"/>`,
    `<rect x="24" y="24" width="272" height="132" rx="12" fill="#ffffff" stroke="#e5e5e5"/>`,
    `<rect x="44" y="46" width="96" height="14" rx="7" fill="${accent}"/>`,
    `<rect x="44" y="72" width="204" height="10" rx="5" fill="#e5e5e5"/>`,
    `<rect x="44" y="92" width="160" height="10" rx="5" fill="#e5e5e5"/>`,
    `<text x="44" y="136" font-family="sans-serif" font-size="13" font-weight="600" fill="#737373">${label}</text>`,
    `</svg>`,
  ].join("");
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const PREVIEW_WIDGET = createPreviewSvgDataUri("Payment Widget", "#3b82f6");
const PREVIEW_API = createPreviewSvgDataUri("Direct API", "#2563eb");
const PREVIEW_BILLING = createPreviewSvgDataUri("Billing Key", "#16a34a");

export const cardTabsStory: Story = {
  name: "Card Tabs",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=4382-615",
  controls: [
    { type: "boolean", name: "withImage", label: "Show image", default: false },
    { type: "boolean", name: "withDescription", label: "Show description", default: true },
  ],
  render: (args) => {
    const withImage = Boolean(args.withImage);
    const withDescription = Boolean(args.withDescription);

    return (
      <div className="w-full max-w-[760px]">
        <CardTabs defaultValue="widget">
          <CardTabsList aria-label="연동 방식 선택">
            <CardTabsTrigger
              value="widget"
              title="결제위젯 연동"
              description={withDescription ? "노코드 UI 설정과 빠른 결제창 연동" : undefined}
              imageSrc={withImage ? PREVIEW_WIDGET : undefined}
              imageAlt="결제위젯 미리보기"
            />
            <CardTabsTrigger
              value="api"
              title="API 직접 연동"
              description={withDescription ? "커스텀 결제 흐름과 서버 직접 승인" : undefined}
              imageSrc={withImage ? PREVIEW_API : undefined}
              imageAlt="API 직접 연동 미리보기"
            />
            <CardTabsTrigger
              value="billing"
              title="정기결제 (빌링)"
              description={withDescription ? "빌링키 발급 기반 구독·자동결제" : undefined}
              imageSrc={withImage ? PREVIEW_BILLING : undefined}
              imageAlt="정기결제 미리보기"
            />
          </CardTabsList>
          <CardTabsContent value="widget">
            <Card>
              <CardHeader>
                <CardTitle>결제위젯 연동 가이드</CardTitle>
                <CardDescription>
                  프론트엔드 SDK에 클라이언트 키만 전달하면 결제 수단 UI가 자동 구성됩니다.
                </CardDescription>
              </CardHeader>
              <CardContent divider>
                <p className="text-sm text-muted-foreground">
                  어드민에서 결제 수단 노출 순서와 약관을 배포 없이 실시간으로 변경할 수 있습니다.
                </p>
              </CardContent>
            </Card>
          </CardTabsContent>
          <CardTabsContent value="api">
            <Card>
              <CardHeader>
                <CardTitle>API 직접 연동 가이드</CardTitle>
                <CardDescription>
                  자체 UI에서 인증 완료 후 승인 API를 호출해 거래를 확정합니다.
                </CardDescription>
              </CardHeader>
              <CardContent divider>
                <p className="text-sm text-muted-foreground">
                  멱등성 키(Idempotency-Key)와 웹훅 서명 검증을 함께 적용하는 것을 권장합니다.
                </p>
              </CardContent>
            </Card>
          </CardTabsContent>
          <CardTabsContent value="billing">
            <Card>
              <CardHeader>
                <CardTitle>정기결제 (빌링) 가이드</CardTitle>
                <CardDescription>
                  최초 1회 카드 등록으로 빌링키를 발급받아 주기적으로 자동 결제를 요청합니다.
                </CardDescription>
              </CardHeader>
              <CardContent divider>
                <p className="text-sm text-muted-foreground">
                  실패 시 재시도 정책과 카드 변경 흐름을 웹훅 이벤트와 연계해 운영할 수 있습니다.
                </p>
              </CardContent>
            </Card>
          </CardTabsContent>
        </CardTabs>
      </div>
    );
  },
  code: (args) => {
    const withImage = Boolean(args.withImage);
    const withDescription = Boolean(args.withDescription);

    return [
      `import {`,
      `  CardTabs,`,
      `  CardTabsList,`,
      `  CardTabsTrigger,`,
      `  CardTabsContent,`,
      `} from "pv-ui-kit";`,
      ``,
      `<CardTabs defaultValue="widget">`,
      `  <CardTabsList>`,
      `    <CardTabsTrigger`,
      `      value="widget"`,
      `      title="결제위젯 연동"`,
      withDescription ? `      description="노코드 UI 설정과 빠른 결제창 연동"` : "",
      withImage ? `      imageSrc="/images/widget-preview.png"` : "",
      withImage ? `      imageAlt="결제위젯 미리보기"` : "",
      `    />`,
      `    <CardTabsTrigger`,
      `      value="api"`,
      `      title="API 직접 연동"`,
      withDescription ? `      description="커스텀 결제 흐름과 서버 직접 승인"` : "",
      withImage ? `      imageSrc="/images/api-preview.png"` : "",
      withImage ? `      imageAlt="API 직접 연동 미리보기"` : "",
      `    />`,
      `  </CardTabsList>`,
      `  <CardTabsContent value="widget">결제위젯 가이드 패널</CardTabsContent>`,
      `  <CardTabsContent value="api">API 직접 연동 가이드 패널</CardTabsContent>`,
      `</CardTabs>`,
    ]
      .filter(Boolean)
      .join("\n");
  },
  gallery: (
    <div className="flex flex-col gap-2xl">
      {/* 1. 이미지 없음 (CardTabs) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold text-muted-foreground">
          CardTabs — 텍스트 카드 (이미지 없음 · Node 4382:614 / 4382:615)
        </span>
        <CardTabs defaultValue="normal">
          <CardTabsList aria-label="결제 유형 선택">
            <CardTabsTrigger
              value="normal"
              title="일반 결제"
              description="신용·체크카드 및 간편결제 1회성 단건 결제"
            />
            <CardTabsTrigger
              value="billing"
              title="정기 결제"
              description="빌링키 발급을 통한 구독·멤버십 자동 결제"
            />
            <CardTabsTrigger
              value="etc"
              title="기타 결제"
              description="가상계좌·계좌이체·휴대폰 결제 수단 연동"
            />
          </CardTabsList>
          <CardTabsContent value="normal">
            <Card>
              <CardHeader>
                <CardTitle>일반 결제</CardTitle>
                <CardDescription>
                  결제창 인증 완료 후 서버에서 결제 승인 API를 호출해 거래를 완료합니다.
                </CardDescription>
              </CardHeader>
            </Card>
          </CardTabsContent>
          <CardTabsContent value="billing">
            <Card>
              <CardHeader>
                <CardTitle>정기 결제</CardTitle>
                <CardDescription>
                  고객 카드 정보를 빌링키로 안전하게 토큰화해 원하는 주기에 자동 승인합니다.
                </CardDescription>
              </CardHeader>
            </Card>
          </CardTabsContent>
          <CardTabsContent value="etc">
            <Card>
              <CardHeader>
                <CardTitle>기타 결제</CardTitle>
                <CardDescription>
                  가상계좌 입금 완료 웹훅과 실시간 계좌이체 상태를 통합 처리합니다.
                </CardDescription>
              </CardHeader>
            </Card>
          </CardTabsContent>
        </CardTabs>
      </div>

      {/* 2. 이미지 있음 (ImageCardTabs) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold text-muted-foreground">
          ImageCardTabs — 이미지 카드 (imageSrc 제공 · Node 4382:614 / 4382:615)
        </span>
        <CardTabs defaultValue="widget">
          <CardTabsList aria-label="연동 방식 선택 (이미지 포함)">
            <CardTabsTrigger
              value="widget"
              title="결제위젯"
              description="드롭인 UI 컴포넌트로 10분 만에 연동"
              imageSrc={PREVIEW_WIDGET}
              imageAlt="결제위젯 화면 미리보기"
            />
            <CardTabsTrigger
              value="api"
              title="직접 API 연동"
              description="완전한 UI 제어와 커스텀 인증 흐름"
              imageSrc={PREVIEW_API}
              imageAlt="직접 API 연동 미리보기"
            />
            <CardTabsTrigger
              value="billing"
              title="빌링 자동결제"
              description="정기 구독 및 사용량 기반 과금 지원"
              imageSrc={PREVIEW_BILLING}
              imageAlt="빌링 자동결제 미리보기"
            />
          </CardTabsList>
          <CardTabsContent value="widget">
            <Card>
              <CardHeader>
                <CardTitle>결제위젯으로 시작하기</CardTitle>
                <CardDescription>
                  결제 수단 선택과 약관 동의 영역을 별도 개발 없이 바로 삽입합니다.
                </CardDescription>
              </CardHeader>
            </Card>
          </CardTabsContent>
          <CardTabsContent value="api">
            <Card>
              <CardHeader>
                <CardTitle>직접 API로 시작하기</CardTitle>
                <CardDescription>
                  브랜드 디자인에 맞춘 커스텀 결제 폼과 서버 승인 로직을 자유롭게 설계합니다.
                </CardDescription>
              </CardHeader>
            </Card>
          </CardTabsContent>
          <CardTabsContent value="billing">
            <Card>
              <CardHeader>
                <CardTitle>빌링 자동결제로 시작하기</CardTitle>
                <CardDescription>
                  카드 등록 API로 빌링키를 발급받은 뒤 배치·스케줄러에서 결제를 실행합니다.
                </CardDescription>
              </CardHeader>
            </Card>
          </CardTabsContent>
        </CardTabs>
      </div>
    </div>
  ),
};
