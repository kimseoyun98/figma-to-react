import { Code2, Plus, Square, Trash2, UserPlus } from "lucide-react";
import { Avatar } from "../components/ui/avatar";
import { Checkbox } from "../components/ui/checkbox";
import {
  Menu,
  MenuGroupTitle,
  MenuItem,
  MenuOverflow,
  MenuSeparator,
  type MenuItemSize,
  type MenuItemState,
  type MenuItemType,
  type MenuSpacing,
  type MenuSurfaceStyle,
} from "../components/ui/menu";
import type { Story } from "../playground/types";
import {
  ChevronDownIcon,
  ChevronRightIcon,
  PauseIcon,
  PlayIcon,
  TrashIcon,
  UserIcon,
} from "../components/ui/icons";

export const menuStory: Story = {
  name: "Dropdown Menu",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-21361",
  controls: [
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
    { type: "boolean", name: "autoSave", label: "Auto save (switch)", default: false },
    { type: "boolean", name: "shuffleSelected", label: "Shuffle selected", default: true },
    { type: "boolean", name: "showShortcuts", label: "show shortcuts", default: true },
  ],
  code: (args) => {
    const spacingProp = args.spacing !== "2px" ? ` spacing="${args.spacing}"` : "";
    const styleProp = args.surfaceStyle !== "default" ? ` surfaceStyle="${args.surfaceStyle}"` : "";
    const sizeProp = args.size !== "default" ? ` size="${args.size}"` : "";
    return `<Menu${spacingProp}${styleProp}>
  <MenuGroupTitle>Playback</MenuGroupTitle>
  <MenuItem${sizeProp} icon={<PlayIcon />}${args.showShortcuts ? ' shortcut="⌘P"' : ""}>Play</MenuItem>
  <MenuItem${sizeProp} disabled icon={<PauseIcon />}${args.showShortcuts ? ' shortcut="⇧⌘P"' : ""}>Pause</MenuItem>
  <MenuSeparator />
  <MenuItem${sizeProp} inset selected={${Boolean(args.shuffleSelected)}}>Shuffle</MenuItem>
  <MenuItem${sizeProp} inset showSwitch switchChecked={${Boolean(args.autoSave)}}>Auto save</MenuItem>
  <MenuSeparator />
  <MenuItem${sizeProp} type="destructive" icon={<TrashIcon />}${args.showShortcuts ? ' shortcut="⌘⌫"' : ""}>Delete</MenuItem>
</Menu>`;
  },
  render: (args, setArg) => {
    const spacing = args.spacing as MenuSpacing;
    const surfaceStyle = args.surfaceStyle as MenuSurfaceStyle;
    const size = args.size as MenuItemSize;

    return (
      <div className="w-[240px]">
        <Menu spacing={spacing} surfaceStyle={surfaceStyle}>
          <MenuGroupTitle size={size === "lg" ? "regular" : "sm"}>
            Playback
          </MenuGroupTitle>
          <MenuItem
            size={size}
            icon={<PlayIcon className="size-md" />}
            shortcut={args.showShortcuts ? "⌘P" : undefined}
          >
            Play
          </MenuItem>
          <MenuItem
            size={size}
            disabled
            icon={<PauseIcon className="size-md" />}
            shortcut={args.showShortcuts ? "⇧⌘P" : undefined}
          >
            Pause
          </MenuItem>
          <MenuSeparator />
          <MenuItem
            size={size}
            inset
            selected={Boolean(args.shuffleSelected)}
            onClick={() => setArg("shuffleSelected", !args.shuffleSelected)}
          >
            Shuffle
          </MenuItem>
          <MenuItem size={size} inset>
            Repeat
          </MenuItem>
          <MenuItem size={size} disabled inset>
            Enhanced Audio
          </MenuItem>
          <MenuGroupTitle separator size={size === "lg" ? "regular" : "sm"}>
            Options
          </MenuGroupTitle>
          <MenuItem
            size={size}
            inset
            showSwitch
            switchChecked={Boolean(args.autoSave)}
            onSwitchChange={(v) => setArg("autoSave", v)}
          >
            Auto save
          </MenuItem>
          <MenuSeparator />
          <MenuItem
            size={size}
            inset
            showRightIcon
            rightIcon={<ChevronRightIcon className="size-md" />}
          >
            Add to Playlist
          </MenuItem>
          <MenuSeparator />
          <MenuItem
            size={size}
            type="destructive"
            icon={<TrashIcon className="size-md text-destructive" />}
            shortcut={args.showShortcuts ? "⌘⌫" : undefined}
          >
            Delete
          </MenuItem>
        </Menu>
      </div>
    );
  },
  gallery: <MenuGallery />,
};

