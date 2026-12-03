import { Accordion, AccordionItem } from "../components/ui/accordion";
import type { Story } from "../playground/types";

const LINE_ITEMS = [
  {
    value: "shipping",
    title: "What are your shipping options?",
    body: "We offer standard (5-7 days), express (2-3 days), and overnight shipping. Free shipping on international orders.",
  },
  {
    value: "return",
    title: "What is your return policy?",
    body: "Items can be returned within 14 days of delivery in their original condition.",
  },
  {
    value: "support",
    title: "How can I contact customer support?",
    body: "Reach us via email or live chat Monday through Friday, 9am to 6pm.",
  },
];

const BORDERED_ITEMS = [
  {
    value: "product",
    title: "Product Information",
    body: "Our flagship product combines cutting-edge technology with sleek design. Built with premium materials, it offers unparalleled performance and reliability.",
  },
  {
    value: "privacy",
    title: "Privacy & Security",
    body: "All data is encrypted in transit and at rest with industry-standard security controls.",
  },
  {
    value: "return",
    title: "Return Policy",
    body: "Hassle-free returns within 30 days of purchase with full refund guarantee.",
  },
];

export const accordionStory: Story = {
  name: "Accordion",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-8999",
  controls: [
    { type: "select", name: "variant", label: "variant", options: ["line", "bordered"], default: "line" },
    { type: "select", name: "type", label: "type", options: ["single", "multiple"], default: "single" },
    { type: "boolean", name: "showBorder", label: "showBorder (bordered)", default: false },
    { type: "boolean", name: "separated", label: "separated (bordered)", default: false },
    { type: "boolean", name: "disabled", label: "disabled (2nd item)", default: false },
  ],
  render: (args) => {
    const variant = args.variant as "line" | "bordered";
    const type = args.type as "single" | "multiple";
    const items = variant === "bordered" ? BORDERED_ITEMS : LINE_ITEMS;
    const defaultVal = items[0].value;
    return (
      <div className="w-[360px]">
        <Accordion
          key={`${variant}-${type}`}
          variant={variant}
          showBorder={Boolean(args.showBorder)}
          separated={Boolean(args.separated)}
          type={type as "single"}
          defaultValue={type === "multiple" ? ([defaultVal] as never) : (defaultVal as never)}
        >
          {items.map((it, idx) => (
            <AccordionItem
              key={it.value}
              value={it.value}
              title={it.title}
              disabled={Boolean(args.disabled) && idx === 1}
            >
              {it.body}
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    );
  },
  code: (args) => {
    const variant = String(args.variant);
    const type = String(args.type);
    const extraProps = [
      `variant="${variant}"`,
      `type="${type}"`,
      variant === "bordered" && args.showBorder ? "showBorder" : "",
      variant === "bordered" && args.separated ? "separated" : "",
      type === "multiple" ? `defaultValue={["item-1"]}` : `defaultValue="item-1"`,
    ].filter(Boolean);
    return `import { Accordion, AccordionItem } from "pv-ui-kit";

export function AccordionDemo() {
  return (
    <Accordion
      ${extraProps.join("\n      ")}
    >
      <AccordionItem value="item-1" title="Product Information">
        Our flagship product combines cutting-edge technology with sleek design.
      </AccordionItem>
      <AccordionItem value="item-2" title="Privacy & Security"${args.disabled ? " disabled" : ""}>
        All data is encrypted in transit and at rest.
      </AccordionItem>
    </Accordion>
  );
}`;
  },
  gallery: (
    <div className="flex flex-col gap-2xl">
      <div>
        <p className="mb-sm text-xs font-medium text-muted-foreground">Line Accordion (Closed / Open / Disabled)</p>
        <div className="grid grid-cols-1 gap-xl md:grid-cols-2">
          <div className="w-[360px]">
            <Accordion variant="line" type="single">
              {LINE_ITEMS.map((it, idx) => (
                <AccordionItem key={it.value} value={it.value} title={it.title} disabled={idx === 2}>
                  {it.body}
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          <div className="w-[360px]">
            <Accordion variant="line" type="single" defaultValue="shipping">
              {LINE_ITEMS.map((it) => (
                <AccordionItem key={it.value} value={it.value} title={it.title}>
                  {it.body}
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>

      <div>
        <p className="mb-sm text-xs font-medium text-muted-foreground">Bordered — Connected (Show border: Off)</p>
        <div className="grid grid-cols-1 gap-xl md:grid-cols-2">
          <div className="w-[360px]">
            <Accordion variant="bordered" type="single">
              {BORDERED_ITEMS.map((it) => (
                <AccordionItem key={it.value} value={it.value} title={it.title}>
                  {it.body}
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          <div className="w-[360px]">
            <Accordion variant="bordered" type="single" defaultValue="product">
              {BORDERED_ITEMS.map((it) => (
                <AccordionItem key={it.value} value={it.value} title={it.title}>
                  {it.body}
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>

      <div>
        <p className="mb-sm text-xs font-medium text-muted-foreground">Bordered — Connected (Show border: On)</p>
        <div className="grid grid-cols-1 gap-xl md:grid-cols-2">
          <div className="w-[360px]">
            <Accordion variant="bordered" showBorder type="single">
              {BORDERED_ITEMS.map((it) => (
                <AccordionItem key={it.value} value={it.value} title={it.title}>
                  {it.body}
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          <div className="w-[360px]">
            <Accordion variant="bordered" showBorder type="single" defaultValue="product">
              {BORDERED_ITEMS.map((it) => (
                <AccordionItem key={it.value} value={it.value} title={it.title}>
                  {it.body}
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>

      <div>
        <p className="mb-sm text-xs font-medium text-muted-foreground">Bordered — Separated Cards (Position: Single, gap 16px)</p>
        <div className="grid grid-cols-1 gap-xl md:grid-cols-2">
          <div className="w-[360px]">
            <Accordion variant="bordered" separated type="single">
              {BORDERED_ITEMS.map((it, idx) => (
                <AccordionItem key={it.value} value={it.value} title={it.title} disabled={idx === 2}>
                  {it.body}
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          <div className="w-[360px]">
            <Accordion variant="bordered" separated type="single" defaultValue="product">
              {BORDERED_ITEMS.map((it) => (
                <AccordionItem key={it.value} value={it.value} title={it.title}>
                  {it.body}
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </div>
  ),
};
