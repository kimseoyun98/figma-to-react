# FIGMA_SYNC_CHECKLIST — 코드/스토리북 → P.V UI Kit Figma 역동기화

- Figma: `nWWbXWk6UCKXHM28os0NTd` (P.V UI Kit)
- 기준(SSOT): `src/components/ui/*.tsx` · `src/stories/*.story.tsx` · `src/tokens.css` · `tailwind.config.js`
- 스캔일: 2026-12-07 (Phase 1, Figma 수정 없음)
- 배포 스토리북: **URL 미지정** → 이번 대조는 로컬 코드 기준. Phase 2 배치 보고 때 라이트/다크 비교에 URL 필요.

## 판정 기준과 이번 스캔 범위

- 이번 스캔은 **구조 대조**다: 페이지 → ComponentSet/Component → Variant 속성·값 ↔ 코드 `cva` variants · union prop · boolean prop.
- `[OK]` = Variant/Property 구조가 코드와 1:1. **토큰 수치(간격·radius·색 바인딩) 대조는 아직 안 했다** — Phase 2에서 배치마다 노드별로 확인하고, 수치 차이가 나오면 해당 항목을 `[PATCH]`로 옮긴다.
- 코드의 **별칭 값**(시각 결과가 같은 값: Button `default`=`primary`, size `md`=`default`, Toggle `default`=`ghost`, Kbd `outline`=`alt`, Empty `dashed`=`outline-dashed`, Switch `small`=`sm`)은 Figma Variant로 추가하지 않는다.
- 동기화 대상 아님 (코드 없음 또는 비시각 요소): `[OFF]` 페이지 4개(Bubble, Message, Message Scroller, Questionnaire), OC 페이지(Backdrop, Decorative Icon), Internal Components, Foundation 7페이지, BO UI Kit [Legacy], `overlay.tsx`(Portal 유틸).
- Figma 변수 컬렉션(바인딩에 쓸 것, 새로 만들지 않음): `shadcn colors`(shadcn / shadcn-dark, 110), `spacing`(28), `border radii`(9), `typography`(66), `shadows`(51), `theme`(34), `raw tailwind colors`(288). 텍스트 스타일 22개.

## 요약

| 상태 | 개수 |
|---|---|
| `[OK]` | 29 |
| `[PATCH]` | 19 |
| `[MAJOR]` | 8 |
| `[NEW]` | 2 |

---

## [PATCH] — 기존 ComponentSet 부분 수정 (Phase 2 배치 1~4)

