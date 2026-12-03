import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardSection,
  type CardSpacing,
} from "../components/ui/card";
import { AspectRatio } from "../components/ui/aspect-ratio";
import { Avatar } from "../components/ui/avatar";
import { AvatarGroup } from "../components/ui/avatar-group";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import type { Story } from "../playground/types";

const SPACINGS: CardSpacing[] = ["default", "sm", "none"];

export const cardStory: Story = {
  name: "Card",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-9007",
  controls: [
    {
      type: "select",
      name: "spacing",
      label: "Spacing",
      options: SPACINGS,
      default: "default",
    },
    {
      type: "select",
      name: "slotCount",
      label: "Slot count",
      options: ["1", "2", "3"],
      default: "3",
    },
    { type: "boolean", name: "footerBackground", label: "Footer Background", default: true },
    { type: "boolean", name: "divider", label: "Divider", default: true },
    { type: "text", name: "title", label: "Title", default: "Contact us" },
    {
      type: "text",
      name: "description",
      label: "Description",
      default: "Contact us and we'll get back to you as soon as possible.",
    },
  ],
  render: (args) => {
    const spacing = args.spacing as CardSpacing;
    const slotCount = Number(args.slotCount);
    const footerBackground = Boolean(args.footerBackground);
    const divider = Boolean(args.divider);

    return (
      <div className="w-[400px]">
        <Card spacing={spacing}>
          <CardHeader>
            <CardTitle>{String(args.title)}</CardTitle>
            <CardDescription>{String(args.description)}</CardDescription>
          </CardHeader>
          {slotCount >= 2 && (
            <CardContent divider={divider}>
              <div className="flex flex-col gap-xs">
                <Label htmlFor="card-demo-name">Name</Label>
                <Input id="card-demo-name" placeholder="Enter your name..." />
              </div>
              <div className="flex flex-col gap-xs">
                <Label htmlFor="card-demo-email">Email</Label>
                <Input id="card-demo-email" placeholder="Enter your e-mail address..." />
              </div>
            </CardContent>
          )}
          {slotCount >= 3 && (
            <CardFooter background={footerBackground} divider={divider}>
              <Button variant="primary" className="w-full">
                Submit
              </Button>
            </CardFooter>
          )}
        </Card>
      </div>
    );
  },
  code: (args) => {
    const spacingProp = args.spacing !== "default" ? ` spacing="${String(args.spacing)}"` : "";
    const slotCount = Number(args.slotCount);
    const footerProps = [
      args.footerBackground ? "background" : "",
      args.divider ? "divider" : "",
    ]
      .filter(Boolean)
      .join(" ");

    const lines = [
      `import {`,
      `  Card,`,
      `  CardHeader,`,
      `  CardTitle,`,
      `  CardDescription,`,
      slotCount >= 2 ? `  CardContent,` : "",
      slotCount >= 3 ? `  CardFooter,` : "",
      `} from "pv-ui-kit";`,
      ``,
      `<Card${spacingProp}>`,
      `  <CardHeader>`,
      `    <CardTitle>${String(args.title)}</CardTitle>`,
      `    <CardDescription>${String(args.description)}</CardDescription>`,
      `  </CardHeader>`,
      slotCount >= 2
        ? `  <CardContent${args.divider ? " divider" : ""}>\n    {/* Body content */}\n  </CardContent>`
        : "",
      slotCount >= 3
        ? `  <CardFooter${footerProps ? " " + footerProps : ""}>\n    <Button variant="primary" className="w-full">Submit</Button>\n  </CardFooter>`
        : "",
      `</Card>`,
    ].filter(Boolean);

    return lines.join("\n");
  },
  gallery: (
    <div className="flex flex-col gap-2xl">
      {/* 1. Card Slot Count (Node 1953:27107) */}
      <div className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Card — Slot count 1 · 2 · 3 (Node 1953:27107)
        </h4>
        <div className="grid grid-cols-1 gap-md lg:grid-cols-3">
          <Card>
            <CardContent>
              <span className="text-xs text-muted-foreground">Slot count = 1 (Body)</span>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Slot count = 2</CardTitle>
              <CardDescription>Header + Body</CardDescription>
            </CardHeader>
            <CardContent divider>
              <span className="text-xs text-muted-foreground">Body section (p-md)</span>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Slot count = 3</CardTitle>
              <CardDescription>Header + Body + Muted Footer</CardDescription>
            </CardHeader>
            <CardContent divider>
              <span className="text-xs text-muted-foreground">Body section (p-md)</span>
            </CardContent>
            <CardSection background>
              <span className="text-xs text-muted-foreground">Footer section (bg-secondary)</span>
            </CardSection>
          </Card>
        </div>
      </div>

      {/* 2. .Card Section 3×2 Matrix (Node 1953:27135) */}
      <div className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          .Card Section — Spacing × Background (Node 1953:27135)
        </h4>
        <div className="grid grid-cols-1 gap-md md:grid-cols-2">
          {SPACINGS.map((sp) => (
            <div key={sp} className="contents">
              <Card>
                <CardSection spacing={sp} background={false} divider={false}>
                  <div className="rounded-radius-sm border border-dashed border-border px-xs py-2xs text-xs text-muted-foreground">
                    Spacing={sp} · Background=false
                  </div>
                </CardSection>
              </Card>
              <Card>
                <CardSection spacing={sp} background divider={false}>
                  <div className="rounded-radius-sm border border-dashed border-border px-xs py-2xs text-xs text-muted-foreground">
                    Spacing={sp} · Background=true
                  </div>
                </CardSection>
              </Card>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Figma Examples (Node 1953:27160) */}
      <div className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Examples (Node 1953:27160)
        </h4>
        <div className="grid grid-cols-1 items-start gap-md lg:grid-cols-3">
          {/* Example 1: Login to your account (1953:27194) */}
          <Card>
            <CardHeader>
              <CardTitle>Login to your account</CardTitle>
              <CardDescription>Enter your email below to login to your account</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-xs">
                <Label htmlFor="ex-email">Email</Label>
                <Input id="ex-email" type="email" placeholder="m@example.com" />
              </div>
              <div className="flex flex-col gap-xs">
                <div className="flex items-center justify-between">
                  <Label htmlFor="ex-password">Password</Label>
                  <a href="#forgot" className="text-xs text-foreground underline">
                    Forgot your password?
                  </a>
                </div>
                <Input id="ex-password" type="password" />
              </div>
            </CardContent>
            <CardFooter background divider className="flex-col gap-xs">
              <Button variant="primary" className="w-full">
                Login
              </Button>
              <Button variant="outline" className="w-full">
                Login with Google
              </Button>
              <p className="pt-2xs text-xs text-muted-foreground">
                Don&apos;t have an account?{" "}
                <a href="#signup" className="text-foreground underline">
                  Sign up
                </a>
              </p>
            </CardFooter>
          </Card>

          {/* Example 2: Media Card with Spacing=None Body (1953:27208) */}
          <Card>
            <CardHeader>
              <CardTitle>Is this an image?</CardTitle>
              <CardDescription>This is a card with an image.</CardDescription>
            </CardHeader>
            <CardContent spacing="none">
              <AspectRatio ratio={16 / 9} className="rounded-radius-none bg-foreground/20" />
            </CardContent>
            <CardFooter className="justify-between">
              <div className="flex items-center gap-xs">
                <Badge variant="secondary">Label</Badge>
                <Badge variant="secondary">Label</Badge>
                <Badge variant="secondary">Label</Badge>
              </div>
              <span className="text-base font-semibold text-card-foreground">$135,000</span>
            </CardFooter>
          </Card>

          {/* Example 3: Meeting notes (Spacing=Small, 1953:27217) */}
          <Card spacing="sm">
            <CardHeader>
              <CardTitle>Meeting notes</CardTitle>
              <CardDescription>January 9, 2024</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-sm text-card-foreground">
                Client requested dashboard redesign with focus on mobile responsiveness.
              </p>
              <ol className="list-decimal pl-md text-sm text-card-foreground">
                <li>New analytics widgets for daily/weekly metrics</li>
                <li>Simplified navigation menu</li>
                <li>Dark mode support</li>
                <li>Timeline: 6 weeks</li>
                <li>Follow-up meeting scheduled for next Tuesday</li>
              </ol>
            </CardContent>
            <CardSection background>
              <AvatarGroup size="xs">
                <Avatar size="xs" fallback="A" />
                <Avatar size="xs" fallback="B" />
                <Avatar size="xs" fallback="C" />
              </AvatarGroup>
            </CardSection>
          </Card>
        </div>
      </div>
    </div>
  ),
};
