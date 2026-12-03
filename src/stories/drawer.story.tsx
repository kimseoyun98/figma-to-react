import {
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
} from "../components/ui/drawer";
import { Button } from "../components/ui/button";
import type { SheetContentProps } from "../components/ui/sheet";
import type { Story } from "../playground/types";

const SIDES: NonNullable<SheetContentProps["side"]>[] = [
  "bottom",
  "top",
  "left",
  "right",
];

export const drawerStory: Story = {
  name: "Drawer",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1962-14345",
  controls: [
    { type: "select", name: "side", label: "side", options: SIDES, default: "bottom" },
    { type: "boolean", name: "showHandle", label: "Show Handle", default: true },
    { type: "boolean", name: "inset", label: "Inset (floating)", default: false },
    { type: "boolean", name: "showClose", label: "Show Close", default: false },
  ],
  code: (args) => {
    const sideProp = args.side !== "bottom" ? `\n  side="${String(args.side)}"` : "";
    const handleProp = args.showHandle ? "" : "\n  showHandle={false}";
    const insetProp = args.inset ? "\n  inset" : "";
    const closeProp = args.showClose ? "\n  showClose" : "";
    return `import * as React from "react";
import {
  Button,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
} from "pv-ui-kit";

export function DrawerDemo() {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        드로어 열기
      </Button>
      <Drawer
        open={open}
        onOpenChange={setOpen}${sideProp}${handleProp}${insetProp}${closeProp}
      >
        <DrawerBody>
          <DrawerHeader className="p-xs">
            <DrawerTitle>정산 필터 설정</DrawerTitle>
            <DrawerDescription>P.V UI Kit 바텀 드로어 패널입니다.</DrawerDescription>
          </DrawerHeader>
        </DrawerBody>
        <DrawerFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>닫기</Button>
          <Button variant="primary" onClick={() => setOpen(false)}>적용</Button>
        </DrawerFooter>
      </Drawer>
    </>
  );
}`;
  },
  render: (args, setArg) => (
    <div className="p-md">
      <Button variant="outline" onClick={() => setArg("open", true)}>
        드로어 열기
      </Button>
      <Drawer
        open={Boolean(args.open)}
        onOpenChange={(o) => setArg("open", o)}
        side={args.side as SheetContentProps["side"]}
        showHandle={Boolean(args.showHandle)}
        inset={Boolean(args.inset)}
        showClose={Boolean(args.showClose)}
      >
        <DrawerBody className="mx-auto w-full max-w-md">
          <DrawerHeader className="p-xs">
            <DrawerTitle>드로어 제목</DrawerTitle>
            <DrawerDescription>
              화면 하단 플러시 바텀 드로어(상단 10px 라운드 · 50×3px 드래그 핸들)입니다.
            </DrawerDescription>
          </DrawerHeader>
          <div className="p-xs text-sm text-foreground">
            필요한 필터 조건이나 빠른 액션을 슬롯 영역에 자유롭게 배치할 수 있습니다.
          </div>
        </DrawerBody>
        <DrawerFooter>
          <Button variant="outline" onClick={() => setArg("open", false)}>
            닫기
          </Button>
          <Button variant="primary" onClick={() => setArg("open", false)}>
            확인
          </Button>
        </DrawerFooter>
      </Drawer>
    </div>
  ),
  gallery: (
    <div className="flex w-full max-w-5xl flex-col gap-xl">
      {/* 1. Figma Drawer (Slots) & Context (1962:14345 / 1953:22786) */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          1. Drawer (Slots) &amp; Mobile / Desktop Context (1962:14345)
        </h4>
        <div className="grid grid-cols-1 items-start gap-lg lg:grid-cols-[360px_1fr]">
          {/* Mobile Context */}
          <div className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">
              Mobile Context (390px, flush bottom, top radius 10px)
            </span>
            <div className="flex h-[340px] flex-col justify-end overflow-hidden rounded-radius-xl border border-border bg-backdrop/20">
              <Drawer inline className="min-h-[210px]">
                <DrawerBody>
                  <div className="flex flex-1 flex-col justify-between gap-sm rounded-radius-sm border border-dashed border-border p-md">
                    <div className="space-y-2xs">
                      <div className="text-base font-medium text-foreground">
                        결제 수단 선택
                      </div>
                      <div className="text-xs text-muted-foreground">
                        정산에 사용할 기본 결제 수단을 선택하세요.
                      </div>
                    </div>
                    <div className="flex gap-xs">
                      <Button variant="outline" className="flex-1">
                        취소
                      </Button>
                      <Button variant="primary" className="flex-1">
                        선택 완료
                      </Button>
                    </div>
                  </div>
                </DrawerBody>
              </Drawer>
            </div>
          </div>

          {/* Desktop Context */}
          <div className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">
              Desktop Context (full-width flush bottom, 50×3px drag handle)
            </span>
            <div className="flex h-[340px] flex-col justify-end overflow-hidden rounded-radius-xl border border-border bg-backdrop/20">
              <Drawer inline className="min-h-[190px]">
                <DrawerBody>
                  <div className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-between gap-sm p-sm">
                    <div className="space-y-2xs">
                      <div className="text-base font-medium text-foreground">
                        정산 리포트 내보내기
                      </div>
                      <div className="text-sm text-muted-foreground">
                        선택한 기간의 거래 내역을 CSV 또는 Excel 형식으로 즉시 다운로드합니다.
                      </div>
                    </div>
                    <div className="flex justify-end gap-xs">
                      <Button variant="outline">취소</Button>
                      <Button variant="primary">다운로드</Button>
                    </div>
                  </div>
                </DrawerBody>
              </Drawer>
            </div>
          </div>
        </div>
      </section>
    </div>
  ),
};
