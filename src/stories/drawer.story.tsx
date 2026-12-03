import * as React from "react";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  type DrawerModalMode,
  type DrawerSnapPoint,
  type DrawerSwipeDirection,
} from "../components/ui/drawer";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Field } from "../components/ui/field";
import { Input } from "../components/ui/input";
import { MinusIcon, PlusIcon } from "../components/ui/icons";
import type { Story } from "../playground/types";

const SWIPE_DIRECTIONS: DrawerSwipeDirection[] = ["down", "up", "left", "right"];
const SNAP_POINTS: DrawerSnapPoint[] = [0.35, 0.65, 1];

export const drawerStory: Story = {
  name: "Drawer",
  docs: "https://ui.shadcn.com/docs/components/base/drawer",
  controls: [
    {
      type: "select",
      name: "swipeDirection",
      label: "swipeDirection",
      options: SWIPE_DIRECTIONS,
      default: "down",
    },
    {
      type: "boolean",
      name: "showSwipeHandle",
      label: "showSwipeHandle",
      default: true,
    },
    {
      type: "select",
      name: "modal",
      label: "modal",
      options: ["true", "false", "trap-focus"],
      default: "true",
    },
    {
      type: "boolean",
      name: "disablePointerDismissal",
      label: "disablePointerDismissal",
      default: false,
    },
    {
      type: "boolean",
      name: "useSnapPoints",
      label: "snapPoints ([0.35, 0.65, 1])",
      default: false,
    },
    { type: "boolean", name: "inset", label: "inset", default: false },
    { type: "boolean", name: "showClose", label: "showClose", default: false },
  ],
  code: (args) => {
    const dirProp =
      args.swipeDirection !== "down"
        ? ` swipeDirection="${String(args.swipeDirection)}"`
        : "";
    const handleProp = !args.showSwipeHandle ? " showSwipeHandle={false}" : "";
    const modalProp =
      args.modal === "false"
        ? " modal={false}"
        : args.modal === "trap-focus"
          ? ' modal="trap-focus"'
          : "";
    const dismissProp = args.disablePointerDismissal
      ? " disablePointerDismissal"
      : "";
    const snapProp = args.useSnapPoints ? " snapPoints={[0.35, 0.65, 1]}" : "";
    const contentExtras = [
      args.inset ? "inset" : "",
      args.showClose ? "showClose" : "",
    ]
      .filter(Boolean)
      .join(" ");

    return `import {
  Button,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "pv-ui-kit";

export function DrawerDemo() {
  return (
    <Drawer${dirProp}${handleProp}${modalProp}${dismissProp}${snapProp}>
      <DrawerTrigger render={<Button variant="outline" />}>
        Open Drawer
      </DrawerTrigger>
      <DrawerContent${contentExtras ? ` ${contentExtras}` : ""}>
        <DrawerHeader>
          <DrawerTitle>Move Goal</DrawerTitle>
          <DrawerDescription>Set your daily activity goal.</DrawerDescription>
        </DrawerHeader>
        <div className="p-md">{/* Content here */}</div>
        <DrawerFooter>
          <Button variant="primary">Submit</Button>
          <DrawerClose render={<Button variant="outline" />}>
            Cancel
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}`;
  },
  render: (args) => {
    const swipeDirection = args.swipeDirection as DrawerSwipeDirection;
    const modal: DrawerModalMode =
      args.modal === "false"
        ? false
        : args.modal === "trap-focus"
          ? "trap-focus"
          : true;

    return (
      <MoveGoalDrawerDemo
        swipeDirection={swipeDirection}
        showSwipeHandle={Boolean(args.showSwipeHandle)}
        modal={modal}
        disablePointerDismissal={Boolean(args.disablePointerDismissal)}
        useSnapPoints={Boolean(args.useSnapPoints)}
        inset={Boolean(args.inset)}
        showClose={Boolean(args.showClose)}
      />
    );
  },
  gallery: <DrawerGallery />,
};