| ☐ | 페이지 (Page ID) | Node ID | 코드 파일 | 차이점 (Figma에 추가/수정할 것) |
|---|---|---|---|---|
| [x] | Avatar (`1953:9002`) | `1953:32193` 외 3세트 | `avatar.tsx` | 4세트 모두 `Size=Extra large`(48)·`2X large`(56) 추가, Large 텍스트를 코드 `text-base`(paragraph/normal 16)로 정정. 이미지·플레이스홀더 세트에 `Shape=Circle\|Square`(`radius-lg`). ⚠ 상태 배지/아이콘 세트의 Square는 미반영(boolean 지오메트리 재작성 필요) |
| [x] | Badge (`1953:9003`) | `1953:31170` | `badge.tsx` | `Size=Small(16, px `out-of-scale/1,5`, py 0)\|Default\|Large(24, px `sm`, py `2xs`)` × 10 = 30. `color`는 코드상 "레거시 호환" → 미반영. Size 옵션 표시 순서는 Small/Large/Default(API로 변경 불가) |
| [x] | Breadcrumb (`1953:9004`) | `1953:30877` | `breadcrumb.tsx` | **변경 없음**: 코드의 `slash`는 "레거시 호환 `/` 구분자"로 명시된 값이라 Figma 규격에 추가하지 않음. Default(chevron)/Custom(dot)은 일치 |
| [x] | Button & Icon Button (`1953:9005`) | `1953:29720` | `button.tsx` | Button `Size=Extra large`(h40, px `out-of-scale/3,5`, gap `xs`, paragraph/medium, 아이콘 `lg`) 30개 추가. `destructive-tinted`는 `destructive`와 클래스 동일한 별칭 → 미반영. Icon Button은 코드에 xl 없음 → 변경 없음 |
| [x] | Carousel (`1953:9008`) | `1953:26893`, `1953:26931`, 신규 `4255:211` .Carousel Dot, `4255:212` Carousel Dots | `carousel.tsx` | 두 세트에 `Shape=Circle\|Rounded` 축 추가(3→6씩, Rounded = 네비 `radius-lg`). 네비 `Icon Button` 배경 `alpha/white/switch/alpha-30` → `general/card` + `shadow-xs`(코드 NAV_BUTTON_CLASS). `.Carousel Dot`(Active 20×6 `primary` / Inactive 6×6 `border`, `radius-full`) + `Carousel Dots`(gap `2xs`, Show dot 4/5). Autodocs 라벨·그리드 확장 |
| [x] | Date Picker & Calendar (`1999:6574`) | `1999:6911`, `1999:7297` | `calendar.tsx`, `date-picker.tsx` | Calendar `Presets=False\|True` 축 추가(3→6, 108px 패널: Ghost Small `Button`×4 + 세로 `Separator` 인스턴스). `.Calendar / Header` 월/년 셀렉트 4개를 `Native Select` Small 인스턴스로 교체(border `border`, 그림자 없음 — 코드 override 동일), 이전/다음 버튼을 Ghost→Outline(코드 `variant="outline"`). Date Picker range는 값 텍스트만 다름 → 변경 없음 |
| [x] | Drawer (`1953:9014`) | `4248:2910` (기존 `1962:14345` = Bottom/False 유지) | `drawer.tsx` | 단일 컴포넌트 → `Direction=Bottom\|Top\|Left\|Right` × `Inset` 세트(8). 방향별 radius·한 변 `border` 보더(코드 진리표), 좌/우 384×480·핸들 숨김. 기존 Bottom에 빠져 있던 `border-t` 추가 |
| [x] | Dropdown Menu (`1953:9015`) | `1953:21361` | `menu.tsx` | Phase 1 정정: Figma에도 `Right decoration` 슬롯이 이미 있었음. 세트에 `Left decoration`/`Right decoration` INSTANCE_SWAP 속성 추가(45 variant 연결, 선호값 = Left Decoration Default 사이즈 전체) → indicator 위치 = 체크(`Type=Radio`, ✓)를 어느 슬롯에 넣느냐. Examples에 "Indicator position"(`4251:600`, 우측=코드 기본 / 좌측) 추가 |
| [x] | Hover Card (`1953:9017`) | `1962:14383` | `hover-card.tsx` | **변경 없음**: `side`·`align`은 배치 위치만 바꾸고 카드에 화살표가 없어 모양 동일 → Variant 불필요 |
| [x] | Input & Input Group (`1953:9018`) | 신규 `4254:419` Input Group | `input-group.tsx` | `Additional=Button\|Badge\|Kbd\|Loading\|Inner label` × `State=Default\|Invalid\|Disabled` (15). Input 변형 기반 + addon은 `Button` XS Primary / `Badge` Small Secondary / `Kbd` Default 인스턴스(gap `out-of-scale/1,5`), Loading은 `.Input Decoration` Icon muted + `Spinner` 교체(disabled 스타일, 코드 isDisabled), Inner label은 세로(py `xs`, gap `2xs`, `paragraph mini/medium`, info 16px). Start/End 아이콘·텍스트는 기존 Input 속성으로 표현 |
| [x] | Input OTP (`1999:15927`) | 신규 `4247:4204` .Input OTP Separator | `input-otp.tsx` | `.Input OTP Separator` (`Variant=Dash`(12×1)`\|Dot`(4×4), `foreground`) 신규. Examples의 일반 도형 구분자 2개를 인스턴스로 교체(기존 대시 16×2 → 코드 12×1) |
| [x] | Kbd (`1953:9020`) | `2255:18110` | `kbd.tsx` | `Style=Ghost` 추가(fill 없음). Alt 배경을 `general/background` → `general/card` 재바인딩(코드 `bg-card`, 다크에서 차이). `isIcon`은 코드상 패딩 동일 → Variant 불필요 |
| [x] | Sheet (`1953:9029`) | `1953:14738` | `sheet.tsx` | `Side`(4) × `Inset` × `Scrollable` = 16. 배경 `popover`→`background` 재바인딩(코드 `bg-background`), 보더를 4변→붙는 반대쪽 1변(Inset은 전체+`radius-lg`). 상/하는 844×400. Autodocs 재구성 |
| [x] | Sonner (`2047:14487`) | `2047:14610`, 신규 `4254:623` .Sonner Status Icon | `toast.tsx` | `.Sonner Status Icon` `Status=Success\|Info\|Warning\|Error` (circle-check / info / triangle-alert / circle-alert, 20px) → Content `Icon` 선호값에 추가. Examples에 4종(`4254:624`). 색: 2026-12-08 `shadcn colors` 변수 값을 코드 tokens.css에 맞춤(아래 '변수 값 동기화' 참고) → 코드와 일치 |
| [x] | Spinner (`1953:9033`) | `1953:14612` | `spinner.tsx` | `Size=Large`(24px) 추가 ×2 Type. Autodocs 열 추가 |
| [x] | Switch (`1953:9035`) | `1953:13000` | `switch.tsx` | `Size=Large`(트랙 44×24, 패딩 2, thumb 20) 6상태 추가. Autodocs 행 추가. ⚠ 기존 열 라벨 "State: False"는 실제 `Unchecked focus` (원래 있던 오류, 미수정) |
| [x] | Tabs (`1953:9037`) | 신규 `4247:3361` Tab (line), `4247:4115` Tabs (line) | `tabs.tsx` | segmented와 형제 세트로 `Tab (line)` 54개(Size×Content×State) + `Tabs (line)` 3개 신규. 하단 2px 보더(Active `primary` / Hover `focus/ring`), 높이 28/36/40, 리스트 하단 1px `border`·gap `md` |
| [x] | Textarea (`1953:9038`) | `1953:11724` | `textarea.tsx` | `Size=Small(64, paragraph mini)\|Default(76)\|Large(104)` × 7 State = 21. 기존 7개는 `Size=Default`로 이름만 변경(ID 유지). Autodocs 3열·행 간격 148로 재배치 |
| [x] | Tooltip (`1953:9040`) | `1953:11601`, 신규 `4254:819` .Tooltip Cursor | `tooltip.tsx` | `Show arrow` BOOLEAN(기본 true, 12 variant Arrow 연결). `.Tooltip Cursor` `Placement=Right\|Left\|Middle`: 커서(코드 TooltipCursorArrow SVG, `tw-raw/white`·`black`) + 화살표 없는 Tooltip, 코드 오프셋(+24,+10 / −18,+10 / 0,−14). 커서 drop-shadow는 맞는 이펙트 스타일 없어 생략 |

