import * as React from "react";
import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarSeparator,
  MenubarLabel,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSub,
  MenubarSubTrigger,
  MenubarSubContent,
  MenubarShortcut,
} from "../components/ui/menubar";
import type { Story } from "../playground/types";

function InteractiveMenubar() {
  const [showBookmarks, setShowBookmarks] = React.useState(true);
  const [showUrls, setShowUrls] = React.useState(false);
  const [profile, setProfile] = React.useState("pedro");

  return (
    <div className="flex min-h-[360px] flex-col justify-between gap-8 p-4 pb-6">
      <div>
        <h3 className="mb-2 text-sm font-semibold text-foreground">
          데스크톱 앱 메뉴바 (Menubar)
        </h3>
        <p className="mb-4 text-xs text-muted-foreground">
          Figma P.V UI Kit의 Menubar 컴포넌트입니다. 상단 트리거 클릭 또는 열린 상태에서 호버 시 즉시 전환되며, 서브메뉴/체크박스/라디오/단축키를 지원합니다.
        </p>

        <Menubar className="w-fit">
          {/* File Menu */}
          <MenubarMenu value="file">
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>
                New Tab <MenubarShortcut>⌘T</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                New Window <MenubarShortcut>⌘N</MenubarShortcut>
              </MenubarItem>
              <MenubarItem disabled>New Incognito Window</MenubarItem>
              <MenubarSeparator />
              <MenubarSub>
                <MenubarSubTrigger>Share</MenubarSubTrigger>
                <MenubarSubContent>
                  <MenubarItem>Email link</MenubarItem>
                  <MenubarItem>Messages</MenubarItem>
                  <MenubarItem>Notes</MenubarItem>
                </MenubarSubContent>
              </MenubarSub>
              <MenubarSeparator />
              <MenubarItem>
                Print... <MenubarShortcut>⌘P</MenubarShortcut>
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>

          {/* Edit Menu */}
          <MenubarMenu value="edit">
            <MenubarTrigger>Edit</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>
                Undo <MenubarShortcut>⌘Z</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                Redo <MenubarShortcut>⇧⌘Z</MenubarShortcut>
              </MenubarItem>
              <MenubarSeparator />
              <MenubarSub>
                <MenubarSubTrigger>Find</MenubarSubTrigger>
                <MenubarSubContent>
                  <MenubarItem>Search the web</MenubarItem>
                  <MenubarSeparator />
                  <MenubarItem>Find...</MenubarItem>
                  <MenubarItem>Find Next</MenubarItem>
                  <MenubarItem>Find Previous</MenubarItem>
                </MenubarSubContent>
              </MenubarSub>
              <MenubarSeparator />
              <MenubarItem>
                Cut <MenubarShortcut>⌘X</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                Copy <MenubarShortcut>⌘C</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                Paste <MenubarShortcut>⌘V</MenubarShortcut>
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>

          {/* View Menu (Checkbox) */}
          <MenubarMenu value="view">
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarContent>
              <MenubarCheckboxItem
                checked={showBookmarks}
                onCheckedChange={setShowBookmarks}
              >
                Always Show Bookmarks Bar
                <MenubarShortcut>⌘⇧B</MenubarShortcut>
              </MenubarCheckboxItem>
              <MenubarCheckboxItem
                checked={showUrls}
                onCheckedChange={setShowUrls}
              >
                Always Show Full URLs
              </MenubarCheckboxItem>
              <MenubarSeparator />
              <MenubarItem inset>
                Reload <MenubarShortcut>⌘R</MenubarShortcut>
              </MenubarItem>
              <MenubarItem disabled inset>
                Force Reload <MenubarShortcut>⇧⌘R</MenubarShortcut>
              </MenubarItem>
              <MenubarSeparator />
              <MenubarItem inset>Toggle Fullscreen</MenubarItem>
              <MenubarSeparator />
              <MenubarItem inset>Hide Sidebar</MenubarItem>
            </MenubarContent>
          </MenubarMenu>

          {/* Profiles Menu (Radio) */}
          <MenubarMenu value="profiles">
            <MenubarTrigger>Profiles</MenubarTrigger>
            <MenubarContent>
              <MenubarLabel>User Profiles</MenubarLabel>
              <MenubarRadioGroup value={profile} onValueChange={setProfile}>
                <MenubarRadioItem value="pedro">Pedro Duarte</MenubarRadioItem>
                <MenubarRadioItem value="colm">Colm Tuite</MenubarRadioItem>
                <MenubarRadioItem value="admin">Administrator</MenubarRadioItem>
              </MenubarRadioGroup>
              <MenubarSeparator />
              <MenubarItem inset>Edit...</MenubarItem>
              <MenubarSeparator />
              <MenubarItem inset>Add Profile...</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </div>

      {/* State indicators */}
      <div className="rounded-lg border border-border bg-muted/40 p-3 text-xs text-muted-foreground flex flex-wrap gap-4">
        <div>
          Bookmarks Bar: <span className="font-semibold text-foreground">{showBookmarks ? "ON" : "OFF"}</span>
        </div>
        <div>
          Full URLs: <span className="font-semibold text-foreground">{showUrls ? "ON" : "OFF"}</span>
        </div>
        <div>
          Active Profile: <span className="font-semibold text-foreground">{profile}</span>
        </div>
      </div>
    </div>
  );
}

export const menubarStory: Story = {
  name: "Menubar",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=2047-14156",
  controls: [],
  render: () => <InteractiveMenubar />,
  gallery: (
    <div className="flex flex-col gap-6 max-w-xl">
      <div className="flex flex-col gap-2">
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Standard Menu Bar
        </h4>
        <Menubar className="w-fit">
          <MenubarMenu value="g-file">
            <MenubarTrigger>File</MenubarTrigger>
          </MenubarMenu>
          <MenubarMenu value="g-edit">
            <MenubarTrigger>Edit</MenubarTrigger>
          </MenubarMenu>
          <MenubarMenu value="g-view">
            <MenubarTrigger>View</MenubarTrigger>
          </MenubarMenu>
          <MenubarMenu value="g-window">
            <MenubarTrigger>Window</MenubarTrigger>
          </MenubarMenu>
          <MenubarMenu value="g-help">
            <MenubarTrigger>Help</MenubarTrigger>
          </MenubarMenu>
        </Menubar>
      </div>
    </div>
  ),
};
