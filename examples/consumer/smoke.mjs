#!/usr/bin/env node
/**
 * 소비 프로젝트 스모크 테스트 (결정적, Claude 미사용).
 *
 * 라이브러리(pv-ui-kit)를 설치·import 한 외부 앱을 실제 브라우저에서 띄워,
 * 컴포넌트가 **올바른 P.V UI Kit 토큰 스타일로 렌더되는지** 검증한다.
 */
import { chromium } from "@playwright/test";
import { fileURLToPath } from "node:url";

const BASE_URL = "http://localhost:5174";
const SHOT = fileURLToPath(new URL("smoke.png", import.meta.url));

async function waitForServer(url, tries = 60) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url);
      if (r.ok) return;
    } catch {
      /* not up yet */
    }
    await new Promise((r) => setTimeout(r, 1000));
  }
  throw new Error(`서버가 ${tries}s 안에 뜨지 않음: ${url}`);
}

function assertEq(name, actual, expected) {
  if (actual !== expected) {
    throw new Error(`❌ ${name}: 기대 ${expected}, 실제 ${actual}`);
  }
  console.log(`✓ ${name} = ${actual}`);
}
function assertTrue(name, cond, detail = "") {
  if (!cond) throw new Error(`❌ ${name} 실패 ${detail}`);
  console.log(`✓ ${name}${detail ? ` (${detail})` : ""}`);
}

console.log(`» 서버 대기: ${BASE_URL}`);
await waitForServer(BASE_URL);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 480, height: 900 } });
let failed = false;
try {
  await page.goto(BASE_URL, { waitUntil: "networkidle" });
  await page.waitForSelector('[data-test="buttons"] button', { timeout: 15000 });
  await page.evaluate(() => document.fonts.ready);

  const d = await page.evaluate(() => {
    const bg = (el) => (el ? getComputedStyle(el).backgroundColor : null);
    const buttons = [...document.querySelectorAll('[data-test="buttons"] button')];
    return {
      defaultButtonBg: bg(buttons[0]),
      hasProgress: !!document.querySelector('[role="progressbar"]'),
      hasInput: !!document.querySelector("input"),
      hasLabel: !!document.querySelector("label"),
    };
  });

  await page.screenshot({ path: SHOT });

  // ── 단언: styles.css 가 P.V UI Kit 토큰을 실제로 적용했는지 ──
  assertEq("Default 버튼 = primary (#1e3a8a)", d.defaultButtonBg, "rgb(30, 58, 138)");
  assertTrue("Progress/Input/Label 렌더", d.hasProgress && d.hasInput && d.hasLabel);

  console.log("\n✅ 스모크 통과 — pv-ui-kit 라이브러리가 외부 프로젝트에서 정상 렌더+스타일됨");
} catch (e) {
  failed = true;
  console.error(`\n${e.message}`);
} finally {
  await browser.close();
}
process.exit(failed ? 1 : 0);
