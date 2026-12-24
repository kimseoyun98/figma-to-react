import * as React from "react";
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
import { Label } from "../components/ui/label";
import { Select } from "../components/ui/select";
import { ComboBox, MultiComboBox } from "../components/ui/combobox";
import { DatePicker } from "../components/ui/date-picker";
import { TimePicker } from "../components/ui/time-picker";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "../components/ui/popover";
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

const PAYMENT_OPTIONS = [
  { value: "card", label: "신용/체크카드" },
  { value: "vbank", label: "가상계좌" },
  { value: "transfer", label: "계좌이체" },
  { value: "phone", label: "휴대폰 결제" },
  { value: "kakaopay", label: "카카오페이" },
  { value: "naverpay", label: "네이버페이" },
  { value: "tosspay", label: "토스페이" },
  { value: "applepay", label: "Apple Pay" },
  { value: "samsungpay", label: "삼성페이" },
  { value: "payco", label: "페이코" },
];

const MERCHANT_OPTIONS = [
  { value: "pv-kr", label: "페이버스 코리아" },
  { value: "pv-jp", label: "페이버스 재팬" },
  { value: "pv-us", label: "페이버스 US" },
  { value: "pv-sg", label: "페이버스 싱가포르" },
  { value: "pv-eu", label: "페이버스 유럽" },
  { value: "pv-global", label: "페이버스 글로벌" },
];

function DialogWithDropdownsDemo() {
  const [open, setOpen] = React.useState(false);
  const [method, setMethod] = React.useState<string>("card");
  const [merchant, setMerchant] = React.useState<string>("pv-kr");
  const [tags, setTags] = React.useState<string[]>(["card", "kakaopay"]);
  const [date, setDate] = React.useState<Date | null>(new Date(2026, 11, 24));
  const [time, setTime] = React.useState<string | null>("14:30");

  return (
    <div className="flex flex-wrap items-center gap-sm rounded-radius-xl border border-border bg-card p-md">
      <div className="flex min-w-0 flex-1 flex-col gap-3xs">
        <span className="text-sm font-medium text-foreground">
          Dialog 안의 Select · ComboBox · DatePicker · TimePicker · Popover
        </span>
        <span className="text-xs text-muted-foreground">
          DialogContent(overflow-hidden) + DialogBody(ScrollArea) 안에서도 목록이 포털(z-[60])로
          잘리지 않고 펼쳐지며, ESC는 패널만 닫고 Dialog는 유지됩니다.
        </span>
      </div>
      <Button variant="primary" onClick={() => setOpen(true)}>
        폼 다이얼로그 열기
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent variant="desktop-scrollable" className="max-h-[420px]">
          <DialogHeader>
            <DialogTitle>정산 예약 설정</DialogTitle>
            <DialogDescription>
              아래 드롭다운과 피커를 열어도 다이얼로그 밖으로 잘리지 않고 펼쳐집니다.
            </DialogDescription>
          </DialogHeader>
          <DialogBody className="flex flex-col gap-md">
            <div className="flex flex-col gap-2xs">
              <Label htmlFor="dlg-select">결제 수단 (Select)</Label>
              <Select
                id="dlg-select"
                options={PAYMENT_OPTIONS}
                value={method}
                onValueChange={setMethod}
                placeholder="결제 수단 선택"
              />
            </div>

            <div className="flex flex-col gap-2xs">
              <Label htmlFor="dlg-combobox">가맹점 (ComboBox)</Label>
              <ComboBox
                id="dlg-combobox"
                options={MERCHANT_OPTIONS}
                value={merchant}
                onValueChange={setMerchant}
                placeholder="가맹점 검색"
              />
            </div>

            <div className="flex flex-col gap-2xs">
              <Label htmlFor="dlg-multicombobox">허용 수단 (MultiComboBox)</Label>
              <MultiComboBox
                id="dlg-multicombobox"
                options={PAYMENT_OPTIONS}
                value={tags}
                onValueChange={setTags}
                placeholder="수단 추가"
              />
            </div>

            <div className="grid grid-cols-2 gap-sm">
              <div className="flex flex-col gap-2xs">
                <Label htmlFor="dlg-date">정산 일자 (DatePicker)</Label>
                <DatePicker
                  id="dlg-date"
                  value={date}
                  onValueChange={setDate}
                  placeholder="날짜 선택"
                />
              </div>
              <div className="flex flex-col gap-2xs">
                <Label htmlFor="dlg-time">실행 시각 (TimePicker)</Label>
                <TimePicker
                  id="dlg-time"
                  value={time}
                  onValueChange={setTime}
                  placeholder="시간 선택"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-xs">
              <span className="text-xs text-muted-foreground">추가 안내 (Popover)</span>
              <Popover>
                <PopoverTrigger render={<Button variant="outline" size="sm" />}>
                  안내 보기
                </PopoverTrigger>
                <PopoverContent align="end">
                  <PopoverHeader>
                    <PopoverTitle>포털 팝오버</PopoverTitle>
                    <PopoverDescription>
                      다이얼로그 안에서도 잘리지 않고 바깥 클릭·ESC로 단독 닫힘을 지원합니다.
                    </PopoverDescription>
                  </PopoverHeader>
                </PopoverContent>
              </Popover>
            </div>
          </DialogBody>
          <DialogFooter align="right">
            <Button variant="outline" onClick={() => setOpen(false)}>
              취소
            </Button>
            <Button variant="primary" onClick={() => setOpen(false)}>
              저장
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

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
      {/* 4. Dialog 안의 Select / ComboBox / DatePicker / TimePicker / Popover */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          4. Dialog 내부 플로팅 패널 (Select / ComboBox / DatePicker / TimePicker / Popover)
        </h4>
        <DialogWithDropdownsDemo />
      </section>
    </div>
  ),
};
