import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "../components/ui/sheet";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Switch } from "../components/ui/switch";
import type { SheetContentProps } from "../components/ui/sheet";
import type { Story } from "../playground/types";

const SIDES: NonNullable<SheetContentProps["side"]>[] = ["right", "left", "top", "bottom"];

export const sheetStory: Story = {
  name: "Sheet",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-14738",
  controls: [
    { type: "select", name: "side", label: "side", options: SIDES, default: "right" },
    { type: "boolean", name: "inset", label: "inset (플로팅)", default: false },
  ],
  render: (args, setArg) => (
    <>
      <Button variant="outline" onClick={() => setArg("open", true)}>
        사이드 시트 열기
      </Button>
      <Sheet open={Boolean(args.open)} onOpenChange={(o) => setArg("open", o)}>
        <SheetContent side={args.side as SheetContentProps["side"]} inset={Boolean(args.inset)}>
          <SheetHeader>
            <SheetTitle>프로필 설정</SheetTitle>
            <SheetDescription>개인정보 및 환경설정을 관리할 수 있습니다.</SheetDescription>
          </SheetHeader>
          <div className="flex flex-col gap-4 p-6 pt-2">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-foreground">사용자 이름</label>
              <Input defaultValue="홍길동" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-foreground">이메일 주소</label>
              <Input defaultValue="user@example.com" />
            </div>
            <div className="pt-2">
              <Switch
                label="이메일 알림 수신"
                description="주요 보안 업데이트 알림을 받습니다."
                defaultChecked
              />
            </div>
          </div>
          <SheetFooter>
            <Button variant="outline" onClick={() => setArg("open", false)}>
              취소
            </Button>
            <Button variant="primary" onClick={() => setArg("open", false)}>
              저장 완료
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  ),
};
