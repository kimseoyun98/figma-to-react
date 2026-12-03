import * as React from "react";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "../components/ui/context-menu";
import {
  DownloadIcon,
  FileIcon,
  FileTextIcon,
  SettingsIcon,
  TrashIcon,
  UploadIcon,
} from "../components/ui/icons";
import type { Story } from "../playground/types";

function InteractiveContextMenuDemo({
  indicatorPosition,
}: {
  indicatorPosition: "right" | "left";
}) {
  const [showBookmarks, setShowBookmarks] = React.useState(true);
  const [showFullUrls, setShowFullUrls] = React.useState(false);
  const [person, setPerson] = React.useState("pedro");
  const [lastAction, setLastAction] = React.useState<string>("없음");

  return (
    <div className="flex w-full max-w-xl flex-col gap-md p-md">
      <ContextMenu>
        <ContextMenuTrigger className="flex h-44 w-full select-none flex-col items-center justify-center gap-2xs rounded-radius-xl border border-dashed border-border bg-card text-center transition-colors hover:bg-muted/50">
          <span className="text-sm font-medium text-foreground">
            이 영역에서 마우스 오른쪽 버튼을 클릭하세요
          </span>
          <span className="text-xs text-muted-foreground">
            포인터 위치에 P.V UI Kit 컨텍스트 메뉴가 열립니다
          </span>
        </ContextMenuTrigger>

        <ContextMenuContent className="w-60">
          <ContextMenuItem onClick={() => setLastAction("Back")}>
            Back
            <ContextMenuShortcut>⌘[</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem disabled>
            Forward
            <ContextMenuShortcut>⌘]</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem onClick={() => setLastAction("Reload")}>
            Reload
            <ContextMenuShortcut>⌘R</ContextMenuShortcut>
          </ContextMenuItem>

          <ContextMenuSub>
            <ContextMenuSubTrigger>More tools</ContextMenuSubTrigger>
            <ContextMenuSubContent className="w-48">
              <ContextMenuItem
                icon={<DownloadIcon size={14} />}
                onClick={() => setLastAction("Save Page...")}
              >
                Save Page...
                <ContextMenuShortcut>⇧⌘S</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem onClick={() => setLastAction("Create Shortcut...")}>
                Create Shortcut...
              </ContextMenuItem>
              <ContextMenuItem onClick={() => setLastAction("Name Window...")}>
                Name Window...
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem onClick={() => setLastAction("Developer Tools")}>
                Developer Tools
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem
                destructive
                onClick={() => setLastAction("Delete")}
              >
                Delete
              </ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>

          <ContextMenuSeparator />

          <ContextMenuCheckboxItem
            indicatorPosition={indicatorPosition}
            checked={showBookmarks}
            onCheckedChange={(checked) => {
              setShowBookmarks(checked);
              setLastAction(`Show Bookmarks Bar: ${checked ? "ON" : "OFF"}`);
            }}
          >
            Show Bookmarks Bar
          </ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem
            indicatorPosition={indicatorPosition}
            checked={showFullUrls}
            onCheckedChange={(checked) => {
              setShowFullUrls(checked);
              setLastAction(`Show Full URLs: ${checked ? "ON" : "OFF"}`);
            }}
          >
            Show Full URLs
          </ContextMenuCheckboxItem>

          <ContextMenuSeparator />

          <ContextMenuLabel>People</ContextMenuLabel>
          <ContextMenuRadioGroup
            value={person}
            onValueChange={(val) => {
              setPerson(val);
              setLastAction(`People: ${val}`);
            }}
          >
            <ContextMenuRadioItem
              indicatorPosition={indicatorPosition}
              value="pedro"
            >
              Pedro Duarte
            </ContextMenuRadioItem>
            <ContextMenuRadioItem
              indicatorPosition={indicatorPosition}
              value="colm"
            >
              Colm Tuite
            </ContextMenuRadioItem>
          </ContextMenuRadioGroup>

          <ContextMenuSeparator />

          <ContextMenuItem
            destructive
            icon={<TrashIcon size={14} />}
            onClick={() => setLastAction("Delete")}
          >
            Delete
            <ContextMenuShortcut>⌫</ContextMenuShortcut>
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>

      <div className="flex flex-wrap gap-md rounded-radius-md border border-border bg-muted/50 px-sm py-xs text-xs text-muted-foreground">
        <span>
          최근 액션: <strong className="font-medium text-foreground">{lastAction}</strong>
        </span>
        <span>
          Bookmarks: <strong className="font-medium text-foreground">{showBookmarks ? "ON" : "OFF"}</strong>
        </span>
        <span>
          People: <strong className="font-medium text-foreground">{person}</strong>
        </span>
      </div>
    </div>
  );
}

