import * as React from "react";
import { cn } from "../../lib/utils";
import { Input, InputDecoration, inputVariants, type InputProps } from "./input";
import { SpinnerIcon } from "./icons";
import { Kbd } from "./kbd";

/**
 * InputGroup — P.V UI Kit Input Group 컴포넌트 (Page `1953:9018`, Nodes `1953:19926`, `2212:14212`).
 *
 * - `InputGroup`: 단일 `Input`에 버튼, 뱃지, 단축키 칩, 로딩 스피너, 이너 라벨을 결합
 * - `InputGroupAttached`: 좌우 버튼/인풋을 `position="left" | "middle" | "right"`로 끊김 없이 이어 붙이는 가로 그룹 래퍼 (Figma `2212:14212`)
 * - `InputGroupKbd`: 인풋 우측 단축키 칩
 */
export interface InputGroupProps extends InputProps {
  button?: React.ReactNode;
  badge?: React.ReactNode;
  kbd?: React.ReactNode;
  loading?: boolean;
  innerLabel?: React.ReactNode;
}

const InputGroup = React.forwardRef<HTMLInputElement, InputGroupProps>(
  (
    {
      button,
      badge,
      kbd,
      loading = false,
      innerLabel,
      rightIcon,
      suffix,
      invalid = false,
      disabled,
      inputSize = "regular",
      containerClassName,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;
    const effectiveRightIcon = loading ? (
      <SpinnerIcon
        className="size-md animate-spin text-muted-foreground"
        aria-label="loading"
      />
    ) : (
      rightIcon
    );

    // InnerLabel 레이아웃
    if (innerLabel != null) {
      return (
        <div
          data-slot="input-group"
          data-node-id="1953:19926"
          className={cn(
            inputVariants({ inputSize, invalid }),
            "h-auto flex-col items-stretch gap-2xs py-xs",
            containerClassName
          )}
        >
          <span className="flex items-center justify-between gap-2xs">
            <span className="min-w-0 flex-1 truncate text-xs font-medium text-foreground">
              {innerLabel}
            </span>
            {effectiveRightIcon != null ? (
              <InputDecoration tone="muted" className="size-md p-0">
                {effectiveRightIcon}
              </InputDecoration>
            ) : null}
          </span>
          <Input
            ref={ref}
            inputSize={inputSize}
            disabled={isDisabled}
            containerClassName="h-lg rounded-none border-0 bg-transparent p-0 focus-within:ring-0 has-[:disabled]:opacity-100"
            {...props}
          />
        </div>
      );
    }

    const addon =
      button != null || badge != null || kbd != null ? (
        <span className="inline-flex shrink-0 items-center gap-1.5">
          {badge}
          {kbd}
          {button}
        </span>
      ) : null;

    return (
      <Input
        ref={ref}
        inputSize={inputSize}
        invalid={invalid}
        disabled={isDisabled}
        rightIcon={effectiveRightIcon}
        containerClassName={containerClassName}
        suffix={
          suffix != null || addon != null ? (
            <span className="inline-flex shrink-0 items-center gap-xs">
              {suffix}
              {addon}
            </span>
          ) : undefined
        }
        data-node-id="1953:19926"
        {...props}
      />
    );
  }
);
InputGroup.displayName = "InputGroup";

export interface InputGroupAttachedProps
  extends React.HTMLAttributes<HTMLDivElement> {}

/**
 * InputGroupAttached — Figma `2212:14212` 연결형 Input + Button 그룹 컨테이너.
 */
const InputGroupAttached = React.forwardRef<
  HTMLDivElement,
  InputGroupAttachedProps
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    role="group"
    data-slot="input-group-attached"
    data-node-id="2212:14212"
    className={cn("flex w-full items-stretch", className)}
    {...props}
  />
));
InputGroupAttached.displayName = "InputGroupAttached";

const InputGroupKbd = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement>
>(({ className, children, ...props }, ref) => (
  <Kbd
    ref={ref}
    variant="default"
    className={cn("text-xs", className)}
    {...props}
  >
    {children}
  </Kbd>
));
InputGroupKbd.displayName = "InputGroupKbd";

export { InputGroup, InputGroupAttached, InputGroupKbd };
