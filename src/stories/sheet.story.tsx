import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetBody,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "../components/ui/sheet";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Switch } from "../components/ui/switch";
import { CloseIcon } from "../components/ui/icons";
import type { SheetContentProps } from "../components/ui/sheet";
import type { Story } from "../playground/types";

const SIDES: NonNullable<SheetContentProps["side"]>[] = [
  "right",
  "left",
  "top",
  "bottom",
];

export const sheetStory: Story = {
  name: "Sheet",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-14738",
  controls: [
    { type: "select", name: "side", label: "side", options: SIDES, default: "right" },
    { type: "boolean", name: "scrollable", label: "scrollable", default: true },
    { type: "boolean", name: "inset", label: "inset (플로팅)", default: false },
  ],
  code: (args) => {
    const contentProps = [
      args.side !== "right" ? `side="${String(args.side)}"` : "",
      !args.scrollable ? "scrollable={false}" : "",
      args.inset ? "inset" : "",
    ]
      .filter(Boolean)
      .join(" ");
    const propStr = contentProps ? ` ${contentProps}` : "";

    return `import * as React from "react";
import {
  Button,
  Input,
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "pv-ui-kit";

export function SheetDemo() {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        사이드 시트 열기
      </Button>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent${propStr}>
          <SheetHeader>
            <SheetTitle>프로필 설정</SheetTitle>
            <SheetDescription>
              개인정보 및 환경설정을 관리할 수 있습니다.
            </SheetDescription>
          </SheetHeader>
          <SheetBody className="flex flex-col gap-md">
            <Input defaultValue="홍길동" />
          </SheetBody>
          <SheetFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => setOpen(false)}>
              Save
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  );
}`;
  },
  render: (args, setArg) => (
    <>
      <Button variant="outline" onClick={() => setArg("open", true)}>
        사이드 시트 열기
      </Button>
      <Sheet open={Boolean(args.open)} onOpenChange={(o) => setArg("open", o)}>
        <SheetContent
          side={args.side as SheetContentProps["side"]}
          scrollable={Boolean(args.scrollable)}
          inset={Boolean(args.inset)}
        >
          <SheetHeader>
            <SheetTitle>프로필 설정</SheetTitle>
            <SheetDescription>
              개인정보 및 환경설정을 관리할 수 있습니다.
            </SheetDescription>
          </SheetHeader>
          <SheetBody className="flex flex-col gap-md">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-foreground">
                사용자 이름
              </label>
              <Input defaultValue="홍길동" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-foreground">
                이메일 주소
              </label>
              <Input defaultValue="user@example.com" />
            </div>
            <div className="pt-xs">
              <Switch
                label="이메일 알림 수신"
                description="주요 보안 업데이트 알림을 받습니다."
                defaultChecked
              />
            </div>
          </SheetBody>
          <SheetFooter>
            <Button variant="outline" onClick={() => setArg("open", false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => setArg("open", false)}>
              Upgrade Plan
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  ),
  gallery: (
    <div className="flex flex-col gap-xl">
      {/* Figma Sheet (Slots): Scrollable=True vs Scrollable=False (1953:14738) */}
      <div className="flex flex-wrap items-start gap-xl">
        <div className="flex flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            Scrollable=True (Header + Scrollable Body + Muted Footer)
          </span>
          <div className="relative flex h-[360px] w-[342px] flex-col overflow-hidden border border-border bg-background shadow-lg">
            <div className="flex shrink-0 items-center justify-between p-md">
              <div className="flex flex-col gap-3xs">
                <span className="text-base font-semibold leading-6 text-foreground">
                  Edit profile
                </span>
                <span className="text-xs leading-4 text-muted-foreground">
                  Make changes to your profile here.
                </span>
              </div>
              <span className="inline-flex size-xl items-center justify-center rounded-radius-md text-muted-foreground">
                <CloseIcon className="size-md" />
              </span>
            </div>
            <div className="flex flex-1 flex-col gap-sm overflow-y-auto px-md py-xs text-sm text-muted-foreground">
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-foreground">Name</span>
                <Input defaultValue="Pedro Duarte" readOnly />
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-foreground">
                  Username
                </span>
                <Input defaultValue="peduarte" readOnly />
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-foreground">
                  Workspace
                </span>
                <Input defaultValue="Payverse Core" readOnly />
              </div>
            </div>
            <div className="mt-auto flex shrink-0 items-center justify-end gap-xs border-t border-border bg-muted p-md">
              <Button variant="outline" size="sm">
                Cancel
              </Button>
              <Button variant="primary" size="sm">
                Upgrade Plan
              </Button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-xs">
          <span className="text-xs font-semibold text-muted-foreground">
            Scrollable=False (Plain Content Slot)
          </span>
          <div className="relative flex h-[360px] w-[342px] flex-col gap-xl overflow-hidden border border-border bg-background p-md shadow-lg">
            <div className="flex flex-col gap-2xs">
              <span className="text-base font-semibold leading-6 text-foreground">
                Quick Summary
              </span>
              <span className="text-sm leading-5 text-muted-foreground">
                헤더/푸터 구분 없이 단일 슬롯 콘텐츠를 표시하는 변형입니다.
              </span>
            </div>
            <div className="flex flex-1 items-center justify-center rounded-radius-md border border-dashed border-border bg-muted/40 text-xs text-muted-foreground">
              Custom Sheet Slot Content
            </div>
          </div>
        </div>
      </div>
    </div>
  ),
};