function ContextMenuGallery() {
  const [bookmarks, setBookmarks] = React.useState(true);
  const [fullUrls, setFullUrls] = React.useState(false);
  const [devTools, setDevTools] = React.useState(false);
  const [person, setPerson] = React.useState("pedro");
  const [theme, setTheme] = React.useState("light");

  return (
    <div className="flex w-full max-w-5xl flex-col gap-xl p-sm">
      {/* Row 1: General, Basic, Submenu */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          1. Figma Examples — General / Basic / Submenu (1953:9012)
        </h4>
        <div className="flex flex-wrap items-start gap-xl">
          {/* General */}
          <div className="flex flex-col gap-xs">
            <span className="text-xs font-medium text-muted-foreground">
              General
            </span>
            <ContextMenuContent inline className="w-56">
              <ContextMenuItem>
                Back
                <ContextMenuShortcut>⌘[</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem disabled>
                Forward
                <ContextMenuShortcut>⌘]</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem>
                Reload
                <ContextMenuShortcut>⌘R</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuSub>
                <ContextMenuSubTrigger>More tools</ContextMenuSubTrigger>
                <ContextMenuSubContent className="w-44">
                  <ContextMenuItem>Save Page...</ContextMenuItem>
                  <ContextMenuItem>Create Shortcut...</ContextMenuItem>
                </ContextMenuSubContent>
              </ContextMenuSub>
              <ContextMenuSeparator />
              <ContextMenuCheckboxItem
                checked={bookmarks}
                onCheckedChange={setBookmarks}
              >
                Show Bookmarks Bar
              </ContextMenuCheckboxItem>
              <ContextMenuCheckboxItem
                checked={fullUrls}
                onCheckedChange={setFullUrls}
              >
                Show Full URLs
              </ContextMenuCheckboxItem>
              <ContextMenuSeparator />
              <ContextMenuLabel>People</ContextMenuLabel>
              <ContextMenuCheckboxItem checked={true}>
                Pedro Duarte
              </ContextMenuCheckboxItem>
              <ContextMenuCheckboxItem checked={false}>
                Colm Tuite
              </ContextMenuCheckboxItem>
            </ContextMenuContent>
          </div>

          {/* Basic */}
          <div className="flex flex-col gap-xs">
            <span className="text-xs font-medium text-muted-foreground">
              Basic
            </span>
            <ContextMenuContent inline className="w-48">
              <ContextMenuItem>Back</ContextMenuItem>
              <ContextMenuItem disabled>Forward</ContextMenuItem>
              <ContextMenuItem>Reload</ContextMenuItem>
            </ContextMenuContent>
          </div>

          {/* Submenu (expanded preview) */}
          <div className="flex min-h-[220px] min-w-[360px] flex-col gap-xs">
            <span className="text-xs font-medium text-muted-foreground">
              Submenu
            </span>
            <ContextMenuContent inline className="w-44">
              <ContextMenuItem>
                Copy
                <ContextMenuShortcut>⌘C</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem>
                Cut
                <ContextMenuShortcut>⌘X</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuSub defaultOpen>
                <ContextMenuSubTrigger>More tools</ContextMenuSubTrigger>
                <ContextMenuSubContent className="w-44">
                  <ContextMenuItem>Save Page...</ContextMenuItem>
                  <ContextMenuItem>Create Shortcut...</ContextMenuItem>
                  <ContextMenuItem>Name Window...</ContextMenuItem>
                  <ContextMenuSeparator />
                  <ContextMenuItem>Developer Tools</ContextMenuItem>
                  <ContextMenuSeparator />
                  <ContextMenuItem destructive>Delete</ContextMenuItem>
                </ContextMenuSubContent>
              </ContextMenuSub>
            </ContextMenuContent>
          </div>
        </div>
      </section>

      {/* Row 2: Shortcuts, Groups, Icons */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          2. Shortcuts / Groups / Icons
        </h4>
        <div className="flex flex-wrap items-start gap-xl">
          {/* Shortcuts */}
          <div className="flex flex-col gap-xs">
            <span className="text-xs font-medium text-muted-foreground">
              Shortcuts
            </span>
            <ContextMenuContent inline className="w-52">
              <ContextMenuItem>
                Back
                <ContextMenuShortcut>⌘[</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem disabled>
                Forward
                <ContextMenuShortcut>⌘]</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem>
                Reload
                <ContextMenuShortcut>⌘R</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem>
                Save
                <ContextMenuShortcut>⌘S</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem>
                Save as
                <ContextMenuShortcut>⇧⌘S</ContextMenuShortcut>
              </ContextMenuItem>
            </ContextMenuContent>
          </div>

          {/* Groups */}
          <div className="flex flex-col gap-xs">
            <span className="text-xs font-medium text-muted-foreground">
              Groups
            </span>
            <ContextMenuContent inline className="w-52">
              <ContextMenuLabel>File</ContextMenuLabel>
              <ContextMenuItem>
                New File
                <ContextMenuShortcut>⌘N</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem>
                Open File
                <ContextMenuShortcut>⌘O</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem>
                Save
                <ContextMenuShortcut>⌘S</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuLabel>Edit</ContextMenuLabel>
              <ContextMenuItem>
                Undo
                <ContextMenuShortcut>⌘Z</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem>
                Redo
                <ContextMenuShortcut>⇧⌘Z</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem>
                Cut
                <ContextMenuShortcut>⌘X</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem>
                Copy
                <ContextMenuShortcut>⌘C</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem>
                Paste
                <ContextMenuShortcut>⌘V</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem destructive>
                Delete
                <ContextMenuShortcut>⌫</ContextMenuShortcut>
              </ContextMenuItem>
            </ContextMenuContent>
          </div>

          {/* Icons & Destructive */}
          <div className="flex flex-col gap-md">
            <div className="flex flex-col gap-xs">
              <span className="text-xs font-medium text-muted-foreground">
                Icons
              </span>
              <ContextMenuContent inline className="w-48">
                <ContextMenuItem icon={<FileIcon size={14} />}>
                  Copy
                </ContextMenuItem>
                <ContextMenuItem icon={<FileTextIcon size={14} />}>
                  Cut
                </ContextMenuItem>
                <ContextMenuItem icon={<DownloadIcon size={14} />}>
                  Paste
                </ContextMenuItem>
                <ContextMenuSeparator />
                <ContextMenuItem destructive icon={<TrashIcon size={14} />}>
                  Delete
                </ContextMenuItem>
              </ContextMenuContent>
            </div>

            <div className="flex flex-col gap-xs">
              <span className="text-xs font-medium text-muted-foreground">
                Destructive
              </span>
              <ContextMenuContent inline className="w-48">
                <ContextMenuItem icon={<SettingsIcon size={14} />}>
                  Edit
                </ContextMenuItem>
                <ContextMenuItem icon={<UploadIcon size={14} />}>
                  Share
                </ContextMenuItem>
                <ContextMenuSeparator />
                <ContextMenuItem destructive icon={<TrashIcon size={14} />}>
                  Delete
                </ContextMenuItem>
              </ContextMenuContent>
            </div>
          </div>
        </div>
      </section>

      {/* Row 3: Checkboxes & Radio */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          3. Checkboxes / Radio (P.V UI Kit 우측 인디케이터)
        </h4>
        <div className="flex flex-wrap items-start gap-xl">
          {/* Checkboxes */}
          <div className="flex flex-col gap-xs">
            <span className="text-xs font-medium text-muted-foreground">
              Checkboxes
            </span>
            <ContextMenuContent inline className="w-56">
              <ContextMenuCheckboxItem
                checked={bookmarks}
                onCheckedChange={setBookmarks}
              >
                Show Bookmarks Bar
              </ContextMenuCheckboxItem>
              <ContextMenuCheckboxItem
                checked={fullUrls}
                onCheckedChange={setFullUrls}
              >
                Show Full URLs
              </ContextMenuCheckboxItem>
              <ContextMenuCheckboxItem
                checked={devTools}
                onCheckedChange={setDevTools}
              >
                Show Developer Tools
              </ContextMenuCheckboxItem>
            </ContextMenuContent>
          </div>

          {/* Radio */}
          <div className="flex flex-col gap-xs">
            <span className="text-xs font-medium text-muted-foreground">
              Radio
            </span>
            <ContextMenuContent inline className="w-56">
              <ContextMenuLabel>People</ContextMenuLabel>
              <ContextMenuRadioGroup value={person} onValueChange={setPerson}>
                <ContextMenuRadioItem value="pedro">
                  Pedro Duarte
                </ContextMenuRadioItem>
                <ContextMenuRadioItem value="colm">
                  Colm Tuite
                </ContextMenuRadioItem>
              </ContextMenuRadioGroup>
              <ContextMenuSeparator />
              <ContextMenuLabel>Theme</ContextMenuLabel>
              <ContextMenuRadioGroup value={theme} onValueChange={setTheme}>
                <ContextMenuRadioItem value="light">Light</ContextMenuRadioItem>
                <ContextMenuRadioItem value="dark">Dark</ContextMenuRadioItem>
                <ContextMenuRadioItem value="system">System</ContextMenuRadioItem>
              </ContextMenuRadioGroup>
            </ContextMenuContent>
          </div>
        </div>
      </section>
    </div>
  );
}

export const contextMenuStory: Story = {
  name: "Context Menu",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-9012",
  controls: [
    {
      type: "select",
      name: "indicatorPosition",
      label: "Checkbox / Radio Indicator",
      options: ["right", "left"],
      default: "right",
    },
  ],
  code: (args) => {
    const pos =
      args.indicatorPosition === "left" ? ' indicatorPosition="left"' : "";
    return `import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
} from "pv-ui-kit";

<ContextMenu>
  <ContextMenuTrigger className="rounded-radius-xl border border-dashed p-xl">
    우클릭 영역
  </ContextMenuTrigger>
  <ContextMenuContent className="w-56">
    <ContextMenuItem>
      Back <ContextMenuShortcut>⌘[</ContextMenuShortcut>
    </ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuCheckboxItem checked${pos}>
      Show Bookmarks Bar
    </ContextMenuCheckboxItem>
    <ContextMenuSeparator />
    <ContextMenuLabel>People</ContextMenuLabel>
    <ContextMenuRadioGroup value="pedro">
      <ContextMenuRadioItem value="pedro"${pos}>
        Pedro Duarte
      </ContextMenuRadioItem>
    </ContextMenuRadioGroup>
  </ContextMenuContent>
</ContextMenu>`;
  },
  render: (args) => (
    <InteractiveContextMenuDemo
      indicatorPosition={args.indicatorPosition === "left" ? "left" : "right"}
    />
  ),
  gallery: <ContextMenuGallery />,
};
