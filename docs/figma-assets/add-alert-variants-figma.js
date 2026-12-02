/**
 * P.V UI Kit — Alert Component Set(1953:32858)에 Type=Success / Warning / Info 변형 자동 추가 스크립트
 *
 * 사용법 (Figma Desktop > Plugins > Scripter 또는 Console 플러그인):
 *   1. P.V UI Kit 파일에서 "Alert •" 페이지(1953:9000) 열기
 *   2. 아래 스크립트 실행 → 기존 Type=Error(1953:32867)를 복제해
 *      Auto Layout·컴포넌트 속성 그대로 Type=Success / Type=Warning / Type=Info 추가
 */
(async () => {
  const alertSet = await figma.getNodeByIdAsync("1953:32858");
  const errorVariant = await figma.getNodeByIdAsync("1953:32867");

  if (!alertSet || alertSet.type !== "COMPONENT_SET" || !errorVariant || errorVariant.type !== "COMPONENT") {
    figma.notify("Alert Component Set(1953:32858)을 찾을 수 없습니다. Alert 페이지에서 실행해 주세요.", { error: true });
    return;
  }

  const VARIANTS = [
    { name: "Type=Success", hex: { r: 22 / 255, g: 163 / 255, b: 74 / 255 } },  // #16a34a (--success)
    { name: "Type=Warning", hex: { r: 217 / 255, g: 119 / 255, b: 6 / 255 } },  // #d97706 (--warning)
    { name: "Type=Info",    hex: { r: 37 / 255, g: 99 / 255, b: 235 / 255 } },  // #2563eb (--info)
  ];

  const existingNames = new Set(alertSet.children.map((c) => c.name));
  let added = 0;

  for (const v of VARIANTS) {
    if (existingNames.has(v.name)) continue;

    const clone = errorVariant.clone();
    clone.name = v.name;
    alertSet.appendChild(clone);

    // Icon + Content 내부 텍스트 및 아이콘 벡터 색상 변경 (Button은 유지)
    const iconContent = clone.findOne((n) => n.name === "Icon + Content");
    if (iconContent && "findAll" in iconContent) {
      const targets = iconContent.findAll(
        (n) => n.type === "TEXT" || n.type === "VECTOR"
      );
      for (const node of targets) {
        if (node.type === "TEXT") {
          const fonts = node.getRangeAllFontNames(0, node.characters.length);
          for (const f of fonts) await figma.loadFontAsync(f);
        }
        if ("fills" in node && Array.isArray(node.fills) && node.fills.length > 0) {
          node.fills = [{ type: "SOLID", color: v.hex }];
        }
        if ("strokes" in node && Array.isArray(node.strokes) && node.strokes.length > 0) {
          node.strokes = [{ type: "SOLID", color: v.hex }];
        }
      }
    }
    added++;
  }

  figma.notify(
    added > 0
      ? `Alert 확장 변형 ${added}개 (Success / Warning / Info) 추가 완료!`
      : "이미 Success / Warning / Info 변형이 모두 존재합니다."
  );
})();
