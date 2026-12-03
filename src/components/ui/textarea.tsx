import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

/**
 * Textarea — P.V UI Kit Textarea (Node 1953:11724, Page 1953:9038).
 *
 * P.V UI Kit 1:1 스펙:
 * - 기본 규격: min-h-[76px], p-xs(8px), rounded-radius(10px), 14/20px w400, shadow-xs
 * - 7종 상태: Empty / Placeholder / Value / Focus / Error / Error Focus / Disabled
 *   - Default: border-input shadow-xs
 *   - Focus: border-foreground/20 ring-2 ring-ring (#d4d4d4)
 *   - Error: border-destructive (shadow 없음)
 *   - Error Focus: border-destructive ring-2 ring-ring-destructive (#fecaca)
 *   - Disabled: opacity-30
 */
const textareaVariants = cva(
  "flex w-full rounded-radius border bg-background p-xs font-normal text-foreground outline-none " +
    "transition-[border-color,box-shadow,color,background-color] duration-150 ease-[cubic-bezier(0.2,0,0,1)] " +
    "placeholder:text-muted-foreground " +
    "disabled:cursor-not-allowed disabled:opacity-30",
  {
    variants: {
      inputSize: {
        sm: "min-h-[64px] text-xs leading-4",
        md: "min-h-[76px] text-sm leading-5",
        lg: "min-h-[104px] text-sm leading-5",
      },
      error: {
        true: "border-destructive shadow-none focus-visible:border-destructive focus-visible:ring-2 focus-visible:ring-ring-destructive",
        false:
          "border-input shadow-xs focus-visible:border-foreground/20 focus-visible:ring-2 focus-visible:ring-ring",
      },
      resizable: {
        true: "resize-y",
        false: "resize-none",
      },
    },
    defaultVariants: {
      inputSize: "md",
      error: false,
      resizable: true,
    },
  }
);

export interface TextareaProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "size">,
    VariantProps<typeof textareaVariants> {
  /** 에러 상태 */
  error?: boolean;
  /** 레거시 호환용 에러 속성 */
  invalid?: boolean;
  /** 크기 */
  size?: "sm" | "md" | "lg";
  /** 갤러리/테스트용 강제 시각 상태 */
  visualState?: "default" | "focus" | "error" | "error-focus" | "disabled";
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    { className, inputSize, size, error, invalid, resizable, visualState, disabled, ...props },
    ref
  ) => {
    const isError =
      Boolean(error ?? invalid) ||
      visualState === "error" ||
      visualState === "error-focus";
    const isDisabled = Boolean(disabled) || visualState === "disabled";
    const resolvedSize = size ?? inputSize ?? "md";

    return (
      <textarea
        ref={ref}
        disabled={isDisabled}
        aria-invalid={isError || undefined}
        data-slot="textarea"
        data-node-id="1953:11724"
        className={cn(
          textareaVariants({ inputSize: resolvedSize, error: isError, resizable }),
          visualState === "focus" && "border-foreground/20 ring-2 ring-ring shadow-none",
          visualState === "error-focus" &&
            "border-destructive ring-2 ring-ring-destructive shadow-none",
          className
        )}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea, textareaVariants };