## [MAJOR] — 구조 대폭 확장 (Phase 2 배치 5~6)

| ☐ | 페이지 (Page ID) | Node ID | 코드 파일 | 차이점 |
|---|---|---|---|---|
| [x] | Chart (`1999:12481`) | `1999:13135`·`13167`·`13206` 세트 + 신규 `4266:1360`·`4266:1502`·`4266:1630`·`4266:1631` | `chart.tsx` | **Chart Tooltip** 세트 `4266:1360`(Chart Tooltips 프레임 맨 위 행 `4266:1361`): `Indicator=Dot\|Line\|Dashed\|None` × `Label tone=Muted\|Default` = 8, Boolean `Show label`·`Show footer`·`Show footer dot`. line/dashed 간격 2xs, dot/none xs(코드와 동일). 예시 인스턴스 3개(No label·Footer·None+Footer). 기존 `.Chart Tooltip - *` 7개는 예시용으로 유지. **Radial Chart** 세트 `4266:1502`(행 `4266:1570`): `Variant=Full\|Stacked` × `Shape=Default\|Shape\|Text` × `Labels` × `Grid` 중 실제 6조합, TEXT `Value`·`Caption`. 예시 카드 6개의 차트는 인스턴스로 교체. **Radar Chart** 세트 `4266:1630`: `Grid=Polygon(원본 1999:12670 ID 유지)\|Circle\|None`. **Pie Chart** 세트 `4266:1631`: `Type=Pie\|Donut` × `Center text`(원본 `1999:12634`·`12642`·`12653` ID 유지, 빈 Donut 행 2개 삭제). Line/Area/Bar 세트·Legend는 변경 없음 |
| [x] | Sidebar (`2047:13020`) | `2047:13506` 외 5세트 | `sidebar.tsx` | 컨테이너 `variant=sidebar\|floating\|inset`, `collapsible=offcanvas\|icon\|none`, `side=left\|right` 없음. `SidebarMenuAction`(showOnHover), `SidebarMenuSkeleton`(→`Skeleton`), 메뉴 버튼 `size=sm\|default\|lg` 없음. 드롭다운 트리거 3종(`.Sidebar Dropdown Menu Trigger` / Payverse / User) 정비. 트리거는 `Icon Button`, 구분선은 `Separator` 인스턴스로 → **완료**: 세트 `4264:1205` `Variant=Sidebar\|Floating\|Inset × State=Expanded\|Collapsed × Side=Left\|Right`(원본 `2351:3044`·`2351:3048` ID 유지). 1st Level item `2047:13506`에 `Size=Small\|Default\|Large`, `Type=Action`(+`.Sidebar Mini Button`). `.Sidebar Menu Skeleton` `4264:1905`. offcanvas(폭 0)는 표현 불가, showOnHover는 설명에 기재 |
| [x] | Table (`1953:9036`) | `1953:12844`, `1953:12862` | `table.tsx` | Figma는 Header(Heading 하나) + Cell(Parity·Alignment)만 있음. 코드: 정렬 헤더(`sortable`, `sortDirection`), 행 `selected`, 셀 `state`(hover·active), `description` 2줄 셀, Footer/Caption, `bordered` → **완료**: `.Table Footer Cell` `4261:637`, `.Table Caption` `4261:610`, Table 세트 `4261:808`(`Bordered=False\|True`). 정렬·2줄·Hover/Active·Checkbox는 Data Table 페이지의 Table Header `1999:9214`/Cell `1999:9349`에 있음(정렬 Asc/Desc 추가, Active 채움 foreground@0.08). 옛 Basic Header/Cell(Parity)은 코드에 없어 그대로 둠 |
| [x] | Data Table (`1999:6573`) | `1999:9214`, `1999:9349` | `data-table.tsx` | 툴바(검색 `Input` + `toolbarActions` `Button`), 행 선택(`Checkbox`), 페이지네이션(`Pagination`) 조합 프레임 없음. Table 정비 후 진행 → **완료**: Data Table 세트 `4263:1160` `State=Default\|Loading\|Empty`(툴바 Input+Button, 체크박스 열·선택 행, 하단 선택 수·페이지·이전/다음) |
| [x] | Scroll Area (`1953:9027`) | `1953:14936` (Scrollbar만) | `scroll-area.tsx` | ScrollArea 컨테이너 컴포넌트 없음: `orientation`(vertical·horizontal), `scrollbarVisibility`(auto·hover·always), `bordered` → **완료**: Scroll Area 세트 `4264:493` `Orientation × Visibility(Auto\|Hover\|Always) × Bordered` = 18, thumb는 Scrollbar 인스턴스. Scrollbar `1953:14936` thumb 색 muted→border, radius-full |
| [x] | Typography (`1953:8995`) | 컴포넌트 없음 (텍스트 스타일 22개) | `typography.tsx` | 코드 `variant` 14종(h1–h4, p, body, lead, large, small, caption, muted, blockquote, inlineCode, list) × `preset` 4종(default·docs·chat·compact). 기존 텍스트 스타일에 바인딩해 컴포넌트화 → **완료**: Typography 세트 `4268:87`(행 `4268:88`) `Variant=h1…list` 14종, 전부 기존 텍스트 스타일·색 변수 연결. 코드 p(leading 28)·body/list(leading 24)는 스타일 줄높이(24/20)와 다름, blockquote 기울임 생략, preset은 Typeset 간격이라 제외 |
| [x] | Collapsible (`1953:9010`) | 컴포넌트 없음 (예시 프레임 `1953:25893`/`25907`) | `collapsible.tsx` | `Open=False\|True`, `Disabled` 세트로 컴포넌트화. 매니페스트 `figmaNodeId`가 페이지 ID(`1953:9010`)로 잘못 들어가 있음 → **완료**: Collapsible 세트 `4268:412`(행 `4268:439`) `Open × Disabled` = 4. Demo 예시 2개를 인스턴스로 교체 |
| [x] | Popover (`1953:9024`) | 컴포넌트 없음 (프레임 `1953:17325`) | `popover.tsx` | `Align=Start\|Center\|End` 세트로 컴포넌트화 (지금은 Card+Field 조합 프레임 3개) → **완료**: Popover 세트 `4268:1008`(변형 `4268:733`·`829`·`925`) `Align=Start\|Center\|End`(세로 auto-layout, 간격 xs, Card에 shadow-md). 예시 프레임 `1953:17325`의 3개를 인스턴스로 교체 |

