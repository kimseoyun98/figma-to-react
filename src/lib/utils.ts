import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * 프로젝트 커스텀 Tailwind 토큰(borderRadius, fontSize, boxShadow)을 인식하는 twMerge.
 * 예: `cn("rounded-radius", "rounded-none")` → `"rounded-none"` 으로 정상 병합.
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
    },
    classGroups: {
      "font-size": [{ text: ["caption"] }],
      shadow: [{ shadow: ["2xs", "overlay"] }],
    },
  },
});

/** Tailwind 클래스 병합 유틸 (clsx + tailwind-merge) */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
