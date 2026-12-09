import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * 프로젝트 커스텀 Tailwind 토큰(borderRadius, spacing, fontSize, boxShadow)을 인식하는 twMerge.
 * 예: `cn("rounded-radius", "rounded-none")` → `"rounded-none"`,
 *     `cn("text-foreground", "text-h1")` → `"text-foreground text-h1"`,
 *     `cn("p-2", "p-md")` → `"p-md"` 으로 정상 병합.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      borderRadius: [
        "radius",
        "radius-none",
        "radius-sm",
        "radius-md",
        "radius-lg",
        "radius-xl",
        "radius-2xl",
        "radius-3xl",
        "radius-4xl",
        "radius-full",
      ],
      spacing: [
        "3xs",
        "2xs",
        "xs",
        "sm",
        "md",
        "lg",
        "xl",
        "2xl",
        "3xl",
        "4xl",
        "5xl",
        "6xl",
        "7xl",
        "8xl",
        "9xl",
        "10xl",
        "paragraph-h1",
        "paragraph-h2",
        "paragraph-h3",
        "paragraph-h4",
        "paragraph-caption",
        "paragraph-lg",
        "paragraph-base",
        "paragraph-sm",
        "paragraph-xs",
      ],
    },
    classGroups: {
      "font-size": [{ text: ["caption", "h1", "h2", "h3", "h4"] }],
      shadow: [{ shadow: ["2xs", "overlay"] }],
    },
  },
});

/** Tailwind 클래스 병합 유틸 (clsx + tailwind-merge) */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
