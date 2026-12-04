import * as React from "react";
import {
  Archive,
  Bell,
  Building2,
  Cloud,
  Code2,
  CreditCard,
  Keyboard,
  LifeBuoy,
  Link2,
  LogOut,
  Mail,
  MessageSquare,
  Monitor,
  Moon,
  Pencil,
  Plus,
  PlusCircle,
  Settings,
  Share2,
  Sun,
  Trash2,
  User,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";
import { Avatar } from "../components/ui/avatar";
import { Button } from "../components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  Menu,
  MenuGroupTitle,
  MenuItem,
  MenuOverflow,
  MenuSeparator,
  type DropdownMenuAlign,
  type DropdownMenuSide,
  type MenuItemSize,
  type MenuItemState,
  type MenuItemType,
  type MenuSpacing,
  type MenuSurfaceStyle,
} from "../components/ui/menu";
import type { Story } from "../playground/types";

export const menuStory: Story = {
  name: "Dropdown Menu",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-21361",
  controls: [
    {
      type: "select",
      name: "side",
      label: "side",
      options: ["bottom", "top", "left", "right"],
      default: "bottom",
    },
    {
      type: "select",
      name: "align",
      label: "align",
      options: ["start", "center", "end"],
      default: "start",
    },
    {
      type: "select",
      name: "spacing",
      label: "spacing",
      options: ["none", "2px", "8px", "16px", "24px"],
      default: "2px",
    },
    {
      type: "select",
      name: "surfaceStyle",
      label: "surfaceStyle",
      options: ["default", "translucent"],
      default: "default",
    },
    {
      type: "select",
      name: "size",
      label: "item size",
      options: ["sm", "default", "lg"],
      default: "default",
    },
    {
      type: "select",
      name: "dir",
      label: "direction",
      options: ["ltr", "rtl"],
      default: "ltr",
    },
  ],
  code: (args) => {
    const dirProp = args.dir === "rtl" ? ` dir="rtl"` : "";
    const sideProp = args.side !== "bottom" ? ` side="${args.side}"` : "";
    const alignProp = args.align !== "start" ? ` align="${args.align}"` : "";
    const spacingProp = args.spacing !== "2px" ? ` spacing="${args.spacing}"` : "";
    const styleProp =
      args.surfaceStyle !== "default"
        ? ` surfaceStyle="${args.surfaceStyle}"`
        : "";
    return `<DropdownMenu${dirProp}>
  <DropdownMenuTrigger render={<Button variant="outline" />}>
    Open
  </DropdownMenuTrigger>
  <DropdownMenuContent${sideProp}${alignProp}${spacingProp}${styleProp}>
    <DropdownMenuGroup>
      <DropdownMenuLabel>My Account</DropdownMenuLabel>
      <DropdownMenuItem>
        <User /> Profile <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
      </DropdownMenuItem>
      <DropdownMenuItem>
        <CreditCard /> Billing <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
      </DropdownMenuItem>
      <DropdownMenuItem>
        <Settings /> Settings <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
      </DropdownMenuItem>
    </DropdownMenuGroup>
    <DropdownMenuSeparator />
    <DropdownMenuGroup>
      <DropdownMenuItem>Team</DropdownMenuItem>
      <DropdownMenuSub>
        <DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger>
        <DropdownMenuPortal>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Email</DropdownMenuItem>
            <DropdownMenuItem>Message</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>More...</DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent>
                  <DropdownMenuItem>Slack</DropdownMenuItem>
                  <DropdownMenuItem>Copy invite link</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuPortal>
      </DropdownMenuSub>
    </DropdownMenuGroup>
    <DropdownMenuSeparator />
    <DropdownMenuItem variant="destructive">
      <LogOut /> Log out <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`;
  },
  render: (args) => (
    <DropdownPlaygroundDemo
      side={args.side as DropdownMenuSide}
      align={args.align as DropdownMenuAlign}
      spacing={args.spacing as MenuSpacing}
      surfaceStyle={args.surfaceStyle as MenuSurfaceStyle}
      size={args.size as MenuItemSize}
      dir={args.dir as "ltr" | "rtl"}
    />
  ),
  gallery: <DropdownMenuGallery />,
};

