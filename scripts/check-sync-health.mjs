#!/usr/bin/env node
/**
 * Figma ↔ 스토리북(Playground) 동기화 건강도 정적 점검기 (네트워크 호출 없음 — 즉시 실행).
 *
 * 확인 항목:
 *  1. figma.manifest.json 중복 대표 figmaNodeId 여부
 *  2. figma.fingerprints.json 이 모든 컴포넌트 노드(figmaNodeId + figmaNodeIds) +
 *     파운데이션 페이지(tokens.sourcePages)를 빠짐없이 추적 중인지 확인
 *  3. tests/visual.spec.ts 의 모든 스토리 이름이 manifest(name/storyName)와 매칭되는지 확인
 *     (pr-evidence.mjs Figma 원본 이미지 첨부 누락 방지)
 *  4. tokens.css 파일 실존 여부
 *
 * 옵션:
 *  --links <baseUrl>  Figma Dev Resources / Description 에 붙여넣을 스토리북 딥링크 매핑표 출력
 *                     (예: node scripts/check-sync-health.mjs --links https://your-storybook.vercel.app)
 *
 * 종료 코드: 0 = 정상 / 1 = 정합성 오류 발견
 */
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

const manifest = JSON.parse(readFileSync(join(ROOT, "figma.manifest.json"), "utf8"));
const fpPath = join(ROOT, "figma.fingerprints.json");
const fingerprints = existsSync(fpPath) ? JSON.parse(readFileSync(fpPath, "utf8")) : {};
const visualTs = readFileSync(join(ROOT, "tests/visual.spec.ts"), "utf8");

function toStorySlug(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const linksIdx = process.argv.indexOf("--links");
if (linksIdx !== -1) {
  const baseUrl = (process.argv[linksIdx + 1] || "http://localhost:5173").replace(/\/+$/, "");
  console.log("| Component | Storybook Deep Link | Figma Page |");
  console.log("|---|---|---|");
  const seen = new Set();
  for (const c of manifest.components) {
    const label = c.storyName || c.name;
    if (seen.has(label)) continue;
    seen.add(label);
    const slug = toStorySlug(label);
    const figmaUrl = c.figmaPage
      ? `https://www.figma.com/design/${manifest.fileKey}/${encodeURIComponent(manifest.fileName || "UI-Kit")}?node-id=${c.figmaPage.replace(":", "-")}`
      : "-";
    console.log(`| ${label} | ${baseUrl}/?story=${slug} | ${figmaUrl} |`);
  }
  process.exit(0);
}

const errors = [];

// 1. tokens.css 경로 존재 여부
if (!manifest.tokens?.css || !existsSync(join(ROOT, manifest.tokens.css))) {
  errors.push(`tokens.css 경로가 존재하지 않음: ${manifest.tokens?.css}`);
}

// 2. 중복 figmaNodeId 검사
const byNode = new Map();
for (const c of manifest.components) {
  const list = byNode.get(c.figmaNodeId) || [];
  list.push(c.name);
  byNode.set(c.figmaNodeId, list);
}
for (const [id, names] of byNode.entries()) {
  if (names.length > 1) {
    errors.push(`중복 figmaNodeId(${id}): ${names.join(", ")}`);
  }
}

// 3. fingerprints 커버리지 검사 (컴포넌트 멀티노드 + 파운데이션 페이지)
const expectedNodes = new Set();
for (const c of manifest.components) {
  if (c.figmaNodeId) expectedNodes.add(c.figmaNodeId);
  for (const extra of c.figmaNodeIds || []) expectedNodes.add(extra);
}
for (const pageId of Object.values(manifest.tokens?.sourcePages || {})) {
  if (pageId) expectedNodes.add(pageId);
}
const missingFp = [...expectedNodes].filter((id) => !(id in fingerprints));
if (missingFp.length) {
  errors.push(`figma.fingerprints.json 미기록 노드 ${missingFp.length}건: ${missingFp.slice(0, 5).join(", ")}`);
}

// 4. visual.spec.ts ↔ manifest 매칭 검사
const visualNames = [...visualTs.matchAll(/^\s+"([^"]+)",$/gm)].map((m) => m[1]);
const manifestLookup = new Set();
for (const c of manifest.components) {
  manifestLookup.add(c.name);
  if (c.storyName) manifestLookup.add(c.storyName);
}
const unmatchedVisual = visualNames.filter((n) => !manifestLookup.has(n));
if (unmatchedVisual.length) {
  errors.push(`visual.spec.ts 스토리명 미매칭(${unmatchedVisual.length}건): ${unmatchedVisual.join(", ")}`);
}

console.log(
  JSON.stringify(
    {
      ok: errors.length === 0,
      components: manifest.components.length,
      trackedNodes: expectedNodes.size,
      fingerprintsCovered: `${expectedNodes.size - missingFp.length}/${expectedNodes.size}`,
      visualStoriesMatched: `${visualNames.length - unmatchedVisual.length}/${visualNames.length}`,
      errors,
    },
    null,
    2
  )
);

if (errors.length) {
  for (const e of errors) console.error(`[sync-health] ✗ ${e}`);
  process.exit(1);
}
console.log("[sync-health] ✓ Figma ↔ 스토리북 동기화 정합성 이상 없음.");
