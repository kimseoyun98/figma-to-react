import * as React from "react";
import { cn } from "../../lib/utils";
import { Label } from "./label";

export type FieldOrientation = "vertical" | "horizontal";
export type FieldHorizontalAlign = "start" | "center";

/**
 * Field — P.V UI Kit Field (Page `1953:9016`).
 *
 * - **Vertical Field** (`1953:20683`): `flex flex-col gap-xs`(8px) — Label + Control + Description + Error
 * - **Horizontal Field** (`1953:20777`): `flex flex-row gap-2xs`(4px) — 좌측 고정 폭 Label Wrapper(`w-[120px] min-h-9`) + 우측 Control·Description·Error 스택(`flex-1 flex-col gap-xs`)
 *
 * Figma P.V UI Kit 1:1 스펙 (`PUB=2428280273298549984`):
 * - `Type` (6종 조합): Text Value (`Input`), Select (`Select`), Radio (`RadioGroup`), Textarea (`Textarea`), Checkbox (`Checkbox`), Slider (`Slider`)
 * - `State` (2종): `Default` / `Error`
 * - `Description` (`Form message here`): `text-sm font-normal text-muted-foreground` (`14/20 w400`, `#737373`)
 * - `Error message` (`Error message here`): `text-sm font-normal text-destructive` (`14px w400`, `#dc2626`)
 * - **동시 표시 지원**: `description`과 `error`가 모두 전달되면 Figma `Examples`(`2303:17269`, `2303:17329`)와 동일하게 둘 다 순서대로(`description` → `error`, `gap-xs` 8px) 표시한다.
 *
 * 상태 진리표 (`orientation` × `state` → 레이아웃 / 스타일):
 * | orientation | state   | Label 색상         | Description + Error 배치 |
 * |-------------|---------|--------------------|--------------------------|
 * | vertical    | default | `text-foreground`  | 컨트롤 하단 `gap-xs`(8px) 수직 스택 |
 * | vertical    | error   | `text-destructive` | `description` + `error` 모두 컨트롤 하단 `gap-xs`(8px) |
 * | horizontal  | default | `text-foreground`  | 좌측 `120px` Label + 우측 컨트롤 열 하단 `gap-xs`(8px) |
 * | horizontal  | error   | `text-destructive` | 좌측 `120px` Error Label + 우측 컨트롤 열 하단 `description`·`error` |
 *
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-20683
 */
export interface FieldProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: React.ReactNode;
  /** 필수 표시(*) */
  required?: boolean;
  /** 컨트롤과 label을 연결할 id (label htmlFor + 컨트롤 id 동일 권장) */
  htmlFor?: string;
  /** 회색 설명 텍스트 (14px regular text-muted-foreground) */
  description?: React.ReactNode;
  /** 빨간 에러 텍스트 (14px regular text-destructive) */
  error?: React.ReactNode;
  /** 에러 상태 강제 지정 (error 텍스트 없이 라벨만 에러 색상 표시할 때 사용) */
  invalid?: boolean;
  /** 보조 안내 박스 */
  validity?: React.ReactNode;
  /** 배치 방향: vertical (기본) | horizontal */
  orientation?: FieldOrientation;
  /** horizontal 배치 시 좌우 열 세로 정렬 (기본 start; Slider/Switch 등은 center 권장) */
  horizontalAlign?: FieldHorizontalAlign;
  /** 폼 컨트롤 (Input, Select, RadioGroup, Textarea, Checkbox, Slider, Switch 등) */
  children?: React.ReactNode;
}

const Field = React.forwardRef<HTMLDivElement, FieldProps>(
  (
    {
      className,
      label,
      required = false,
      htmlFor,
      description,
      error,
      invalid = false,
      validity,
      orientation = "vertical",
      horizontalAlign = "start",
      children,
      ...props
    },
    ref
  ) => {
    const isHorizontal = orientation === "horizontal";
    const isError = Boolean(error) || invalid;

    const labelElement =
      label != null ? (
        <Label
          htmlFor={htmlFor}
          state={isError ? "error" : "default"}
          className="gap-3xs cursor-pointer"
        >
          {label}
          {required ? (
            <span className="font-semibold text-destructive" aria-hidden>
              *
            </span>
          ) : null}
        </Label>
      ) : null;

    const helperElements = (
      <>
        {description != null ? (
          <p className="text-sm font-normal text-muted-foreground">
            {description}
          </p>
        ) : null}

        {error != null ? (
          <p
            role="alert"
            className="text-sm font-normal text-destructive"
          >
            {error}
          </p>
        ) : null}

        {validity != null ? (
          <div className="rounded-radius bg-muted p-sm">
            <p className="text-xs font-normal text-foreground">{validity}</p>
          </div>
        ) : null}
      </>
    );

    if (isHorizontal) {
      return (
        <div
          ref={ref}
          data-orientation="horizontal"
          data-invalid={isError ? "true" : undefined}
          data-node-id="1953:20777"
          className={cn(
            "flex w-full flex-row gap-2xs",
            horizontalAlign === "center" ? "items-center" : "items-start",
            className
          )}
          {...props}
        >
          {labelElement != null ? (
            <div className="flex min-h-9 w-[120px] shrink-0 flex-col justify-center">
              {labelElement}
            </div>
          ) : null}
          <div className="flex min-w-0 flex-1 flex-col gap-xs">
            {children}
            {helperElements}
          </div>
        </div>
      );
    }

    return (
      <div
        ref={ref}
        data-orientation="vertical"
        data-invalid={isError ? "true" : undefined}
        data-node-id="1953:20683"
        className={cn("flex w-full flex-col gap-xs", className)}
        {...props}
      >
        {labelElement}
        {children}
        {helperElements}
      </div>
    );
  }
);
Field.displayName = "Field";

export { Field };
