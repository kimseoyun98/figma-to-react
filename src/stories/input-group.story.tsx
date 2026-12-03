import { InputGroup, InputGroupKbd } from "../components/ui/input-group";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import type { Story } from "../playground/types";
import { SearchIcon, InfoIcon, CloseIcon } from "../components/ui/icons";

const ADDITIONALS = [
  "Default",
  "EndIcon",
  "StartAndEndText",
  "Button",
  "Badge",
  "KeyboardShortcut",
  "LoadingSpinner",
  "InnerLabel",
] as const;
type Additional = (typeof ADDITIONALS)[number];

function renderVariant(
  additional: Additional,
  opts?: { invalid?: boolean; disabled?: boolean }
) {
  const common = { invalid: opts?.invalid, disabled: opts?.disabled };
  switch (additional) {
    case "Default":
      return (
        <InputGroup
          placeholder="검색어 입력"
          leftIcon={<SearchIcon />}
          {...common}
        />
      );
    case "EndIcon":
      return (
        <InputGroup
          placeholder="클리어 가능"
          rightIcon={<CloseIcon />}
          {...common}
        />
      );
    case "StartAndEndText":
      return (
        <InputGroup
          placeholder="pv-ui-kit"
          prefix="https://"
          suffix=".com"
          {...common}
        />
      );
    case "Button":
      return (
        <InputGroup
          placeholder="검색어 입력"
          button={
            <Button variant="primary" size="xs">
              검색
            </Button>
          }
          {...common}
        />
      );
    case "Badge":
      return (
        <InputGroup
          placeholder="태그 입력"
          badge={
            <Badge variant="secondary" size="sm">
              신규
            </Badge>
          }
          {...common}
        />
      );
    case "KeyboardShortcut":
      return (
        <InputGroup
          placeholder="단축키 검색"
          kbd={<InputGroupKbd>⌘K</InputGroupKbd>}
          {...common}
        />
      );
    case "LoadingSpinner":
      return <InputGroup placeholder="조회 중..." loading {...common} />;
    case "InnerLabel":
      return (
        <InputGroup
          innerLabel="이메일 주소"
          rightIcon={<InfoIcon />}
          placeholder="user@example.com"
          {...common}
        />
      );
  }
}

export const inputGroupStory: Story = {
  name: "Input Group",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-19926",
  controls: [
    {
      type: "select",
      name: "additional",
      label: "Additional (P.V UI Kit)",
      options: [...ADDITIONALS],
      default: "Default",
    },
    { type: "boolean", name: "invalid", label: "invalid (error)", default: false },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
  ],
  render: (args) => (
    <div className="w-[320px]">
      {renderVariant(args.additional as Additional, {
        invalid: Boolean(args.invalid),
        disabled: Boolean(args.disabled),
      })}
    </div>
  ),
  gallery: <InputGroupGallery />,
};

function InputGroupGallery() {
  return (
    <div className="flex w-[320px] flex-col gap-md">
      {ADDITIONALS.map((a) => (
        <label key={a} className="flex flex-col gap-2xs">
          <span className="text-xs text-muted-foreground">{a}</span>
          {renderVariant(a)}
        </label>
      ))}
    </div>
  );
}
