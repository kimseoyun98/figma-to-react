import * as React from "react";
import { Bookmark } from "lucide-react";
import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarSeparator,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSub,
  MenubarSubTrigger,
  MenubarSubContent,
  MenubarShortcut,
} from "../components/ui/menubar";
import { PlusIcon } from "../components/ui/icons";
import type { Story } from "../playground/types";

function InteractiveMenubar() {
  const [showBookmarks, setShowBookmarks] = React.useState(false);
  const [showUrls, setShowUrls] = React.useState(true);
  const [profile, setProfile] = React.useState("colm");
  const [lastAction, setLastAction] = React.useState<string>("없음");

  return (
    <div className="flex min-h-[260px] flex-col justify-between gap-lg p-md">
      <div className="flex flex-col gap-sm">
        <Menubar className="w-fit">
          <MenubarMenu value="file">
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent>
              <MenubarItem inset onClick={() => setLastAction("Forward")}>
                Forward <MenubarShortcut>⌘[</MenubarShortcut>
              </MenubarItem>
              <MenubarItem inset onClick={() => setLastAction("Reload")}>
                Reload <MenubarShortcut>⌘]</MenubarShortcut>
              </MenubarItem>
              <MenubarItem inset onClick={() => setLastAction("More tools")}>
                More tools
                <PlusIcon size={14} className="ml-auto text-foreground" />
              </MenubarItem>
              <MenubarItem inset onClick={() => setLastAction("Back")}>
                Back <MenubarShortcut>⌘R</MenubarShortcut>
              </MenubarItem>
              <MenubarSeparator />
              <MenubarItem
                icon={<Bookmark size={14} />}
                onClick={() => setLastAction("Show Bookmarks Bar")}
              >
                Show Bookmarks Bar <MenubarShortcut>⌘⇧B</MenubarShortcut>
              </MenubarItem>
              <MenubarSeparator />
              <MenubarRadioGroup value={profile} onValueChange={setProfile}>
                <MenubarRadioItem value="pedro">Pedro Duarte</MenubarRadioItem>
                <MenubarRadioItem value="colm">Colm Tuite</MenubarRadioItem>
              </MenubarRadioGroup>
            </MenubarContent>
          </MenubarMenu>

          <MenubarMenu value="edit">
            <MenubarTrigger>Edit</MenubarTrigger>
            <MenubarContent className="min-w-[160px]">
              <MenubarSub>
                <MenubarSubTrigger>Share</MenubarSubTrigger>
                <MenubarSubContent>
                  <MenubarItem onClick={() => setLastAction("Email link")}>
                    Email link
                  </MenubarItem>
                  <MenubarItem onClick={() => setLastAction("Messages")}>
                    Messages
                  </MenubarItem>
                  <MenubarItem onClick={() => setLastAction("Notes")}>
                    Notes
                  </MenubarItem>
                </MenubarSubContent>
              </MenubarSub>
              <MenubarItem onClick={() => setLastAction("Print")}>
                Print <MenubarShortcut>⌘P</MenubarShortcut>
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>

          <MenubarMenu value="view">
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarContent>
              <MenubarCheckboxItem
                checked={showBookmarks}
                onCheckedChange={setShowBookmarks}
              >
                Always Show Bookmarks Bar
              </MenubarCheckboxItem>
              <MenubarCheckboxItem
                checked={showUrls}
                onCheckedChange={setShowUrls}
              >
                Always Show Full URLs
              </MenubarCheckboxItem>
              <MenubarSeparator />
              <MenubarItem inset onClick={() => setLastAction("Reload")}>
                Reload <MenubarShortcut>⌘R</MenubarShortcut>
              </MenubarItem>
              <MenubarItem inset disabled>
                Force Reload <MenubarShortcut>⇧⌘R</MenubarShortcut>
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>

          <MenubarMenu value="profiles">
            <MenubarTrigger>Profiles</MenubarTrigger>
            <MenubarContent>
              <MenubarRadioGroup value={profile} onValueChange={setProfile}>
                <MenubarRadioItem value="pedro">Pedro Duarte</MenubarRadioItem>
                <MenubarRadioItem value="colm">Colm Tuite</MenubarRadioItem>
              </MenubarRadioGroup>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </div>

      <div className="flex flex-wrap gap-md rounded-radius border border-border bg-muted/40 px-sm py-xs text-xs text-muted-foreground">
        <span>
          Bookmarks: <strong className="font-medium text-foreground">{showBookmarks ? "ON" : "OFF"}</strong>
        </span>
        <span>
          Full URLs: <strong className="font-medium text-foreground">{showUrls ? "ON" : "OFF"}</strong>
        </span>
        <span>
          Profile: <strong className="font-medium text-foreground">{profile}</strong>
        </span>
        <span>
          Last action: <strong className="font-medium text-foreground">{lastAction}</strong>
        </span>
      </div>
    </div>
  );
}

