import * as React from "react";
import { type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { inputVariants, type InputVisualState } from "./input";

/**
 * FileInput (Input File) — P.V UI Kit Input File 컴포넌트 (Page `1953:9019`, ComponentSet `1953:18656`).
 *
 * ### Figma 1:1 스펙 (`PUB=2428280273298549984`)
 * - 구조: `[Choose File (font-medium text-foreground)]` + `[No file chosen / Filename.pdf (font-normal text-foreground)]` (우측 아이콘 없음)
 * - **Sizes (4종)**:
 *   | Figma Size  | `inputSize`                   | Height | Padding    | Gap   | Radius             | Font        |
 *   |-------------|-------------------------------|--------|------------|-------|--------------------|-------------|
 *   | Extra small | `xs` / `xsmall`               | `22px` | `3px 8px`  | `6px` | `rounded-radius-md` (8px) | `12/16px` (`text-xs`) |
 *   | Small       | `sm` / `small`                | `28px` | `4px 10px` | `6px` | `rounded-radius-md` (8px) | `14/20px` (`text-sm`) |
 *   | Default     | `default` / `regular` / `md`  | `32px` | `6px 10px` | `8px` | `rounded-radius` (10px)   | `14/20px` (`text-sm`) |
 *   | Large       | `lg` / `large`                | `36px` | `8px 10px` | `12px`| `rounded-radius` (10px)   | `14/20px` (`text-sm`) |
 * - **States (4종 + Disabled)**:
 *   - `default`: `border-input bg-card`
 *   - `focus` (`:focus-within`): `border-foreground/20 ring-2 ring-ring` (`#d4d4d4`)
 *   - `error` (`invalid`): `border-destructive bg-card` (`#dc2626`)
 *   - `error-focus` (`invalid` + `:focus-within`): `border-destructive ring-2 ring-ring-destructive` (`#fecaca`)
 *   - `disabled`: `opacity-50 cursor-not-allowed`
 * - 접근성: 네이티브 `<input type="file">` 기반 (`sr-only` + `<label>` 클릭/키보드 포커스)
 *
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-18656
 */

export interface FileInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "type" | "value">,
    Pick<VariantProps<typeof inputVariants>, "inputSize"> {
  /** 에러 상태 (빨간 테두리 & 에러 포커스 링) */
  invalid?: boolean;
  /** 정적 상태 미리보기 강제 지정 (문서/갤러리용) */
  state?: InputVisualState;
  /** 좌측 파일 선택 문구 (Figma 기본: `"Choose File"`) */
  chooseLabel?: React.ReactNode;
  /** 미선택 시 문구 (Figma 기본: `"No file chosen"`) */
  placeholder?: string;
  /** 초기 표시 파일명 (문서/프리뷰용, 실제 파일 선택 시 선택된 파일로 대체) */
  defaultFileName?: string;
  /** 선택된 파일 표시 문자열 커스텀 포맷터 */
  formatFiles?: (files: File[]) => string;
  /** 파일 변경 콜백 */
  onFilesChange?: (files: File[]) => void;
  /** 컨테이너 클래스 */
  containerClassName?: string;
}

const defaultFormatFiles = (files: File[]) =>
  files.length === 1 ? files[0].name : `${files.length} files selected`;

const FileInput = React.forwardRef<HTMLInputElement, FileInputProps>(
  (
    {
      className,
      containerClassName,
      inputSize = "default",
      invalid = false,
      state,
      chooseLabel = "Choose File",
      placeholder = "No file chosen",
      defaultFileName,
      formatFiles = defaultFormatFiles,
      onFilesChange,
      onChange,
      disabled,
      ...props
    },
    ref
  ) => {
    const [files, setFiles] = React.useState<File[]>([]);

    const effectiveInvalid = invalid || state === "error" || state === "error-focus";
    const effectiveDisabled = disabled || state === "disabled";
    const fileChosen = files.length > 0 || Boolean(defaultFileName);
    const displayText =
      files.length > 0 ? formatFiles(files) : defaultFileName || placeholder;

    return (
      <label
        className={cn(
          inputVariants({
            inputSize,
            invalid: effectiveInvalid,
            visualState: state ?? "default",
          }),
          effectiveDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
          containerClassName
        )}
        data-slot="input-file"
        data-node-id="1953:18656"
        data-size={inputSize}
        data-file-chosen={fileChosen ? "true" : "false"}
        data-invalid={effectiveInvalid ? "true" : undefined}
      >
        <input
          ref={ref}
          type="file"
          disabled={effectiveDisabled}
          aria-invalid={effectiveInvalid || undefined}
          className={cn("sr-only", className)}
          onChange={(e) => {
            const next = Array.from(e.target.files ?? []);
            setFiles(next);
            onFilesChange?.(next);
            onChange?.(e);
          }}
          {...props}
        />
        <span className="shrink-0 font-medium text-foreground">
          {chooseLabel}
        </span>
        <span className="min-w-0 flex-1 truncate font-normal text-foreground">
          {displayText}
        </span>
      </label>
    );
  }
);
FileInput.displayName = "FileInput";

export type InputFileProps = FileInputProps;
export { FileInput, FileInput as InputFile };
