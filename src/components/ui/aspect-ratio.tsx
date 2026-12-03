import * as React from "react";
import { cn } from "../../lib/utils";

/** Figma P.V UI Kit Aspect Ratio 공식 4종 프리셋 (ComponentSet `1953:31310`) */
export const ASPECT_RATIO_PRESETS = ["16:9", "1:1", "9:16", "21:9"] as const;
export type AspectRatioPreset = (typeof ASPECT_RATIO_PRESETS)[number];

/**
 * AspectRatio — P.V UI Kit Aspect Ratio (ComponentSet `1953:31310`, Page `1953:31292`).
 * - `Aspect=16:9` (`1953:31313`, 400×225)
 * - `Aspect=1:1` (`1953:31317`, 200×200)
 * - `Aspect=9:16` (`1953:31311`, 225×400)
 * - `Aspect=21:9` (`1953:31315`, 211×90)
 *
 * Figma P.V UI Kit 1:1 스펙 (`PUB=2428280273298549984`):
 * - 모서리 반경: `rounded-radius-lg`(10px, `VariableID:1953:9049`) + `overflow-hidden`
 * - 플레이스홀더(`Shade`): `bg-foreground/30`(#000000 30%, `VariableID:1953:9451`) — `children` 미전달 시 기본 표시
 * - 속성 매핑: `Aspect`(`ratio`: `"16:9" | "1:1" | "9:16" | "21:9"` + 임의 `"W:H"` 문자열·숫자 지원)
 *
 * 상태 진리표 (`ratio` / `children` / `mask` → 렌더 결과):
 * | prop     | 값                             | 렌더 결과 |
 * |----------|-------------------------------|-----------|
 * | ratio    | `"16:9"` (기본)                | `aspect-ratio: 1.7778` (Figma `1953:31313`) |
 * | ratio    | `"1:1"`                        | `aspect-ratio: 1` (Figma `1953:31317`) |
 * | ratio    | `"9:16"`                       | `aspect-ratio: 0.5625` (Figma `1953:31311`) |
 * | ratio    | `"21:9"`                       | `aspect-ratio: 2.3333` (Figma `1953:31315`) |
 * | ratio    | `"W:H"` / 양수 `number`        | 계산된 비율 `W / H` (유효하지 않으면 `1` 폴백) |
 * | children | 미전달 (`undefined` / `null`)  | Figma `Shade` 플레이스홀더 (`bg-foreground/30`) |
 * | children | 전달 (`<img>`, `<video>`, JSX) | `absolute inset-0` + `img`/`video` `size-full object-cover` 클리핑 |
 * | mask     | `false` (기본) / `true`        | 하단 50%→100% 알파 페이드아웃 마스크 (`--backdrop` 토큰 기반) |
 *
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-31310
 */
export interface AspectRatioProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 가로:세로 비율 (Figma "Aspect") — `"16:9" | "1:1" | "9:16" | "21:9"`, 임의 `"W:H"` 문자열 또는 숫자(예: `16 / 9`). 기본 `"16:9"` */
  ratio?: AspectRatioPreset | `${number}:${number}` | number;
  /** 하단 페이드아웃 마스크 */
  mask?: boolean;
}

/** `"W:H"` 문자열 또는 숫자를 양수 비율로 변환 */
function parseRatio(ratio: number | string): number {
  if (typeof ratio === "number") {
    return Number.isFinite(ratio) && ratio > 0 ? ratio : 1;
  }
  const [w, h] = ratio.split(":").map(Number);
  return Number.isFinite(w) && Number.isFinite(h) && w > 0 && h > 0 ? w / h : 1;
}

const AspectRatio = React.forwardRef<HTMLDivElement, AspectRatioProps>(
  ({ className, ratio = "16:9", mask = false, style, children, ...props }, ref) => {
    const hasChildren = children !== undefined && children !== null;

    return (
      <div
        ref={ref}
        data-node-id="1953:31310"
        data-aspect={String(ratio)}
        className={cn(
          "relative w-full overflow-hidden rounded-radius-lg",
          !hasChildren && "bg-foreground/30",
          mask &&
            "[mask-image:linear-gradient(to_bottom,rgb(var(--backdrop))_50%,transparent_100%)]",
          className
        )}
        style={{ aspectRatio: parseRatio(ratio), ...style }}
        {...props}
      >
        {hasChildren && (
          <div className="absolute inset-0 [&>img]:size-full [&>img]:object-cover [&>video]:size-full [&>video]:object-cover">
            {children}
          </div>
        )}
      </div>
    );
  }
);
AspectRatio.displayName = "AspectRatio";

export { AspectRatio };