export const menubarStory: Story = {
  name: "Menubar",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=2047-14156",
  controls: [],
  code: `import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarSeparator,
  MenubarShortcut,
} from "pv-ui-kit";

export function MenubarDemo() {
  return (
    <Menubar>
      <MenubarMenu value="file">
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            New Tab <MenubarShortcut>⌘T</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            New Window <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            Print <MenubarShortcut>⌘P</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu value="edit">
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            Undo <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Redo <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}`,
  render: () => <InteractiveMenubar />,
  gallery: (
    <div className="flex flex-col gap-xl">
      {/* 1. Menubar Item States + Base Menubar */}
      <div className="flex flex-wrap items-start gap-2xl">
        <div className="flex flex-col gap-xs">
          <span className="text-xs font-medium text-muted-foreground">Menubar Item</span>
          <div className="flex items-center gap-md">
            <div className="flex flex-col items-center gap-2xs">
              <MenubarTrigger>Label</MenubarTrigger>
              <span className="text-xs text-muted-foreground">Default</span>
            </div>
            <div className="flex flex-col items-center gap-2xs">
              <MenubarTrigger active>Label</MenubarTrigger>
              <span className="text-xs text-muted-foreground">Active</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-xs">
          <span className="text-xs font-medium text-muted-foreground">Menubar</span>
          <Menubar>
            <MenubarTrigger active>Label</MenubarTrigger>
            <MenubarTrigger>Label</MenubarTrigger>
            <MenubarTrigger>Label</MenubarTrigger>
            <MenubarTrigger>Label</MenubarTrigger>
          </Menubar>
        </div>
      </div>

      {/* 2. Figma Examples (2047:14225) */}
      <div className="flex flex-wrap items-start gap-xl">
        {/* Example 1: Menubar + Dropdown */}
        <div className="flex flex-col gap-2xs">
          <Menubar className="w-fit">
            <MenubarTrigger active>File</MenubarTrigger>
            <MenubarTrigger>Edit</MenubarTrigger>
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarTrigger>Profiles</MenubarTrigger>
          </Menubar>
          <MenubarContent inline className="w-[248px]">
            <MenubarItem inset>
              Forward <MenubarShortcut>⌘[</MenubarShortcut>
            </MenubarItem>
            <MenubarItem inset>
              Reload <MenubarShortcut>⌘]</MenubarShortcut>
            </MenubarItem>
            <MenubarItem inset>
              More tools
              <PlusIcon size={14} className="ml-auto text-foreground" />
            </MenubarItem>
            <MenubarItem inset>
              Back <MenubarShortcut>⌘R</MenubarShortcut>
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem icon={<Bookmark size={14} />}>
              Show Bookmarks Bar <MenubarShortcut>⌘⇧B</MenubarShortcut>
            </MenubarItem>
            <MenubarSeparator />
            <MenubarRadioGroup value="colm">
              <MenubarRadioItem value="pedro">Pedro Duarte</MenubarRadioItem>
              <MenubarRadioItem value="colm">Colm Tuite</MenubarRadioItem>
            </MenubarRadioGroup>
          </MenubarContent>
        </div>

        {/* Example 2: Checkbox + Disabled */}
        <div className="flex flex-col gap-2xs">
          <Menubar className="w-[250px]">
            <MenubarTrigger active>View</MenubarTrigger>
            <MenubarTrigger>Format</MenubarTrigger>
          </Menubar>
          <MenubarContent inline className="w-[236px]">
            <MenubarCheckboxItem checked={false}>
              Always Show Bookmarks Bar
            </MenubarCheckboxItem>
            <MenubarCheckboxItem checked>
              Always Show Full URLs
            </MenubarCheckboxItem>
            <MenubarSeparator />
            <MenubarItem inset>
              Reload <MenubarShortcut>⌘R</MenubarShortcut>
            </MenubarItem>
            <MenubarItem inset disabled>
              Force Reload <MenubarShortcut>⇧⌘R</MenubarShortcut>
            </MenubarItem>
          </MenubarContent>
        </div>

        {/* Example 3: Submenu */}
        <div className="flex flex-col gap-2xs">
          <Menubar className="w-[250px]">
            <MenubarTrigger active>File</MenubarTrigger>
            <MenubarTrigger>Edit</MenubarTrigger>
          </Menubar>
          <div className="flex items-start">
            <MenubarContent inline className="w-[128px] min-w-[128px]">
              <MenubarSubTrigger active>Share</MenubarSubTrigger>
              <MenubarItem>
                Print <MenubarShortcut>⌘P</MenubarShortcut>
              </MenubarItem>
            </MenubarContent>
            <MenubarSubContent inline className="-ml-2xs w-[128px]">
              <MenubarItem>Email link</MenubarItem>
              <MenubarItem>Messages</MenubarItem>
              <MenubarItem>Notes</MenubarItem>
            </MenubarSubContent>
          </div>
        </div>
      </div>
    </div>
  ),
};