function DropdownPlaygroundDemo({
  side,
  align,
  spacing,
  surfaceStyle,
  size,
  dir,
}: {
  side: DropdownMenuSide;
  align: DropdownMenuAlign;
  spacing: MenuSpacing;
  surfaceStyle: MenuSurfaceStyle;
  size: MenuItemSize;
  dir: "ltr" | "rtl";
}) {
  const [lastAction, setLastAction] = React.useState<string | null>(null);

  return (
    <div dir={dir} className="flex flex-col items-center gap-sm">
      <span className="h-lg text-xs text-muted-foreground">
        {lastAction ?? "버튼을 클릭해 메뉴와 사이드 서브메뉴를 열어보세요"}
      </span>
      <DropdownMenu dir={dir}>
        <DropdownMenuTrigger render={<Button variant="outline" />}>
          Open
        </DropdownMenuTrigger>
        <DropdownMenuContent
          side={side}
          align={align}
          spacing={spacing}
          surfaceStyle={surfaceStyle}
          className="w-[216px]"
        >
          <DropdownMenuGroup>
            <DropdownMenuLabel size={size === "lg" ? "regular" : "sm"}>
              My Account
            </DropdownMenuLabel>
            <DropdownMenuItem
              size={size}
              onSelect={() => setLastAction("Profile 선택")}
            >
              <User />
              <span>Profile</span>
              <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem
              size={size}
              onSelect={() => setLastAction("Billing 선택")}
            >
              <CreditCard />
              <span>Billing</span>
              <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem
              size={size}
              onSelect={() => setLastAction("Settings 선택")}
            >
              <Settings />
              <span>Settings</span>
              <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem
              size={size}
              onSelect={() => setLastAction("Keyboard shortcuts 선택")}
            >
              <Keyboard />
              <span>Keyboard shortcuts</span>
              <DropdownMenuShortcut>⌘K</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem
              size={size}
              onSelect={() => setLastAction("Team 선택")}
            >
              <Users />
              <span>Team</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger size={size}>
                <UserPlus />
                <span>Invite users</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent
                  spacing={spacing}
                  surfaceStyle={surfaceStyle}
                >
                  <DropdownMenuItem
                    size={size}
                    onSelect={() => setLastAction("Invite via Email")}
                  >
                    <Mail />
                    <span>Email</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    size={size}
                    onSelect={() => setLastAction("Invite via Message")}
                  >
                    <MessageSquare />
                    <span>Message</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger size={size}>
                      <PlusCircle />
                      <span>More...</span>
                    </DropdownMenuSubTrigger>
                    <DropdownMenuPortal>
                      <DropdownMenuSubContent
                        spacing={spacing}
                        surfaceStyle={surfaceStyle}
                      >
                        <DropdownMenuItem
                          size={size}
                          onSelect={() => setLastAction("Invite via Slack")}
                        >
                          <MessageSquare />
                          <span>Slack</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          size={size}
                          onSelect={() => setLastAction("Copy invite link")}
                        >
                          <Link2 />
                          <span>Copy link</span>
                        </DropdownMenuItem>
                      </DropdownMenuSubContent>
                    </DropdownMenuPortal>
                  </DropdownMenuSub>
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>
            <DropdownMenuItem
              size={size}
              onSelect={() => setLastAction("New Team 선택")}
            >
              <Plus />
              <span>New Team</span>
              <DropdownMenuShortcut>⌘+T</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            size={size}
            onSelect={() => setLastAction("GitHub 선택")}
          >
            <Code2 />
            <span>GitHub</span>
          </DropdownMenuItem>
          <DropdownMenuItem
            size={size}
            onSelect={() => setLastAction("Support 선택")}
          >
            <LifeBuoy />
            <span>Support</span>
          </DropdownMenuItem>
          <DropdownMenuItem size={size} disabled>
            <Cloud />
            <span>API</span>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            size={size}
            variant="destructive"
            onSelect={() => setLastAction("Log out 선택")}
          >
            <LogOut />
            <span>Log out</span>
            <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function DropdownMenuGallery() {
  const [showStatusBar, setShowStatusBar] = React.useState(true);
  const [showActivityBar, setShowActivityBar] = React.useState(false);
  const [showPanel, setShowPanel] = React.useState(true);

  const [notifyEmail, setNotifyEmail] = React.useState(true);
  const [notifySms, setNotifySms] = React.useState(false);
  const [notifyPush, setNotifyPush] = React.useState(true);

  const [position, setPosition] = React.useState("bottom");
  const [paymentMethod, setPaymentMethod] = React.useState("card");
  const [complexSidebar, setComplexSidebar] = React.useState(true);
  const [complexStatusBar, setComplexStatusBar] = React.useState(false);

  const sizes: { key: MenuItemSize; label: string }[] = [
    { key: "sm", label: "Small (24px)" },
    { key: "default", label: "Regular (28px)" },
    { key: "lg", label: "Large (32px)" },
  ];
  const types: MenuItemType[] = ["default", "accent", "destructive"];
  const states: MenuItemState[] = [
    "default",
    "hover",
    "focus",
    "active",
    "disabled",
  ];
  const spacings: MenuSpacing[] = ["none", "2px", "8px", "16px", "24px"];

  return (
    <div className="flex flex-col gap-2xl">
      {/* 1. Interactive Patterns (shadcn/ui Base UI Composition Showcase) */}
      <div className="flex flex-col gap-md">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Interactive Patterns (Basic · Submenu · Shortcuts · Icons · Checkboxes · Radio · Destructive · Avatar · Complex · RTL)
        </span>
        <div className="flex flex-wrap items-center gap-sm">
          {/* Basic */}
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>
              Basic
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-[180px]">
              <DropdownMenuGroup>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Billing</DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>Team</DropdownMenuItem>
                <DropdownMenuItem>Subscription</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Submenu (2-level nested) */}
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>
              Submenu
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-[180px]">
              <DropdownMenuGroup>
                <DropdownMenuItem>Team</DropdownMenuItem>
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger>
                  <DropdownMenuPortal>
                    <DropdownMenuSubContent>
                      <DropdownMenuItem>Email</DropdownMenuItem>
                      <DropdownMenuItem>Message</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger>More options</DropdownMenuSubTrigger>
                        <DropdownMenuPortal>
                          <DropdownMenuSubContent>
                            <DropdownMenuItem>Slack</DropdownMenuItem>
                            <DropdownMenuItem>Copy invite link</DropdownMenuItem>
                          </DropdownMenuSubContent>
                        </DropdownMenuPortal>
                      </DropdownMenuSub>
                    </DropdownMenuSubContent>
                  </DropdownMenuPortal>
                </DropdownMenuSub>
                <DropdownMenuItem>
                  New Team
                  <DropdownMenuShortcut>⌘+T</DropdownMenuShortcut>
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Shortcuts */}
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>
              Shortcuts
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-[204px]">
              <DropdownMenuGroup>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuItem>
                  Profile
                  <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  Billing
                  <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  Settings
                  <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  Keyboard shortcuts
                  <DropdownMenuShortcut>⌘K</DropdownMenuShortcut>
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                Log out
                <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Icons */}
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>
              Icons
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-[180px]">
              <DropdownMenuItem>
                <User />
                <span>Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <CreditCard />
                <span>Billing</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings />
                <span>Settings</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive">
                <LogOut />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Checkboxes */}
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>
              Checkboxes
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-[196px]">
              <DropdownMenuGroup>
                <DropdownMenuLabel>Appearance</DropdownMenuLabel>
                <DropdownMenuCheckboxItem
                  checked={showStatusBar}
                  onCheckedChange={setShowStatusBar}
                >
                  Status Bar
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={showActivityBar}
                  onCheckedChange={setShowActivityBar}
                  disabled
                >
                  Activity Bar
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={showPanel}
                  onCheckedChange={setShowPanel}
                >
                  Panel
                </DropdownMenuCheckboxItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Checkboxes Icons */}
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>
              Checkboxes Icons
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-[224px]">
              <DropdownMenuGroup>
                <DropdownMenuLabel>Notification Preferences</DropdownMenuLabel>
                <DropdownMenuCheckboxItem
                  checked={notifyEmail}
                  onCheckedChange={setNotifyEmail}
                >
                  <Mail />
                  <span>Email notifications</span>
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={notifySms}
                  onCheckedChange={setNotifySms}
                >
                  <MessageSquare />
                  <span>SMS notifications</span>
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={notifyPush}
                  onCheckedChange={setNotifyPush}
                >
                  <Bell />
                  <span>Push notifications</span>
                </DropdownMenuCheckboxItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Radio Group */}
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>
              Radio Group ({position})
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-[180px]">
              <DropdownMenuGroup>
                <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
                <DropdownMenuRadioGroup
                  value={position}
                  onValueChange={setPosition}
                >
                  <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="bottom">
                    Bottom
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="right">
                    Right
                  </DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Radio Icons */}
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>
              Radio Icons ({paymentMethod})
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-[216px]">
              <DropdownMenuGroup>
                <DropdownMenuLabel>Payment Method</DropdownMenuLabel>
                <DropdownMenuRadioGroup
                  value={paymentMethod}
                  onValueChange={setPaymentMethod}
                >
                  <DropdownMenuRadioItem value="card">
                    <CreditCard />
                    <span>Credit Card</span>
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="paypal">
                    <Wallet />
                    <span>PayPal</span>
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="bank">
                    <Building2 />
                    <span>Bank Transfer</span>
                  </DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Destructive */}
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>
              Destructive
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-[180px]">
              <DropdownMenuItem>
                <Pencil />
                <span>Edit</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Share2 />
                <span>Share</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Archive />
                <span>Archive</span>
              </DropdownMenuItem>
              <DropdownMenuItem variant="destructive">
                <Trash2 />
                <span>Delete</span>
                <DropdownMenuShortcut>⌘⌫</DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Avatar Account Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger
              className="rounded-radius-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Account menu"
            >
              <Avatar fallback="SY" size="sm" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[216px]">
              <DropdownMenuLabel>김서연 · seoyeon@payverse.io</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User />
                <span>Account</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <CreditCard />
                <span>Billing</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Bell />
                <span>Notifications</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive">
                <LogOut />
                <span>Sign out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Complex */}
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>
              Complex
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-[224px]">
              <DropdownMenuGroup>
                <DropdownMenuLabel>Workspace</DropdownMenuLabel>
                <DropdownMenuItem>
                  <User />
                  <span>Profile</span>
                  <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings />
                  <span>Settings</span>
                  <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuLabel>View</DropdownMenuLabel>
                <DropdownMenuCheckboxItem
                  checked={complexSidebar}
                  onCheckedChange={setComplexSidebar}
                >
                  <Sun />
                  <span>Sidebar</span>
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={complexStatusBar}
                  onCheckedChange={setComplexStatusBar}
                >
                  <Moon />
                  <span>Status Bar</span>
                </DropdownMenuCheckboxItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <Users />
                  <span>Invite Users</span>
                </DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                  <DropdownMenuSubContent>
                    <DropdownMenuItem>
                      <Mail />
                      <span>Email</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <MessageSquare />
                      <span>Message</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <Monitor />
                      <span>More...</span>
                    </DropdownMenuItem>
                  </DropdownMenuSubContent>
                </DropdownMenuPortal>
              </DropdownMenuSub>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive">
                <LogOut />
                <span>Sign Out</span>
                <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* RTL */}
          <div dir="rtl">
            <DropdownMenu dir="rtl">
              <DropdownMenuTrigger render={<Button variant="outline" />}>
                RTL (القائمة)
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-[196px]">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>حسابي</DropdownMenuLabel>
                  <DropdownMenuItem>الملف الشخصي</DropdownMenuItem>
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger>دعوة مستخدمين</DropdownMenuSubTrigger>
                    <DropdownMenuPortal>
                      <DropdownMenuSubContent>
                        <DropdownMenuItem>البريد الإلكتروني</DropdownMenuItem>
                        <DropdownMenuItem>رسالة</DropdownMenuItem>
                      </DropdownMenuSubContent>
                    </DropdownMenuPortal>
                  </DropdownMenuSub>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive">
                  تسجيل الخروج
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* 2. Figma P.V UI Kit Container Spacing × Style */}
      <div className="flex flex-col gap-sm border-t border-border pt-lg">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Figma Container — Spacing (none / 2px / 8px / 16px / 24px) × Style (default / translucent)
        </span>
        <div className="flex flex-wrap items-start gap-md">
          {spacings.map((sp) => (
            <div key={sp} className="flex flex-col gap-2xs">
              <span className="text-xs text-muted-foreground">
                spacing: {sp}
              </span>
              <Menu spacing={sp} className="w-[164px]">
                <MenuItem>Profile</MenuItem>
                <MenuItem>Settings</MenuItem>
                <MenuSeparator />
                <MenuItem type="destructive">Delete</MenuItem>
              </Menu>
            </div>
          ))}
          <div className="flex flex-col gap-2xs">
            <span className="text-xs text-muted-foreground">
              style: translucent
            </span>
            <div className="rounded-radius bg-primary/10 p-xs">
              <Menu surfaceStyle="translucent" className="w-[164px]">
                <MenuItem>Profile</MenuItem>
                <MenuItem>Settings</MenuItem>
                <MenuSeparator />
                <MenuItem type="destructive">Delete</MenuItem>
              </Menu>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Figma Dropdown Menu Item Matrix (3 Sizes × 3 Types × 5 States) */}
      <div className="flex flex-col gap-md border-t border-border pt-lg">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Figma Dropdown Menu Item (3 Sizes × 3 Types × 5 States) + Group Label &amp; Overflow
        </span>
        <div className="grid grid-cols-1 gap-md lg:grid-cols-3">
          {sizes.map((sz) => (
            <div key={sz.key} className="flex flex-col gap-xs">
              <span className="text-xs font-medium text-muted-foreground">
                {sz.label}
              </span>
              <Menu className="w-full max-w-[260px]">
                <MenuOverflow direction="up" />
                <MenuGroupTitle size={sz.key === "lg" ? "regular" : "sm"}>
                  Group Label
                </MenuGroupTitle>
                {types.map((t, ti) => (
                  <React.Fragment key={t}>
                    {ti > 0 && <MenuSeparator />}
                    {states.map((st) => (
                      <MenuItem
                        key={`${t}-${st}`}
                        size={sz.key}
                        type={t}
                        state={st}
                        description={
                          sz.key === "lg" && st === "default"
                            ? "Secondary line"
                            : undefined
                        }
                        shortcut={st === "default" ? "⌘K" : undefined}
                      >
                        {t} · {st}
                      </MenuItem>
                    ))}
                  </React.Fragment>
                ))}
                <MenuOverflow direction="down" />
              </Menu>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
