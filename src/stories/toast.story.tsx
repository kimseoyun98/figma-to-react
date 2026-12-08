import { Toast } from "../components/ui/toast";
import type { ToastProps } from "../components/ui/toast";
import { Button } from "../components/ui/button";
import { CheckCircle2 } from "lucide-react";
import type { Story } from "../playground/types";

const TYPES: NonNullable<ToastProps["type"]>[] = [
  "default",
  "success",
  "info",
  "warning",
  "error",
  "loading",
];

const STACKS = ["1", "2", "3"];
const ORDERS: NonNullable<ToastProps["order"]>[] = ["bottom-to-top", "top-to-bottom"];

export const toastStory: Story = {
  name: "Sonner",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=2047-14542",
  controls: [
    { type: "select", name: "type", label: "type", options: TYPES, default: "success" },
    { type: "select", name: "stack", label: "stack", options: STACKS, default: "1" },
    { type: "select", name: "order", label: "order", options: ORDERS, default: "bottom-to-top" },
    { type: "text", name: "title", label: "title", default: "Event has been created" },
    { type: "text", name: "description", label: "description", default: "Sunday, December 03, 2023 at 9:00 AM" },
    { type: "boolean", name: "hasAction", label: "has action", default: true },
    { type: "boolean", name: "hasClose", label: "has close", default: false },
  ],
  code: (args) => {
    const stack = Number(args.stack) || 1;
    const props = [
      args.type !== "default" ? `type="${String(args.type)}"` : "",
      stack !== 1 ? `stack={${stack}}` : "",
      args.order !== "bottom-to-top" ? `order="${String(args.order)}"` : "",
      `title="${String(args.title)}"`,
      args.description ? `description="${String(args.description)}"` : "",
      args.hasAction
        ? `action={<Button size="xs" variant="primary">Undo</Button>}`
        : "",
      args.hasClose ? `onClose={() => {}}` : "",
    ]
      .filter(Boolean)
      .join("\n      ");
    const imports = args.hasAction ? "Button, Toast" : "Toast";

    return `import { ${imports} } from "pv-ui-kit";

export function ToastDemo() {
  return (
    <Toast
      ${props}
    />
  );
}`;
  },
  render: (args) => (
    <div className="w-[356px]">
      <Toast
        type={args.type as ToastProps["type"]}
        stack={(Number(args.stack) || 1) as ToastProps["stack"]}
        order={args.order as ToastProps["order"]}
        title={String(args.title)}
        description={args.description ? String(args.description) : undefined}
        action={
          args.hasAction ? (
            <Button size="xs" variant="primary">
              Undo
            </Button>
          ) : undefined
        }
        onClose={args.hasClose ? () => {} : undefined}
      />
    </div>
  ),
  gallery: (
    <div className="flex flex-col gap-2xl">
      {/* 1. Figma Sonner Content 4종 */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Sonner Content (Simple / Loading / Line &amp; Icon / Lines &amp; Button)
        </span>
        <div className="grid grid-cols-1 gap-sm md:grid-cols-2">
          <Toast title="Line 1" />
          <Toast type="loading" title="Loading..." />
          <Toast
            icon={<CheckCircle2 className="size-lg text-foreground" />}
            title="Line 1"
          />
          <Toast
            icon={<CheckCircle2 className="size-lg text-foreground" />}
            title="Event has been created"
            description="Sunday, December 03, 2023 at 9:00 AM"
            action={
              <Button size="xs" variant="primary">
                Undo
              </Button>
            }
          />
        </div>
      </div>

      {/* 2. Stack Levels × Order */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Stack (1 / 2 / 3 Levels) × Order (Bottom to Top / Top to Bottom)
        </span>
        <div className="grid grid-cols-1 gap-lg md:grid-cols-2">
          <div className="flex flex-col gap-md">
            <span className="text-xs text-muted-foreground">Bottom to Top</span>
            <Toast
              stack={1}
              order="bottom-to-top"
              title="1 Level Stack"
              description="단일 알림 카드 (356px, p-md, shadow-sm)"
              action={
                <Button size="xs" variant="primary">
                  Undo
                </Button>
              }
            />
            <Toast
              stack={2}
              order="bottom-to-top"
              title="2 Levels Stack"
              description="뒤쪽에 1장의 백드롭 카드가 겹쳐 표시됩니다."
              action={
                <Button size="xs" variant="primary">
                  Undo
                </Button>
              }
            />
            <Toast
              stack={3}
              order="bottom-to-top"
              title="3 Levels Stack"
              description="최대 3단 깊이 스택으로 다중 알림을 표현합니다."
              action={
                <Button size="xs" variant="primary">
                  Undo
                </Button>
              }
            />
          </div>
          <div className="flex flex-col gap-md">
            <span className="text-xs text-muted-foreground">Top to Bottom</span>
            <Toast stack={1} order="top-to-bottom" title="1 Level — Single line" />
            <Toast stack={2} order="top-to-bottom" title="2 Levels — Single line" />
            <Toast stack={3} order="top-to-bottom" title="3 Levels — Single line" />
          </div>
        </div>
      </div>

      {/* 3. Semantic Status Variants */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          상태별 토스트 (Success / Info / Warning / Error / Loading)
        </span>
        <div className="grid grid-cols-1 items-start gap-sm md:grid-cols-2">
          <Toast
            type="success"
            title="업로드가 완료되었습니다"
            description="3개의 파일이 정상적으로 등록되었습니다."
            action={
              <Button size="xs" variant="primary">
                확인
              </Button>
            }
          />
          <Toast
            type="info"
            title="새로운 기능 안내"
            description="여러 항목을 한 번에 선택하여 편집할 수 있습니다."
            action={
              <Button size="xs" variant="outline">
                자세히
              </Button>
            }
          />
          <Toast
            type="warning"
            title="저장 공간 부족 경고"
            description="전체 용량의 90% 이상을 사용하고 있습니다."
            onClose={() => {}}
          />
          <Toast
            type="error"
            title="네트워크 연결 실패"
            description="서버와 통신할 수 없습니다. 다시 시도해 주세요."
            action={
              <Button size="xs" variant="destructive">
                재시도
              </Button>
            }
          />
          <Toast
            type="loading"
            title="데이터 내보내는 중..."
            description="완료 시 자동으로 다운로드됩니다."
          />
        </div>
      </div>
    </div>
  ),
};
