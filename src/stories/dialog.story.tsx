import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogBody,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "../components/ui/dialog";
import { Button } from "../components/ui/button";
import type { Story } from "../playground/types";

export const dialogStory: Story = {
  name: "Dialog",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-22846",
  controls: [
    { type: "text", name: "title", label: "title", default: "변경 사항 저장" },
    { type: "text", name: "description", label: "description", default: "이 작업을 계속하시겠어요?" },
  ],
  render: (args, setArg) => (
    <div className="p-4">
      <Button onClick={() => setArg("open", true)}>다이얼로그 열기</Button>
      <Dialog open={Boolean(args.open)} onOpenChange={(o) => setArg("open", o)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{String(args.title)}</DialogTitle>
            <DialogDescription>{String(args.description)}</DialogDescription>
          </DialogHeader>
          <DialogBody>
            <p className="text-sm text-foreground/80 leading-relaxed">
              저장하지 않은 변경 사항이 있습니다. 지금 저장하면 현재 내용이 안전하게 저장되고, 취소하면 마지막
              저장 시점으로 되돌아갑니다.
            </p>
          </DialogBody>
          <DialogFooter>
            <Button variant="outline" size="sm" onClick={() => setArg("open", false)}>
              취소
            </Button>
            <Button variant="primary" size="sm" onClick={() => setArg("open", false)}>
              저장
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  ),
  code: (args) => `import * as React from "react";
import {
  Button,
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "pv-ui-kit";

export function DialogDemo() {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>다이얼로그 열기</Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>${String(args.title)}</DialogTitle>
            <DialogDescription>${String(args.description)}</DialogDescription>
          </DialogHeader>
          <DialogBody>
            <p className="text-sm text-foreground/80 leading-relaxed">
              저장하지 않은 변경 사항이 있습니다.
            </p>
          </DialogBody>
          <DialogFooter>
            <Button variant="outline" size="sm" onClick={() => setOpen(false)}>
              취소
            </Button>
            <Button variant="primary" size="sm" onClick={() => setOpen(false)}>
              저장
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}`,
};
