import { Drawer, DrawerHeader, DrawerTitle, DrawerDescription, DrawerFooter } from "../components/ui/drawer";
import { Button } from "../components/ui/button";
import type { SheetContentProps } from "../components/ui/sheet";
import type { Story } from "../playground/types";

const SIDES: NonNullable<SheetContentProps["side"]>[] = ["bottom", "top", "left", "right"];

export const drawerStory: Story = {
  name: "Drawer",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1962-14345",
  controls: [
    { type: "select", name: "side", label: "side", options: SIDES, default: "bottom" },
  ],
  render: (args, setArg) => (
    <>
      <Button variant="outline" onClick={() => setArg("open", true)}>
        드로어 열기
      </Button>
      <Drawer
        open={Boolean(args.open)}
        onOpenChange={(o) => setArg("open", o)}
        side={args.side as SheetContentProps["side"]}
      >
        <DrawerHeader>
          <DrawerTitle>드로어 제목</DrawerTitle>
          <DrawerDescription>P.V UI Kit 바텀 드로어 패널입니다.</DrawerDescription>
        </DrawerHeader>
        <div className="px-6 py-4 text-sm text-foreground">
          상단 드래그 핸들과 부드러운 슬라이드 모션을 지원합니다.
        </div>
        <DrawerFooter>
          <Button variant="outline" onClick={() => setArg("open", false)}>
            닫기
          </Button>
          <Button variant="primary" onClick={() => setArg("open", false)}>
            확인
          </Button>
        </DrawerFooter>
      </Drawer>
    </>
  ),
};