function MoveGoalDrawerDemo({
  swipeDirection,
  showSwipeHandle,
  modal,
  disablePointerDismissal,
  useSnapPoints,
  inset,
  showClose,
}: {
  swipeDirection: DrawerSwipeDirection;
  showSwipeHandle: boolean;
  modal: DrawerModalMode;
  disablePointerDismissal: boolean;
  useSnapPoints: boolean;
  inset: boolean;
  showClose: boolean;
}) {
  const [goal, setGoal] = React.useState(350);
  const [snapPoint, setSnapPoint] = React.useState<DrawerSnapPoint | null>(
    SNAP_POINTS[0]
  );

  const isVertical = swipeDirection === "down" || swipeDirection === "up";
  const bars = [400, 300, 200, 300, 200, 278, 189, 239, 300, 200, 278, 189, 349];

  return (
    <div className="p-md">
      <Drawer
        swipeDirection={swipeDirection}
        showSwipeHandle={showSwipeHandle}
        modal={modal}
        disablePointerDismissal={disablePointerDismissal}
        snapPoints={useSnapPoints && isVertical ? SNAP_POINTS : undefined}
        snapPoint={useSnapPoints && isVertical ? snapPoint : undefined}
        onSnapPointChange={useSnapPoints && isVertical ? setSnapPoint : undefined}
      >
        <DrawerTrigger render={<Button variant="outline" />}>
          Open Drawer
        </DrawerTrigger>
        <DrawerContent inset={inset} showClose={showClose}>
          <div className="mx-auto flex w-full max-w-sm flex-1 flex-col">
            <DrawerHeader>
              <DrawerTitle>Move Goal</DrawerTitle>
              <DrawerDescription>
                Set your daily activity goal.
              </DrawerDescription>
            </DrawerHeader>

            <DrawerBody>
              {useSnapPoints && isVertical ? (
                <div className="mb-xs flex items-center justify-center gap-xs">
                  {SNAP_POINTS.map((sp) => (
                    <Button
                      key={String(sp)}
                      size="xs"
                      variant={snapPoint === sp ? "primary" : "outline"}
                      onClick={() => setSnapPoint(sp)}
                    >
                      {Math.round(Number(sp) * 100)}%
                    </Button>
                  ))}
                </div>
              ) : null}

              <div className="flex items-center justify-center gap-md py-xs">
                <Button
                  variant="outline"
                  size="sm"
                  aria-label="Decrease goal"
                  disabled={goal <= 200}
                  onClick={() => setGoal((g) => Math.max(200, g - 10))}
                  className="size-2xl rounded-radius-full p-0"
                >
                  <MinusIcon className="size-md" />
                </Button>
                <div className="flex-1 text-center">
                  <div className="text-h1 font-bold tracking-tight text-foreground">
                    {goal}
                  </div>
                  <div className="text-xs uppercase text-muted-foreground">
                    Calories/day
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  aria-label="Increase goal"
                  disabled={goal >= 400}
                  onClick={() => setGoal((g) => Math.min(400, g + 10))}
                  className="size-2xl rounded-radius-full p-0"
                >
                  <PlusIcon className="size-md" />
                </Button>
              </div>

              <div className="mt-sm flex h-20 items-end justify-between gap-2xs px-xs">
                {bars.map((val, idx) => (
                  <div
                    key={idx}
                    className="flex-1 rounded-t-radius-sm bg-primary/80 transition-all"
                    style={{ height: `${Math.round((val / 400) * 100)}%` }}
                  />
                ))}
              </div>
            </DrawerBody>

            <DrawerFooter>
              <DrawerClose render={<Button variant="primary" />}>
                Submit
              </DrawerClose>
              <DrawerClose render={<Button variant="outline" />}>
                Cancel
              </DrawerClose>
            </DrawerFooter>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
}

function DrawerGallery() {
  const [snapPoint, setSnapPoint] = React.useState<DrawerSnapPoint | null>(0.35);
  const [nonModalCount, setNonModalCount] = React.useState(0);
  const [responsiveOpen, setResponsiveOpen] = React.useState(false);
  const [responsiveMode, setResponsiveMode] = React.useState<"desktop" | "mobile">("mobile");

  return (
    <div className="flex w-full max-w-5xl flex-col gap-2xl">
      {/* 1. Position (swipeDirection: down / up / left / right) */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          1. Position (swipeDirection: down / up / left / right)
        </h4>
        <div className="flex flex-wrap gap-xs">
          {SWIPE_DIRECTIONS.map((dir) => (
            <Drawer key={dir} swipeDirection={dir}>
              <DrawerTrigger render={<Button variant="outline" className="capitalize" />}>
                {dir}
              </DrawerTrigger>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>Direction: {dir}</DrawerTitle>
                  <DrawerDescription>
                    Swipe {dir} or click outside to dismiss this drawer.
                  </DrawerDescription>
                </DrawerHeader>
                <DrawerBody>
                  <div className="space-y-xs text-sm text-muted-foreground">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <p key={i}>
                        Scrollable paragraph {i + 1}: This drawer anchors to the{" "}
                        <span className="font-medium text-foreground">{dir}</span>{" "}
                        edge and uses semantic P.V UI Kit tokens.
                      </p>
                    ))}
                  </div>
                </DrawerBody>
                <DrawerFooter>
                  <DrawerClose render={<Button variant="primary" />}>
                    Submit
                  </DrawerClose>
                  <DrawerClose render={<Button variant="outline" />}>
                    Cancel
                  </DrawerClose>
                </DrawerFooter>
              </DrawerContent>
            </Drawer>
          ))}
        </div>
      </section>

      {/* 2. Snap Points (snapPoints + controlled snapPoint + data-expanded) */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          2. Snap Points (snapPoints={[`[0.35, 0.65, 1]`]} · data-expanded)
        </h4>
        <div className="flex flex-wrap items-center gap-sm">
          <Drawer
            snapPoints={SNAP_POINTS}
            snapPoint={snapPoint}
            onSnapPointChange={setSnapPoint}
          >
            <DrawerTrigger render={<Button variant="outline" />}>
              Open Snap Points Drawer
            </DrawerTrigger>
            <DrawerContent className="data-[expanded=true]:rounded-t-radius-none">
              <div className="mx-auto flex w-full max-w-md flex-1 flex-col">
                <DrawerHeader>
                  <div className="flex items-center justify-center gap-xs sm:justify-start">
                    <DrawerTitle>Snap Points</DrawerTitle>
                    <Badge variant="secondary">
                      {snapPoint ? `${Math.round(Number(snapPoint) * 100)}%` : "-"}
                    </Badge>
                  </div>
                  <DrawerDescription>
                    Drag the handle up/down or pick a preset height below.
                  </DrawerDescription>
                </DrawerHeader>
                <DrawerBody>
                  <div className="flex gap-xs">
                    {SNAP_POINTS.map((sp) => (
                      <Button
                        key={String(sp)}
                        size="sm"
                        variant={snapPoint === sp ? "primary" : "outline"}
                        onClick={() => setSnapPoint(sp)}
                      >
                        {Math.round(Number(sp) * 100)}%
                      </Button>
                    ))}
                  </div>
                  <div className="mt-sm space-y-sm text-sm text-muted-foreground">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <p key={i}>
                        Item #{i + 1} — When expanded to 100%, `data-expanded=&quot;true&quot;`
                        is applied automatically so you can adjust corner radius or padding.
                      </p>
                    ))}
                  </div>
                </DrawerBody>
                <DrawerFooter>
                  <DrawerClose render={<Button variant="outline" />}>
                    Close
                  </DrawerClose>
                </DrawerFooter>
              </div>
            </DrawerContent>
          </Drawer>
          <span className="text-xs text-muted-foreground">
            Active snap point: <strong className="text-foreground">{String(snapPoint)}</strong>
          </span>
        </div>
      </section>

      {/* 3. Nested Drawers */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          3. Nested Drawer (data-nested-drawer-open Stacking)
        </h4>
        <div>
          <Drawer>
            <DrawerTrigger render={<Button variant="outline" />}>
              Open Parent Drawer
            </DrawerTrigger>
            <DrawerContent>
              <div className="mx-auto flex w-full max-w-md flex-1 flex-col">
                <DrawerHeader>
                  <DrawerTitle>Account Settings</DrawerTitle>
                  <DrawerDescription>
                    Open a nested drawer to confirm destructive or secondary actions.
                  </DrawerDescription>
                </DrawerHeader>
                <DrawerBody>
                  <p className="text-sm text-muted-foreground">
                    Parent drawer stays mounted and scales back cleanly while the nested
                    drawer is open on top.
                  </p>
                </DrawerBody>
                <DrawerFooter>
                  <Drawer>
                    <DrawerTrigger render={<Button variant="primary" />}>
                      Open Nested Drawer
                    </DrawerTrigger>
                    <DrawerContent>
                      <div className="mx-auto flex w-full max-w-md flex-1 flex-col">
                        <DrawerHeader>
                          <DrawerTitle>Nested Confirmation</DrawerTitle>
                          <DrawerDescription>
                            Press Escape to close only this child drawer first.
                          </DrawerDescription>
                        </DrawerHeader>
                        <DrawerBody>
                          <p className="text-sm text-muted-foreground">
                            This drawer is stacked above the parent drawer.
                          </p>
                        </DrawerBody>
                        <DrawerFooter>
                          <DrawerClose render={<Button variant="primary" />}>
                            Confirm
                          </DrawerClose>
                          <DrawerClose render={<Button variant="outline" />}>
                            Back
                          </DrawerClose>
                        </DrawerFooter>
                      </div>
                    </DrawerContent>
                  </Drawer>
                  <DrawerClose render={<Button variant="outline" />}>
                    Close Parent
                  </DrawerClose>
                </DrawerFooter>
              </div>
            </DrawerContent>
          </Drawer>
        </div>
      </section>

      {/* 4. Non-Modal Drawer (modal={false} + disablePointerDismissal) */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          4. Non-Modal Drawer (modal=&#123;false&#125; + disablePointerDismissal)
        </h4>
        <div className="flex flex-wrap items-center gap-sm">
          <Drawer modal={false} disablePointerDismissal swipeDirection="right" showSwipeHandle>
            <DrawerTrigger render={<Button variant="outline" />}>
              Open Non-Modal Drawer
            </DrawerTrigger>
            <DrawerContent showClose>
              <DrawerHeader>
                <DrawerTitle>Inspector Panel</DrawerTitle>
                <DrawerDescription>
                  You can keep interacting with the page while this drawer stays open.
                </DrawerDescription>
              </DrawerHeader>
              <DrawerBody>
                <p className="text-sm text-muted-foreground">
                  Try clicking the background counter button while this drawer is open!
                </p>
                <div className="mt-xs rounded-radius bg-muted p-sm text-sm">
                  Background counter: <strong className="text-foreground">{nonModalCount}</strong>
                </div>
              </DrawerBody>
              <DrawerFooter>
                <DrawerClose render={<Button variant="outline" />}>
                  Close Inspector
                </DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>

          <Button
            variant="secondary"
            onClick={() => setNonModalCount((c) => c + 1)}
          >
            Background Action ({nonModalCount})
          </Button>
        </div>
      </section>

      {/* 5. Responsive Dialog / Drawer */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          5. Responsive Pattern (Desktop Dialog ↔ Mobile Drawer)
        </h4>
        <div className="flex flex-wrap items-center gap-xs">
          <Button
            size="sm"
            variant={responsiveMode === "desktop" ? "primary" : "outline"}
            onClick={() => setResponsiveMode("desktop")}
          >
            Desktop (Dialog)
          </Button>
          <Button
            size="sm"
            variant={responsiveMode === "mobile" ? "primary" : "outline"}
            onClick={() => setResponsiveMode("mobile")}
          >
            Mobile (Drawer)
          </Button>
          <Button variant="outline" onClick={() => setResponsiveOpen(true)}>
            Edit Profile ({responsiveMode})
          </Button>
        </div>

        {responsiveMode === "desktop" ? (
          <Dialog open={responsiveOpen} onOpenChange={setResponsiveOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit profile</DialogTitle>
                <DialogDescription>
                  Make changes to your profile here. Click save when you&apos;re done.
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-col gap-md p-md">
                <Field label="Email" htmlFor="resp-email-d">
                  <Input id="resp-email-d" defaultValue="user@example.com" />
                </Field>
                <Field label="Username" htmlFor="resp-user-d">
                  <Input id="resp-user-d" defaultValue="pv_user" />
                </Field>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setResponsiveOpen(false)}>
                  Cancel
                </Button>
                <Button variant="primary" onClick={() => setResponsiveOpen(false)}>
                  Save changes
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        ) : (
          <Drawer open={responsiveOpen} onOpenChange={setResponsiveOpen}>
            <DrawerContent>
              <div className="mx-auto flex w-full max-w-md flex-1 flex-col">
                <DrawerHeader>
                  <DrawerTitle>Edit profile</DrawerTitle>
                  <DrawerDescription>
                    Make changes to your profile here. Click save when you&apos;re done.
                  </DrawerDescription>
                </DrawerHeader>
                <DrawerBody>
                  <div className="flex flex-col gap-md">
                    <Field label="Email" htmlFor="resp-email-m">
                      <Input id="resp-email-m" defaultValue="user@example.com" />
                    </Field>
                    <Field label="Username" htmlFor="resp-user-m">
                      <Input id="resp-user-m" defaultValue="pv_user" />
                    </Field>
                  </div>
                </DrawerBody>
                <DrawerFooter>
                  <DrawerClose render={<Button variant="primary" />}>
                    Save changes
                  </DrawerClose>
                  <DrawerClose render={<Button variant="outline" />}>
                    Cancel
                  </DrawerClose>
                </DrawerFooter>
              </div>
            </DrawerContent>
          </Drawer>
        )}
      </section>

      {/* 6. P.V UI Kit Figma Static Context Previews (1962:14345) */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          6. P.V UI Kit Figma Static Surface (Mobile / Desktop Inline Preview · 1962:14345)
        </h4>
        <div className="grid grid-cols-1 items-start gap-lg lg:grid-cols-[360px_1fr]">
          <div className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">
              Mobile Context (flush bottom, top radius 10px, 50×3px handle)
            </span>
            <div className="flex h-[320px] flex-col justify-end overflow-hidden rounded-radius-xl border border-border bg-backdrop/20">
              <DrawerContent inline className="min-h-[210px]">
                <DrawerHeader>
                  <DrawerTitle>결제 수단 선택</DrawerTitle>
                  <DrawerDescription>
                    정산에 사용할 기본 결제 수단을 선택하세요.
                  </DrawerDescription>
                </DrawerHeader>
                <DrawerFooter className="flex-row">
                  <Button variant="outline" className="flex-1">
                    취소
                  </Button>
                  <Button variant="primary" className="flex-1">
                    선택 완료
                  </Button>
                </DrawerFooter>
              </DrawerContent>
            </div>
          </div>

          <div className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">
              Desktop Context (full-width flush bottom, 50×3px handle)
            </span>
            <div className="flex h-[320px] flex-col justify-end overflow-hidden rounded-radius-xl border border-border bg-backdrop/20">
              <DrawerContent inline className="min-h-[190px]">
                <div className="mx-auto flex w-full max-w-lg flex-1 flex-col">
                  <DrawerHeader>
                    <DrawerTitle>정산 리포트 내보내기</DrawerTitle>
                    <DrawerDescription>
                      선택한 기간의 거래 내역을 CSV 또는 Excel 형식으로 즉시 다운로드합니다.
                    </DrawerDescription>
                  </DrawerHeader>
                  <DrawerFooter className="flex-row justify-end">
                    <Button variant="outline">취소</Button>
                    <Button variant="primary">다운로드</Button>
                  </DrawerFooter>
                </div>
              </DrawerContent>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