## [NEW] — Figma에 페이지·컴포넌트 없음 (Phase 2 배치 7)

| ☐ | 코드 파일 | 스토리 | 만들 것 |
|---|---|---|---|
| [x] | `code-block.tsx` | `code-block.story.tsx` | 새 페이지 `Code Block`. 컨테이너 `variant=default\|destructive` × `size=default\|sm`, 줄 `variant=default\|highlighted\|added\|removed`, 옵션 lineNumbers·wrap, 복사 버튼은 `Icon Button`. 모노스페이스 텍스트 스타일 사용 → **완료**: 새 페이지 `Code Block`(`4270:25`, Checkbox 다음). 세트 `Code Block` `4271:159` `Variant=Default\|Destructive × Size=Default\|Small` = 4, Boolean `Show header`·`Show footer`, 복사 버튼 = Icon Button Ghost/Extra small + copy 아이콘. 줄 세트 `.Code Block Line` `4270:78` `Variant=Default\|Highlighted\|Added\|Removed × Size` = 8, Boolean `Show line number`. 줄 번호 색은 tertiary-foreground 변수가 없어 muted foreground, 13px 코드 글자(sm 이상)는 스타일이 없어 12px, 플로팅 액션은 생략 |
| [x] | `native-select.tsx` | `native-select.story.tsx` | 새 페이지 `Native Select`(`4248:274`), 세트 `4248:465`: `Size=Extra small\|Small\|Default\|Large` × `State=Default\|Focus\|Invalid\|Invalid Focus\|Disabled` = 20. Select 1줄 트리거 기반, 배경 `card`+`shadow-2xs`, 우측 여백 pe-6/7/8 반영, xs 아이콘 12 |