function MenuGallery() {
  const sizes: { key: MenuItemSize; label: string }[] = [
    { key: "default", label: "Size: Regular (28px)" },
    { key: "lg", label: "Size: Large (32px)" },
    { key: "sm", label: "Size: Small (24px)" },
  ];
  const types: MenuItemType[] = ["default", "accent", "destructive"];
  const states: MenuItemState[] = ["default", "hover", "focus", "active", "disabled"];
  const spacings: MenuSpacing[] = ["none", "2px", "8px", "16px", "24px"];

  return (
    <div className="flex flex-col gap-2xl">
      {/* 1. Container Spacing × Style */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-medium text-muted-foreground">
          Dropdown Menu Container (Spacing × Style: Default / Translucent)
        </span>
        <div className="grid grid-cols-1 gap-md sm:grid-cols-2 lg:grid-cols-5">
          {spacings.map((sp) => (
            <div key={sp} className="flex flex-col gap-xs">
              <span className="text-xs text-muted-foreground">Spacing: {sp}</span>
              <Menu spacing={sp} surfaceStyle="default">
                <div className="rounded-radius-sm border border-dashed border-border px-xs py-2xs text-center text-xs text-muted-foreground">
                  Default
                </div>
              </Menu>
              <Menu spacing={sp} surfaceStyle="translucent">
                <div className="rounded-radius-sm border border-dashed border-border px-xs py-2xs text-center text-xs text-muted-foreground">
                  Translucent
                </div>
              </Menu>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Dropdown Menu Item (3 Sizes × 3 Types × 5 States) */}
      <div className="flex flex-col gap-md">
        <span className="text-xs font-medium text-muted-foreground">
          Dropdown Menu Item (Size × Type × State)
        </span>
        {sizes.map(({ key: sizeKey, label }) => (
          <div key={sizeKey} className="flex flex-col gap-xs">
            <span className="text-xs text-muted-foreground">{label}</span>
            <div className="grid grid-cols-1 gap-md md:grid-cols-3">
              {types.map((t) => (
                <div key={t} className="flex flex-col gap-2xs">
                  <span className="text-xs capitalize text-muted-foreground">
                    Type: {t}
                  </span>
                  <Menu spacing="2px">
                    {states.map((st) => (
                      <MenuItem
                        key={st}
                        size={sizeKey}
                        type={t}
                        state={st}
                        description={sizeKey === "lg" ? "Line 2" : undefined}
                      >
                        Label ({st})
                      </MenuItem>
                    ))}
                  </Menu>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* 3. Group Label & Overflow */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-medium text-muted-foreground">
          Dropdown Menu Group Label (Small / Regular × Indented) &amp; Overflow
        </span>
        <div className="flex flex-wrap items-start gap-md">
          <div className="w-[220px]">
            <Menu>
              <MenuOverflow direction="up" />
              <MenuGroupTitle size="sm">Group label (Small)</MenuGroupTitle>
              <MenuGroupTitle size="sm" indented>
                Group label (Indented)
              </MenuGroupTitle>
              <MenuSeparator />
              <MenuGroupTitle size="regular">Group label (Regular)</MenuGroupTitle>
              <MenuGroupTitle size="regular" indented>
                Group label (Indented)
              </MenuGroupTitle>
              <MenuOverflow direction="down" />
            </Menu>
          </div>
        </div>
      </div>

      {/* 4. Figma Examples */}
      <div className="flex flex-col gap-md">
        <span className="text-xs font-medium text-muted-foreground">
          Figma Examples (Select / Themes / 2-Line Profiles / Teams / Frameworks / Account Submenu / Browser)
        </span>

        {/* Row 1: Select dropdowns */}
        <div className="flex flex-wrap items-start gap-xl">
          {/* Person selector */}
          <div className="flex w-[240px] flex-col gap-xs">
            <div className="flex h-7 items-center justify-between rounded-radius-md border border-border bg-card px-2.5 text-sm">
              <span className="inline-flex items-center gap-xs">
                <Avatar size="xs" fallback="A" className="size-md text-[10px]" />
                <span>Person name A</span>
              </span>
              <ChevronDownIcon className="size-md text-muted-foreground" />
            </div>
            <Menu spacing="2px">
              <MenuItem
                state="active"
                checked
                leftDecoration={
                  <Avatar size="xs" fallback="A" className="size-md text-[10px]" />
                }
              >
                Person name A
              </MenuItem>
              <MenuItem
                leftDecoration={
                  <Avatar size="xs" fallback="B" className="size-md text-[10px]" />
                }
              >
                Person name B
              </MenuItem>
              <MenuItem
                leftDecoration={
                  <Avatar size="xs" fallback="C" className="size-md text-[10px]" />
                }
              >
                Person name C
              </MenuItem>
              <MenuItem
                leftDecoration={
                  <Avatar size="xs" fallback="D" className="size-md text-[10px]" />
                }
              >
                Person name D
              </MenuItem>
            </Menu>
          </div>

          {/* Theme selector */}
          <div className="flex w-[240px] flex-col gap-xs">
            <div className="flex h-7 items-center justify-between rounded-radius-md border border-border bg-card px-2.5 text-sm">
              <span>
                <span className="text-muted-foreground">Select theme: </span>
                <span>Amber</span>
              </span>
              <ChevronDownIcon className="size-md text-muted-foreground" />
            </div>
            <Menu spacing="none">
              <MenuGroupTitle size="sm">Default</MenuGroupTitle>
              <MenuItem>Default</MenuItem>
              <MenuItem>Blue</MenuItem>
              <MenuItem>Green</MenuItem>
              <MenuItem checked>Amber</MenuItem>
              <MenuGroupTitle size="sm">Scaled</MenuGroupTitle>
              <MenuItem>Default</MenuItem>
              <MenuItem>Blue</MenuItem>
              <MenuGroupTitle size="sm">Monospaced</MenuGroupTitle>
              <MenuItem>Mono</MenuItem>
            </Menu>
          </div>

          {/* 2-Line profile items */}
          <div className="flex w-[240px] flex-col gap-xs">
            <div className="flex h-9 items-center justify-between rounded-radius border border-border bg-card px-2.5 text-sm">
              <span className="inline-flex items-center gap-xs">
                <UserIcon className="size-md" />
                <span>Select an item</span>
              </span>
              <ChevronDownIcon className="size-md text-muted-foreground" />
            </div>
            <Menu spacing="8px">
              <MenuItem
                size="lg"
                leftDecoration={<Avatar size="default" fallback="L" />}
              >
                Label
              </MenuItem>
              <MenuItem
                size="lg"
                leftDecoration={<Avatar size="default" fallback="L" />}
              >
                Label
              </MenuItem>
              <MenuItem
                size="lg"
                description="Line 2"
                leftDecoration={<Avatar size="default" fallback="L" />}
              >
                Label
              </MenuItem>
              <MenuItem
                size="lg"
                description="Founder"
                leftDecoration={<Avatar size="default" fallback="S" />}
              >
                Shadcn
              </MenuItem>
            </Menu>
          </div>
        </div>

        {/* Row 2: Teams & Framework Filter */}
        <div className="flex flex-wrap items-start gap-xl">
          <div className="w-[252px]">
            <Menu spacing="none">
              <MenuGroupTitle size="regular">Teams</MenuGroupTitle>
              <MenuItem
                size="lg"
                leftDecoration={
                  <Avatar size="xs" fallback="A" className="size-lg text-[10px]" />
                }
                shortcut="⌘1"
              >
                Acme Inc
              </MenuItem>
              <MenuItem
                size="lg"
                leftDecoration={
                  <Avatar size="xs" fallback="A" className="size-lg text-[10px]" />
                }
                shortcut="⌘2"
              >
                Acme Inc
              </MenuItem>
              <MenuItem
                size="lg"
                leftDecoration={
                  <Avatar size="xs" fallback="A" className="size-lg text-[10px]" />
                }
                shortcut="⌘3"
              >
                Acme Inc
              </MenuItem>
              <MenuSeparator />
              <MenuItem
                size="lg"
                icon={<Plus className="size-md" />}
                shortcut="⌘3"
              >
                Add new team
              </MenuItem>
            </Menu>
          </div>

          <div className="w-[249px]">
            <Menu spacing="none">
              <div className="flex h-7 items-center gap-xs px-sm text-sm text-muted-foreground">
                <Code2 className="size-md" />
                <span>Hello world</span>
              </div>
              <MenuSeparator />
              <div className="flex flex-col gap-2xs px-2xs pb-2xs">
                <MenuItem>Next.js</MenuItem>
                <MenuItem>SvelteKit</MenuItem>
                <MenuItem>Nuxt.js</MenuItem>
                <MenuItem>Remix</MenuItem>
                <MenuItem state="active">Astro</MenuItem>
              </div>
            </Menu>
          </div>
        </div>

        {/* Row 3: Account + Submenu & Browser Menu + Destructive Submenu */}
        <div className="flex flex-wrap items-start gap-xl">
          {/* Account & nested submenu */}
          <div className="flex items-start gap-xs">
            <div className="w-[240px]">
              <Menu spacing="2px">
                <MenuGroupTitle size="sm">My account</MenuGroupTitle>
                <MenuItem shortcut="⌘[">Profile</MenuItem>
                <MenuItem shortcut="⌘[">Billing</MenuItem>
                <MenuItem shortcut="⌘[">Settings</MenuItem>
                <MenuItem shortcut="⌘[">Keyboard shortcuts</MenuItem>
                <MenuSeparator />
                <MenuItem>Team</MenuItem>
                <MenuItem
                  state="active"
                  showRightIcon
                  rightIcon={<UserPlus className="size-md" />}
                >
                  Invite users
                </MenuItem>
                <MenuItem shortcut="⌘[">New Team</MenuItem>
                <MenuItem>Github</MenuItem>
                <MenuItem>Support</MenuItem>
                <MenuItem disabled>API</MenuItem>
                <MenuSeparator />
                <MenuItem shortcut="⇧⌘Q">Log out</MenuItem>
              </Menu>
            </div>
            <div className="mt-[184px] w-[180px]">
              <Menu spacing="2px">
                <MenuItem>E-mail</MenuItem>
                <MenuItem>Message</MenuItem>
                <MenuSeparator />
                <MenuItem>More...</MenuItem>
              </Menu>
            </div>
          </div>

          {/* Browser Menu & Destructive Submenu */}
          <div className="flex items-start gap-xs">
            <div className="w-[240px]">
              <Menu spacing="none">
                <MenuItem inset shortcut="⌘[">
                  Back
                </MenuItem>
                <MenuItem inset disabled shortcut="⌘]">
                  Forward
                </MenuItem>
                <MenuItem inset shortcut="⌘R">
                  Reload
                </MenuItem>
                <MenuItem inset state="active" showRightIcon>
                  More tools
                </MenuItem>
                <MenuSeparator />
                <MenuItem
                  leftDecoration={<Checkbox checked readOnly tabIndex={-1} />}
                  shortcut="⌘⇧B"
                >
                  Show Bookmarks Bar
                </MenuItem>
                <MenuItem
                  leftDecoration={
                    <span className="inline-flex size-lg items-center justify-center">
                      <Square className="size-md text-transparent" />
                    </span>
                  }
                >
                  Show Full URLs
                </MenuItem>
                <MenuSeparator />
                <MenuItem inset>Show Full URLs</MenuItem>
                <MenuItem selected>Pedro Duarte</MenuItem>
                <MenuItem selected>Colm Tuite</MenuItem>
              </Menu>
            </div>
            <div className="mt-[84px] w-[220px]">
              <Menu spacing="2px">
                <MenuItem inset shortcut="⇧⌘S">
                  Save Page...
                </MenuItem>
                <MenuItem icon={<Plus className="size-md" />}>
                  Create Shortcut...
                </MenuItem>
                <MenuItem inset>Name Window...</MenuItem>
                <MenuSeparator />
                <MenuItem icon={<Code2 className="size-md" />}>
                  Developer Tools
                </MenuItem>
                <MenuSeparator />
                <MenuItem
                  type="destructive"
                  icon={<Trash2 className="size-md text-destructive" />}
                >
                  Delete
                </MenuItem>
              </Menu>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
