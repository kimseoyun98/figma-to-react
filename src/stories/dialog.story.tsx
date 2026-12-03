import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogBody,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  type DialogContentVariant,
  type DialogFooterAlign,
} from "../components/ui/dialog";
import { Button } from "../components/ui/button";
import { CloseIcon } from "../components/ui/icons";
import type { Story } from "../playground/types";

const DIALOG_VARIANTS: DialogContentVariant[] = [
  "desktop",
  "desktop-scrollable",
  "mobile",
  "mobile-fullscreen",
];

const FOOTER_ALIGNS: DialogFooterAlign[] = [
  "right",
  "left",
  "full-width",
  "mobile",
];

export const dialogStory: Story = {
  name: "Dialog",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-22846",
  controls: [
    {
      type: "select",
      name: "variant",
      label: "Dialog Type",
      options: DIALOG_VARIANTS,
      default: "desktop",
    },
    {
      type: "select",
      name: "footerAlign",
      label: "Footer Align",
      options: FOOTER_ALIGNS,
      default: "right",
    },
    { type: "boolean", name: "showClose", label: "Show Close", default: true },
    { type: "text", name: "title", label: "title", default: "Dialog title" },
    {
      type: "text",
      name: "description",
      label: "description",
      default: "변경 사항을 확인한 뒤 저장할 수 있습니다.",
    },
  ],
  render: (args, setArg) => (
    <div className="p-md">
      <Button onClick={() => setArg("open", true)}>다이얼로그 열기</Button>
      <Dialog open={Boolean(args.open)} onOpenChange={(o) => setArg("open", o)}>
        <DialogContent
          variant={args.variant as DialogContentVariant}
          showClose={Boolean(args.showClose)}
        >
          <DialogHeader>
            <DialogTitle>{String(args.title)}</DialogTitle>
            <DialogDescription>{String(args.description)}</DialogDescription>
          </DialogHeader>
          <DialogBody>
            <p className="text-sm text-foreground">
              저장하지 않은 변경 사항이 있습니다. 지금 저장하면 현재 내용이 안전하게
              반영되고, 취소하면 마지막 저장 시점으로 되돌아갑니다.
            </p>
          </DialogBody>
          <DialogFooter align={args.footerAlign as DialogFooterAlign}>
            <Button variant="outline" onClick={() => setArg("open", false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => setArg("open", false)}>
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  ),
  code: (args) => {
    const variantProp =
      args.variant !== "desktop" ? ` variant="${String(args.variant)}"` : "";
    const closeProp = args.showClose ? "" : " showClose={false}";
    const alignProp =
      args.footerAlign !== "right" ? ` align="${String(args.footerAlign)}"` : "";
    return `import * as React from "react";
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
        <DialogContent${variantProp}${closeProp}>
          <DialogHeader>
            <DialogTitle>${String(args.title)}</DialogTitle>
            <DialogDescription>${String(args.description)}</DialogDescription>
          </DialogHeader>
          <DialogBody>
            <p className="text-sm text-foreground">
              저장하지 않은 변경 사항이 있습니다.
            </p>
          </DialogBody>
          <DialogFooter${alignProp}>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => setOpen(false)}>
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}`;
  },
  gallery: (
    <div className="flex w-full max-w-5xl flex-col gap-xl">
      {/* 1. Figma Dialog (Slots) Variants (1953:22846) */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          1. Dialog (Slots) Variants (1953:22846 — Desktop / Scrollable / Mobile)
        </h4>
        <div className="grid grid-cols-1 items-start gap-lg lg:grid-cols-2">
          {/* Desktop simple */}
          <div className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">
              Desktop / Close only (1953:22847)
            </span>
            <DialogContent inline variant="desktop" className="max-w-[390px]">
              <DialogHeader headerVariant="close-only" />
              <DialogBody className="min-h-[140px]">
                <p className="text-sm text-muted-foreground">
                  타이틀 없이 본문 슬롯과 우상단 닫기 버튼만 배치하는 기본 레이아웃입니다.
                </p>
              </DialogBody>
            </DialogContent>
          </div>

          {/* Desktop scrollable with header + footer */}
          <div className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">
              Desktop Scrollable — Header + Body + Footer (1953:22851)
            </span>
            <DialogContent
              inline
              variant="desktop-scrollable"
              className="max-h-[260px] max-w-[390px]"
            >
              <DialogHeader>
                <DialogTitle>Dialog title</DialogTitle>
              </DialogHeader>
              <DialogBody className="space-y-xs">
                <p className="text-sm text-muted-foreground">
                  긴 콘텐츠는 본문 슬롯만 내부 스크롤되고 헤더와 푸터는 고정됩니다.
                </p>
                <p className="text-sm text-muted-foreground">
                  가맹점 정산 주기, 수수료 정책, 환불 계좌 등 주요 설정을 변경하기 전에
                  적용 시점과 영향 범위를 확인해 주세요.
                </p>
              </DialogBody>
              <DialogFooter align="right">
                <Button variant="outline">Cancel</Button>
                <Button variant="primary">Save</Button>
              </DialogFooter>
            </DialogContent>
          </div>
        </div>
      </section>

      {/* 2. .Dialog Header Variants (1953:22879) */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          2. .Dialog Header (1953:22879 — Header / Close only / Icon button close)
        </h4>
        <div className="grid grid-cols-1 gap-md md:grid-cols-3">
          <div className="overflow-hidden rounded-radius-xl border border-border bg-card">
            <div className="flex items-center justify-between p-md">
              <span className="text-lg font-medium leading-snug text-foreground">
                Title
              </span>
              <CloseIcon size={16} className="text-foreground" />
            </div>
            <div className="border-t border-border bg-muted/40 px-md py-2xs text-xs text-muted-foreground">
              Type: Header (1953:22880)
            </div>
          </div>

          <div className="overflow-hidden rounded-radius-xl border border-border bg-card">
            <div className="flex min-h-[52px] items-center justify-end p-md">
              <CloseIcon size={16} className="text-foreground" />
            </div>
            <div className="border-t border-border bg-muted/40 px-md py-2xs text-xs text-muted-foreground">
              Type: Close only (1953:22884)
            </div>
          </div>

          <div className="overflow-hidden rounded-radius-xl border border-border bg-card">
            <div className="flex min-h-[52px] items-center justify-end px-xs py-xs">
              <span className="inline-flex size-2xl items-center justify-center rounded-radius-md hover:bg-muted">
                <CloseIcon size={16} className="text-foreground" />
              </span>
            </div>
            <div className="border-t border-border bg-muted/40 px-md py-2xs text-xs text-muted-foreground">
              Type: Icon button close (1953:22886)
            </div>
          </div>
        </div>
      </section>

      {/* 3. .Dialog Footer Variants (1953:22904) */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          3. .Dialog Footer (1953:22904 — Right / Left / Full-width / Mobile)
        </h4>
        <div className="grid grid-cols-1 gap-md md:grid-cols-2">
          {(
            [
              { align: "right", label: "2 buttons right (1953:22905)" },
              { align: "left", label: "2 buttons left (1953:22909)" },
              { align: "full-width", label: "2 full-width buttons (1953:22913)" },
              { align: "mobile", label: "2 buttons mobile (1953:22917)" },
            ] as const
          ).map(({ align, label }) => (
            <div
              key={align}
              className="flex flex-col overflow-hidden rounded-radius-xl border border-border bg-card"
            >
              <div className="px-md py-xs text-xs text-muted-foreground">
                {label}
              </div>
              <DialogFooter align={align}>
                <Button variant="outline">Cancel</Button>
                <Button variant="primary">Save</Button>
              </DialogFooter>
            </div>
          ))}
        </div>
      </section>
    </div>
  ),
};