## [OK] — 구조 일치 (토큰 수치는 Phase 2에서 확인)

| 페이지 (Page ID) | Node ID | 코드 파일 | 메모 |
|---|---|---|---|
| Accordion (`1953:8999`) | `1953:33091`·`33181`·`33255` | `accordion.tsx` | line/bordered ↔ Line/Bordered 세트 |
| Alert (`1953:9000`) | `1953:32858` | `alert.tsx` | |
| Aspect Ratio (`1953:31292`) | `1953:31310` | `aspect-ratio.tsx` | |
| Alert Dialog (`1953:9001`) | `1953:32398`, `1953:32452` | `alert-dialog.tsx` | |
| Attachment (`2229:14123`) | `2229:15062` 외 3 | `attachment.tsx` | |
| Button Group (`1953:9006`) | `1953:27724`, `1953:28598` | `button-group.tsx` | iconOnly ↔ Icon Button 세트 |
| Card (`1953:9007`) | `1953:27107`, `1953:27135` | `card.tsx` | 코드 `divider` prop의 Figma 표현은 Phase 2에서 확인 |
| Checkbox (`1953:9009`) | `1953:26531`·`26617`·`2255:18585` | `checkbox.tsx`, `checkbox-group.tsx` | |
| Combobox (`1953:9011`) | — | `combobox.tsx` | 안내 페이지. 실제 컴포넌트는 Select & Combobox 페이지 |
| Command (`1999:14964`) | `1999:15000` 외 | `command.tsx` | |
| Context Menu (`1953:9012`) | `1953:23516` (프레임) | `context-menu.tsx` | Dropdown Menu 인스턴스 조합. 코드와 같은 구조 |
| Dialog (`1953:9013`) | `1953:22846` 외 2 | `dialog.tsx` | headerVariant 3종 ↔ `.Dialog Header` |
| Empty (`1999:15542`) | `1999:15672` | `empty.tsx` | |
| Field (`1953:9016`) | `1953:20683`, `1953:20777` | `field.tsx` | |
| Input File (`1953:9019`) | `1953:18656` | `file-input.tsx` | |
| Item (`1999:10097`) | `1999:10197` | `item.tsx` | |
| Label (`1953:9021`) | `1953:18500` | `label.tsx` | |
| Marker (`2228:14120`) | `2229:15944` 외 2 | `marker.tsx` | |
| Menubar (`2047:14156`) | `2047:14217`, `2047:14210` | `menubar.tsx` | |
| Navigation Menu (`2047:14828`) | `2078:525` | `navigation-menu.tsx` | 매니페스트 노드 `2078:520`은 문서 프레임, 컴포넌트는 `2078:525` |
| Pagination (`1953:9022`) | `1953:17986` | `pagination.tsx` | |
| Progress (`1953:9023`) | `1953:17809` | `progress.tsx` | |
| Radio (`1953:9025`) | `1953:15087` 외 2 | `radio-group.tsx` | |
| Resizable (`1953:9026`) | `1953:15016` | `resizable.tsx` | |
| Select & Combobox (`1953:9034`) | `1953:13582` 외 3 | `select.tsx`, `combobox.tsx` | |
| Separator (`1953:9028`) | `1953:14894` | `separator.tsx` | |
| Skeleton (`1953:9031`) | `1957:49254` 외 3 | `skeleton.tsx` | |
| Slider (`1953:9032`) | `1953:14453`, `1953:14500` | `slider.tsx` | |
| Toggle & Toggle Group (`1999:10681`) | `1999:10837`, `1999:11751` | `toggle.tsx`, `toggle-group.tsx` | 코드 `default`=ghost, `md`=default 별칭 |

