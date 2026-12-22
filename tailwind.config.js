/**
 * Tailwind config — "P.V UI Kit" (Figma) 파운데이션을 대표하는 프로젝트 설정.
 *
 * 색상은 `rgb(var(--token) / <alpha-value>)` 채널 방식으로 노출해
 * `bg-primary/90`, `text-muted-foreground/70` 같은 불투명도 유틸리티를 그대로 쓸 수 있다.
 * 실제 토큰 값은 src/tokens.css 의 CSS 변수에서 정의한다(라이트/다크 테마 전환).
 *
 * 참고: Grids(max-w-xs..7xl, Page 4093:14720)와 Breakpoints(sm..2xl, Page 4093:14809)는
 * Tailwind v3 기본 스케일과 1:1 동일하므로 별도 오버라이드 없이 기본값을 사용한다.
 *
 * @type {import('tailwindcss').Config}
 */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "rgb(var(--background) / <alpha-value>)",
        foreground: "rgb(var(--foreground) / <alpha-value>)",
        card: {
          DEFAULT: "rgb(var(--card) / <alpha-value>)",
          foreground: "rgb(var(--card-foreground) / <alpha-value>)",
        },
        primary: {
          DEFAULT: "rgb(var(--primary) / <alpha-value>)",
          foreground: "rgb(var(--primary-foreground) / <alpha-value>)",
        },
        link: "rgb(var(--link) / <alpha-value>)",
        secondary: {
          DEFAULT: "rgb(var(--secondary) / <alpha-value>)",
          foreground: "rgb(var(--secondary-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "rgb(var(--accent) / <alpha-value>)",
          foreground: "rgb(var(--accent-foreground) / <alpha-value>)",
        },
        popover: {
          DEFAULT: "rgb(var(--popover) / <alpha-value>)",
          foreground: "rgb(var(--popover-foreground) / <alpha-value>)",
        },
        // P.V UI Kit Neutral 100(#f5f5f5) / Neutral 500(#737373, 불투명 100%)
        muted: {
          DEFAULT: "rgb(var(--muted) / <alpha-value>)",
          foreground: "rgb(var(--muted-foreground) / <alpha-value>)",
        },
        // 3차(가장 옅은) 텍스트/아이콘 — P.V UI Kit Neutral 400(#a3a3a3) / Dark Neutral 500(#737373)
        "tertiary-foreground": "rgb(var(--tertiary-foreground) / <alpha-value>)",
        destructive: {
          DEFAULT: "rgb(var(--destructive) / <alpha-value>)",
          foreground: "rgb(var(--destructive-foreground) / <alpha-value>)",
        },
        success: {
          DEFAULT: "rgb(var(--success) / <alpha-value>)",
          foreground: "rgb(var(--success-foreground) / <alpha-value>)",
        },
        warning: {
          DEFAULT: "rgb(var(--warning) / <alpha-value>)",
          foreground: "rgb(var(--warning-foreground) / <alpha-value>)",
        },
        info: {
          DEFAULT: "rgb(var(--info) / <alpha-value>)",
          foreground: "rgb(var(--info-foreground) / <alpha-value>)",
        },
        // P.V UI Kit Border & Input (Neutral 200 #e5e5e5) / Focus Ring (Neutral 300 #d4d4d4)
        border: "rgb(var(--border) / <alpha-value>)",
        input: "rgb(var(--input) / <alpha-value>)",
        ring: "rgb(var(--ring) / <alpha-value>)",
        "ring-destructive": "rgb(var(--ring-destructive) / <alpha-value>)",
        disabled: "rgb(var(--disabled) / <alpha-value>)",
        // Dialog/Sheet/Drawer 백드롭 — `overlay` 키는 boxShadow.overlay 와 충돌하므로 `backdrop` 으로 분리
        backdrop: "rgb(var(--backdrop) / <alpha-value>)",
        // Tooltip 전용 배경(항상 다크 칩 — P.V UI Kit #000000)
        tooltip: {
          DEFAULT: "rgb(var(--tooltip) / <alpha-value>)",
          foreground: "rgb(var(--tooltip-foreground) / <alpha-value>)",
        },
        // P.V UI Kit Chart 5단계 블루 팔레트 (Page 1999:12481)
        chart: {
          1: "rgb(var(--chart-1) / <alpha-value>)",
          2: "rgb(var(--chart-2) / <alpha-value>)",
          3: "rgb(var(--chart-3) / <alpha-value>)",
          4: "rgb(var(--chart-4) / <alpha-value>)",
          5: "rgb(var(--chart-5) / <alpha-value>)",
        },
        // 팀원 아바타 범주형 구분 색 (8색 + 흰 글자)
        person: {
          1: "rgb(var(--person-1) / <alpha-value>)",
          2: "rgb(var(--person-2) / <alpha-value>)",
          3: "rgb(var(--person-3) / <alpha-value>)",
          4: "rgb(var(--person-4) / <alpha-value>)",
          5: "rgb(var(--person-5) / <alpha-value>)",
          6: "rgb(var(--person-6) / <alpha-value>)",
          7: "rgb(var(--person-7) / <alpha-value>)",
          8: "rgb(var(--person-8) / <alpha-value>)",
          foreground: "rgb(var(--person-foreground) / <alpha-value>)",
        },
        // P.V UI Kit Sidebar 전용 시맨틱 팔레트 (Node 2047:13443)
        sidebar: {
          DEFAULT: "rgb(var(--sidebar) / <alpha-value>)",
          foreground: "rgb(var(--sidebar-foreground) / <alpha-value>)",
          primary: "rgb(var(--sidebar-primary) / <alpha-value>)",
          "primary-foreground": "rgb(var(--sidebar-primary-foreground) / <alpha-value>)",
          accent: "rgb(var(--sidebar-accent) / <alpha-value>)",
          "accent-hover": "rgb(var(--sidebar-accent-hover) / <alpha-value>)",
          "accent-foreground": "rgb(var(--sidebar-accent-foreground) / <alpha-value>)",
          border: "rgb(var(--sidebar-border) / <alpha-value>)",
          ring: "rgb(var(--sidebar-ring) / <alpha-value>)",
        },
      },
      spacing: {
        // P.V UI Kit Spacing (Page 4097:39) — 16단계 시맨틱 간격 스케일
        "3xs": "2px",
        "2xs": "4px",
        xs: "8px",
        sm: "12px",
        md: "16px",
        lg: "20px",
        xl: "24px",
        "2xl": "32px",
        "3xl": "40px",
        "4xl": "48px",
        "5xl": "64px",
        "6xl": "80px",
        "7xl": "96px",
        "8xl": "112px",
        "9xl": "128px",
        "10xl": "144px",
        // P.V UI Kit Typography paragraph spacing (Page 1953:8995) — 텍스트 스타일 paragraphSpacing
        "paragraph-h1": "48px", // heading 1/spacing
        "paragraph-h2": "30px", // heading 2/spacing
        "paragraph-h3": "20px", // heading 3/spacing
        "paragraph-h4": "20px", // heading 4/spacing
        "paragraph-caption": "13px", // caption/spacing
        "paragraph-lg": "18px", // paragraph/large/spacing
        "paragraph-base": "16px", // paragraph/regular/spacing, monospace/regular/spacing
        "paragraph-sm": "14px", // paragraph/small/spacing, monospace/small/spacing
        "paragraph-xs": "12px", // paragraph/mini/spacing, monospace/mini/spacing
      },
      fontFamily: {
        // P.V UI Kit Typography (Page 1953:8995) — Pretendard Variable + Geist Mono
        sans: ["Pretendard", "Pretendard Variable", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["Geist Mono", "ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
      },
      fontSize: {
        // P.V UI Kit Typography (Page 1953:8995)
        xs: ["12px", { lineHeight: "16px", letterSpacing: "0px" }],
        caption: ["13px", { lineHeight: "20.5px", letterSpacing: "1px" }],
        sm: ["14px", { lineHeight: "20px", letterSpacing: "0px" }],
        base: ["16px", { lineHeight: "24px", letterSpacing: "0px" }],
        lg: ["18px", { lineHeight: "27px", letterSpacing: "0px" }],
        h1: ["40px", { lineHeight: "40px", letterSpacing: "-1.5px", fontWeight: "500" }],
        h2: ["26px", { lineHeight: "26px", letterSpacing: "-1px", fontWeight: "500" }],
        h3: ["22px", { lineHeight: "26.4px", letterSpacing: "-0.5px", fontWeight: "500" }],
        h4: ["18px", { lineHeight: "21.6px", letterSpacing: "0px", fontWeight: "500" }],
      },
      borderRadius: {
        // P.V UI Kit Radius (Page 4098:25)
        "radius-none": "0px",
        "radius-sm": "6px",
        "radius-md": "8px",
        "radius-lg": "10px",
        radius: "10px",
        "radius-xl": "14px",
        "radius-2xl": "16px",
        "radius-3xl": "22px",
        "radius-4xl": "26px",
        "radius-full": "9999px",
      },
      boxShadow: {
        // P.V UI Kit Shadows (Page 1953:8997)
        "2xs": "0 1px 0 0 rgba(0, 0, 0, 0.05)",
        xs: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
        sm: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)",
        md: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)",
        lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)",
        xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)",
        "2xl": "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        // 플로팅 패널(Select/Sheet/Toast/Tooltip/Popover/Menu) — P.V UI Kit shadow-lg
        overlay:
          "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)",
      },
    },
  },
  plugins: [],
};
