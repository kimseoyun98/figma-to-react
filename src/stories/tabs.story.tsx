import { Tabs, TabsList, TabsTrigger, TabsContent } from "../components/ui/tabs";
import type { TabsProps } from "../components/ui/tabs";
import { User, Settings, Bell, Home, Search, Bookmark } from "lucide-react";
import type { Story } from "../playground/types";

const TABS = [
  { value: "account", label: "Account", icon: <User />, count: 3 },
  { value: "password", label: "Password", icon: <Settings /> },
  { value: "notifications", label: "Notifications", icon: <Bell />, count: 12 },
];

export const tabsStory: Story = {
  name: "Tabs",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-12386",
  controls: [
    { type: "select", name: "variant", label: "variant", options: ["default", "line"], default: "default" },
    { type: "select", name: "size", label: "size", options: ["sm", "default", "lg"], default: "default" },
  ],
  code: (args) => {
    const props = [
      args.variant !== "default" ? `variant="${String(args.variant)}"` : "",
      args.size !== "default" ? `size="${String(args.size)}"` : "",
      `defaultValue="account"`,
    ]
      .filter(Boolean)
      .join(" ");

    return `import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "pv-ui-kit";

export function TabsDemo() {
  return (
    <Tabs ${props}>
      <TabsList>
        <TabsTrigger value="account" count={3}>Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="notifications" count={12}>Notifications</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        Account 설정 및 프로필 관리
      </TabsContent>
      <TabsContent value="password">
        Password 변경 및 보안 설정
      </TabsContent>
      <TabsContent value="notifications">
        Notifications 수신 설정
      </TabsContent>
    </Tabs>
  );
}`;
  },
  render: (args, setArg) => (
    <div className="w-[420px]">
      <Tabs
        variant={args.variant as TabsProps["variant"]}
        size={args.size as TabsProps["size"]}
        value={String(args.value ?? "account")}
        onValueChange={(v) => setArg("value", v)}
      >
        <TabsList>
          {TABS.map((t) => (
            <TabsTrigger key={t.value} value={t.value} icon={t.icon} count={t.count}>
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {TABS.map((t) => (
          <TabsContent
            key={t.value}
            value={t.value}
            className="rounded-radius border border-border bg-background p-md"
          >
            <h4 className="mb-2xs text-sm font-medium leading-5 text-foreground">
              {t.label} 설정
            </h4>
            <p className="text-xs leading-4 text-muted-foreground">
              {t.label}에 관련된 세부 설정 및 관리 옵션입니다.
            </p>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  ),
  gallery: (
    <div className="flex flex-col gap-2xl">
      {/* 1. Segmented Tabs — 3 Exact Figma Sizes */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Tabs (Segmented) — Small (24px) · Default (35px) · Large (40px)
        </span>
        <div className="flex flex-col gap-md">
          <div className="flex flex-wrap items-center gap-md">
            <span className="w-[100px] text-xs text-muted-foreground">Small (24px)</span>
            <Tabs variant="default" size="sm" defaultValue="account">
              <TabsList>
                <TabsTrigger value="account">Account</TabsTrigger>
                <TabsTrigger value="password">Password</TabsTrigger>
                <TabsTrigger value="team" count={4}>
                  Team
                </TabsTrigger>
                <TabsTrigger value="disabled" disabled>
                  Disabled
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <div className="flex flex-wrap items-center gap-md">
            <span className="w-[100px] text-xs text-muted-foreground">Default (35px)</span>
            <Tabs variant="default" size="default" defaultValue="account">
              <TabsList>
                <TabsTrigger value="account" icon={<User />} count={3}>
                  Account
                </TabsTrigger>
                <TabsTrigger value="password" icon={<Settings />}>
                  Password
                </TabsTrigger>
                <TabsTrigger value="notifications" icon={<Bell />} count={12}>
                  Notifications
                </TabsTrigger>
                <TabsTrigger value="disabled" disabled>
                  Disabled
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <div className="flex flex-wrap items-center gap-md">
            <span className="w-[100px] text-xs text-muted-foreground">Large (40px)</span>
            <Tabs variant="default" size="lg" defaultValue="account">
              <TabsList>
                <TabsTrigger value="account" icon={<User />} count={3}>
                  Account
                </TabsTrigger>
                <TabsTrigger value="password" icon={<Settings />}>
                  Password
                </TabsTrigger>
                <TabsTrigger value="notifications" icon={<Bell />}>
                  Notifications
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>
      </div>

      {/* 2. Content Types: Label / Icon / Icon + Label + States */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Tab Content Variants (Icon Only · Counter · Focus State)
        </span>
        <div className="flex flex-wrap items-center gap-lg">
          <Tabs variant="default" size="default" defaultValue="home">
            <TabsList>
              <TabsTrigger value="home" icon={<Home />} aria-label="Home" />
              <TabsTrigger value="search" icon={<Search />} aria-label="Search" />
              <TabsTrigger value="bookmark" icon={<Bookmark />} count={5} aria-label="Bookmarks" />
            </TabsList>
          </Tabs>

          <Tabs variant="default" size="default" defaultValue="focus-active">
            <TabsList>
              <TabsTrigger value="focus-active" visualState="focus">
                Active Focus
              </TabsTrigger>
              <TabsTrigger value="hover-inactive" visualState="hover">
                Inactive Hover
              </TabsTrigger>
              <TabsTrigger value="focus-inactive" visualState="focus">
                Inactive Focus
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* 3. Line Variant */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Line Tabs (하단 밑줄 스타일)
        </span>
        <Tabs variant="line" defaultValue="account" className="w-[420px]">
          <TabsList>
            {TABS.map((t) => (
              <TabsTrigger key={t.value} value={t.value} count={t.count}>
                {t.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>
    </div>
  ),
};