## 매니페스트 메모 (Phase 3 반영 후보)

- `figmaNodeId`가 ComponentSet이 아니라 문서 프레임을 가리킴: Popover `1953:17325`, Navigation Menu `2078:520`, Sidebar `2047:13443`, Table `1953:12834`, Data Table `1999:9149`, Context Menu `1953:23516`, Carousel `1953:26877`, Chart `1999:12540`.
- Collapsible `figmaNodeId` = 페이지 ID `1953:9010`.
- 매니페스트에 없는 코드: `code-block`, `native-select`, `typography`(Foundation 페이지에만 연결), `overlay`(비시각), `icons`(Icons 페이지).

## Phase 2 진행

- 결정(2026-12-07): **원본 페이지 직접 수정**, 스토리북 라이트/다크 비교는 보고에서 제외(사이트에서 직접 확인), 배치 순서는 재량.
- 배치 1 완료: Spinner · Switch · Kbd · Textarea · Breadcrumb(변경 없음)
- 배치 2 완료: Avatar · Badge · Button · Tabs · Input OTP
- 배치 3 완료: Native Select(NEW) · Date Picker & Calendar · Drawer · Hover Card(변경 없음) · Sheet
- 배치 4 완료: Dropdown Menu · Input Group(NEW 세트) · Sonner · Tooltip · Carousel
- 배치 5 완료: Chart · Sidebar · Table · Data Table · Scroll Area
- 배치 6 완료: Typography · Collapsible · Popover
- 배치 7 완료: Code Block(NEW 페이지)

