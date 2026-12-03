import * as React from "react";
import { cn } from "../../lib/utils";
import { toggleVariants, type ToggleProps } from "./toggle";

/**
 * ToggleGroup / ToggleGroupItem — P.V UI Kit Toggle Group (Node 1999:10837 & 1999:11751, Page 1999:10681).
 *
 * P.V UI Kit 1:1 스펙:
 * - 연결형 토글 그룹 (세그먼트 / 툴바 버튼 그룹)
 * - Outline / Ghost 변형, 4종 규격(xs 22px / sm 28px / default 32px / lg 36px), Horizontal / Vertical 방향
 * - 외곽 라운드: xs/sm → rounded-radius-md(8px), default/md/lg → rounded-radius(10px)
 * - 인접 테두리 병합 (-ml-px / -mt-px), 포커스 링 클리핑 방지를 위해 개별 아이템 양끝 라운딩 적용
 */
type Orientation = "horizontal" | "vertical";

interface ToggleGroupContextValue {
  value: string[];
  toggle: (itemValue: string) => void;
  variant: ToggleProps["variant"];
  size: ToggleProps["size"];
  orientation: Orientation;
}

const ToggleGroupContext = React.createContext<ToggleGroupContextValue | null>(null);

type ToggleGroupBaseProps = {
  variant?: ToggleProps["variant"];
  size?: ToggleProps["size"];
  orientation?: Orientation;
  className?: string;
  children?: React.ReactNode;
};

export type ToggleGroupProps = ToggleGroupBaseProps &
  (
    | {
        type: "single";
        value?: string;
        defaultValue?: string;
        onValueChange?: (value: string) => void;
      }
    | {
        type: "multiple";
        value?: string[];
        defaultValue?: string[];
        onValueChange?: (value: string[]) => void;
      }
  );

const ToggleGroup = React.forwardRef<HTMLDivElement, ToggleGroupProps>(
  (props, ref) => {
    const {
      type = "single",
      variant = "outline",
      size = "default",
      orientation = "horizontal",
      className,
      children,
    } = props;

    const isControlled = props.value !== undefined;
    const [internal, setInternal] = React.useState<string[]>(() => {
      if (props.defaultValue == null) return [];
      return Array.isArray(props.defaultValue)
        ? props.defaultValue
        : [props.defaultValue];
    });

    const value = isControlled
      ? Array.isArray(props.value)
        ? props.value
        : props.value
          ? [props.value]
          : []
      : internal;

    const toggle = (itemValue: string) => {
      let next: string[];
      if (type === "single") {
        next = value[0] === itemValue ? [] : [itemValue];
        if (!isControlled) setInternal(next);
        (props.onValueChange as ((v: string) => void) | undefined)?.(
          next[0] ?? ""
        );
      } else {
        next = value.includes(itemValue)
          ? value.filter((v) => v !== itemValue)
          : [...value, itemValue];
        if (!isControlled) setInternal(next);
        (props.onValueChange as ((v: string[]) => void) | undefined)?.(next);
      }
    };

    const isCompactRadius = size === "xs" || size === "sm";

    return (
      <ToggleGroupContext.Provider
        value={{ value, toggle, variant, size, orientation }}
      >
        <div
          ref={ref}
          role="group"
          data-slot="toggle-group"
          data-orientation={orientation}
          data-node-id="1999:10837"
          className={cn(
            "inline-flex w-fit items-center",
            orientation === "vertical"
              ? cn(
                  "flex-col [&>*:not(:first-child)]:-mt-px [&>*]:w-full [&>*]:rounded-none",
                  isCompactRadius
                    ? "[&>*:first-child]:rounded-t-radius-md [&>*:last-child]:rounded-b-radius-md"
                    : "[&>*:first-child]:rounded-t-radius [&>*:last-child]:rounded-b-radius"
                )
              : cn(
                  "flex-row [&>*:not(:first-child)]:-ml-px [&>*]:rounded-none",
                  isCompactRadius
                    ? "[&>*:first-child]:rounded-l-radius-md [&>*:last-child]:rounded-r-radius-md"
                    : "[&>*:first-child]:rounded-l-radius [&>*:last-child]:rounded-r-radius"
                ),
            className
          )}
        >
          {children}
        </div>
      </ToggleGroupContext.Provider>
    );
  }
);
ToggleGroup.displayName = "ToggleGroup";

export interface ToggleGroupItemProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type" | "value"> {
  value: string;
  iconOnly?: ToggleProps["iconOnly"];
}

const ToggleGroupItem = React.forwardRef<HTMLButtonElement, ToggleGroupItemProps>(
  ({ value, iconOnly, className, onClick, ...props }, ref) => {
    const ctx = React.useContext(ToggleGroupContext);
    if (!ctx) throw new Error("ToggleGroupItem must be used within ToggleGroup");
    const isOn = ctx.value.includes(value);

    return (
      <button
        ref={ref}
        type="button"
        aria-pressed={isOn}
        data-slot="toggle-group-item"
        data-state={isOn ? "on" : "off"}
        className={cn(
          toggleVariants({ variant: ctx.variant, size: ctx.size, iconOnly }),
          "focus-visible:z-10",
          className
        )}
        onClick={(e) => {
          ctx.toggle(value);
          onClick?.(e);
        }}
        {...props}
      />
    );
  }
);
ToggleGroupItem.displayName = "ToggleGroupItem";

export { ToggleGroup, ToggleGroupItem };
