import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "../components/ui/navigation-menu";
import {
  AlertCircleIcon,
  CheckCircleIcon,
  CircleIcon,
} from "../components/ui/icons";
import type { Story } from "../playground/types";

const COMPONENTS_GRID = [
  {
    title: "Alert Dialog",
    description:
      "A modal dialog that interrupts the user with important content and expects a response.",
  },
  {
    title: "Hover Card",
    description: "For sighted users to preview content available behind a link.",
  },
  {
    title: "Progress",
    description:
      "Displays an indicator showing the completion progress of a task, typically...",
  },
  {
    title: "Scroll-area",
    description: "Visually or semantically separates content.",
  },
  {
    title: "Tabs",
    description:
      "A set of layered sections of content—known as tab panels—that are displayed...",
  },
  {
    title: "Tooltip",
    description:
      "A popup that displays information related to an element when the element receives...",
  },
] as const;

function InteractiveNavMenu() {
  return (
    <div className="flex min-h-[280px] flex-col items-start p-md">
      <NavigationMenu defaultValue="getting-started">
        <NavigationMenuList>
          <NavigationMenuItem value="getting-started">
            <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
            <NavigationMenuContent className="w-[460px]">
              <div className="flex flex-col">
                <NavigationMenuLink
                  href="#introduction"
                  onClick={(e) => e.preventDefault()}
                  title="Introduction"
                  description="Re-usable components built with Tailwind CSS."
                />
                <NavigationMenuLink
                  href="#installation"
                  onClick={(e) => e.preventDefault()}
                  title="Installation"
                  description="How to install dependencies and structure your app."
                />
                <NavigationMenuLink
                  href="#typography"
                  onClick={(e) => e.preventDefault()}
                  title="Typography"
                  description="Styles for headings, paragraphs, lists...etc"
                />
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem value="components">
            <NavigationMenuTrigger>Components</NavigationMenuTrigger>
            <NavigationMenuContent className="w-[610px]">
              <div className="grid grid-cols-2 gap-2xs">
                {COMPONENTS_GRID.map((item) => (
                  <NavigationMenuLink
                    key={item.title}
                    href={`#${item.title.toLowerCase()}`}
                    onClick={(e) => e.preventDefault()}
                    title={item.title}
                    description={item.description}
                  />
                ))}
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem value="with-icon">
            <NavigationMenuTrigger>With Icon</NavigationMenuTrigger>
            <NavigationMenuContent className="w-[200px]">
              <div className="flex flex-col">
                <NavigationMenuLink
                  href="#backlog"
                  onClick={(e) => e.preventDefault()}
                  variant="item"
                  leftIcon={<AlertCircleIcon size={16} />}
                >
                  Backlog
                </NavigationMenuLink>
                <NavigationMenuLink
                  href="#todo"
                  onClick={(e) => e.preventDefault()}
                  variant="item"
                  leftIcon={<CircleIcon size={16} />}
                >
                  To Do
                </NavigationMenuLink>
                <NavigationMenuLink
                  href="#done"
                  onClick={(e) => e.preventDefault()}
                  variant="item"
                  leftIcon={<CheckCircleIcon size={16} />}
                >
                  Done
                </NavigationMenuLink>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem value="docs">
            <NavigationMenuLink href="#docs" onClick={(e) => e.preventDefault()}>
              Docs
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}

export const navigationMenuStory: Story = {
  name: "Navigation Menu",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=2047-14828",
  controls: [],
  code: `import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "pv-ui-kit";

export function NavigationMenuDemo() {
  return (
    <NavigationMenu defaultValue="getting-started">
      <NavigationMenuList>
        <NavigationMenuItem value="getting-started">
          <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
          <NavigationMenuContent className="w-[460px]">
            <div className="flex flex-col">
              <NavigationMenuLink
                href="#introduction"
                title="Introduction"
                description="Re-usable components built with Tailwind CSS."
              />
              <NavigationMenuLink
                href="#installation"
                title="Installation"
                description="How to install dependencies and structure your app."
              />
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="docs">
          <NavigationMenuLink href="#docs">Docs</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}`,
  render: () => <InteractiveNavMenu />,
  gallery: (
    <div className="flex flex-col gap-2xl">
      {/* 1. Navigation Menu bar (2078:525) */}
      <div className="flex flex-col gap-xs">
        <span className="text-xs font-medium text-muted-foreground">Navigation Menu</span>
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Components</NavigationMenuTrigger>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>With Icon</NavigationMenuTrigger>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="#docs" onClick={(e) => e.preventDefault()}>
                Docs
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>

      {/* 2. Navigation Menu Button States (2078:550) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-medium text-muted-foreground">
          Navigation Menu Button (Default / Hover &amp; Active / Focus)
        </span>
        <div className="flex flex-wrap items-center gap-lg">
          <NavigationMenuTrigger showChevron={false} visualState="default">
            Nav Label
          </NavigationMenuTrigger>
          <NavigationMenuTrigger showChevron={false} visualState="active">
            Nav Label
          </NavigationMenuTrigger>
          <NavigationMenuTrigger showChevron={false} visualState="focus">
            Nav Label
          </NavigationMenuTrigger>
        </div>
        <div className="flex flex-wrap items-center gap-lg">
          <NavigationMenuTrigger
            showChevron={false}
            leftIcon={<CircleIcon size={16} />}
            visualState="default"
          >
            Nav Label
          </NavigationMenuTrigger>
          <NavigationMenuTrigger
            showChevron={false}
            leftIcon={<CircleIcon size={16} />}
            visualState="active"
          >
            Nav Label
          </NavigationMenuTrigger>
          <NavigationMenuTrigger
            showChevron={false}
            leftIcon={<CircleIcon size={16} />}
            visualState="focus"
          >
            Nav Label
          </NavigationMenuTrigger>
        </div>
      </div>

      {/* 3. Navigation Menu Item States (2078:589) */}
      <div className="flex flex-col gap-sm">
        <span className="text-xs font-medium text-muted-foreground">
          Navigation Menu Item (Default / Hover &amp; Active / Focus)
        </span>
        <div className="grid max-w-[540px] grid-cols-3 gap-sm">
          <NavigationMenuLink
            variant="item"
            title="Nav dropdown item"
            description="Dropdown item line 2"
            visualState="default"
          />
          <NavigationMenuLink
            variant="item"
            title="Nav dropdown item"
            description="Dropdown item line 2"
            visualState="active"
          />
          <NavigationMenuLink
            variant="item"
            title="Nav dropdown item"
            description="Dropdown item line 2"
            visualState="focus"
          />
        </div>
      </div>

      {/* 4. Figma Examples (2078:610) */}
      <div className="flex flex-col gap-xl">
        {/* Example 1: Getting started */}
        <div className="flex flex-col gap-xs">
          <div className="flex items-center">
            <NavigationMenuTrigger showChevron={false} visualState="active">
              Getting started
            </NavigationMenuTrigger>
            <NavigationMenuTrigger showChevron={false}>Components</NavigationMenuTrigger>
            <NavigationMenuTrigger showChevron={false}>With Icon</NavigationMenuTrigger>
            <NavigationMenuTrigger showChevron={false}>Docs</NavigationMenuTrigger>
          </div>
          <NavigationMenuContent inline className="w-[512px] max-w-full">
            <NavigationMenuLink
              title="Introduction"
              description="Re-usable components built with Tailwind CSS."
            />
            <NavigationMenuLink
              title="Installation"
              description="How to install dependencies and structure your app."
            />
            <NavigationMenuLink
              title="Typography"
              description="Styles for headings, paragraphs, lists...etc"
            />
          </NavigationMenuContent>
        </div>

        {/* Example 2: Components 2-col grid */}
        <div className="flex flex-col gap-xs">
          <div className="flex items-center">
            <NavigationMenuTrigger showChevron={false}>Getting started</NavigationMenuTrigger>
            <NavigationMenuTrigger showChevron={false} visualState="active">
              Components
            </NavigationMenuTrigger>
            <NavigationMenuTrigger showChevron={false}>With Icon</NavigationMenuTrigger>
            <NavigationMenuTrigger showChevron={false}>Docs</NavigationMenuTrigger>
          </div>
          <NavigationMenuContent inline className="w-[610px] max-w-full">
            <div className="grid grid-cols-2 gap-2xs">
              {COMPONENTS_GRID.map((item) => (
                <NavigationMenuLink
                  key={item.title}
                  title={item.title}
                  description={item.description}
                />
              ))}
            </div>
          </NavigationMenuContent>
        </div>

        {/* Example 3: With Icon */}
        <div className="flex flex-col gap-xs">
          <div className="flex items-center">
            <NavigationMenuTrigger showChevron={false}>Getting started</NavigationMenuTrigger>
            <NavigationMenuTrigger showChevron={false}>Components</NavigationMenuTrigger>
            <NavigationMenuTrigger showChevron={false} visualState="active">
              With Icon
            </NavigationMenuTrigger>
            <NavigationMenuTrigger showChevron={false}>Docs</NavigationMenuTrigger>
          </div>
          <NavigationMenuContent inline className="w-[200px]">
            <NavigationMenuLink variant="item" leftIcon={<AlertCircleIcon size={16} />}>
              Backlog
            </NavigationMenuLink>
            <NavigationMenuLink variant="item" leftIcon={<CircleIcon size={16} />}>
              To Do
            </NavigationMenuLink>
            <NavigationMenuLink variant="item" leftIcon={<CheckCircleIcon size={16} />}>
              Done
            </NavigationMenuLink>
          </NavigationMenuContent>
        </div>
      </div>
    </div>
  ),
};