### 남은 배치 계획

4. ~~Dropdown Menu · Input & Input Group · Sonner · Tooltip · Carousel~~ ✅
5. ~~Chart · Sidebar · Table · Data Table · Scroll Area~~ ✅
6. ~~Typography · Collapsible · Popover~~ ✅
7. ~~Code Block~~ ✅

## 변수 값 동기화 (2026-12-08)

- 결정: 색 토큰은 **코드 값이 정답**. Figma `shadcn colors` 32개 변수 값을 `src/tokens.css`(라이트/다크)에 맞춤, 36개 모드 값 변경. 다크 primary = 파랑 #3b82f6 (사용자 확인).
- 가능한 값은 `raw tailwind colors` 원시 변수에 alias로 연결. 원시 변수가 없는 7개(success·warning 및 foreground: #00bba7 #ffba00 #fd9a00)는 변수에 값을 직접 입력.
- 32개 변수 code syntax WEB = `rgb(var(--토큰))`.
- 원래 값 백업: `docs/figma-sync/figma-var-backup-2026-12-08.json`.
- 코드에만 있는 토큰(`info`, `tertiary-foreground`, `disabled`, `tooltip`, `backdrop`)은 새 변수 금지 규칙으로 미추가.

## Phase 3 점검 (2026-12-08, 커밋 daee234 기준)

- 통과: manifest·`data-node-id`의 노드 ID 228개 모두 Figma에 존재. 삭제 노드 ID(1953:25893 등) `src/`에 없음. manifest JSON 유효. 배치 5~7 ID 반영 확인.
- 수정 필요 (배치 1~4에서 만든 세트가 manifest에 없음):
  - Input Group `figmaNodeId` 1953:19926(`.Input Decoration` 부속) → `4254:419`(`Additional × State`), 1953:19926은 figmaNodeIds로
  - Tabs + `4247:3361` Tab (line), `4247:4115` Tabs (line) / Sonner + `4254:623` / Tooltip + `4254:819` / Input OTP + `4247:4204`
  - Carousel `figmaNodeId` 1953:26877(문서 프레임) → `1953:26893`, + `4255:211` `.Carousel Dot`, `4255:212` Carousel Dots
  - Navigation Menu `figmaNodeId` 2078:520(문서 프레임) → `2078:525`(코드는 이미 2078:525 사용)
  - Drawer variants `position`/`withInset` → `direction`(Bottom·Top·Left·Right) / `inset`(False·True) — 코드 prop·Figma 축과 일치시킴
- 그대로 둠: Context Menu(Dropdown 인스턴스 조합 프레임), Chart(여러 세트 → figmaNodeIds로 연결), Figma 속성명 끝의 `?`(Checked? 등)와 manifest 키 차이, Hover Card·Menubar·Command·Skeleton(단일 컴포넌트, variants는 코드 상태 기록)

- 재점검 (커밋 0d82ada): 위 수정 8건 모두 반영 확인, diff는 해당 항목만, manifest JSON 유효. **Phase 3 완료.**
