# Figma Stream 파일 — WDS(원티드 디자인 시스템) 사용 현황

> 작성일: 2026-09-07
> 종류: 살아있는 참고 문서 — `/component` 스킬이 매번 이 문서부터 대조하고, 새로 확정되는 매핑을 여기에 추가한다
> 대상 파일: [🌊 Stream](https://www.figma.com/design/3QkxTuGLZkB17pZILTog9L/%F0%9F%8C%8A--Stream) (`fileKey: 3QkxTuGLZkB17pZILTog9L`)

## 배경

`4. 사용자 UI` 페이지(`nodeId: 971:29755`) 안에 있는 `component`라는 이름의 섹션(`nodeId: 985:36615`)은 Stream 팀이 자체적으로 만든 화면 조각(로컬 심볼) 모음이며, WDS 컴포넌트가 아니다. 실제 WDS 컴포넌트는 각 화면 인스턴스 안에 흩어져서 쓰이고 있어, 파일 전체 메타데이터에서 인스턴스 이름을 모아 [Wanted Design System (Community)](https://www.figma.com) 라이브러리(`libraryKey: lk-01f447137a741b37c25896e9a4e109dcb719fa4e54177be9a39d24b8da507c109279c2d1d0533b9943595d7d6a5ea398977f43b5d84e163797965d810ba79b69`)의 `search_design_system` 검색 결과와 이름을 대조해 정리했다.

## 조사 방법 및 한계

1. `get_libraries`로 Stream 파일에 연결된 라이브러리 확인 → WDS(Community), iOS and iPadOS 26 2개가 연결됨.
2. `get_metadata(971:29755)`로 페이지 전체 노드 트리(약 43만자)를 받아 로컬 파일로 저장.
3. 저장된 트리에서 `<instance ...>` 태그만 추출해 이름별로 집계(총 178개 고유 이름, 인스턴스 총 개수 기준).
4. 각 이름을 `search_design_system`(WDS 라이브러리로 스코프 제한)에 검색해 **정확히 같은 이름의 컴포넌트가 WDS에 존재하는지** 대조.

**한계**: `get_metadata`는 인스턴스의 `componentKey`(어느 라이브러리 컴포넌트를 참조하는지 나타내는 고유 키)를 주지 않는다. 그래서 아래 표는 "이름 일치"로 확인한 것이며, 100% 확정하려면 `get_design_context`로 각 인스턴스를 열어 componentKey를 대조해야 한다(아래 "완전 확정 방법" 참고).

## WDS 컴포넌트로 확인됨 (이름 정확히 일치, componentKey까지 확보)

| WDS 컴포넌트 | 파일 내 인스턴스 수 | WDS componentKey |
|---|---|---|
| `Top Navigation/Resource/Contents` | 81 | `fcafe72bb0d975a6a1e6486be86be899e7d93e4a` |
| `Content Badge/Content Badge` | 48 | `2118b972d3ea08f35fb551cc755e41b5adeeb312` |
| `Control/Checkbox` | 42 | `72378cce3669fd4c065f12d01c254c303209d700` |
| `Action Area/Action Area` | 34 | `56b315679e172ceeac7ad64851cb0059ec235ae7` |
| `Control/Radio` | 28 | `8267d231338418aa74450dcfbe1576791540fb2a` |
| `Textinput/Textarea` | 24 | 메인 컴포넌트 Node ID `567:14111` — [문서](https://montage.wanted.co.kr/docs/components/selection-and-input/text-area/design) |
| `Chip/Chip` | 24 | 메인 컴포넌트 Node ID `440:4251` — [문서](https://montage.wanted.co.kr/docs/components/actions/action-chip/design) |
| `Icon/Normal/Location` | 13 | 메인 컴포넌트 Node ID `567:16585` |
| `Icon/Normal/Clock` | 13 | `7b620e5b46b1a467c6f8662fabcde63ce4e73b01` |
| `Page Indicator/Counter` | 12 | `560362b1ebe2ebe05646e66f4eb54a1531f3073d` |
| `Toast/Toast` | 10 | `5e6b6b522ae500ca6cd893ee2c2ffaf378c5c808` |
| `Button/Button` | 9 | `d28f3e22ae96d34ce26fb02977f23fb8084b7f85` |
| `Menu/Resource/Action Area/Trailing Content/Button` | 7 | `b7088257913aa98cea946cc3dc7931ebd544b872` |
| `Divider/Divider` | 7 | `cdef3da5cdbdd1e6f5d5d9efe85280c509b9e614` |
| `Icon/Normal/Circle Info` | 6 | 메인 컴포넌트 Node ID `440:4076` |
| `Icon/Normal/Arrow Right` | 6 | `26812c6481c960486eebf2282d6e12f2d4a133cd` |
| `Tab/Tab` | 4 | `454aa29664579ce983621c8b1c078f3e2e7ddbb0` |
| `Pagination/Dots` | 4 | 메인 컴포넌트 Node ID `445:9563` — [문서](https://montage.wanted.co.kr/docs/components/navigations/pagination-dots/design) |
| `Avatar` (Avatar/Avatar 계열) | 4 | `5885add30e5c5f5048057425d06ee89f263e96dd` |
| `Icon/Normal/Circle Check` | 3 | `bd9f80c38233b8d368cbcb4b8b9dcfa4c14c10b5` |
| `Menu/Menu` | 3 | `b4044d0a6a54bc6f8b10a76b97bfdf46a3978098` |
| `Icon/Normal/Plus` | 2 | `c2b078d8027a89ac207d6f5a1fe4205f9e26242c` |
| `Icon/Normal/Pencil` | 2 | `ddc90ae1926c0277477f233629cd4c186e87426f` |
| `Category/Resource/Chip/Normal/Normal` | 2 | `7a1668f2266cd57a689731ded85b52aa58c39905` |
| `Category/Resource/Chip/Normal/XSmall` | 1 | `73e0f352cd9ac759377854340136cd1f1032b6cb` |
| `Category/Resource/Chip/Alternative/Small` | 1 | `72cee86994b3c3581887be5149c41a59c4b02d93` |
| `Icon/Normal/Calendar` | 1 | `e050124e28e6217eedf243295b6087728acd9edc` |

WDS 컴포넌트만 합산하면 파일 안에서 **약 350회 이상**의 인스턴스가 확인된다(위 표 합계 기준). `Textinput/Textarea`, `Chip/Chip`, `Icon/Normal/Location`, `Icon/Normal/Circle Info`, `Pagination/Dots` 5개는 `get_design_context`로 실제 노드를 열어 WDS 메인 컴포넌트 Node ID(및 3개는 원티드 공식 디자인 시스템 문서 링크)까지 확인해 완전히 확정했다.

## 이후 세션에서 개별 화면 작업 중 추가 확인된 매핑

파일 전체 스캔이 아니라 `/component`로 특정 화면(빌릴게, `1243:73331`)을 구현하면서 `get_design_context`로 열어본 김에 확정한 것들. 인스턴스 수는 파일 전체 기준이 아니라 "이 화면에서 확인됨"이다.

| WDS 컴포넌트 | 확인 경로 | WDS 메인 컴포넌트 Node ID / 문서 |
|---|---|---|
| `Segmented Control/Segmented Control` | 빌릴게 화면 Top Navigation 안 "대여/반납" 토글 | `500:11592` — [문서](https://montage.wanted.co.kr/docs/components/selection-and-input/segmented-control/design) |
| `Icon/Normal/Search` | 빌릴게 화면 Top Navigation 트레일링 아이콘 | `445:5904` |
| `Icon/Normal/Bell` | 빌릴게 화면 Top Navigation 트레일링 아이콘 | `445:13236` |
| `Icon/Normal/Home` | Bottom Nav "홈" 탭(Normal 상태) | `980:35475` |
| `Icon/Normal/Ticket` | Bottom Nav "행사" 탭(Normal 상태) | `980:35529` |
| `Icon/Normal/List` | Bottom Nav "게시판" 탭(Normal 상태) | `980:35703` |
| `Top Navigation/Resource/Leading/Normal/Default` | 아카이빙 목록 화면(`1276:95397`) Top Navigation 뒤로가기 | `440:7986` |
| `Button/Icon/Normal` | 아카이빙 목록 화면 Top Navigation 트레일링 검색 버튼 | `440:7585` — [문서](https://montage.wanted.co.kr/docs/components/actions/icon-button/design) |
| `Icon/Normal/Chevron Left` | 아카이빙 목록 화면 Top Navigation 뒤로가기 아이콘 | `440:7931` |
| `Icon/Normal/Chevron Down` | 아카이빙 목록 화면 연도 필터 "~2023" 칩 트레일링 아이콘 | `487:18965` |
| `Menu/Menu` | 아카이빙 목록 - 이전 연도 드롭다운(`1529:172165`) 연도 목록 | `820:40656` — [문서](https://montage.wanted.co.kr/docs/components/presentation/menu/design) |
| `List Cell/List Cell` | 위 `Menu/Menu` 안의 각 연도 항목 | `445:5923` — [문서](https://montage.wanted.co.kr/docs/components/contents/list-cell/design) |
| `Menu/Menu` (Variant=Normal, Cell Padding=8px) | 열린피드백 "전체" 칩 연도 드롭다운(`1524:167867`) | `820:40657` — 항목 높이 40px(위아래 8px). WDS `MenuItem` 기본 `verticalPadding`은 `medium`(12px → 48px)이라 `verticalPadding="small"`(8px)을 준다 |
| `Top Navigation/Resource/Contents` (타이틀 없는 투명 헤더) | 아카이빙 상세(`1526:171215`) 대표 사진 위 뒤로가기·공유 버튼 | `ScreenHeader variant="floating"` → `TopNavigation variant="floating" background={false}` |
| `Icon/Normal/Share` | 아카이빙 상세 Top Navigation 트레일링 공유 버튼 | `1490:167136` |
| `Page Indicator/Counter` (Size=Small, Alternative=True) | 현장 사진 뷰어(`1526:171364`) 하단 "4 / 23" 카운터 | `471:13818` — [문서](https://montage.wanted.co.kr/docs/components/navigations/page-counter/design), 코드 `PageCounter size="small" alternative` |
| `Icon/Normal/Close` | 현장 사진 뷰어 Top Navigation 트레일링 닫기 버튼 | `445:12096`, 코드 `IconClose` |

코드에서는 `@wanteddev/wds-icon`의 `IconSearch`/`IconBell`/`IconHome`/`IconTicket`/`IconList`/`IconChevronLeft`/`IconChevronDown`으로 대응된다(각각 default export를 `index.d.ts`에서 named export로 재노출). `Segmented Control`은 `@wanteddev/wds`의 `SegmentedControl`/`SegmentedControlItem`으로 대응된다. `Menu/Menu`는 `Menu`/`MenuTrigger`/`MenuContent`/`MenuList`/`MenuItem`으로 대응된다(`MenuItem`이 내부에서 `ListCell`을 렌더링하므로 `List Cell`을 따로 import하지 않는다). `Menu`는 항목을 골라도 자동으로 닫히지 않아 `open`/`onOpenChange`로 직접 닫아야 하고, `MenuContent` 기본 너비가 320px라 Figma 너비와 다르면 `sx`로 맞춘다. Top Navigation의 Leading(뒤로가기)·Trailing 아이콘 버튼은 `TopNavigation`의 `leadingContent`/`trailingContent`에 `TopNavigationButton variant="icon"`으로 넣는다. 단, 아카이빙 상세처럼 사진 위 흰 아이콘 버튼은 `TopNavigationButton`의 `color`가 `primary`/`assistive`만 받아서, 내부에서 렌더링되는 `IconButton`(`variant="normal"`, `size={24}`, `color="semantic.static.white"`)을 직접 쓴다. `Icon/Normal/Share`는 `IconShare`로 대응된다.

아카이빙 목록 화면의 연도 필터 칩(`Chip`, `1276:95404`)과 사진 카드(`Left-Large`/`Left-Medium`/`Right-Small`/`Right-Large`)는 WDS 컴포넌트 설명이 붙어 있지 않은 Stream 로컬 요소다 — 칩 스타일은 아래 "빌릴게 필터 Chip" 반례와 같아서, 최근 연도 칩은 빌릴게·행사와 공용인 `components/ui/FilterChipGroup.tsx`를 그대로 쓴다(이전 연도 드롭다운 트리거만 같은 칩 모양의 로컬 버튼이라 `getFilterChipClassName`을 가져다 쓴다). 코드는 `src/features/archives/components/` 참고.

### `Typography` — 텍스트 스타일은 Figma 인스턴스 스캔에 안 잡혀서 뒤늦게 확인됨

위 표들은 Figma의 인스턴스(컴포넌트) 이름을 스캔해서 만든 거라, Figma에서 텍스트 스타일(Text Style)로만 적용되고 별도 컴포넌트 인스턴스가 아닌 타이포그래피는 이 방식으로는 안 잡힌다. 그래서 지금까지 `text-xs`/`text-[17px]` 같은 Tailwind 값을 화면마다 손으로 맞춰왔는데, `@wanteddev/wds`에 Figma의 이름 있는 타입 스타일(Headline 2/Bold 등)과 정확히 대응하는 `Typography` 컴포넌트가 있다는 걸 뒤늦게 확인했다(`node_modules/@wanteddev/wds/dist/components/typography/style.js`). Bottom Nav 탭 라벨을 `text-xs`(12px)로 잘못 만들었던 것도 실제 Figma 값(Caption 2/Medium, 11px)과 어긋난 채로 남아있다가 이번에 확인됐다.

`variant`+`weight` 조합과 색상 `color` prop 사용법은 `docs/conventions/component-convention.md`의 "타이포그래피" 절 참고. 이후 새 화면을 만들 때는 텍스트 크기를 짐작하지 말고 이 컴포넌트부터 확인한다.

### 반례 — 빌릴게 필터 Chip은 WDS `Chip/Chip`이 아니었다

위 "WDS 컴포넌트로 확인됨" 표에 `Chip/Chip`이 파일 전체 기준 24개 인스턴스로 확정돼 있다고 해서, **다른 화면의 비슷하게 생긴 칩도 자동으로 WDS라고 가정하면 안 된다.** 빌릴게 화면의 카테고리 필터(전체/전자기기/생활잡화/상비약/위생용품)를 처음 구현할 때 이 표만 보고 재조사 없이 WDS `Chip`을 그대로 썼는데, 실제 Figma 스타일(활성 = 연한 파랑 배경 + 파랑 outline, 비활성 = 회색 outline)이 WDS Chip의 기본 활성 스타일(검정 배경)과 달랐다 — Stream이 로컬로 새로 만든 칩이었다. **스타일이 눈에 띄게 다르면, 이름이 같아 보여도 그 인스턴스는 따로 `get_design_context`로 열어 확인한다.** 코드는 `src/features/rental/components/RentalCategoryFilter.tsx` 참고 (plain `<button>` 기반, WDS import 없음).

### Bottom Nav — 구현 시점 판단 결과 (WDS `BottomNavigation` 시도 → 철회)

54번째 줄 아래 "제외됨" 표의 `Bottom Nav` 항목에 "실제 구현 시에는 WDS 코드 컴포넌트를 기반으로 만드는 게 나을 수 있다 — 구현 단계에서 판단"이라고 남겨뒀던 것을, 빌릴게 화면을 처음 조립할 때는 `@wanteddev/wds`의 `BottomNavigation`/`BottomNavigationItem`을 그대로 썼다. **그런데 실제로 써보니 문제가 있었다**: `BottomNavigation`은 기본적으로 iOS 스타일 반투명 배경(`theme.semantic.platform.ios.navigation`)을 쓰고, 게다가 `document.body` 기준 스크롤이 끝에 도달했는지를 감지해서 배경을 아예 투명하게 바꾸는 로직까지 내장돼 있다(`bottom-navigation/style.js`의 `&[data-scroll-end='true']`). 우리 화면은 body가 아니라 헤더/푸터 사이 안쪽 div만 스크롤되는 구조라서 이 감지가 항상 "스크롤 끝"으로 오판했고, `sx`로 배경을 덮어써도 그 규칙의 특이성(attribute selector)이 더 높아서 안 먹혔다.

그래서 **Bottom Nav는 원래 결론(Stream 로컬 컴포넌트)대로 되돌려 `src/components/ui/BottomNav.tsx`를 새로 만들었다.** Figma의 `Bottom Nav` 공통 컴포넌트(`985:39948`, `Selected=Home/Event/Board/Rental` variant)를 `/component`로 다시 열어 확인:
- 비선택(Normal) 상태 아이콘은 4개 다 WDS로 확인됨: `Icon/Normal/Home`, `Icon/Normal/Ticket`, `Icon/Normal/List`(위 표 참고) + `Icon/Normal/Storage`(`980:35839`, 코드 export `IconStorage` — 원래 설명은 "AI 이전 대화 기록 보관함"이지만 글리프가 보관함/사물함 모양이라 빌릴게 탭에 그대로 재사용)
- 선택(Selected) 상태 아이콘 4개는 전부 Figma에서 내려받은 컬러 아이콘(`src/assets/icons/bottom-nav/{home,event,board,rental}-selected.svg`)을 쓴다. `IconHomeFill`/`IconTicketFill`은 `@wanteddev/wds-icon`에 존재하지만 게시판(List)에는 대응하는 Fill 아이콘이 없어서, 4개 전부 통일해서 실제 에셋을 쓰는 쪽을 택했다(하나만 WDS 아이콘 쓰고 나머지 셋만 에셋 쓰면 방식이 갈려서 더 헷갈림).

### `Menu/Resource/Action Area/Trailing Content/Button` — 코드 export가 없어서 `Button` + `sx` 보정으로 대체

위 표에서 componentKey까지 확정된 `Menu/Resource/Action Area/Trailing Content/Button`(빌릴게 카드의 "대여 신청" 버튼)은 `@wanteddev/wds`에 1:1 대응하는 export가 없다. `search_design_system`으로 찾아보면 `Menu/Resource/Action Area/*`가 `Leading Content/Icon`·`Leading Content/Badge`·`Trailing Content/Button`·`Trailing Content/Badge`·`Trailing Content/Icon Button` 등으로 Figma에서만 슬롯별로 잘게 쪼갠 구성 컴포넌트들이라, 코드 쪽엔 이런 이름의 컴포넌트가 따로 없다(리스트 행 컴포넌트인 `ListCell`/`ListCellContent`의 `variant="button"`도 열어봤지만 자체 배경색을 안 입혀서 매칭 안 됨).

대신 `@wanteddev/wds`의 `Button`을 직접 열어보니(`node_modules/@wanteddev/wds/dist/components/button/style.js`) `size="small"`이 padding(`7px 14px`)·`border-radius: 8px`·타이포(`label2`)까지 Figma 스펙과 정확히 일치했다. 다만 `Button`의 공개 variant(`variant: 'solid'|'outlined'` × `color: 'primary'|'assistive'` 4가지 조합)엔 이 버튼의 "옅은 파랑 배경(`#EAF2FE`) + 파랑 텍스트(`#0066FF`)" 조합이 없어서, 그 두 색상만 `sx`로 덮어썼다:

```tsx
<Button color="primary" size="small" variant="solid"
  sx={{ backgroundColor: "var(--color-primary-subtle)", color: "var(--color-primary)" }}>
  대여 신청
</Button>
```

hex를 하드코딩하지 않고 `index.css`의 색상 토큰을 그대로 참조했고, `Button` 자체(접근성 속성, `disabled`/`loading` 상태 처리 등)는 그대로 재사용한다. `src/features/billilge/components/BillilgeItemCard.tsx` 참고.

### 빌릴게 대여 바텀시트 — `Action Area/Action Area`, `Icon/Normal/Circle Info`, 그리고 Time Picker는 의도적으로 WDS를 안 씀

`/component`로 빌릴게 대여 바텀시트(Figma nodeId `1422:57155`, 실제 시트 콘텐츠는 `1422:57176`)를 구현하며 확인된 내용.

- **`Action Area/Action Area` + `ActionAreaButton`**: 버튼 하나(대여 신청하기)만 있는 액션 영역도 `@wanteddev/wds`의 `ActionArea`(기본 `variant="strong"`) + `ActionAreaButton`(기본 `variant="main"`)으로 그대로 재현된다. `ActionAreaButton`의 `main` variant가 내부적으로 `Button`을 `size="large"` `fullWidth` `variant="solid"` `color="primary"`로 렌더링해서 Figma의 파란 통 너비 버튼과 정확히 일치했다(`node_modules/@wanteddev/wds/dist/components/action-area/index.js` 확인). `src/features/billilge/components/BillilgeRentalSheet.tsx` 참고.
- **`Icon/Normal/Circle Info`**: 안내 문구("대여 시작 시간은 최소 5분 뒤부터...") 앞 아이콘. 위 표에서 이미 확정된 매핑 재사용(`@wanteddev/wds-icon`의 `IconCircleInfo`).
- **Time Picker(휠 피커)는 예외적으로 WDS를 쓰지 않기로 결정했다.** `@wanteddev/wds`에 `time-picker` 컴포넌트가 실제로 존재하지만(`node_modules/@wanteddev/wds/dist/components/time-picker/`), 이건 `<input>` 기반 텍스트 필드형 컴포넌트라 Figma가 그리는 iOS 스타일 휠 스크롤 피커(오전/오후·시·분 3열, 가운데 값만 진하게)와는 UI 패턴 자체가 다르다. 사용자가 명시적으로 지정한 [`@ncdai/react-wheel-picker`](https://react-wheel-picker.chanhdai.com)(unstyled core, `WheelPicker`/`WheelPickerWrapper`)로 구현했다:
  - `optionItem`/`highlightItem`/`highlightWrapper` classNames로 텍스트 스타일만 입히고(선택 안 됨: `text-label-disable` 17px medium, 선택됨: `text-label-normal` 18px semibold), Figma의 "Selection Highlight"(3열을 가로지르는 pill 배경, `bg-background-alternative`)는 라이브러리 밖에서 별도 `absolute` div로 얹었다 — 각 컬럼마다 하이라이트 배경을 따로 안 그리기 위해서다.
  - 이 라이브러리의 CSS(`@ncdai/react-wheel-picker/style.css`)도 `@wanteddev/wds/global.css`와 같은 이유로 **반드시 `layer(base)`로 import해야 한다**(`src/index.css`) — 안 그러면 Tailwind 유틸리티가 라이브러리의 unlayered CSS한테 밀려서 `justify-center` 같은 오버라이드가 안 먹는다.
  - 새 토큰 `--color-label-disable`(`--semantic-label-disable` 별칭)을 이때 추가했다. `get_variable_defs`로 확인한 실제 값은 `rgba(55,56,60,0.16)`.

### 행사 신청 폼 — `Control/Checkbox`, `Control/Radio`, `Textinput/Textarea`, `Action Area`, 그리고 문항 제목은 WDS `Label`이 아님

`/component`로 행사 신청서 작성 화면(Figma nodeId `1133:42457`, #25)을 구현하며 확인된 내용. 코드는 `src/features/events/` 참고.

- **`Control/Checkbox` → `Checkbox`, `Control/Radio` → `RadioGroup` + `RadioGroupItem`**: Figma 인스턴스는 `Size=Small`이라 `size="small"`로 쓴다. 둘 다 label prop이 없고 `<button role="checkbox|radio">`로 렌더링되며 `id`를 그대로 넘겨주므로, 옆에 `<label htmlFor={id}>`를 두면 텍스트를 눌러도 선택된다(`Checkbox`의 `bold` prop도 `~ label` 형제 요소를 대상으로 동작하는 구조). `RadioGroup` 루트 스타일에 기대지 않도록 선택지 간격(12px)은 안쪽 wrapper div에서 준다.
- **`Textinput/Textarea` → `TextArea` + `TextAreaContent variant="characterCounter"`**: 카운터는 `children`으로 준 숫자를 최대값으로 쓰고 현재 길이는 TextArea context에서 읽는다(`<TextAreaContent variant="characterCounter">{500}</TextAreaContent>` → `0/500`). `maxLength`는 네이티브 textarea로 그대로 전달돼 실제 입력이 막힌다. 주의할 기본값 두 가지:
  - `minRows` 기본값이 2라 Figma 기본 높이(한 줄, 76px)와 맞추려면 `minRows={1}`. 입력이 늘면 자동으로 칸이 커진다(디자이너 메모 "자동으로 칸이 늘어남"과 일치).
  - `width` 기본값이 부모 폭을 채우지 않는다 — 안 주면 카드 폭의 절반 정도로 렌더링돼서 `width="100%"`를 줬다.
  - 높이 계산용 숨김 textarea(`readonly`, `aria-hidden`)를 하나 더 렌더링한다 — 테스트·자동화에서 `textarea` 셀렉터를 쓸 때 제외해야 한다.
  - 단답형(50자)도 같은 `TextArea`를 쓴다(Figma 텍스트 입력 예시 `1133:43105`의 디자이너 메모).
  - 글자 스타일이 `body1-reading`(16px)으로 고정돼 있고 prop으로 못 바꾼다. Figma 입력 글자·안내 문구는 `Label 1/Reading`(14px)이라(`1658:183424`), `sx`에 `& textarea, & textarea::placeholder { typographyStyle("label1-reading", "regular") }`를 줘서 덮는다(`EventsQuestionField`의 `TEXT_AREA_TYPOGRAPHY`). 위 숨김 textarea도 같은 글자로 높이를 재야 자동 높이가 맞아서 `textarea` 전체를 잡는다. 처음엔 16px 그대로였다가 행사 신청내역(#115) `/figma-check`에서 잡혔다. 신청 폼(`1658:183424`)과 신청내역 상세 둘 다 Figma가 14px다. **WDS를 올릴 때 확인할 곳**: WDS 내부 클래스가 아니라 `textarea` 태그를 잡는 거라 WDS가 textarea를 계속 쓰는 한 유지되지만, 업데이트 뒤 신청 폼 입력 글자가 14px인지·자동 높이가 맞는지 한 번 본다.
- **`Action Area/Action Area` → `ActionArea background` + `ActionAreaButton`**: `background`를 켜면 `::before`가 영역 위로 `margin-y`(20px)만큼 더 올라가 그라데이션 마스크로 스크롤 내용을 흐리게 덮는다(Figma `Gradient/Solid`와 일치). `divider`는 기본값이 `true`지만 `extra` 모드에서만 선을 그려서 일반 모드에는 영향 없다. Figma Action Area(110px = 위 20 + 버튼 56 + 아래 34)는 버튼 아래가 iOS **Bottom Safe Area까지 합쳐 34px**인데 WDS `ActionArea`는 아래 padding 20px만 줘서, 모자란 **14px**을 `bg-background-elevated-normal` div로 따로 붙였다(`BottomSheet`에서 14px을 더한 것과 같은 이유). 처음엔 Safe Area 34px을 통째로 더해서 버튼 아래가 54px로 벌어졌었다 — ActionArea 자체 padding과 겹치는지 먼저 확인한다. 이때 `--color-background-elevated-normal`(`--semantic-background-elevated-normal` 별칭) 토큰을 추가했다.
- **Action Area 메인 버튼 높이**: `ActionAreaButton`(`main`)은 항상 `Button size="large"`(padding `12px 28px` → **48px**)로 그리는데, Figma `┗ Main Action`은 padding `16px 28px`(**56px**)이다. WDS에 56px 크기가 없어서 `sx={{ paddingBlock: "16px" }}`로 세로 padding만 맞췄다(`ActionAreaButton`은 `props.sx`를 내부 `Button` 스타일 맨 뒤에 붙여서 덮어쓰기가 된다). 빌릴게 대여 바텀시트 Figma(`1422:57205`)의 "대여 신청하기" 버튼도 같은 56px 스펙이지만, `BillilgeRentalSheet.tsx`는 아직 `sx` 없이 48px로 렌더링된다(위 "빌릴게 대여 바텀시트" 절의 "정확히 일치" 기록은 높이까지는 대조하지 않은 것으로 보인다).
- **기타(직접 입력) 입력칸은 WDS가 아니라 plain `<input>`**: Figma `Other Option`(`1658:183954`)은 체크박스 아래에 밑줄만 있는 입력칸이라, WDS `TextField`(배경·테두리·12px radius가 있는 박스형)와 생김새가 다르다. 밑줄은 `Primary/Normal` 0.7px(에셋 SVG의 stroke로 확인, `get_variable_defs`만으로는 선 색이 안 나온다). 글자는 `Typography as="input"`으로 Figma `Label 1/Reading - Regular`(`variant="label1-reading"`, 14px·줄 높이 22px)를 받는다(`component-convention.md` 타이포그래피 참고).
- **Top Navigation 뒤로가기**: `TopNavigationButton`에는 back 전용 variant가 없어서(`'text' | 'icon'`) `variant="icon"` + `IconChevronLeft`를 `ScreenHeader variant="normal"`의 `leading`에 넣는다.
- **`Icon/Normal/Clock`, `Icon/Normal/Location`**: 위 표의 기존 매핑 재사용(`IconClock`, `IconLocation`). 색은 `get_variable_defs`로 확인한 `Label/Assistive`(`text-label-assistive`) — 옆 텍스트(`Label/Alternative`)보다 옅다.

#### 반례 — 문항 제목의 필수 `*`는 WDS `Label required`로 대체하지 않았다

WDS `Label`의 `required`는 `*`를 `semantic.status.negative`로 그려서 **색은 Figma(`Status/Negative`, #FF4242)와 같지만**, `*` 크기가 `label1`/medium(14px)으로 고정돼 있어 Figma의 `*`(Body 1/Bold, 16px)와 다르다. 또 Figma의 `Field Label`은 WDS 인스턴스가 아니라 로컬 텍스트 프레임이다. 그래서 문항 제목은 `Typography`(body2/bold) + `*`(`Typography` body1/bold, `color="semantic.status.negative"`)로 직접 조립했다. **색만 보고 WDS 컴포넌트로 판단하지 말고 크기·굵기까지 대조한다.**

## 제외됨 — Stream 자체 로컬 컴포넌트 (WDS 아님)

이름은 비슷해 보여도 WDS 검색 결과에 없거나, `component` 섹션(985:36615)에서 로컬 심볼로 직접 정의된 것들:

- `Rental Item Card`, `RentalHistory-card`, `ApplicationHistory-card`, `Item-card` 계열, `Event-card`, `Q&A Card`, `Notice-card` — Stream 도메인 전용 카드
- `Bottom Nav`, `BottomNav/Icon`, `Locker-button`, `SearchField`, `Floating Button`, `Empty State`, `Modal`, `Modal/ButtonGroup`, `Section-header`, `Top Navigation`(WDS의 `Top Navigation/Resource/Contents`와 다른 별개 로컬 프레임), `divider(new)`, `ProgressBar`, `Native / Home Indicator`, `Native / Bottom Sheet Indicator`
- `Icon/Feedback`, `Icon/Camera`, `Icon/Link`, `Icon/Answer`, `Icon/Question`, `Icon/Activity`, `Icon/Arrow` 및 고데기·알약·후시딘 등 물품 아이콘 — Stream 전용 아이콘 세트 (WDS의 `Icon/Normal/*` 네이밍과 다름)
- `Status Bar - iPhone`, `Home Bar` — WDS가 아니라 별도로 연결된 **iOS and iPadOS 26 (Community)** 라이브러리 소속으로 추정

### 재검증: `Bottom Nav` / `Modal` / `Section-header`

`@wanteddev/wds` 코드 패키지에는 `bottom-navigation`, `modal`, `section-header` 컴포넌트가 실제로 존재해서 이 셋이 WDS일 가능성을 재검토했으나, Figma 쪽 이름으로 다시 검색한 결과 **원래 분류(Stream 로컬)가 맞다**:

- `Bottom Nav` — WDS에는 `Bottom Navigation/Bottom Navigation`이라는 이름으로 존재(componentKey `e0bf6586448b2b496500a76ee51838f44eb562d6`). Stream 파일의 `component` 섹션에는 이와 별개로 `Bottom Nav`라는 **로컬 컴포넌트 셋**이 직접 정의돼 있고(`Selected=Home/Event/Board/Rental` variant), 화면에서 쓰이는 인스턴스 이름도 `Bottom Navigation/Bottom Navigation`이 아니라 `Bottom Nav`다. 즉 디자이너가 WDS 컴포넌트를 안 쓰고 로컬로 새로 만든 것.
- `Modal` — WDS 라이브러리에서 "Modal"로 검색해도 이름이 일치하는 컴포넌트가 없음(가장 가까운 결과가 무관한 `Icon/Normal/Medal`). Stream 파일의 `Modal`/`Modal/ButtonGroup`은 `Circle Exclamation=on/off`, `Style=Default/Negative` 같은 Stream 전용 variant를 가진 로컬 컴포넌트 셋.
- `Section-header` — WDS 라이브러리에서 "Section Header"로 검색해도 결과 0건. Stream 파일 안의 로컬 컴포넌트.

**주의**: 이건 "Figma 디자인 파일이 어떤 컴포넌트를 참조하고 있는가"에 대한 결론이지, "코드에서 무엇을 써야 하는가"와는 다른 질문이다. `wds`의 `Modal`/`BottomNavigation`/`SectionHeader` 코드 컴포넌트는 여전히 존재하므로, 실제 구현 시에는 (디자인이 로컬로 그려졌더라도) WDS 코드 컴포넌트를 기반으로 만드는 게 나을 수 있다 — 이건 구현 단계에서 별도로 판단할 문제.

## 완전 확정 방법 (필요 시)

이름 대조가 아니라 100% 확정하려면, 확인하고 싶은 인스턴스의 `nodeId`를 알아낸 뒤 `get_design_context(fileKey, nodeId)`를 호출해 응답에 포함된 componentKey를 위 표의 WDS componentKey와 직접 비교하면 된다. 또는 Figma 앱에서 인스턴스 선택 → 우측 패널 "Instance of" → 라이브러리 아이콘 클릭으로도 즉시 확인 가능하다.

## 행사 목록 화면(`1243:70854`) 구현 중 확정된 매핑

| WDS 컴포넌트 | 코드 export | 확인 내용 |
|---|---|---|
| `Content Badge/Content Badge` | `ContentBadge` | 메인 컴포넌트 Node ID `445:5656` — [문서](https://montage.wanted.co.kr/docs/components/contents/content-badge/design) |
| `Divider/Divider` | `Divider` | `color`에 토큰 문자열을 넘긴다(`color="semantic.line.normal.alternative"`). Figma의 `divider(new)`가 이 값(`rgba(112,115,124,0.08)`, 1px)이라 로컬로 선을 그리지 않고 WDS를 쓴다 |

### `ContentBadge`의 accent/neutral 분기가 Figma 구조와 1:1로 맞는다

Figma의 Content Badge는 상태에 따라 배경 처리 방식이 두 가지다 — "accent 색을 8% 오퍼시티 레이어로 깐 것"(모집중·모집예정)과 "이미 알파가 포함된 `Fill/Normal`을 그대로 쓴 것"(모집종료). 한 가지 방식으로 뭉뚱그리면 색이 틀어지는데, `ContentBadge`의 `color` prop이 정확히 이 둘로 갈린다(`content-badge/style.js`의 `contentBadgeColorStyle`):

- `color="accent"` + `accentColor` → `background: addOpacity(accentColor, opacity[8])`, 글자는 `accentColor` 원색
- `color="neutral"` + `neutralColor` → `background: theme.semantic.fill.normal`, 글자는 `neutralColor`

`size="small"`도 Figma 스펙(`padding: 4px 6px`, `caption1/medium`)과 그대로 일치한다. 실제로 쓴 토큰:

| 상태 | props | 실측 결과 |
|---|---|---|
| 모집중 | `color="accent" accentColor="semantic.accent.foreground.redOrange"` | `rgba(245,90,0,0.08)` / `#F55A00` |
| 모집예정 | `color="accent" accentColor="semantic.accent.foreground.cyan"` | `rgba(0,152,178,0.08)` / `#0098B2` |
| 모집종료 | `color="neutral" neutralColor="semantic.label.alternative"` | `rgba(112,115,124,0.08)` / `rgba(55,56,60,0.61)` |

### `Button`의 `size="small"` 타이포는 버튼이 아니라 `& > span`에 걸린다

`button/style.js`의 `small` 분기는 `& > span { typographyStyle("label2", fontWeight) }` 형태라, `getComputedStyle(button).fontSize`를 재면 상속값 16px이 나오고 실제 글자는 안쪽 span의 13px이다. 검증할 때 버튼 엘리먼트를 재면 틀린 결론이 난다.

또한 행사 카드 CTA는 빌릴게 카드와 달리 `sx` 보정이 필요 없다. Figma의 비활성 상태 색(`Interaction/Disable #F4F4F5` + `Label/Assistive`)이 WDS `Button`의 `&[aria-disabled='true']` 블록과 그대로 같아서 `disabled` prop만 주면 된다.

### 헤더 아래 "Tool" 영역은 화면이 직접 그린다 — `ScreenHeader`는 받지 않는다

행사 화면 헤더(`1765:70732`)는 **로컬 `Top Navigation`(`1765:70665`, 0~56)** 과 **형제 노드인 `Segmented Control`(`1765:70708`, y=56 x=20 w=335 h=32)** 로 나뉜다. 예전에는 WDS `Top Navigation/Resource/Contents` 하나가 내부 `Tool` 슬롯까지 품은 높이 88짜리 인스턴스였는데, 디자인이 바뀌면서 둘로 분리됐다(`ScreenHeader`의 display variant가 WDS를 떠나 로컬 마크업이 된 것과 같은 변경). 빌릴게(`1765:71192`)도 프레임 이름까지 같은 동일 구조다.

Tool 영역은 `88 - 56 - 32 = 0`, 즉 **위아래 여백이 없다.** 세로 패딩을 주면 토글과 그 아래 필터 행이 함께 밀린다. 가로는 x=20이라 `px-5`로 맞춘다.

**배치는 화면 본문 최상단에 `shrink-0`으로 한다.** 한때 `ScreenHeader`에 `toolbar` prop을 두고 헤더가 같이 들고 있었는데 제거했다. 근거가 두 가지였고 둘 다 성립하지 않았다:

1. *"WDS API를 쓰는 것이다"* — WDS `TopNavigation`에 `toolbar?: ReactNode`("Area attached below the navigation")가 실제로 있다. 그런데 `ScreenHeader`의 `display` variant는 로컬 마크업으로 바뀌면서 WDS `TopNavigation`을 안 쓰게 됐고, `normal` variant는 WDS를 쓰지만 `toolbar`를 넘기지 않았다. 즉 **WDS의 그 prop은 한 번도 안 쓰였고**, 남은 건 우리가 만든 슬롯뿐이었다.
2. *"본문에 두면 스크롤 경계가 화면마다 달라진다"* — 측정으로 반박됐다. 헤더 슬롯이든 본문이든 양쪽 다 `shrink-0`이고 실제 스크롤은 그 아래 `overflow-y-auto` 목록에서만 일어난다. 뷰포트를 줄여 끝까지 스크롤(빌릴게 1365px / 행사 80px)해도 타이틀·툴·필터 top이 1px도 움직이지 않았다.

임의의 `ReactNode`를 받는 슬롯은 `ScreenHeader`가 내용을 판단할 수 없어 패스스루 컨테이너가 되고, 화면마다 존재 여부가 달라지면서 책임 범위가 타이틀 + 트레일링 아이콘을 넘어 계속 넓어진다(제거 시점에 이미 행사·게시판 2개 화면이 쓰고 있었다). 세 화면(행사·게시판·빌릴게)을 본문 배치로 통일했고, 이동 전후 렌더 결과는 세 화면 모두 픽셀 단위로 동일했다.

### 필터 칩 반례가 행사 화면에서도 확인됐다

위 "빌릴게 필터 Chip은 WDS `Chip/Chip`이 아니었다" 항목과 같은 결론이다. 행사 화면의 상태 필터 칩(전체/모집중/모집예정/모집종료, `1243:70862`)도 `get_design_context`로 열어보니 원본이 Stream 로컬 컴포넌트 `1016:55355`였고, 스타일도 빌릴게 카테고리 필터와 완전히 동일했다(활성 = `Blue/95` 배경 + `Primary/Normal` 외곽선·글자). 두 화면이 같은 칩을 쓰는 게 확인돼 `src/components/ui/FilterChipGroup.tsx`로 공용화했다.

### 미해결: WDS Navigation 행이 Figma보다 8px 높다

Figma의 `Navigation` 프레임은 56px(패딩 16 + 내부 24)인데, 타이틀 텍스트(32px)가 24px짜리 `Section` 위로 오버플로우되도록 배치돼 있다. WDS `TopNavigation`은 이 32px을 행 높이에 그대로 더해서 64px이 된다. 그 결과 헤더 아래 모든 요소가 8px씩 내려간다. **홈·빌릴게를 포함한 모든 화면에 공통으로 해당**하며(빌릴게 헤더도 실측 64px), 특정 화면에서 고칠 문제가 아니라 `ScreenHeader` 차원에서 판단할 사안이라 별도로 남겨둔다.

## 게시판 - 공지 화면(`1256:81776`) 구현 중 확정된 매핑

| WDS 컴포넌트 | 확인 경로 | WDS 메인 컴포넌트 Node ID / 문서 |
|---|---|---|
| `Tab/Tab` | 게시판-공지 화면 상단 전체/일반 공지/제휴 공지 탭 | `440:7593` — [문서](https://montage.wanted.co.kr/docs/components/navigations/tab/design). 코드 export는 `Tab`(컨텍스트)+`TabList`+`TabListItem` 3개 조합(`TabItem` 같은 단일 export 아님) — `node_modules/@wanteddev/wds/dist/components/tab/`에서 확인 |

"공지"/"열린피드백" 2단 타이틀(Figma `Board Title`, nodeId `1256:81792`)은 새로 컴포넌트를 만들지 않고 `ScreenHeader`의 `ScreenHeaderToggleTitle`(`title={{ options, activeIndex }}`)을 그대로 썼다 — 정확히 이 패턴을 위해 만들어진 슬롯이다.

### 반례 — 고정 핀 아이콘은 `Icon/Normal/Pin`(WDS)이 아니었다

`search_design_system`으로 "Icon/Normal/Pin" 이름이 WDS 라이브러리에 있는 걸 확인하고 한 번은 WDS로 판단했었다. 그런데 `/figma-check`로 재검증하며 해당 인스턴스(`1256:76326`)의 실제 SVG 에셋을 직접 열어보니, `wds-icon`의 `IconPin`/`IconPinFill`(둘 다 똑바로 선 압정 모양, `currentColor` 상속)과 달리 **기울어진 압정 모양 + `#0066FF` 고정 fill**이 박힌 별개의 도형이었다 — `get_design_context` 응답의 "Component descriptions"에도 이 아이콘 항목이 아예 없었는데(있었다면 처음부터 알아챘을 것) 그때는 놓치고 이름 매칭만 믿었다. **이름이 WDS 컴포넌트와 같아도, `search_design_system` 이름 매칭만으로 확정하지 말고 이 문서의 "완전 확정 방법"(실제 SVG/컴포넌트 설명 대조)까지 거쳐야 한다.** 코드는 실제 Figma SVG를 그대로 받아 `src/assets/icons/pin.svg` + `src/features/notices/components/NoticesCard.tsx` 참고.

### 참고 — Notice-card 사이 구분선은 `divider(new)`가 아니라 WDS `Divider`를 쓴다

133번째 줄 아래 "제외됨" 표에는 `divider(new)`가 Stream 로컬로 남아있지만, 161번째 줄 "행사 목록 화면" 절에서 이미 확인했듯 이 값(`rgba(112,115,124,0.08)`, 1px)은 WDS `Divider`의 `color="semantic.line.normal.alternative"`와 정확히 같다. 게시판-공지 화면도 같은 값이라 로컬 div 대신 `Divider`를 그대로 썼다(`src/features/notices/NoticesListScreen.tsx`). "제외됨" 표의 `divider(new)` 항목은 이름 기준 분류일 뿐 실제 코드 구현은 이 절을 따른다.

## 행사 상세(`1133:42433` 모집중 / `1156:53992` 모집예정)·행사 목록 empty(`1165:62713`) 구현 중 확정된 매핑

| WDS 컴포넌트 | 확인 경로 | 코드 export / 비고 |
|---|---|---|
| `Page Indicator/Counter` | 행사 상세 Hero 우하단 `1/7` | `PageCounter` — 폴더명이 `page-counter`라 Figma 이름(`Page Indicator/...`)과 다르다. props는 `totalPages: number`(필수)·`currentPage: number`·`size: 'small' \| 'medium'`로 숫자를 받는다(Figma는 문자열 variant) |

### `ContentBadge`의 `size`는 화면마다 다르다 — 목록 `small`, 상세 `medium`

같은 Content Badge인데 Figma 스펙이 화면별로 갈린다. `content-badge/style.js`의 size 분기와 1:1로 맞는다:

| 화면 | Figma 스펙 | `size` | WDS 실제 값 |
|---|---|---|---|
| 목록 카드 | padding 4/6, Caption 1/Medium(12px) | `small` | `padding: 4px 6px` + `caption1/medium` |
| 상세 | padding 5/8, Label 2/Medium(13px) | `medium` | `padding: 5px 8px` + `label2/medium` |

상태→색 매핑(accent/neutral)은 두 화면이 같아서 `src/features/events/components/EventsStatusBadge.tsx`로 모았다. 매핑을 카드·상세 두 곳에 적지 않기 위한 것이고, 화면별로 다른 건 `size` prop뿐이다.

### Empty State는 여전히 Stream 로컬 — WDS `FallbackView`를 검토했지만 스펙이 다르다

WDS에 `FallbackView`/`FallbackViewImage`/`FallbackViewContent`/`FallbackViewText`/`FallbackViewButton`이 있어 구조(일러스트 + 타이틀·설명 + 버튼)가 Figma `Empty State`와 같다. 그래서 "제외됨" 표의 로컬 분류를 재확인했는데, 실측값이 어긋난다:

| 항목 | WDS `FallbackView` | Figma `1165:62725` |
|---|---|---|
| 일러스트 폭 | 128px / 160px | 81px 박스 안 71×70.109 |
| 상하 패딩 | 80px / 160px (`padding` variant) | 없음(부모가 가운데 정렬) |
| 컨테이너 폭 | 335 / 400 | 203px |
| 타이틀 색 | `label.normal` | `label/neutral` |

내부 패딩·폭·색을 오버라이드해야 맞출 수 있어서(`component-convention.md` "WDS 컴포넌트 내부를 임의로 오버라이드하지 않는다") 바깥 레이아웃만 로컬로 짜고 내부 요소(`Typography`, `Button`)는 WDS로 채웠다. 행사·열린피드백·알림·검색·사물함이 각자 만들어 쓰던 것을 #147에서 공용 `src/components/ui/EmptyState.tsx` 하나로 합쳤다 — 그림·제목·설명·버튼을 받고, 화면마다 다른 점은 `descriptionWeight`(행사 목록만 Medium)·`action.variant`(행사 outlined / 열린피드백 solid)·`titleVariant`(사물함 배정 상태만 body2)로 고른다. 그림 자리는 81px로 통일했다(알림·검색은 Figma가 80px이라 1px 차이).

### Empty State 버튼은 `Button variant="outlined" color="assistive"`가 정확히 일치한다

Figma 버튼(`1165:62920`)은 투명 배경 + `Line/Normal/Neutral` 1px 보더 + `Label/Normal` 글자 + Label 2(13px)다. `button/style.js`의 `variant === "outlined" && color === "assistive"` 분기가 `background-color: transparent` / `box-shadow: inset 0 0 0 1px line.normal.neutral` / `color: label.normal`로 그대로 같고, `size="small"`이 padding 7/14·radius 8·label2를 준다. `sx` 보정이 필요 없다.

### 본문 긴 글은 `Typography variant="label1-reading"`

Figma의 `Label 1/Reading - Regular`(14px, line-height 1.571)는 `label1`(1.429)과 다른 별개 변형이다. `TypographyVariant`에 `label1-reading`·`body1-reading`·`body2-reading`이 따로 있으니 Figma 이름에 "Reading"이 붙으면 이쪽을 쓴다. `label1`로 쓰면 줄간격이 좁아진다.

### 행사 상세의 오버레이 헤더는 `ScreenHeader`를 쓰지 않는다

Figma 상세는 뒤로가기 버튼이 Hero 이미지 **위에 떠 있는** 오버레이다(`Top Navigation/Resource/Contents`가 `top: 54`에 absolute로 얹혀 있고 Hero는 `top: 0`부터 시작). `ScreenLayout`의 헤더 슬롯은 본문 위에 자리를 차지하는 구조라 이 배치를 만들 수 없다.

`useScreenHeader`를 호출하지 않으면 슬롯이 `null`(0px)로 남으므로(`useScreenHeader`가 unmount 시 `setHeader(null)`을 한다), 상세 화면은 훅을 아예 호출하지 않고 Hero 안에 `absolute`로 `TopNavigationButton variant="icon"` + `IconChevronLeft`를 얹는다. 버튼 자체는 WDS를 그대로 쓴다.

`ScreenHeader`에 `overlay` prop을 추가하는 방안도 검토했지만(슬롯을 `absolute inset-x-0 top-0 z-10`으로 띄우면 가능 — `ScreenLayout` 프레임이 `relative`다) 공용 컴포넌트가 다른 화면에 영향을 주는 변경이라 로컬로 뒀다.

**후기(공지 상세에 같은 패턴이 실제로 생김)**: 이후 공지 상세에도 같은 오버레이 헤더가 필요해졌는데, `ScreenHeader`가 아니라 `PhotoGallery`(아래 "PhotoGallery" 절 참고) 쪽에 `overlay` prop을 둬서 해결했다 — 뒤로가기 버튼이 이미지 영역에 종속된 오버레이라, `ScreenHeader`(헤더 슬롯 전체를 관장) 대신 사진 갤러리 컴포넌트가 자기 위에 뭘 얹을지를 결정하는 게 더 자연스러웠다. 공지 상세는 사진이 있을 때만 이 오버레이를 쓰고(`useScreenHeader(notice?.hasThumbnail ? null : <ScreenHeader ... />)`), 사진이 없으면 기존처럼 `ScreenHeader`로 되돌아간다.
## 행사 신청 제출 실패 토스트(`1450:93026`) 구현 중 확정된 매핑

| WDS 컴포넌트 | 코드 export | 확인 내용 |
|---|---|---|
| `Toast/Toast` | `Toast` + `ToastContainer` + `ToastIcon` + `ToastContent` | 메인 컴포넌트 Node ID `516:23034` — [문서](https://montage.wanted.co.kr/docs/components/feedback/toast/design). Figma 인스턴스 내부 구조(Background 2겹 / Container / Content / Icon / Message)가 WDS 구현(`toast/style.js`)과 1:1로 대응한다 |

스타일은 손댈 게 없었다. Figma와 WDS 기본값이 그대로 같다 — `padding: 11px 16px`, `border-radius: 12px`, `backdrop-filter: blur(32px)`, 배경 `Inverse/Background @52%` + `Primary/Normal @5%` 2겹, 본문 `Body 2 Bold`(15px SemiBold) `Static/White @88%`, 아이콘-문구 간격 8px. 실측도 Figma와 같은 335×54였다.

대신 **아이콘과 배치 두 가지는 우리가 넘겨야 했다.**

### 1. `variant="negative"`의 기본 아이콘은 Figma와 다르다 (X ≠ 느낌표)

`toast/constants.js`의 `toastIconComponent.negative`는 `IconCircleCloseFill`(X 표시)인데 Figma는 `Icon/Normal/Circle Exclamation`(느낌표)다. 색은 둘 다 `Atomic/Red/60`(#FF6363)으로 같다. 그래서 `ToastIcon`에 children으로 `IconCircleExclamationFill`을 직접 넘긴다.

이때 **흰 바탕을 같이 깔아야 한다.** WDS `*Fill` 아이콘의 안쪽 기호는 칠한 게 아니라 뚫린 자리(`fill-rule: evenodd`)라, 반투명한 토스트 배경 위에서는 느낌표가 하얗게 보이지 않고 배경이 그대로 비친다. WDS 기본 아이콘도 같은 이유로 `toastCircleIconWrapperStyle`에서 `::before`로 8×10 흰 pill을 뒤에 깐다 — 직접 넘길 때는 그 처리가 빠지므로 우리가 같은 걸 넣는다. Figma도 아이콘 안에 `Filler`(Static/White) 레이어를 같은 목적으로 두고 있다.

`variant="cautionary"`(사물함 선택 불가 토스트 `2212:160680`)는 기본 아이콘이 Figma와 같다 — 둘 다 `Triangle Exclamation` + `Atomic/Orange/60`(#FFA938)이라 `positive`처럼 `ToastIcon`을 비워 둔다. 다만 WDS는 cautionary만 `role="alert"`로 그려서(나머지는 `status`) 스크린리더가 바로 끼어들어 읽는다.

### 2. 기본 배치·최소 폭이 375 프레임 밖을 전제로 한다

- `container` 기본값이 `#wds-region-manager-bottom`이라, 그대로 쓰면 앱 프레임이 아니라 브라우저 화면 하단에 붙는다 → `disablePortal`로 끄고 화면 포털(`useScreenSheetPortal`)에 직접 그린다.
- 폭에 `min-width: 356px`(`breakpoint.sm` 이상)이 걸려 있는데, 그 기준이 앱 프레임이 아니라 **브라우저 창**이다. 데스크톱에서 보면 375px 프레임(좌우 20px 여백 기준 335px)을 넘친다 → 같은 미디어 쿼리 안에서 `minWidth: 0`으로 되돌린다. 평평한 `sx={{ minWidth: 0 }}`는 안 먹는다(emotion이 중첩 미디어 쿼리 블록을 평 선언보다 뒤에 붙여서 `min-width: 356px`가 이긴다).

코드는 `src/components/ui/ScreenToast.tsx`. 화면 위에 토스트를 띄우는 자리는 앞으로도 같을 것이라 공용으로 뒀다.
떠 있는 시간은 WDS Toast 기본값 3초(`duration="short"`)이고 `"long"`은 5초다(16초는 Snackbar의 long이다). 읽고 옮겨 적어야 하는 문구(복사가 막혔을 때의 학생회비 계좌번호)는 ms 숫자로 길게 준다(15초).
메인 버튼 아래 텍스트 버튼이 하나 더 쌓인 화면(`ActionArea variant="strong"` — 학생회비 송금 확인·송금 후 복귀 안내)에서는 기본 위치(아래에서 100px)면 토스트가 메인 버튼을 28px 가린다. `aboveStackedActions`를 켜면 152px로 올라가 메인 버튼과의 간격이 버튼 하나일 때와 같은 24px이 된다(텍스트 버튼 44px + 간격 8px만큼).

## 행사 신청 완료 화면(`1712:192283`) 구현 중 확정된 매핑

| WDS 컴포넌트 | 코드 export | 확인 내용 |
|---|---|---|
| `Action Area/Action Area` (버튼 2개 가로) | `ActionArea variant="neutral"` + `ActionAreaButton` | 버튼 둘을 가로로 12px 간격, `flex: 1 1 0`으로 반반 나누는 게 WDS 기본 동작이라 감싸는 레이아웃이 필요 없다(`action-area/style.js`의 `actionButtonCancel`) |

### 왼쪽 "신청내역 보기"는 `variant="alternative"` 기본값(outlined)이 아니다

`ActionAreaButton variant="alternative"`는 `Button variant="outlined" color="primary"`(파란 테두리)로 그려지는데, Figma는 `Fill/Normal`(rgba(112,115,124,0.08)) 배경에 `Label/Neutral` 글자인 **solid assistive**다. WDS가 이런 경우를 위해 열어둔 `buttonVariant`/`buttonColor` prop으로 넘겼다 — 컴포넌트 내부를 건드리지 않는 방법이다. 세로 padding은 WDS가 12px(48px)인데 Figma Main Action이 16px(56px)이라 신청 폼과 같은 이유로 `sx`에서 맞춘다.

### 같은 "Event Summary" 카드인데 화면마다 타이포·배경·간격이 다르다

신청 폼(`1658:183393`)과 완료 화면(`1712:192310`)은 이름도 구조도 같은 카드지만 값이 다르다.

| | 신청 폼 | 완료 화면 |
|---|---|---|
| 배경 | `Background/Normal/Normal`(흰색) | `Background/Normal/Alternative`(#F7F7F8) |
| 행사명 | Heading 2/Bold 20px (`variant="heading2"`) | Headline 2/Bold 17px (`variant="headline2"`) |
| 메타 줄 간격 | 6px | 4px |
| 일러스트 | 있음 | 없음 |

화면 배경이 서로 반대라 카드 배경도 뒤집힌 것이다. 한 컴포넌트(`EventsSummaryCard`)에 `tone="normal" | "alternative"`로 묶었다 — 세 가지가 항상 같이 움직이는 한 벌이라 prop 하나로 충분하다. **WDS Typography에 17px은 `headline2`다**(`heading2`는 20px) — 이름이 비슷해서 헷갈리기 쉬운데, 처음엔 완료 화면에도 `heading2`를 써서 카드가 Figma보다 4px 높았다(실측 108px, Figma 104px).

### Circle Check(`1712:192849`)는 WDS 아이콘이 아니라 모션이 붙은 로컬 도형

`IconCircleCheckFill` 같은 WDS 아이콘이 아니다 — 72px 프레임 안에 60px `Primary/Normal` 원과 흰 체크 선이 따로 있고, 진입할 때 원이 튀어오르며 커지고(back-out) 체크 선이 그려진다(path trim). `get_design_context`의 Component description도 "System Check"뿐이고 montage 문서 링크가 없어서 WDS가 아닌 게 확정된다.

모션은 `src/assets/lottie/common/complete-check.json`(LottieFiles 플러그인 export)을 `LottieLight`로 재생한다 — 처음엔 `get_motion_context` 값을 보고 SVG path와 키프레임을 손으로 옮겼지만, 디자이너가 모션을 고칠 때마다 같은 노동이 반복돼서 Lottie로 바꿨다(`component-convention.md` "모션 (Lottie)" 참고). 코드는 `src/components/ui/CompleteCheck.tsx`(사물함 신청 완료와 공용).

### 행사 신청 중 마감 화면(`1133:43431`)도 같은 뼈대다

완료 화면과 구조가 같다 — 닫기(X)만 있는 `TopNavigation`, 그 아래 104px 간격, 가운데 일러스트 + 2줄 문구, 하단 Action Area. 다른 점은 버튼이 하나라서 `ActionArea`를 기본값(`variant="strong"`, 세로 배치)으로 쓰고 신청 폼과 같은 `sx={{ paddingBlock: "16px" }}` 보정만 한다는 것뿐이다. 자물쇠 일러스트(`1133:43439`)는 WDS 아이콘이 아니라 Figma 로컬 도형이라 SVG를 그대로 받아 `src/assets/icons/common/document-lock.svg`로 커밋했다(62.963×72.317). 사물함 신청 오류 화면도 같은 그림이라 공용 폴더에 둔다. 이 화면 구조는 지금 공용 `ResultScreen`이 갖는다.

### 제출 중 로딩 화면(`1133:43453`)에서 WDS는 `Typography`뿐이다

문서 일러스트와 체크 항목 3줄은 전부 Figma 로컬 도형이고(WDS 아이콘 아님), 3.4초 루프 모션이 붙어 있다(`Loading / Document Review`, 1133:44260). 이 일러스트 전체를 `src/assets/lottie/common/submitting.json`으로 받아 `LottieLight`로 재생한다 — 처음엔 path trim을 SVG로 인라인하고 문서 본체만 svg로 받았지만 Lottie로 바꿨다(`component-convention.md` "모션 (Lottie)" 참고).

LottieFiles export 원본(`Loading Content`)에는 문구 2줄도 벡터 도형으로 들어 있는데 그 레이어는 빼고 쓴다 — 문구 2줄은 WDS `Typography`(`heading1` 22px / `label1` 14px)로 그려야 스크린리더가 읽고 타이포 토큰도 따라간다. 코드는 `src/components/ui/SubmittingOverlay.tsx`(사물함 신청 중과 공용, 문구는 prop).

## 공지 상세 화면(`1256:81842`, `1256:81856`) 구현 중 확정된 매핑

| WDS 컴포넌트 | 확인 경로 | WDS 메인 컴포넌트 Node ID / 문서 |
|---|---|---|
| `Page Indicator/Counter` | 공지 상세 이미지 갤러리 우하단 "1/7" 카운터 | `471:13818` — [문서](https://montage.wanted.co.kr/docs/components/navigations/page-counter/design). 코드 export는 `PageCounter`(`totalPages`/`currentPage`/`size`/`alternative` props, `node_modules/@wanteddev/wds/dist/components/page-counter/`에서 확인) |

- `Content Badge`의 accent 색 분기(일반=`semantic.accent.foreground.blue`, 제휴=`semantic.accent.foreground.redOrange`)는 행사 화면의 `ContentBadge` accent 판단과 같은 구조라 재조사 없이 그대로 적용했다.
- 뒤로가기는 행사 신청 화면과 동일하게 `ScreenHeader variant="normal"`의 `leading`에 `TopNavigationButton`+`IconChevronLeft`를 넣는다("Top Navigation 뒤로가기" 절 참고). 공지 상세는 타이틀이 헤더가 아니라 본문(Title Details)에 있어서 `title` prop은 생략한다.
- 이미지 갤러리 배경은 실제 공지 사진 API 전까지 `bg-thumbnail-placeholder`(행사 카드와 동일 토큰)를 그대로 재사용했다.

### PhotoGallery — 공지·행사 상세가 공유하는 사진 갤러리(스와이프+호버 화살표는 WDS에 없는 Stream 자체 구현)

사진이 여러 장일 때 가로 스크롤 스냅으로 넘기는 갤러리를 `src/components/ui/PhotoGallery.tsx`로 공통화해서 공지 상세·행사 상세가 같이 쓴다(도메인 무관 공용 UI라 `features/`가 아니라 `components/ui/`에 둔다 — `coding-style.md` "폴더 구조" 기준).

- **WDS로 확인된 부분**: 우하단 카운터는 `PageCounter`(위 표), 화살표 아이콘은 `wds-icon`의 `IconChevronLeft`/`IconChevronRight`.
- **Stream 자체 구현(WDS 대응 없음)**: 가로 스크롤 스냅 트랙(`snap-x snap-mandatory`)과 호버 시에만 뜨는 원형 화살표 `<button>`은 Figma 디자인에도, WDS 컴포넌트 목록에도 없다. Figma는 "1/7" 카운터만 정의하고 화살표로 넘기는 인터랙션 자체가 없어서(스와이프만 전제) Stream이 웹 전용으로 새로 추가했다. 화살표는 `[@media(hover:hover)]:flex`로만 보이게 해서 터치 기기(hover 자체가 없음)에서는 항상 `hidden`으로 남고 스와이프로만 넘어간다.
- **`overlay` prop**: 뒤로가기 버튼처럼 이미지 위에 얹는 오버레이를 화면마다 다르게 넘긴다. 공지 상세는 사진이 있을 때만 오버레이를 쓰고, 행사 상세는 항상 오버레이만 쓴다(위 "행사 상세의 오버레이 헤더는 `ScreenHeader`를 쓰지 않는다" 절 후기 참고).
- **슬라이드 비율은 Figma 리터럴 값과 다르다**: Figma는 공지·행사 상세 둘 다 `Image Gallery`/`Hero Media` 프레임이 `h-[375px]` **고정 픽셀**이다(375px 폭 프레임 기준값이고 반응형 variant는 없음). 코드는 `slideClassName="aspect-square"`로 폭에 비례하게 만들었다 — 데스크톱 컬럼(480px)에서 고정 375px 높이로 두면 정사각형 사진이 1.28:1로 눌려 보이기 때문에(`/figma-check`로 2026-09-23 확인), 실사진을 담는 영역이라는 이유로 의도적으로 벗어났다. `ScreenLayout.tsx`의 "폭에 맞춰 같이 움직이는 고정 px 예외" 목록에 세 번째로 올라가 있다.

### 반례 — `Content Badge`의 `size`는 화면마다 실측해야 한다(행사 카드의 `size="small"`을 그대로 베끼면 안 됨)

처음엔 행사 카드(`EventsCard`)가 `size="small"`을 쓰길래 재측정 없이 그대로 가져다 썼는데, `/figma-check`로 실측하니 이 화면의 뱃지는 padding `8px 5px`+`Label 2/Medium`(13px)로 WDS `size="medium"`(`content-badge/style.js`: `medium`=`padding: 5px 8px`+`label2`, `small`=`padding: 4px 6px`+`caption1`)과 일치했다 — Figma 인스턴스 자체의 radius만 8px로 `medium`의 10px과 다른데(`small`의 radius와 우연히 같음), padding·타이포가 다수 일치하는 쪽을 기준으로 `medium`으로 정정했다(radius 2px 차이는 WDS 내부 오버라이드 금지 원칙상 그대로 둔다). **같은 컴포넌트라도 화면마다 실측 없이 옆 화면의 prop 값을 그대로 베끼면 안 된다** — "빌릴게 필터 Chip" 반례와 같은 종류의 실수.

## 빌릴게 반납 화면(`1133:49973`) 구현 중 확정된 매핑

- **`RentalHistory Card` 사이 구분선도 위 절과 같은 값**이라 `Divider`(`color="semantic.line.normal.alternative"`)를 재사용했다. `/figma-check`에서 처음엔 raw `<div className="bg-line-normal-alternative">`로 만들어져 있던 걸 잡아냄 — 시각적 차이는 없지만(1px, 같은 색) 이미 문서화된 선례를 놓친 경우였다.
- **`Icon/Normal/Circle Check`(Fill) + `ContentBadge`류 아이콘**: 완료 토스트의 체크 아이콘은 `wds-icon`의 `IconCircleCheckFill`(Figma 이름 `circleCheckFill`과 정확히 매칭)을 그대로 썼다.

### 반례 — 반납 신청 확인 모달은 WDS `Alert`가 아니다

Figma 모달(nodeId `1133:50014`)이 WDS `Alert`(코드 컴포넌트로 존재)와 같은 "제목+설명+버튼 2개" 패턴이라 처음엔 `Alert`/`AlertContainer`/`AlertContent`를 검토했다. 그런데 `node_modules/@wanteddev/wds/dist/components/alert/style.js`를 직접 열어보니 `alertContainerStyle`이 `border-radius: 12px`, `min-width: 320px`(뷰포트 360px 미만에선 100%)로 고정돼 있어서, 이 모달의 실제 스펙(`border-radius: 24px`, 고정폭 `311px`, `padding: 24px 20px 20px`, 메시지-버튼 사이 `gap: 24px`)과 전혀 안 맞았다. `Alert`를 오버라이드하면 컨테이너 치수를 거의 다 갈아엎어야 해서, `component-convention.md`의 "WDS 컴포넌트 내부를 임의로 오버라이드하지 않는다" 원칙에 따라 컨테이너는 Stream 로컬로 새로 짰다. 다만 버튼은 WDS `Button`(`size="medium"`)이 `border-radius`(10px)·타이포(Body 2/Medium·Bold)까지 정확히 일치해서 그대로 재사용하고, 세로 패딩만(9px→12px) `sx`로 보정했다. 처음엔 빌릴게 전용 `BililgeReturnConfirmModal`로 만들었지만, Figma에서 이 모달은 공용 `Modal`(`995:34701`) 인스턴스라 #144에서 공용 `ConfirmModal`로 합쳤다. 본문이 다른 모달(빌릴게 대여 확인 `1133:49951` — 왼쪽 정렬 제목 + 상세 표)은 `ConfirmModal`이 아니라 바깥 틀 `ModalShell`과 버튼 줄 `ModalButtonGroup`(Figma `Modal ButtonGroup`)을 직접 쓰고 본문만 그린다.

### 반례 — 반납 신청 완료 토스트는 WDS `useToast`/`Toast`를 안 쓴다

WDS는 `useToast` 훅 + `Toast` 컴포넌트로 토스트 시스템을 완비하고 있지만, 내부적으로 `#wds-region-manager-bottom`이라는 전역 포털 컨테이너(실제 브라우저 뷰포트 기준)에 렌더링된다. 이 앱은 375×812 고정 프레임을 데스크톱 화면 가운데 띄우는 구조(`App.tsx`)라, WDS 토스트를 그대로 쓰면 프레임 밖 실제 뷰포트 하단에 떠버린다 — **Bottom Nav를 WDS `BottomNavigation` 대신 로컬로 다시 만든 것과 정확히 같은 이유**(위 "Bottom Nav — 구현 시점 판단 결과" 절 참고)다. `BottomSheet`가 쓰는 것과 같은 화면 전용 포털(`useScreenSheetPortal`)에 직접 그리는 Stream 로컬 컴포넌트로 만들었다. 아이콘(`IconCircleCheckFill`)·타이포(`Typography` body2)는 WDS를 그대로 재사용했고, 배경(두 겹 반투명 레이어 + `backdrop-blur-[32px]`)만 Figma 값 그대로 옮겼다. 코드는 `src/features/billilge/components/BillilgeReturnToast.tsx` 참고.

**앞으로 화면 전용 포털에 뭔가 띄워야 하는데(모달·토스트·바텀시트) WDS 컴포넌트가 있는 걸 발견하면, 먼저 그 컴포넌트가 어디에 렌더링되는지(`document.querySelector`/포털 대상)부터 확인한다** — 전역 뷰포트 기준이면 이 앱 구조상 항상 로컬로 다시 만들어야 한다.

## 게시판 - 열린피드백 목록 화면(`1410:50011`) 구현 중 확정된 매핑

| WDS 컴포넌트 | 확인 경로 | WDS 메인 컴포넌트 Node ID / 문서 |
|---|---|---|
| `Pagination/Dots` | 최근 피드백 캐러셀 하단 점 | `445:9563` — [문서](https://montage.wanted.co.kr/docs/components/navigations/pagination-dots/design). 코드 export는 `PaginationDots`(`totalPages`/`currentPage`/`size`/`color`/`onClickDot` props) |
| `Divider/Divider` | Q&A Card 내부 질문/답변 구분선 | `445:4786`. 위 "행사 목록 화면" 절과 같은 이유로 `color="semantic.line.normal.alternative"`로 사용 |

- `Q&A Card`, `Section Header`, `Floating Button`은 전부 기존 "제외됨" 표에 있던 Stream 로컬 컴포넌트라 그대로 새 컴포넌트로 만들었다(`FeedbacksQaCard`, 섹션 제목은 컴포넌트 없이 `Typography` 직접 사용, 작성 FAB는 화면 안에 인라인으로 둠 — 재사용처가 아직 없어서 `component-convention.md` §1 "애매하면 features/ 아래" 원칙대로).
- **`Icon/Question`도 `Icon/Answer`처럼 Stream 로컬로 확인**: `search_design_system`에 "Icon/Normal/Question"/"Icon/Normal/Circle Question"은 있지만 정확히 `Icon/Question`이라는 이름은 없고, `get_design_context` Component descriptions에도 잡히지 않았다 — Figma 원본 SVG를 그대로 받아 `src/assets/icons/feedbacks/{question,answer}.svg`로 커밋했다. "제외됨" 표에도 추가했다.
- **`Divider(new)`의 8px 버전은 1px 구분선과 다른 별개 패턴**: 지금까지 쓰던 `divider(new)`는 1px 헤어라인(WDS `Divider`로 대체)이었는데, 이 화면의 섹션 사이 구분선은 같은 이름의 8px 두꺼운 버전(`bg-background-alternative`, `#f7f7f8`)이다. 헤어라인이 아니라 섹션을 통째로 나누는 용도라 `Divider` 컴포넌트로 대체하지 않고 `<div className="h-2 w-full bg-background-alternative" />`로 직접 그렸다 — 이미 있는 토큰이라 새로 추가한 색은 없다.
- **`PaginationDots`는 부모 flex 컨테이너에 `items-center`가 없으면 왼쪽으로 붙는다**: 이 컴포넌트의 실제 루트(`tabindex` wrapper div)는 `className`/`sx` prop이 그 div까지 전달되지 않아 직접 센터링을 줄 수 없다(내부 tablist는 `width: fit-content`). `flex-col` 부모에 `items-center`를 주고, 형제 요소(캐러셀 스크롤 행)에는 `w-full`을 명시해서 폭을 유지해야 정확히 중앙에 온다 — `/figma-check`로 실측하다 발견된 버그.
- **`bg-background-alternative`(`#f7f7f8`)는 흰 배경과 3/255밖에 차이가 안 나서 화면에 따라 거의 안 보일 수 있다**: Q&A 카드 배경·8px 섹션 구분선 둘 다 이 값인데, 개별 레이어 단위로 `get_variable_defs`를 다시 떼어봐도 이 값 하나만 바인딩돼 있고 다른 색·테두리는 없었다 — 코드가 Figma 값을 정확히 따르고 있는 게 확인됐다. 그럼에도 시각적 구분이 약하다고 느껴지면, Figma 스펙을 벗어나 더 진한 톤(예: `Line/Normal/Neutral` `#70737c29`)으로 의도적으로 조정할지는 별도 논의 필요 — 이번 PR에서는 Figma 값 그대로 두었다.

## 사물함 신청 전 유의사항 바텀시트(`1737:218213`) 구현 중 확정된 매핑

이 시트에서 WDS는 `ActionArea`/`ActionAreaButton`/`Typography`뿐이다. 제목·유의사항 3줄은 전부 Stream 로컬이다.

- **`Notice Item`(`1417:56435` 계열)은 Stream 로컬**: `get_design_context`의 Component descriptions에 아예 잡히지 않았다. 42px 일러스트 + `[라벨 Label 1/Normal - Regular / 값 Body 2/Normal - Medium]` 두 줄 조합이며, 사물함 전용이 아닐 수 있어 보이지만 재사용처가 아직 없어서 `component-convention.md` §1대로 `features/lockers/`에 뒀다. 두 번째 화면에서 실제로 쓰이면 `components/ui/`로 옮긴다.
- **유의사항 일러스트 3개(시계 `1417:56488`, 사람 `1417:56599`, 달력 `1417:56600`)도 WDS 아이콘이 아니다**: `download_assets`의 `export`로 받으면 셋 다 42×42 단일 SVG로 떨어진다. 특히 달력은 `get_design_context` 응답에서 배경 SVG + 도형 6개(`#e7f1ff`/`#2c88fe`/`#b3d0f7` 하드코딩) 조합으로 나와서 손으로 그려야 하나 싶지만, **노드 단위 `export`를 쓰면 한 장으로 받아진다** — 도형을 다시 그리지 말 것. `src/assets/icons/lockers/`에 커밋했다.
- **`download_assets`의 `export`는 캔버스 배경까지 같이 굽는다**: 받은 SVG 맨 앞에 `<rect width="42" height="42" fill="#EFEFEF"/>`(Figma 캔버스 회색)와 뷰박스 밖으로 뻗는 페이지·섹션 배경 path(`<g id="Components">`, `<g id="Icon">`)가 들어 있었다. 그대로 쓰면 동그란 아이콘 뒤에 **회색 네모**가 깔린다. 실제 아이콘은 `<g id="Clock|Person|Calendar">` 하위(배경 원 `Ellipse 11` + 글리프)뿐이라 그 그룹만 남기고 걷어냈다(2.7KB → 1.0KB). **다시 export하면 같은 정리가 필요하다.**
- **타이포 실측**: 제목은 `heading2`+`bold`(20px/28), 항목 라벨은 `label1`+`regular`(14px/20), 항목 값은 `body2`+`medium`(15px/22)로 Figma와 정확히 일치한다(`typography/style.js` 확인). `heading2`(20px)와 `headline2`(17px)를 혼동하지 않는다.

### 시트 상단 간격은 Figma가 시트마다 다르다 — `BottomSheet`의 `contentGap`

드래그 핸들(24px) 다음 내용이 시작하는 위치가 시트마다 다르다.

| Figma | 내용 시작 y | 간격 |
|---|---|---|
| 빌릴게 대여 `1422:57178` | 32 | 8px |
| 빌릴게 대여(시간 외) `1422:57209` | 32 | 8px |
| 사물함 유의사항 `1737:218308` | 36 | **12px** |

`BottomSheet`가 빌릴게 기준 8px을 하드코딩하고 있어서 사물함 시트가 4px 짧게 나왔다(시트 상단→제목 실측 37px, Figma 41px). 공용 컴포넌트를 한쪽 값으로 고정할 수 없어 `contentGap?: 8 | 12` prop으로 빼고 기본값을 8(빌릴게 기존 동작)로 뒀다. 사물함 시트만 `contentGap={12}`를 넘긴다 — 수정 후 실측 41px로 일치.

**새 시트를 만들 때 이 값을 Figma에서 먼저 확인한다.** 8/12 외 값이 나오면 `BottomSheetContentGap` 유니온에 추가한다.

### Action Area 메인 버튼 높이 보정은 `paddingBlock`으로 통일한다

같은 56px 보정이 코드에 두 형태로 섞여 있었다 — 행사 화면 3곳은 `sx={{ paddingBlock: "16px" }}`, `BillilgeRentalSheet.tsx:176`은 `sx={{ height: "56px" }}`다.

**`paddingBlock` 쪽이 맞다.** Figma 스펙이 `padding: 16px 28px`이라 그대로 옮기는 형태이고, 높이를 고정하면 버튼 문구가 길어져 줄바꿈될 때 잘린다. 이 시트는 신청 기간이 아닐 때 문구가 `신청 기간이 아니에요`로 길어져서 실제로 걸릴 수 있는 자리다. `BillilgeRentalSheet`도 정리 대상이다(이번 범위 밖).

### 신청 기간이 아닐 때의 상태는 Figma에 없다

하단 `확인했어요` 버튼을 `disabled`로 두고 문구를 `신청 기간이 아니에요`로 바꾸기로 코드에서 정했다. 유의사항 3줄은 그대로 둔다. 기간 조회(`GET /v1/app/lockers/period`)의 `status`가 `OPEN`일 때만 열리고, 신청 전(`BEFORE_OPEN`)·마감(`CLOSED`)은 같은 문구다. 보여줄 회차가 없으면(`null`) 날짜 두 줄을 숨긴다. 디자인에 없는 상태를 만든 것이라 디자이너 확인이 필요하다 — `docs/plans/#68-lockers-notice-sheet.md` 참고.

## 공지는 서버 API로 받는다

`shared/entities/notices/noticesQueries.ts`가 학생 앱 API(`/v1/app/notices/**`)를 zod로 검사해 받는다. 화면 모양(카테고리 라벨 "일반"/"제휴", 날짜 `2026.09.03`)은 `features/notices/constants/notices.ts`의 헬퍼로 화면 쪽에서 바꾼다.

- **목록은 카테고리별로 서버에서 따로 받는다:** `GET /v1/app/notices?category=`는 커서(`cursor`)로 이어 받고, 고정 공지를 먼저, 그다음 최신순으로 준다. 커서는 발급된 카테고리 필터에서만 유효해서(다른 필터의 커서는 `NOTICE_INVALID_CURSOR`) 탭마다 key를 따로 두고 처음부터 받는다. 받은 것만 거르면 다음 페이지의 공지가 빠지므로 클라이언트 필터링은 하지 않는다. 스크롤이 끝에 닿으면 다음 페이지를 이어 받는다(`useInfiniteScroll`). 탭은 바로 바뀌고 목록은 `useDeferredValue`로 새 카테고리를 받는 동안 지금 목록을 유지한다(빌릴게 목록과 같은 방식).
- **썸네일은 서버가 준 주소로 그린다:** 목록 항목의 `thumbnailUrl`(등록된 첫 이미지)이 있으면 56px 썸네일에 실제 이미지를 `LazyImage`로(받는 동안·실패 시 회색 칸), 없으면 썸네일 칸 자체를 그리지 않는다. 검색 결과의 공지 카드도 같은 규칙으로 그린다.
- **고정 공지의 핀은 썸네일 유무와 상관없이 제목 앞에 붙는다.** 썸네일이 없는 카드의 제목은 여러 줄로 이어질 수 있다.
- **상세 본문은 서식 없는 일반 텍스트다:** 서버가 줄바꿈을 보존해 저장하므로 `whiteSpace: pre-wrap`으로 그리고 HTML로 해석하지 않는다. 상세의 `images`는 바로 쓸 수 있는 공개 URL이라 `PhotoGallery`에 `photos`로 넘기고, 이미지가 하나도 없으면 흰 배경 헤더를 쓴다.
- **첨부파일은 서버 `attachments`로 그린다:** 상세 응답의 `attachments`(`fileId`·`fileName`·`fileUrl`)를 검사해 등록일 아래 접힌 아코디언(`NoticesAttachmentAccordion`, #191)에 넘긴다. 서버가 파일 크기를 주지 않아 캡션에는 형식(확장자)만 쓴다. 파일 주소는 스토리지라 앱과 출처가 달라 `<a download>`가 먹지 않고 지금 탭이 파일로 넘어가므로, 다운로드는 `openExternalLink`로 새 탭에서 연다.
- **없는 공지:** 서버가 404 `NOTICE_NOT_FOUND`로 주면 쿼리 안에서 `null`로 바꿔 "존재하지 않는 공지예요"를 그린다. 숫자가 아닌 주소는 서버에 보내지 않고 같은 화면으로 처리한다.
- **홈 배너:** 서버가 준 공지 id(`targetId`)로 이 상세(`/notices/:noticeId`)를 연다.

## 열린피드백은 서버 API로 받는다

`shared/entities/feedbacks/feedbacksQueries.ts`가 학생 앱 API(`/v1/app/feedbacks/**`)를 zod로 검사해 받는다. 화면 모양(차수 라벨 "2차", 날짜 표기)은 `features/feedbacks/constants/feedbacks.ts`의 헬퍼로 화면 쪽에서 바꾼다.

- **공개 목록은 서버가 거른다:** `GET /v1/app/feedbacks`는 답변이 있고 그 회차의 답변이 공개된 피드백만 최근 공개 회차 순으로 준다. 그래서 "전체 피드백" 카드는 모두 모아보기로 이어지고 답변 없는 카드는 없다. 연도·차수 조건도 서버가 걸러 주고(차수만 걸면 모든 연도의 그 차수), 번호(page)로 나눠 받아서 스크롤이 끝에 닿으면 다음 페이지를 이어 받는다(`useInfiniteScroll`).
- **"최근 피드백"은 필터 없는 첫 페이지의 앞 5건이다.** 공개된 답변이 하나도 없으면 제목과 구분선까지 그리지 않는다. 캐러셀의 스와이프·휠 처리와 카드 높이 맞춤은 `FeedbacksRecentCarousel`로 옮겼고, 카드 수는 받은 건수를 따른다.
- **필터의 연도·차수는 `/rounds`가 정한다:** 연도 메뉴는 답변이 공개된 해 전체(`years`), 차수 칩은 고른 연도의 공개 회차(`rounds`, 오름차순)다. 연도를 "전체"로 두면 서버가 올해 회차를 준다 — 올해 공개된 회차가 아직 없으면 칩이 비어 있고, 연도를 고르면 그 해의 칩이 나온다. 필터를 바꾸면 `useTransition`으로 바꿔서 목록이 스켈레톤으로 돌아가지 않고 지금 목록을 유지한 채 새 조건을 받는다.
- **모아보기는 상세로 회차를 알아낸 뒤 그 회차를 한 번에 받는다:** 누른 피드백(`GET /v1/app/feedbacks/{id}`)의 연도·차수로 같은 회차의 공개 피드백을 최대 100건(서버 size 상한) 받는다. 한 회차가 이를 넘으면 뒤쪽이 잘리고, 누른 피드백이 잘렸으면 맨 앞에 붙인다. 없는 피드백, 남의 질문인데 공개된 답변이 없는 경우(서버가 질문이 있다는 것도 드러내지 않아 같은 404), 숫자가 아닌 주소는 모두 "존재하지 않는 피드백이에요"로 보여 준다. 숫자가 아닌 주소는 서버에 보내지 않는다.
- **작성은 접수 중인 회차에 들어간다:** `POST /v1/app/feedbacks`. 접수 기간이 아니면 서버가 `FEEDBACK_NOT_OPEN`(409)으로 거절하고, 이때와 그 밖의 실패는 모달을 닫고 쓴 내용을 둔 채 토스트로 이유를 알린다(Figma에 없는 안내다). 성공하면 내 작성내역 캐시를 무효화하고 목록으로 이동해 완료 토스트를 띄운다.
- **작성내역은 `GET /v1/app/feedbacks/mine`을 무한 스크롤로 받는다.** 답변대기와 답변완료는 `answer`가 있는지로 가른다 — 회차의 답변이 공개되기 전에는 서버가 내 질문의 답변도 비워서 주기 때문에, 운영진이 답변을 써 두었어도 공개 전에는 답변대기로 보인다.

## 열린피드백 상세페이지 · 모아보기(`1410:49988`) 구현 중 확정된 매핑

같은 회차(round)의 답변된 피드백들을 가로로 스와이프해서 넘겨보는 화면. Figma는 정적 예시 한 장만 있어서(신청 폼·행사 상세처럼 스크롤 스냅 캐러셀은 화면에 안 잡힌다), 구조는 공지·행사 상세의 가로 스크롤 스냅 패턴을 그대로 가져오고, "스와이프하는 동안 진행 바가 같이 움직인다"는 요구사항은 스크롤 위치를 0~1 연속값으로 추적해서 반영했다.

### 재검증 — `ProgressBar`는 여전히 Stream 로컬이다(WDS `ProgressIndicator`와 다름)

WDS에 이름이 비슷한 `ProgressIndicator`가 실제로 존재해서(`제외됨` 표에 `ProgressBar`가 예전부터 있었지만 이 화면에서 직접 재확인했다) `node_modules/@wanteddev/wds/dist/components/progress-indicator/style.js`를 열어봤다:

| 항목 | WDS `ProgressIndicator` | Figma `ProgressBar`(`547:35051`) |
|---|---|---|
| 트랙 높이 | 2px | 4px |
| 트랙 배경 | `Fill/Normal` | `Background/Normal/Alternative`(`#f7f7f8`) |
| 채움 색 | `Primary/Normal`(`#0066FF`) | `#3385FF`(아래 항목 참고) |
| 동작 | `--wds-progress-indicator-transform`으로 **단일 진행률**(0~100%)을 표현하는 로딩바 | 전체 중 **N개 중 1개 구간의 위치**를 나타내는 스크롤바 성격의 창(thumb) |

색·치수가 다른 데다, 무엇보다 "진행률 1개 값"과 "N등분 중 한 구간의 폭+위치"는 동작 자체가 달라서 `ProgressIndicator`로는 표현이 안 된다(내부를 갈아엎어야 함 — `component-convention.md` 오버라이드 금지 원칙 위반). 트랙+채움 두 div로 직접 그렸다(`src/features/feedbacks/FeedbacksDetailScreen.tsx`).

### 채움 색은 `--primary/normal`이 아니라 `Atomic/Blue/60`이다

`get_design_context`가 내보낸 raw class는 `bg-[var(--primary/normal,#3385ff)]`이지만, 이 파일 다른 곳의 진짜 `Semantic/Primary/Normal`은 항상 `#0066FF`(`#06f`)다 — 변수 이름표를 믿지 않고 실제 hex(`#3385FF`)로 역추적하니 `Atomic/Blue/60`과 정확히 일치했다. `src/index.css`에 `--color-progress-fill: var(--atomic-blue-60)`으로 새 토큰을 추가했다.

### 진행 바 위치는 정수 페이지가 아니라 스크롤 비율로 추적한다

공지·행사 상세의 갤러리는 `Math.round(scrollLeft / offsetWidth)`로 정수 페이지만 구하지만, 이 화면은 "스와이프하는 동안 파란 칸이 같이 움직인다"는 요구사항이 있어서 `scrollLeft / (scrollWidth - clientWidth)`로 0~1 연속값을 추적한다. 칸 폭은 `100 / N`%, 위치는 `progress * (100 - 칸폭)`%로 계산해서 칸이 트랙 밖으로 튀어나가지 않게 한다(표준 스크롤바 thumb 공식과 동일).

### `Icon/Feedback`·`Icon/Answer`는 게시판-열린피드백 목록과 같은 로컬 아이콘

이 화면의 "피드백 내용"/"학생회 답변" 아이콘은 목록 화면의 `Icon/Question`/`Icon/Answer`와 이름만 다를 뿐 같은 자리(질문/답변 구분 아이콘)라 새로 받지 않고 기존 `src/assets/icons/feedbacks/{question,answer}.svg`를 그대로 재사용했다.

## 사물함 구역 선택 화면(`1737:218452`, `1737:218489`) 구현 중 확정된 매핑

| WDS 컴포넌트 | 확인 경로 | 비고 |
|---|---|---|
| `Content Badge/Content Badge` | 구역 카드의 혼잡도 뱃지 | `445:5656` — [문서](https://montage.wanted.co.kr/docs/components/contents/content-badge/design) |
| `Icon/Normal/Chevron Up` | 평면도 가운데 열 방향 표시 | `687:24638`, 코드 `IconChevronUp` |
| `Icon/Normal/Reset` | Top Navigation 트레일링 새로고침 | `790:38150` — "초기화를 표현합니다 / 반시계 화살표". **`IconRefresh`가 아니라 `IconReset`이다** — wds-icon에 Refresh·Reset·Rotate가 다 있어서 이름만 보고 고르면 틀린다 |

평면도의 구역 카드·호실·화장실·계단은 전부 Stream 로컬이다. 뱃지만 WDS다.

### `ContentBadge`의 `size`는 `xsmall`이다 — 빌릴게의 `small`을 베끼면 틀린다

`style.js` 실측 결과 세 사이즈가 이렇다.

| size | padding | 타이포 |
|---|---|---|
| `xsmall` | `3px 6px` | Caption 2 (11px) |
| `small` | `4px 6px` | Caption 1 (12px) |
| `medium` | `5px 8px` | Label 2 (14px) |

이 화면의 뱃지는 Figma가 `px-6 py-3` + 11px이라 **`xsmall`**이다. `BillilgeRentalHistoryEntry.tsx:52`가 쓰는 `small`과 다르다 — "`Content Badge`의 `size`는 화면마다 실측해야 한다" 절의 사례가 하나 더 늘었다.

혼잡도 3단계는 `color="accent"` + `accentColor`(green/orange/red)로, 배경이 accentColor의 8% 투명도로 깔린다. **마감은 `color="neutral"`**이고 이때 배경은 `semantic.fill.normal`, 글자는 `neutralColor`가 된다(`style.js`의 color 분기 확인) — Figma의 마감 뱃지(`Fill/Normal` 배경 + `Label/Alternative` 글자)와 정확히 맞는다.

### `download_assets`는 노드 모양에 따라 `export`와 `svgAssets` 중 쓸 게 갈린다

- **단일 벡터 레이어**(화장실 `1737:218466`, 계단 `1737:218484`)는 `svgAssets` 항목이 그대로 깨끗한 아이콘이다. `export`를 쓰면 캔버스 배경(`<rect fill="#EFEFEF">`)이 붙는다
- **여러 레이어 조합**(사물함 유의사항 일러스트)은 `svgAssets`가 레이어별로 쪼개져 나와서 `export`를 써야 하고, 그때 붙는 캔버스 배경을 직접 걷어내야 한다

받은 SVG에 `fill="#EFEFEF"`인 전체 크기 `<rect>`가 맨 앞에 있으면 캔버스 배경이다.

### 구역 카드 배경이 화면 배경과 같은 색이라 라우트에 `background: "normal"`이 필요하다

카드 배경이 `Background/Normal/Alternative`(`#f7f7f8`)인데 `ScreenLayout` 기본 배경도 같은 값이라, handle을 안 주면 카드가 배경에 완전히 묻힌다(실제로 처음 렌더에서 카드가 안 보였다). Figma 화면 배경이 흰 면이라 `handle: { background: "normal" }`을 준다.

## 사물함 구역별 칸 선택 화면(`2159:110753` A-1, `2159:109533` A-2, `2159:110174` A-1 실제사진) 구현 중 확정된 매핑

| WDS 컴포넌트 | 확인 경로 | 비고 |
|---|---|---|
| `Icon/Normal/Image` | A-1 Top Navigation 트레일링 사진 버튼 | `search_design_system`에서 WDS 라이브러리 `component_set`으로 확인(componentKey `ba5095aab91509506b1380975f260bdb0658567f`), 코드 `IconImage` |
| `Name=close, Thick=False` (`Icon/Normal/Close`) | 실제사진 모달 닫기 | 코드 `IconClose`를 WDS `IconButton size={24}`로 감쌌다 |
| `Icon/Normal/Reset` | Top Navigation 트레일링 새로고침 | 구역 선택 화면과 같다 — `IconReset` |
| `Action Area/Action Area` | 하단 선택 영역 | `ActionAreaButton` + `paddingBlock: "16px"` 보정(위 "Action Area 메인 버튼 높이") |

칸(`Locker Cell`)·칸 묶음(`Zone Area`)·`Shelf Label`·범례·미니맵·`Locker Selector`·실제사진 모달은 전부 Stream 로컬이다. `search_design_system`에서 `Locker Cell`은 결과가 없었다.

### 구역별 칸 배치는 서버 layout JSON을 렌더러로 그린다

구역마다 배치 컴포넌트를 두지 않고, 구역 상세 응답의 `layout`(블록 7종: `row`·`column`·`lockerGroup`·`label`·`area`·`text`·`shelfLabel`)을 `LockersLayoutRenderer`가 그린다. 블록 타입은 `shared/entities/lockers/lockersTypes.ts`, 응답 변환(`toLockersSectionDetail`)과 블록 형식 검사(zod)는 `lockersQueries.ts`. 배치를 등록하지 않은 구역(`layout: null`)·모르는 형식 버전(`version` ≠ 1)·형식이 어긋난 블록이면 칸 대신 빈 화면을 그린다. 블록은 Figma 로컬 요소와 이렇게 대응한다.

| 블록 | Figma | 코드 |
|---|---|---|
| `lockerGroup` | Zone Area + Locker Grid | `LockersGrid`(`bordered`면 `Line/Solid/Alternative` 테두리 상자) |
| `label` | Direction Label·Aisle | `LockersMapLabel` — 세로면 한 글자씩 줄바꿈하고 단어 사이에 빈 줄 |
| `area` | Room Label·Zone Label·Stairs Area | `LockersMapArea` — 구역 선택 평면도와 같은 점선 상자 |
| `shelfLabel` | Shelf Label | `LockersShelfLabel` |

크기는 `hug`·`fill`·px다. `fill`은 부모와 같은 축이면 남은 공간을 나누고(`flex-1`) 다른 축이면 부모에 맞춰 늘어난다(`self-stretch`). 칸 상태는 layout에 없고 `lockers`에서 `lockerNumber`로 찾는다.

### 선택 불가 칸은 범례 SVG 하나로 그린다

Figma 범례의 선택 불가 칸(`2159:110819`)은 `Label/Assistive` 바탕 + `Label/Neutral` 대각선을 합친 15px SVG다. `preserveAspectRatio="none"`이라 28px 칸에 그대로 늘려도 모서리(2.29 → 4.28px)·선 굵기가 본문 칸(radius 4)과 맞아서, 본문 칸도 같은 파일(`locker-unavailable.svg`)을 쓴다.

### 미니맵은 따로 그리지 않고 본문 배치를 `zoom`으로 줄였다

Figma 미니맵은 칸 8px·글자 3.5~4px로 하나하나 다시 그렸지만, 코드에서는 본문 칸 배치를 `zoom`으로 줄여 그린다. 배치를 두 벌 관리하지 않고, 4px 글자가 브라우저 최소 글자 크기에 걸리는 문제도 피한다.

- 높이는 Figma대로 110px 고정, 폭은 배치 비율에 맞춘다(Figma 미니맵 폭 156~208px도 내용에 맞춘 값이다). 범례 앞 남은 폭을 넘으면 더 줄인다
- 본문과 같은 1배 기준 폭으로 그려야 `fill` 상자 비율이 본문과 같다
- 확대·축소가 있어서 모든 구역에 띄운다. 검은 테두리(`Highlight Overlay`)는 보이는 영역의 가로·세로 비율을 따라가고(확대하면 작아진다), 스크롤이 없으면 숨긴다
- 미니맵을 누르거나 누른 채 끌면 손가락 아래 지점이 본문 가운데로 오게 바로 스크롤한다(#132, Figma에는 상호작용이 정의돼 있지 않다). 미니맵은 누른 위치를 배치 기준 0~1 비율로만 올리고(`onNavigate`), 스크롤 위치로 바꾸는 건 `LockersMapView`가 테두리 계산의 역으로 한다. 끝을 넘는 값은 브라우저가 스크롤 범위로 자른다. 부드러운 스크롤은 끄는 동안 손가락보다 늦게 따라와서 쓰지 않는다
- 스크롤이 없으면(테두리가 숨겨진 상태) 눌러도 반응하지 않고, 스크롤이 있을 때만 `touch-none`을 줘서 끄는 동안 페이지가 같이 움직이지 않게 한다. 축소본은 계속 `inert`라 그 안의 칸은 눌리지 않고, 누른 위치는 바깥 영역이 받는다. 미니맵은 시각 보조라 `aria-hidden`을 유지한다(키보드·스크린리더는 본문 스크롤 영역을 쓴다)

### 칸 배치 확대·축소는 CSS `zoom`으로 한다

`useLockersPinchZoom` — 핀치·Ctrl+휠(트랙패드 핀치), 1배에서 가운데부터, 최소는 배치 전체가 화면 폭에 들어오는 배율, 최대 3배(CGV 좌석 선택 참고). `transform: scale`은 스크롤 영역 크기에 반영되지 않아 `zoom`을 쓴다. 확대하는 래퍼의 최소 폭을 `%`로 주면 배율과 상관없이 화면 폭으로 계산돼 `fill` 상자가 비율대로 커지지 않으므로 px로 준다. 배치 영역에 `touch-pan-x touch-pan-y`를 줘서 두 손가락 동작이 페이지 확대로 가지 않게 한다 — 앱 WebView(iOS·안드로이드)에서는 실기기 확인이 필요하다.

### Figma 아티팩트 — A-1 `Shelf Label` 높이가 1px이다

A-1 본문의 `Zone Grid Row`(`2159:110823`)가 `h-px`라 `위쪽 칸/아래쪽 칸`이 칸 묶음 아래로 흘러내려 보인다. 미니맵(`2159:110761`)과 A-2(`2159:109622`)에서는 칸 묶음 높이에 맞춰 붙어 있어서, 칸 묶음 높이에 맞춘다 — layout의 `shelfLabel.height`(테두리 있는 3행 묶음 122, 칸만 있는 3행 묶음 96).

### 사물함 선택 시(`2159:113197`) — 선택 상태는 구역 카드와 다르다

구역 카드(`LockersSectionCard`)는 선택되면 Blue/95 배경 + Primary 테두리지만, 사물함 칸은 **Primary/Normal 배경 + 흰 SemiBold 번호**다(`2159:113315`). 구역 카드 표현을 그대로 베끼면 틀린다. 하단 `Locker Selector`는 번호를 `Label 1/Normal - Bold` + Primary/Normal로 `B-25`처럼 쓰고, 버튼 문구는 `사물함 신청하기`다. 이름은 조합하지 않고 서버 `lockerLabel`을 그대로 쓴다.

내 사물함(`isMine`)은 Figma에 상태가 없어서 임시로 `Status/Positive` 초록 테두리를 둔다(이미 신청한 칸이라 고를 수 없다).

### 실제 사진의 칸 번호는 서버 사진에 찍혀 온다

처음엔 서버가 사진 주소만 주고 프론트가 구역별 핀 좌표로 번호를 얹었지만, 사진을 바꿀 때마다 좌표를 같이 고쳐야 해서 번호를 사진에 찍어 받는 걸로 바꿨다. 모달은 `photoUrls`를 Figma 사진 틀(300×224 비율, 좁은 화면에서는 비율대로 줄어든다)에 한 장씩 채우고, 2장 이상이면 가로로 넘기며 아래에 공용 `PaginationDots`를 둔다. 사진이 없으면 헤더의 사진 버튼을 숨긴다. Figma의 사진 회전(1.12°)·확대 보정과 번호 핀(Orange 계열)은 사진을 만들 때 반영한다.

## 사물함 신청 확인·진행·완료·오류(`1737:218322`, `1737:218076`, `1737:218058`, `3013:99093` 외 4종) 구현 중 확정된 매핑

| Figma | 코드 | 확인 내용 |
|---|---|---|
| 사물함 선택 확인 모달 (`1737:218322`) | `ConfirmModal` + `highlight` | 행사 신청 확인 모달과 같은 Stream 로컬 Modal이다. 사물함 번호만 Primary 색이라 `highlight`로 넘긴다 |
| 사물함 신청 로딩 (`1737:218076`) | `SubmittingOverlay` | 행사 제출 중 화면과 같은 모션, 문구만 다르다 |
| 사물함 신청 완료 (`1737:218058`) | `ResultScreen` + `CompleteCheck` | 행사 완료 화면과 같은 뼈대. `Locker Summary` 카드(`1737:218070`)만 화면이 그린다 |
| 오류 (`3013:99093`·`99116`·`99162`·`99183`) | `ResultScreen` | 행사 신청 중 마감 화면과 같은 뼈대. 버튼 1개면 세로, 2개면 `neutral`. 구역 마감(`3013:99139`)은 서버에 대응 오류 코드가 없어(구역이 차면 칸이 선택 불가로 보인다) 지웠고, 이미 배정됨(`MEMBER_ALREADY_HAS_LOCKER`)은 Figma에 없어 같은 뼈대에 `배정 상태 보기`를 단다 |

### 결과 화면은 공용 `ResultScreen` — WDS `FallbackView`를 쓰지 않는다

행사 완료·마감, 사물함 완료·오류 7개 화면이 닫기(X) 헤더, 104px 아래 일러스트 + 2줄 문구, 하단 Action Area로 같은 뼈대라 `src/components/ui/ResultScreen.tsx`로 모았다. WDS `FallbackView`도 구조는 같지만 Empty State 때와 같은 이유(일러스트 폭·상하 패딩·컨테이너 폭이 고정)로 맞지 않아서, 바깥 틀만 로컬로 짜고 내부는 WDS(`TopNavigation`, `Typography`, `ActionArea`)로 채운다. 그림과 문구 사이 간격은 Figma가 체크 모션 화면만 8px, 나머지는 16px이라 `illustrationGap`으로 받는다.

### 오류 일러스트 — 자물쇠는 공용, 와이파이는 사물함 로컬

자물쇠(`document-lock.svg`)는 행사 마감 화면과 같은 그림이라 `icons/common/`의 것을 쓴다. 네트워크 오류의 와이파이 끊김 그림(`3013:99162`)은 WDS 아이콘이 아닌 Figma 로컬 도형이라 `icons/lockers/network-offline.svg`로 받았다 — 75×59.88 그림을 Figma 80×80 틀 위치 그대로 svg 안에 넣었다.

### 미해결: 버튼 2개의 문구 길이가 다르면 너비가 반반이 안 된다

`ActionArea variant="neutral"`은 버튼을 `flex: 1 1 0`으로 나누지만, 좌우 padding 28px + 문구가 절반 너비를 넘으면 그 버튼이 넓어진다. 지운 구역 마감 화면(`3013:99139`)의 `다른 구역 선택하기`가 그랬다(Figma는 반반). 지금 남은 화면들은 문구가 짧아 반반이다. 맞추려면 `ResultScreen`의 버튼 좌우 padding을 줄여야 해서 보류했다.

## 검색 화면(`1879:90575`, 화면설계서 `3147:135502`) 구현 중 확정된 매핑

`/component`로 검색 진입·검색 중·검색 완료(전체/행사 탭)·결과 없음 프레임을 구현하며 확인된 내용. 코드는 `src/features/search/` 참고.

### 검색 결과는 서버 API로 받는다

서버 통합 검색(stream-server #263)의 구조를 그대로 따른다.

- **전체 탭과 탭 개수:** `searchQueries.results(keyword)`가 `GET /v1/app/search?keyword=`를 받는다. 응답은 섹션마다 앞의 2건(`content`)과 전체 수(`totalCount`)이고, 빌릴게 섹션만 서버 이름이 `items`다(`getSearchPreview`·`getSearchResultCount`가 화면 카테고리로 바꾼다). 탭 개수와 "n개 더보기"는 서버가 센 전체 수로 그린다. 카드는 각 목록 API의 항목 응답 그대로라 도메인 스키마로 검사한다.
- **개별 탭:** 탭을 열 때 각 도메인 목록 조회에 `keyword`를 넘겨 받는다(`SearchCategoryList`) — 행사·공지·빌릴게는 커서, 열린피드백은 페이지 번호로 이어 받고(`useInfiniteScroll`), 아카이빙은 연도 없이 한 번에 받는다. 정렬·노출 조건은 각 목록과 같다. 도메인 목록의 `keyword` 인자는 생략하면 `null`이라 기존 목록 화면은 그대로다.
- **검색어:** 서버가 제목·이름(열린피드백은 질문)만 부분 일치로 찾고, 50자를 넘으면 400이라 입력칸에 `maxLength`(`SEARCH_KEYWORD_MAX_LENGTH`)를 둔다. 앞뒤 공백은 화면이 지워 보낸다.

| WDS 컴포넌트 | 코드 export | 확인 내용 |
|---|---|---|
| `Tab/Tab` (결과 탭 줄) | `Tab` + `TabList` + `TabListItem` | Figma 탭 줄(`3147:138705`: 높이 40, 좌우 20, 탭 간격 24, 라벨 15px SemiBold)이 **`TabList size="small" horizontalPadding`**과 정확히 맞는다 — `small`이 Body 2/Bold + 세로 패딩 9(=높이 40)고, `horizontalPadding`이 좌우 20을 스크롤 영역 안쪽에 줘서 6개 탭이 375px을 넘을 때 화면 끝까지 스크롤된다(`tab/style.js`의 `tabPaddingStyle`·`tabSizeStyle`). 기본(`medium`, Headline 2 17px)은 높이가 48이라 어긋난다. 공지 화면처럼 바깥에 `px-5` 래퍼를 두면 스크롤이 20px 안쪽에서 잘린다 |
| `Button` (`n개 더보기`) | `Button color="assistive" variant="outlined" size="small"` + `trailingContent` | 행사 empty 버튼과 같은 조합. 오른쪽 꺽쇠는 `trailingContent={<IconChevronRight />}`로 넘긴다(Figma `Trailing Icon`) |
| `Skeleton` (응답 대기) | `Skeleton variant="rectangle"` | Figma에 스켈레톤 프레임은 없고 화면설계서 8번 문구뿐이라 결과 화면 뼈대를 직접 흉내 냈다. `animation` prop은 `usePrefersReducedMotion`으로 끈다 |
| `Icon/Normal/Clock`·`Close`·`Search`·`Circle Close` | `IconClock`·`IconClose`·`IconSearch`·`IconCircleCloseFill` | Figma 컴포넌트 설명 문서로 WDS 확인. 검색어 지움 버튼은 채워진 회색 원 + 흰 X라 `*Fill` 쪽이다 |

### 반례 — Search Field는 WDS `SearchField`가 아니다

`@wanteddev/wds`에 `SearchField`가 있고 처음엔 재검토했지만(위 "제외됨" 표의 로컬 분류가 맞는지) `search-field/style.js` 실측값이 Figma(`3147:138703`)와 셋 다 다르다.

| 항목 | WDS `SearchField` | Figma |
|---|---|---|
| 배경 | `fill.normal`(rgba 8%) | `Background/Normal/Alternative`(#F7F7F8) |
| padding | medium 12 / small 8 (사방 동일) | 가로 12 · 세로 8 (높이 40) |
| 지움 버튼 | 입력창에 **포커스가 있을 때만** 표시 | 검색 완료 화면에서 포커스 없이도 표시 |

내부를 오버라이드해야 맞출 수 있어서 `src/features/search/components/SearchField.tsx`를 로컬로 만들었다. 입력칸 글자는 `Typography as="input"`으로 Body 1/Regular(`variant="body1"`)를 받는다.

### 검색 입력은 `useScreenHeader`(헤더 슬롯)에 넣지 않는다

검색 화면의 뒤로가기 + 검색 필드는 `ScreenHeader`의 헤더 슬롯이 아니라 **화면 본문 최상단**에 직접 둔다. 입력값이 화면 state라서 슬롯에 넣으면 타이핑할 때마다 `setHeader`(effect → `ScreenLayout` 리렌더)를 거쳐 제어 입력의 값 반영이 한 박자 늦어지고, 한글 조합(IME)이 끊긴다. `ScreenHeader` 안의 "search variant는 화면이 생기면 추가" 메모는 이 이유로 이번에도 추가하지 않았다.

### 검색 결과 카드 — 재사용 vs 새로 만든 것

설계서 4번 "기존 UI card와 달라지는 card: 아카이빙, 빌릴게" 그대로다.

- **재사용(수정 없음)**: 행사 `EventsCard`, 공지 `NoticesCard`, 열린피드백 `FeedbacksCard`
- **빌릴게**: `BillilgeItemCard`에 `bordered` prop만 추가했다(흰 배경 위에서 테두리 `border-line-solid-neutral`). 메인 목록은 회색 배경 위라 테두리가 없다
- **아카이빙**: Figma `Search Archiving Card`(`3013:127633`)는 Stream 로컬이고 이 화면 전용이라 `features/search/components/SearchArchivingCard.tsx`로 새로 만들었다. 썸네일은 서버 `thumbnailUrl`을 `LazyImage`로 그리고, 없으면 회색 칸이다

## 홈 화면(`3147:146240` 2건 이하 / `3147:146297` 3건 이상 / `3562:163866` empty) 구현 중 확정된 매핑

| Figma | 코드 | 확인 내용 |
|---|---|---|
| Top Navigation `State=Home` (`547:31364`) | `ScreenHeader`(display) + `title`에 로고 | 게시판 헤더와 같은 Stream 로컬 컴포넌트의 상태 하나다. 그래서 display variant의 `title`이 글자 대신 요소(로고)도 받게 넓혔다 |
| `Button/Icon/Normal` + `Push Badge` (`3147:146473`) | `TopNavigationButton` + `PushBadge variant="dot"` | 알림 점은 WDS `PushBadge` 기본 크기·`top-right`가 Figma 위치와 같다 |
| `Page Indicator/Counter` (`471:13822`) | `PageCounter size="small" alternative` | 카드마다 자기 순서를 표시한다 |
| `Content Badge` (신청마감·학생회비·사물함 상태) | `ContentBadge size="small" variant="solid"` | 강조색 redOrange·orange·red·green은 `color="accent"`, 회색(미신청)은 `color="neutral"` + `semantic.label.alternative` |
| `Menu/Resource/Action Area/Trailing Content/Button` (반납 신청) | `BillilgeItemCard` 재사용 | 홈은 흰 카드 안의 줄이라 `surface={false}`, 기한이 지나면 `subtitleTone="negative"` |
| 빈 상태 버튼 `대여하러 가기` / `행사 둘러보기` | `Button size="small"` | 앞은 `color="assistive" variant="solid"`, 뒤는 반납 신청과 같은 연파랑 `sx` 보정 |

### 공지 배너 배경은 서버가 이미지 한 장으로 준다

Figma(`3562:163869`)에 일반공지·행사·제휴·사물함·간식·의견 6종이 있고 카드 구조는 같다. 다른 건 배경색·그림 크기와 위치·그라데이션 위치뿐이다. 운영진이 배너 카테고리(일반공지·행사·간식·제휴·사물함·기타)를 고르면 서버가 그 카테고리의 정해진 이미지를 채워 홈 API의 `imageUrl`로 내려 주고, 기타만 운영진이 직접 올린 이미지를 쓴다. 앱은 카테고리를 받지 않고 `imageUrl`을 카드 전체에 `object-cover`로 깐다. 그래서 정해진 이미지는 그림과 배경색을 합친 카드 전체 크기(1005×783 = 335×261의 3배)다. 의견·설문은 서버 카테고리에 없어서 필요하면 기타로 올린다.

이미지 파일이 지워진 배너만 일반공지 그림(`src/assets/images/home/notice-general.jpg`, Figma에서 잘린 모양 그대로 3배로 내보낸 것)을 위쪽에 깔고 그 아래를 `--color-notice-banner-general`(Figma에서도 변수가 아닌 raw hex)로 채운다.

등록된 배너 뒤에는 stream 만족도조사 카드(Figma `5365:84424`, #242)를 항상 붙인다 — 회의에서 다른 배너가 있어도 만족도조사는 늘 마지막에 같이 띄우기로 했다. 배너가 없으면 이 카드만 나오고, 페이지 표시(1/N)와 자동 넘김 개수에도 들어간다. 그림(`src/assets/images/home/notice-survey.jpg`)은 서버 "기본"(`DEFAULT`) 카테고리 프리셋과 같은 카드 전체 크기 이미지(1005×783)다. 설문 구글폼이 아직 없어서 누를 수 없다.

화면설계서 기준으로 5초마다 넘어가고, 마지막 카드 오른쪽에 첫 카드 복제본을 둬서 같은 방향으로 이어진다. 카드 폭은 화면 폭 - 40(Figma 375 기준 335)이고, 카드 사이를 40px 띄워 이전·다음 카드는 화면에 보이지 않게 했다(Figma는 다음 카드가 12px 보이지만 팀 논의로 숨기기로 함).

### 홈 헤더는 레이아웃 헤더 슬롯에 두지 않는다

Figma는 헤더 배경이 없어서 배너 그림자(`Shadow/Spread/Small`, 60px)가 헤더까지 번진다. 레이아웃 헤더 슬롯(`useScreenHeader`)에 두면 스크롤 영역 위 끝에서 그림자가 잘려 헤더와 배너 사이에 선이 생겨서, 홈만 스크롤 영역 안에 `sticky` 헤더를 두고 스크롤하면 배경을 깐다. 같은 이유로 배너 가로 스크롤 영역도 위아래 60px 넓혀 그림자를 자르지 않는다.

### 빈 상태는 WDS `FallbackView`가 아니라 홈 로컬 `HomeEmptyState`

일러스트 44px + 문구 한 줄 + 작은 버튼이라 행사 목록 Empty State 때와 같은 이유(`FallbackView`의 일러스트 폭·패딩 고정)로 맞지 않는다. 그림은 빌릴게 반납 빈 상태(`icons/billilge-empty/return-items.svg`)·행사 목록 빈 상태(`icons/common/empty-events.svg`)와 같은 도형이라 크기만 줄여 그대로 쓴다.

### 홈에서 다른 화면으로 가는 연결(#114)

| 홈에서 누르는 곳 | 이동 |
|---|---|
| 공지 배너 | 공지 상세 `/notices/:noticeId` (마지막 만족도조사 카드는 누를 수 없다) |
| 신청 카드(행사) | 카드(배지·제목 영역) → 행사 상세 `/events/:eventId`, `신청하기` → 행사 신청 `/events/:eventId/apply` |
| 신청 카드(사물함) | 카드·`신청하기` 둘 다 → 사물함 신청 `/lockers/apply`(사물함은 상세 화면이 없다) |
| 대여 현황 `반납 신청` | 이동하지 않고 홈에서 반납 신청 확인 모달 → 완료 토스트 |
| 대여 현황 `N건 더보기` / 빈 상태 `대여하러 가기` | 빌릴게 반납 탭 `/billilge/returns` / 대여 탭 `/billilge` |
| 신청한 행사 행 / `N건 더보기` / 빈 상태 `행사 둘러보기` | 신청내역 상세 `/events/applications/:applicationId` / 신청내역 탭 `/events/applications` / 행사 탭 `/events` |
| 내 정보 학생회비 납부 여부·열린피드백 작성내역·사물함 배정 상태 | `FEE_PAYMENTS_PATH`·`MY_FEEDBACKS_PATH`·`LOCKER_ASSIGNMENT_PATH`(`/my/fee`·`/my/feedbacks`·`/my/locker`) |
| 헤더 알림 | 알림 목록 `NOTIFICATIONS_PATH`(#108에서 연결) |
| 아카이빙 배너 | 아카이빙 목록 `ARCHIVES_PATH`(`/archives`) — 배너 전체가 버튼이다 |

- **탭은 경로로 연다**: 빌릴게(`/billilge`·`/billilge/returns`)와 행사(`/events`·`/events/applications`) 목록은 같은 화면을 라우터가 `tab` prop으로 골라 넘긴다(화면이 주소를 비교하지 않아 끝에 `/`가 붙어도 맞다). 탭을 바꿀 때는 replace라 히스토리가 쌓이지 않고, 하단 탭은 두 번째 탭 라우트의 `handle.bottomNavValue`로 그 화면이 선택된다.
- **이동 방식**: 상세·신청·내 내역처럼 화면을 쌓는 이동은 `viewTransition`(슬라이드), 하단 탭 화면과 그 탭으로는 바로 바꾼다.
- **반납 신청은 빌릴게 반납 탭과 같은 흐름**: 확인 모달·토스트를 `useBillilgeReturnRequest` 훅으로 꺼내 두 화면이 같이 쓴다. 모달 왼쪽 버튼은 Figma(`1133:50014`)대로 `닫기`다 — 처음엔 `수정`으로 잘못 들어가 있었다(사물함 칸 선택 확인 모달의 `수정`은 칸을 다시 고른다는 뜻이라 그대로다).
- **누를 수 있는 줄·카드는 버튼으로 그린다**: 신청 카드는 버튼 안에 버튼을 둘 수 없어서 카드 선택을 배지·제목 영역에만 건다(행사 목록 카드와 같은 방식). 공지 배너의 맨 끝 복제 카드는 키보드 포커스를 받지 않는다. 화면 모양은 버튼으로 바꾸기 전과 픽셀 단위로 같다.
- **아직 연결하지 않은 곳**: 학생회비 미납 줄의 납부하기(#105)는 송금 화면 PR(#107)이 머지된 뒤 연결한다. 헤더 설정은 설정 화면 PR(#97)이 직접 연결한다.

## 내 내역 화면(열린피드백 작성내역 `3147:147748`·`3147:147818`·`3147:147756`·`3147:147779` / 학생회비 납부내역 `3147:147860`·`3147:147879`·`3147:147841` / 사물함 배정 상태 `3147:148357`·`3147:148331`) 구현 중 확정된 매핑

| Figma | 코드 | 확인 내용 |
|---|---|---|
| `Content Badge` (답변완료·답변대기, 납부확인중·확인필요·납부완료, 배정완료) | `ContentBadge size="small" variant="solid" color="accent"` | 홈 내 정보 목록과 같은 상태 이름·색이다. 초록 green, 주황 orange, 빨강 red. 상태→배지 매핑은 `FEE_STATUS_BADGES`(`features/fee/constants`)·`LOCKER_STATUS_BADGES`(`features/lockers/constants`) 한 곳에 두고 홈과 같이 쓴다 |
| 작성내역 상세 `해당 회차 답변 모아보기` | `Button color="primary" size="medium" variant="outlined"` | |
| 학생회비 `문의하기`·`다시 납부하기`, 사물함 `사물함 위치 보기` | `Button color="assistive" size="medium" variant="outlined" fullWidth` | 위치 보기의 꺾쇠는 `trailingContent={<IconChevronRight />}` |
| 빈 상태 버튼 `열린피드백 작성하기` / `열린피드백 보러 가기` | `Button color="assistive" size="small" variant="solid"` | 행사 목록 빈 상태(outlined)와 variant가 다르다 |
| 뒤로가기 헤더 | `ScreenHeader variant="normal"` + `TopNavigationButton` | `useBackNavigation(fallbackPath)`(`hooks/`) — 바로 들어와 뒤로 갈 기록이 없으면 홈(상세는 목록, 위치 보기는 배정 상태)으로 보낸다. 대비 경로는 각 기능 `constants`의 경로 상수(`FEE_PAYMENTS_PATH`·`MY_FEEDBACKS_PATH`·`LOCKER_ASSIGNMENT_PATH` 등)를 쓰고, 데이터가 없을 때의 `<Navigate>`도 화면이 넘긴 `fallbackPath`로 간다 |

- **카드·빈 상태는 Stream 로컬**: 작성내역 카드(`FeedbacksHistoryCard`)와 학생회비 확인 내용 카드, 배정된 사물함 카드는 흰 바탕 `rounded-xl p-4` 로컬 카드다. 학생회비 납부 요약과 사물함 배정 요약(배지 + 제목 + 라벨/값 행)은 행사 신청내역 상세 요약과 같은 공용 `StatusSummaryCard`(`components/ui/`)를 쓴다 — 행 내용은 각 기능(`FeePaymentCard`·`LockersAssignmentContent`)이 만들어 넘긴다. 행 간격은 6px로, Figma 학생회비 카드(`3147:147860`)만 8px로 그려진 건 디자인 실수로 보고 맞췄다(#120). 로딩 중에는 같은 파일의 `StatusSummaryCardSkeleton`(행 수만큼 `rowWidths`)이 카드와 같은 높이·간격으로 자리를 채운다. 빈 상태는 행사 목록 Empty State와 같은 이유(`FallbackView`의 일러스트 크기·패딩 고정)로 로컬이다. 둘 다 공용 `EmptyState`를 쓴다 — 열린피드백은 그림 `icons/feedbacks/empty-feedback.svg` + solid 버튼, 사물함은 행사 목록과 같은 `icons/common/empty-events.svg`에 제목만(`titleVariant="body2"`).
- **답변 강조 표시는 두 상세 화면이 공유한다**: 답변 글의 `**굵게**`를 볼드 `Typography`로 바꾸는 `FeedbacksAnswerText`를 모아보기 상세와 작성내역 상세가 같이 쓴다.
- **사물함 위치 보기(`/my/locker/location`)는 Figma에 없다**: 칸 선택 화면 배치를 보기 전용으로 쓴다. 칸 영역(미니맵·확대 스크롤)은 `LockersMapView`로 두 화면이 공유하고, 범례는 화면이 `legend`로 넘긴다(신청 `<LockersLegend />`, 위치 보기 `<LockersLegend variant="mine" />` — "내 사물함" 하나). 내 칸은 배정 정보(`lockerLabel`) 하나에서 정해서 `selectedLockerNumber`로 넘기고, 선택된 칸 모양(Primary/Normal 배경 + 흰 번호)으로 그린다. 보기 전용 여부는 `onSelect`가 없는지로만 판단하고, 이때 칸을 버튼으로 그리지 않는다. 처음 열 때 선택된 칸(`data-selected`)이 화면 밖이면 보일 만큼만 스크롤한다. 신청 화면의 내 칸(구역 목데이터 `isMine`, 초록 테두리, 선택 불가)은 보기 전용에서는 그리지 않는다.
- **Figma와 다르게 둔 값**: 요일은 날짜로 계산해서 Figma의 요일 표기와 다를 수 있다. 사물함 빈 상태 문구의 연도는 기기 시계의 올해다(API 연동 때 서버 값으로 — 코드에 TODO). 날짜는 `lib/date`의 `formatDate`·`formatDateTime`으로 맞추고, 작성내역 상세만 Figma(`3147:147756`)대로 `2026-04-25` 하이픈 표기다.

## 행사 신청내역(`1133:46168` 목록 / `1165:63551` empty / `1133:46181` 상세 / `1133:46131` 신청취소 확인모달 / `1133:46216` 신청취소 상세 + 토스트) 구현 중 확정된 매핑

| Figma | 코드 | 확인 내용 |
|---|---|---|
| `Content Badge` (신청완료·신청취소) | `ContentBadge size="small" variant="solid" color="accent"` | 신청완료 green, 신청취소 red. 목록 카드와 상세가 `EVENTS_APPLICATION_STATUS_BADGES`를 같이 쓴다 |
| 카드 `행사 상세` / `신청 상세` | `Button size="small" color="assistive"` | 앞은 `variant="outlined"`, 뒤는 `variant="solid"`(Fill/Normal 배경). 둘 다 padding 7/14·radius 8·Label 2/Medium이 Figma와 같다 |
| 상세 `신청 취소` | `Button size="medium" color="primary" variant="outlined"` + `sx` | WDS Button 색이 primary/assistive뿐이라 글자·테두리(`box-shadow` inset)만 `Status/Negative`로 덮는다 — `sx={NEGATIVE_BUTTON_SX.outlined}`(`components/ui/negativeButtonSx.ts`, `ConfirmModal`의 빨간 확인 버튼은 `.solid`). outlined primary가 SemiBold 글자라 primary를 고른다 |
| 신청취소 확인모달 | `ConfirmModal tone="negative"` | 사물함 신청 확인 모달과 같은 공용 모달이고, `tone="negative"`가 느낌표 아이콘 + 빨간 확인 버튼을 그린다 |
| 취소 완료 토스트 | `ScreenToast variant="positive"` | 체크 아이콘이 WDS 기본값 그대로 |
| 상세 문항 `Control/Checkbox`·`Control/Radio`·`Textinput/Textarea` | 신청 폼의 `EventsQuestionField` 재사용 | `readOnly`로 읽기 전용(선택 표시는 그대로, 바꿀 수 없음). 입력 폼은 `onAnswerChange`가 필수라 빠뜨리면 타입 검사에서 걸린다. 신청취소 상세는 `disabled`로 WDS 비활성 모양을 쓰고, 선택지 글자는 `Label/Disable`(Figma `1133:46240`) |

- **카드·요약은 Stream 로컬**: 신청내역 카드(`EventsApplicationCard`, 70px 회색 썸네일 + 배지·제목·일시 + 버튼 2개)는 행사 로컬이다. 상세 요약은 공용 `StatusSummaryCard`이고, `EventsApplicationSummary`는 "행사·신청·(취소)" 행만 만들어 넘긴다. 신청 폼·완료 화면의 `EventsSummaryCard`(아이콘 + 일시·장소)와는 다른 카드다.
- **빈 상태는 공용 `EmptyState`**: 버튼은 `action={{ label, onClick }}` 한 묶음으로 받아서 동작 없는 버튼이 생기지 않는다(신청내역 "행사 둘러보기" → `/events`, 행사 목록 모집중 "아카이빙 둘러보기" → `ARCHIVES_PATH`). 그림·버튼 모양은 행사 목록 빈 상태와 같고, 설명 굵기만 다르다(행사 목록 Medium, 신청내역 Regular) — `descriptionWeight`로 고른다. 위치는 목록 영역 가운데가 아니라 Figma대로 토글 아래 176px이다.
- **탭은 경로로 나눈다**: 행사 `/events`, 신청내역 `/events/applications`, 상세 `/events/applications/:applicationId`. 같은 목록 화면을 라우터가 `tab` prop(`"event"`/`"application"`)으로 골라 넘기고(화면이 주소를 비교하지 않아 끝에 `/`가 붙어도 맞다), 탭을 바꿀 때는 replace라 히스토리가 쌓이지 않는다. 신청내역 탭은 Figma에 상태 필터 행이 없어서 숨긴다. 하단 탭은 신청내역 라우트 `handle`의 `bottomNavValue: "event"`로 "행사"가 선택된다.
- **취소는 목록까지 반영된다**: 취소 mutation(`useCancelEventApplicationMutation`)이 목데이터를 바꾸고 신청내역 목록·상세 조회를 무효화한다(상세 key가 목록 key `eventsKeys.applications()` 아래라 한 번에 낡은 것으로 표시되고, 지금 보는 상세와 화면에 없는 목록만 바로 다시 받는다). 요청·토스트 상태는 `useEventsApplicationCancel` 훅이 맡고, 토스트 문구·색은 `CANCEL_TOASTS` 한 곳에 있다. 다시 받는 동안 상세는 스켈레톤 대신 지금 화면을 유지하고, mutation이 다시 받기까지 기다려서 토스트는 취소된 화면과 함께 뜬다. 실패 토스트 문구("신청 취소에 실패했어요. 다시 시도해 주세요.")는 Figma에 없어 임의로 정했다.

## 알림(`3595:107100` 목록 / `3595:107112` empty / `3628:110837` 설정) 구현 중 확정된 매핑

코드는 `src/features/notifications/` 참고.

| Figma | 코드 | 확인 내용 |
|---|---|---|
| `Switch/Switch` (`679:16080`, Small) | `Switch size="small"` | 39×24, 켜짐 배경 `Primary/Normal`(#0066FF), 꺼짐 `Fill/Strong` — 실측으로 Figma와 일치한다. 값은 `checked`/`onCheckedChange`로 제어한다 |
| `Icon/Normal/Setting` (`492:5735`) | `IconSetting` | 알림 목록 헤더 트레일링 설정 버튼. `ScreenHeader variant="normal"`의 `trailing` + `TopNavigationButton variant="icon"` |
| `Icon/Normal/Chevron Left` | `IconChevronLeft` | 뒤로가기 — 다른 `variant="normal"` 화면과 같다 |
| `Divider(new)` 8px (`487:19439`) | `<div className="h-2 … bg-background-alternative">` | 검색 전체 탭의 섹션 구분 띠와 같은 로컬 처리 |
| `Icon/Normal/Megaphone`·`Icon/Normal/Ticket` | 쓰지 않음 | 알림 항목의 카테고리 아이콘은 WDS 아이콘이 아니라 24px 배지 전체(`알림 - 공지` 등 6종)가 Stream 로컬 에셋이다. 배경(`#F7F7F8`, radius 6)과 아이콘 색이 종류마다 고정이라 `src/assets/icons/notifications/*.svg`로 받았다 |

### `Notification Item`은 Stream 로컬이다

항목 하나(`3595:107106`)는 카테고리 배지·라벨·상대 시간 줄 + 메시지 줄로 이뤄진 Stream 고유 목록 행이다. WDS `List`/`Card` 계열과 구조가 달라 `NotificationsItem`으로 새로 만들었고 텍스트는 `Typography`로 채웠다(라벨 `caption1`/`regular`, 시간 `caption2`/`regular`, 메시지 `label1-reading`/`medium`).

- 안 읽은 항목만 `Atomic/Blue/99` 배경이라 `index.css`에 `--color-notification-unread` 토큰을 추가했다. **아이콘 색은 읽음 여부와 상관없다** — 처음엔 첫 항목만 진한 아이콘으로 보여 읽음 표현이라고 오해하기 쉬운데, `빌릴게 반납`·`공지`·`행사`는 원래 진한 파랑, `빌릴게 대여`·`열린피드백`은 원래 연한 파랑이다.
- 항목을 눌렀을 때 이동은 디자인에 없어서 읽음 처리까지만 넣었다.
- 에셋은 `download_assets`의 whole-node svg 내보내기에 컴포넌트 세트 배경(회색 사각형, 가로 5천 px짜리 프레임 도형)이 같이 딸려 와서, 그중 `알림 - …` 24px 배지 그룹만 꺼내 `viewBox="0 0 24 24"` svg로 다시 감쌌다. 공지·행사·열린피드백은 `download_assets`의 `svgAssets`가 회전한 Ratio 레이어 조각으로 쪼개져 나와서 쓸 수 없었다.

### Empty State는 폭을 고정하지 않는다

공용 `EmptyState`의 규칙이다(처음엔 알림 빈 상태에서만 고쳤다가 #147에서 공용으로 합치며 행사·검색에도 적용됐다). Figma 컨테이너 폭 203px은 가장 긴 문구("새로운 소식이 있으면 알려 드릴게요.")에 맞춘 값이다. `w-[203px]`로 고정하면 폰트 폭이 0.2px만 넓어도(Pretendard를 못 불러온 환경에서 실제로 203.2px) 마지막 글자 "요."가 다음 줄로 넘어간다 — 문구 폭에 맡긴다. 수직 위치는 프레임 전체 높이 기준 가운데(헤더 56px만큼 `pb-14`로 올림)이고, 812px 뷰포트에서 중심이 406px로 Figma와 같다.

### 설정 화면의 "전체 알림"은 상태를 따로 두지 않는다

Figma 초기 상태가 전체 꺼짐 + 빌릴게만 켜짐이라 "전체"는 독립된 값이 아니라 카테고리가 모두 켜졌는지로 파생한다. 누르면 네 카테고리를 같은 값으로 맞추고, 하나라도 끄면 전체가 꺼진다. 값은 화면 state뿐이라 새로고침하면 초기값으로 돌아간다(서버 API 연동 때 교체).

## 스플래시·로그인·온보딩(`3658:112096` / `3738:73115`, 화면설계서 `3747:74283` / `3747:74298`) 구현 중 확정된 매핑

코드는 `src/features/auth/`, `src/shared/entities/auth/` 참고.

| Figma | 코드 | 확인 내용 |
|---|---|---|
| `Control/Checkbox` (`440:11057`) | `Checkbox size="medium"` | Figma Control이 24px(박스 18 + 패딩 3)라 **`medium`**이다. 행사 신청 폼에서 쓴 `small`(20px, 패딩 2)이 아니다 — `checkbox/style.js`의 `checkboxSizeStyle`로 확인. 라벨 `x=52`(24 + 간격 8)가 Figma와 일치한다 |
| `Textinput/Textfield` (`445:8591`) | `TextField` | 높이 48, 모서리 12, 입력 글자 16px이 Figma와 일치한다. 숫자 키패드(`inputMode="numeric"`, `type="tel"`)와 자동 하이픈은 화면에서 처리한다 |
| `Divider/Divider` (`445:4786`) | `Divider color="semantic.line.normal.normal"` | 약관 동의 목록의 전체 동의/개별 항목 구분선(1px, `Line/Normal/Normal`) |
| `divider(8px)` (`1256:77295`) | `Divider color="semantic.line.normal.alternative"` | 약관 상세의 조항 구분선(1px, `Line/Normal/Alternative`). **이름이 비슷한 위 구분선과 색이 다르다** |
| `Action Area/Action Area` | `ActionArea` + `ActionAreaButton sx={{ paddingBlock: "16px" }}` | "Action Area 메인 버튼 높이" 규칙 그대로다. 비활성(`다음`)은 WDS disabled 스타일이 Figma `Interaction/Disable` 배경과 맞는다 |
| `Icon/Normal/Chevron Left` | `IconChevronLeft` | 뒤로가기 — 다른 `variant="normal"` 화면과 같다 |
| `Circle Check Motion` (`1712:192849`) | `CompleteCheck` + 공용 `ResultScreen` | 가입 완료 화면은 신청 완료 화면과 같은 뼈대(닫기 X, 체크 모션, 제목·설명, 하단 버튼)다. 새로 만들지 않고 재사용했고, 체크–문구 간격 8이라 `illustrationGap={8}` |

### 반례 — `Pagination/Dots`는 WDS `PaginationDots`와 크기가 다르다

Figma 닷은 지름 6px·간격 6px(중심 간격 12px)이다. WDS `PaginationDots`는 `small`이 8px·간격 8px(중심 간격 16px), `medium`이 10px이고, 닷 크기를 CSS 변수(`--wds-pagination-dot-size`)로만 바꿀 수 있어 내부 오버라이드가 된다(`pagination-dots/style.js` 확인). 그래서 `PaginationDots`(`components/ui`)를 로컬로 짰다 — 로그인 소개 슬라이드와 사물함 구역 사진이 같이 쓴다 — 현재 닷은 `Label/Normal`, 나머지는 같은 색 16% 불투명도.

### 반례 — `K-CONNECT로 시작하기` 버튼은 WDS `ActionAreaButton`이 아니다

배경이 K-CONNECT 브랜드색 `#004F9F`(Figma에서도 변수가 아니라 raw hex)이고 높이 57px·좌측 로고가 있어 WDS 버튼의 색·크기 스케일로 만들 수 없다. `AuthKConnectButton`을 로컬로 두고 색은 `index.css`에 `--color-k-connect` 토큰으로 추가했다.

### 로그인 문구 블록의 Figma 아티팩트 — `Login Copy` 프레임이 50px로 고정돼 있다

문구(제목 28 + 간격 4 + 설명 22 = 54px)가 프레임보다 4px 넘친다. Figma 좌표상 문구–닷 간격이 28px로 보이지만 실제 문구 끝에서 닷까지는 24px이라, 닷 위치(y=538)를 기준으로 `gap-6`을 썼다.

### 로그인 위치는 앱 WebView 영역 기준이다

Figma 프레임의 상태 표시줄(54px)과 홈 바(34px)는 앱 셸 몫이라 웹에는 없다. 로그인 브랜드 헤더 y=126 → 웹에서 72 같은 식으로 그 영역을 뺀 값이다. 브라우저에서 열면(상태 표시줄 없이 화면 전체가 웹) 같은 값이 위로 치우쳐 보여서, `isInAppShell()`이 아닐 때만 로그인 본문을 버튼 위 영역의 정가운데(auto 마진)에 둔다. 앱 WebView에서는 위 Figma 값 그대로다. 스플래시는 웹에서 쓰지 않아 구현하지 않았다.

### K-CONNECT 로그인은 `@billilge/oauth-kconnect`(웹용 `/react`)로 한다

`K-CONNECT로 시작하기`는 `useKConnectLogin({ clientId }).login()`으로 K-CONNECT 인증 사이트로 페이지를 이동시키고(PKCE, `state`는 패키지가 sessionStorage에 보관), 인증 후 K-CONNECT가 되돌려 보내는 `/oauth/kconnect`(`KConnectCallbackScreen`)가 `useKConnectCallback()`으로 `{ code, codeVerifier, redirectUri }`를 받는다. 이 경로는 K-CONNECT에 등록한 redirect URI이자 패키지가 정한 값이라 바꾸지 않는다. 받은 값은 서버(`POST /v1/auth/login/kconnect`)로 보내 서비스 로그인을 마친다(`shared/entities/auth/authQueries.ts`의 `exchangeKConnectCode`). 응답의 `accessToken`은 바로 저장하고(`shared/api/token.ts`, localStorage) 리프레시 토큰은 서버가 HttpOnly 쿠키로 내려 준다. `signUpRequired`가 신규 사용자 여부다. 신규 사용자는 `/login`으로 이동하면서 이름을 navigate state로 넘겨 로그인 퍼널이 `initial`(주소에 단계가 없을 때만 쓰임)로 연락처 단계에서 시작하고, 기존 사용자는 홈으로 간다. 취소·오류(국민대 학생이 아니어서 거부된 경우 포함)나 서버 실패는 `/login`으로 돌아와 실패 토스트를 띄운다. 어느 경우든 주소창에 `code`가 남지 않도록 `replace`로 이동한다.

- **설정:** `client_id`는 환경 변수 `VITE_KCONNECT_CLIENT_ID`(`.env.example` 참고)로 받는다. K-CONNECT의 "허가된 Redirect URI"에 `http://localhost:5173/oauth/kconnect`(개발)와 배포 주소의 `/oauth/kconnect`가 등록돼 있어야 한다 — 폰으로 `192.168.x.x:5173`처럼 접속하면 등록되지 않은 주소라 로그인이 거부된다.
- **설치:** 패키지는 GitHub Packages 비공개 배포라 `.npmrc`에 `@billilge:registry`가 필요하고 `read:packages` 토큰이 있어야 한다(토큰은 파일에 쓰지 않고 환경 변수·사용자 npmrc로 둔다). 패키지가 Expo용 `expo-auth-session`을 optional peer로 선언하는데 pnpm `autoInstallPeers`가 설치까지 해서 웹에 필요 없는 Expo 의존성 수백 개가 딸려 오므로, `pnpm-workspace.yaml`의 `overrides`로 뺐다.
- **계정에서 나가기:** 로그아웃·회원 탈퇴는 `logout()`(`shared/entities/auth/authQueries.ts`)을 부른다. 서버(`POST /v1/auth/logout`)가 리프레시 쿠키를 지우면 `endSession`으로 세션을 끝내고, 로그인 화면 이동과 캐시 비우기는 `AuthEntryGate`가 맡는다. 로그아웃이 실패하면 쿠키가 남아 재발급으로 다시 로그인되므로 설정 화면에 남아 토스트로 알린다. 탈퇴 완료는 실패해도 세션을 끝내고 나간다. 앱이 로그인 유지를 맡는 웹뷰에서는 서버 대신 `auth.logout`을 앱에 보내고 바로 세션을 끝낸다.
- **연락처는 010 고정:** 가입 연락처는 `010`으로 시작하는 숫자 11자리여야 `다음`이 켜진다(`isValidPhoneDigits`). 설정의 전화번호 변경(#97)과 같은 기준이라, 구 번호(011·016 등)로 가입한 뒤 설정에서 같은 번호로 바꾸지 못하는 일이 없다.
- **로그인 가드는 모든 화면에 걸린다:** `AuthEntryGate`가 레이아웃 라우트(`ScreenLayoutRoute`)를 감싸서, 내 정보(`membersQueries.me()`)가 401이면 `/login`으로, 가입을 마치지 않았으면(`signUpRequired`) 로그인 퍼널의 연락처 단계로 `replace`한다(모르는 경로 `*`도 마찬가지). 저장된 토큰이 있으면 내 정보를 기다리지 않고 화면부터 열고, 없으면(리프레시 쿠키만 남았을 수 있다) 확인될 때까지 빈 화면으로 기다린다. 로그인 없이 열려야 하는 화면은 라우트 `handle`에 `isPublic: true`(`AuthRouteHandle`)로 표시하며 지금은 `/login`과 `/oauth/kconnect` 둘이다. 표시가 없으면 보호 화면으로 보므로 새 화면을 추가해도 가드가 자동으로 걸린다. 로그인한 상태로 `/login`에 오면 퍼널이 홈(`/home`)으로 보낸다. 홈은 `/home`이고 `/`는 `/home`으로 리다이렉트한다(앱 WebView 진입 주소 호환). 이 가드는 화면 이동을 정리할 뿐이고, 실제 인증은 서버 API가 검증해야 한다. 로그인 후 원래 가려던 화면으로 돌아가는 동작은 없고 항상 홈으로 간다.
- **가입 여부는 내 정보로 본다:** 서버는 가입을 마치지 않은 회원에게도 정식 토큰을 내려 준다. 그래서 토큰은 로그인 응답을 받자마자 저장하고(가입 제출에 필요하다), 가입 여부는 내 정보의 `signUpRequired`로 판단한다. 가입을 마치면 완료 단계에서 홈으로 갈 때 내 정보를 새로 받는다 — 제출 직후 받으면 완료 단계로 바뀌기 전에 퍼널이 홈으로 보낸다.
- **토큰 만료(401):** 액세스 토큰이 401로 거절되면 리프레시 쿠키로 재발급하고 원래 요청을 다시 보낸다(`recoverSession`, 자세한 규칙은 `coding-style.md`의 데이터 로딩). 재발급도 401이면 `endSession`이 토큰을 지우고, 알림(`subscribeSessionEnd`)을 받은 `AuthEntryGate`가 `/login`으로 `replace`하고 캐시를 비운다.
- **가입 제출:** `POST /v1/app/members/sign-up`(`shared/entities/members/membersQueries.ts`의 `signUp`)에 전화번호(`phoneNumber`), 인증한 이메일, 약관 셋의 동의 여부(`termAgreements`)를 보낸다. 약관은 서버 약관 종류(`TermType` — 필수 `PRIVACY_POLICY`·`TERMS_OF_SERVICE`, 선택 `NOTIFICATION_CONSENT`)를 퍼널 context의 키로도 그대로 쓰고, 선택 약관은 동의하지 않았으면 `agreed: false`로 보낸다.
- **로그인 목은 없다:** 예전 개발 서버 전용 우회(`?mockKConnect=`, `&mockLogin=`)는 서버 연동과 함께 지웠다(이메일 인증도 서버 API로 바꿔 로그인·가입에 남은 목은 없다). 로컬에서 끝까지 확인하려면 `.env`의 `VITE_API_BASE_URL`(개발 서버)과 K-CONNECT에 등록된 redirect URI(`http://localhost:5173/oauth/kconnect`)가 필요하다. 취소·오류는 `/oauth/kconnect?error=access_denied`로 확인한다.

### 로그인·가입은 useFunnel 퍼널 하나(`AuthSignUpScreen`)다

로그인 → (K-CONNECT 인증) → 연락처 → 이메일 → 인증번호 → 약관 동의 → 약관 상세 → 가입 완료를 `@use-funnel/react-router-dom`의 `useFunnel`로 묶었다(라우트 `/login`, 단계는 `?auth.step=`). 퍼널 파일(`AuthSignUpScreen.tsx`)은 단계 전환(어느 단계에서 어디로, 무슨 값을 넘기는지)만 맡고, 단계 화면은 `features/auth/steps/`에 파일 하나씩(`AuthLoginStep`, `AuthEmailStep`, `AuthEmailCodeStep`, `AuthPhoneStep`, `AuthTermsStep`, `AuthTermsDetailStep`, `AuthCompleteStep`) 나눠 두며 전환은 콜백 prop으로 받는다. 단계·context 타입과 `guard`는 `constants/authSignUpFunnel.ts`, 단계 화면이 함께 쓰는 뒤로가기 버튼·하단 버튼은 `components/`(`AuthBackButton`, `AuthBottomAction`)에 있다. 단계 사이에 넘기는 이름·연락처·이메일·약관 동의는 퍼널 context가 들고 있어서, 약관 상세(`history.push`)를 다녀와도 동의 상태가 유지된다(별도 저장소·navigate state 불필요). 동의 체크나 연락처 입력은 단계를 바꾸지 않고 `history.replace`로 context만 갈아 끼운다(히스토리가 늘지 않음). context는 history.state에 있어서 새로고침해도 지금 단계가 그대로 남는다 — use-funnel의 언마운트 정리(cleanup)는 개발 모드 StrictMode의 재마운트에서 단계를 지워 버려서 `disableCleanup`으로 껐다. 인증번호 단계는 발송 시각(`codeSentAt`)을 context에 남겨, 새로고침해도 다시 보내지 않고 5분 타이머를 이어서 센다. 앞 단계 값이 없이 중간 단계로 들어오면(주소 직접 입력·새 탭) 각 단계의 `guard`가 걸러서 로그인으로 돌려보낸다. 단계가 바뀌는 이동(`push`, 가입 완료로의 `replace`)에는 슬라이드(View Transition)를 켜고, 체크·연락처 입력처럼 context만 갈아 끼우는 `replace`에는 켜지 않는다. 라이브러리 기본 `useFunnel`은 옵션 이름을 `unstable_viewTransition`으로 넘기는데 React Router 7.18은 `viewTransition`만 알아서(소스에 이전 이름이 없다) 슬라이드가 무시된다. 그래서 `src/lib/useFunnel.ts`에 같은 라우터 어댑터를 `createUseFunnel`로 직접 만들고 옵션 이름만 바꿨다(라이브러리의 "라우터 직접 만들기" 가이드 방식) — 라이브러리를 올릴 때 이 이름이 고쳐졌는지 확인하고 고쳐졌다면 이 파일을 지운다.

### 이메일 인증(`4413:25855` 이메일 인증 작업 — `4473:48819` 이메일인증 4 / `4473:48952` 이메일인증 5) 구현 중 확정된 매핑

K-CONNECT 인증을 마친 신규 사용자는 연락처 입력(`AuthPhoneStep`) 다음에 이메일 입력(`AuthEmailStep`) → 인증번호 입력(`AuthEmailCodeStep`)을 거쳐 약관 동의로 간다(기존 사용자는 홈으로 바로 간다). 콜백이 신규 사용자를 `/login`으로 보내면 퍼널이 연락처 단계에서 시작하고, 뒤로가기는 로그인 화면으로 돌아간다. 이메일 인증을 K-CONNECT 뒤에 둔 이유: 로그인 전에는 신규·기존을 구분할 수 없어 기존 사용자도 매번 인증해야 하고, 인증 API가 토큰 없이 열려야 하며 인증 결과를 회원에 묶을 수 없다. 같은 Figma 섹션의 `이메일인증 1~3`은 이메일을 `@` 앞뒤로 나눠 받던 이전 시안이라 구현하지 않았다.

| Figma 인스턴스 | 코드 | 확정 근거 |
|---|---|---|
| `Textinput/Textfield` (`445:8591`) | `TextField`(`@wanteddev/wds`) | 이미 확정한 매핑. 라벨("이메일")은 `TextField`가 그리지 않아 형제 `Typography as="label"`로 그린다(설정 전화번호 변경과 같다). 값이 있을 때 뜨는 지움(X) 버튼은 기본 제공이라 Figma와 맞는다 |
| `Top Navigation/Resource/Contents` | `ScreenHeader`(`leading` 뒤로가기) | 연락처·약관 단계와 같다 |
| `Action Area`(`인증번호 받기`) | `AuthBottomAction` | 연락처 단계와 같은 56px 보정 버튼 |
| `인증번호 칸` (`4519:50281`, `state=off/on`) | Stream 로컬 `VerificationCodeInput` | WDS에 인증번호 입력 컴포넌트가 없다(`dist/components`에서 확인 — `virtual-input`은 폼용 숨은 입력 도우미). 칸 6개는 보이기만 하고 실제 입력은 투명한 `<input>` 하나가 받는다(`inputMode="numeric"`, `autoComplete="one-time-code"`) |

- **칸 실측:** 48×60, 모서리 8px, 배경 `Background/Normal/Alternative`(`bg-background-alternative`), 칸 사이 9px, 숫자 Title 2/Bold 28px `Primary/Normal` — Figma와 일치.
- **6자리를 채우면 바로 확인한다.** 이 화면에는 하단 버튼이 없다(Figma 5번). 맞으면 약관 동의 단계로 가고(뒤로가기는 이메일 단계), `다시 보내기`는 새 인증번호를 보내면서 5분 타이머(`04:59`)를 다시 센다.
- **Figma에 없는 것:** 인증번호 오류·만료·발송 실패는 디자인이 없어서 공용 `ScreenToast`로 알린다. 칸의 포커스 표시도 없어서(Figma `state=on/off`만 있다), 입력칸에 포커스가 있을 때 다음에 채울 칸에 `Primary/Normal` 색 세로선이 1초 주기로 깜빡이는 커서를 더했다(모션 줄이기에서는 깜빡이지 않는다). 키패드가 안 올라온 상태와 구분되고 칸을 눌러 입력하라는 단서가 된다. 어느 칸을 눌러도 입력은 맨 뒤에 붙는다. 단계 표시는 연락처 `1 / 3`, 이메일·인증번호 `2 / 3`, 약관 `3 / 3`으로 맞췄다(Figma 이메일인증 4·5에는 표시가 없고 연락처·약관 화면의 표시와 이어지게 더했다).
- **서버 API로 보낸다(stream-server #210):** 인증번호 발송(`POST /v1/app/members/email-verifications`)·확인(`.../confirm`)은 `shared/entities/members/membersQueries.ts`의 `requestEmailVerification`·`verifyEmailCode`가 맡는다(서버 경로가 `/members`라 로그인(`auth`)이 아닌 `members` 엔티티에 둔다). 서버 규칙은 인증번호 5분 유효, 재발송 1분 뒤부터·하루 10번, 5번 틀리면 새로 받기, 인증 뒤 30분 안에 가입이다. 발송 성공 응답은 메일을 대기열에 넣었다는 뜻이라 메일 도착을 보장하지 않는다.
- **에러는 코드별 문구로 알린다:** 화면이 갈라 처리하는 코드는 `MEMBERS_ERROR_CODES`(`membersQueries.ts`)에 모으고, 코드 → 토스트 문구는 `features/auth/utils/emailVerificationErrorMessage.ts`가 고른다(문구는 `constants/auth.ts`). 서버 문구(`~습니다`)를 그대로 쓰지 않고 다른 화면처럼 `~요` 말투의 클라이언트 문구를 쓴다. 모르는 코드·네트워크 실패는 단계별 "다시 시도" 문구다.
- **가입 때 이메일을 다시 인증해야 하면 이메일 단계로 돌아간다:** 약관 동의의 가입 제출이 `EMAIL_NOT_VERIFIED`(인증 30분 경과)나 `EMAIL_ALREADY_EXISTS`(그사이 다른 회원이 가입)로 거절되면 안내 토스트를 띄우고 한 단계 뒤(이메일 입력)로 돌아간다. 인증번호 단계는 약관 동의로 대체돼서 한 단계 뒤가 이메일 단계다. 토스트는 단계가 바뀌어도 남도록 퍼널 화면(`AuthSignUpScreen`)이 그린다.
- **이메일은 형식만 확인한다**(`isValidEmail`). 허용 도메인 제한은 서버 정책이 정해지면 더한다.

## 설정 화면 (설정 `3524:152322` / 전화번호 변경 `3524:152450` / 회원 탈퇴 `3524:152473`)

코드는 `src/features/settings/` 참고.

### 알림 설정 화면은 설정이 아니라 알림 기능이 갖는다

Figma는 같은 알림 설정 화면을 **설정 섹션(`3524:152367`)과 알림 섹션(`3628:110837`) 두 군데에 복제**해 뒀다(노드 구조·좌표·문구가 완전히 같다). 디자인이 둘이라고 화면을 둘 만들면 안 된다 — 코드는 `features/notifications/NotificationsSettingsScreen`(`/notifications/settings`) 한 벌만 두고, 설정 화면의 "알림 설정" 행과 알림 목록 헤더의 설정 버튼이 **같은 경로로** 들어간다. 카테고리 문구·초기값도 `features/notifications/constants/notifications.ts`가 단일 출처다.

### 새로 확정된 WDS 매핑

| Figma 인스턴스 | 코드 | 확정 근거 |
|---|---|---|
| `Textinput/Textfield` | `TextField`(`@wanteddev/wds`) | 메인 컴포넌트 Node ID `445:8591` + [공식 문서](https://montage.wanted.co.kr/docs/components/selection-and-input/text-field/design). radius 12px·padding 12px 실측 일치 |

`Switch/Switch`·`Icon/Normal/Setting`·`Divider(new)` 8px은 위 "알림" 절에서 이미 확정한 매핑을 그대로 쓴다.

**`TextField`는 입력 박스만 그린다** — Figma `Textinput/Textfield`는 라벨(Heading) + 입력칸 + 안내 문구를 한 컴포넌트로 묶고 있지만, 코드 쪽 `TextField`에는 label·helper 슬롯이 없다. 그래서 "새 전화번호" 라벨과 "행사 신청 시 사용돼요." 안내는 Figma 구조대로 형제 요소로 따로 그린다. WDS `Label`은 required `*`만 더해주는 `Typography` 래퍼라 쓸 이유가 없다(행사 신청 폼 절의 선례와 같은 판단). 값이 있을 때 뜨는 지움(X) 버튼은 `TextField`가 기본으로 그려서 Figma 입력 중 상태(`3524:152465`)와 그대로 맞는다.

### 설정 행의 `Arrow`는 WDS가 아니다

설정 화면 모든 행 끝의 화살표(`445:12456` "Arrow")는 `search_design_system`으로 WDS를 뒤져도 같은 이름이 없다(WDS는 `Icon/Normal/Arrow *`·`Icon/Normal/Chevron *` 네이밍). 133번째 줄 "제외됨" 목록의 `Icon/Arrow`와 같은 Stream 전용 아이콘이라 SVG를 받아 `src/assets/icons/settings/arrow-right.svg`로 커밋했다. 색(`#C2C4C8` = `Atomic/Cool Neutral/90`)이 에셋에 구워져 있어 토큰은 새로 추가하지 않았다.

**에셋은 12×12인데 슬롯은 8×12다.** Figma도 12×12 뷰박스를 `width: 8px; height: 12px` 자리에 `preserveAspectRatio="none"`으로 넣어 가로를 눌러 쓴다. 내려받은 SVG를 그대로 `className="h-3 w-2"`로 쓰는 게 Figma와 같은 결과다 — 8×12로 다시 내보내거나 종횡비를 맞추려 들면 오히려 어긋난다.

### Figma 노드 ID가 통째로 갈린 적이 있다

설정 섹션은 한 번 통째로 다시 만들어졌다. 옛 ID(`1799:85920` 섹션, 설정 `3013:116135`, 알림 설정 `3013:116182`, 전화번호 변경 `1799:87220`, 로그아웃 모달 `1799:87183`)는 **파일에서 삭제되어 조회되지 않는다.** 탈퇴 계열(`3524:152473`·`3524:152505`·`3524:152517`)만 그대로다. 주석의 nodeId가 `get_design_context`에서 "not found"로 나오면 먼저 섹션이 다시 만들어졌는지 확인한다.

## 학생회비 계좌 송금 플로우(`3562:162833` 외 5종) 구현 중 확정된 매핑

| Figma 인스턴스 | 코드 | 확정 근거 |
|---|---|---|
| `Textinput/Textfield` | `TextField`(`@wanteddev/wds`) | 메인 컴포넌트 Node ID `445:8591` + [공식 문서](https://montage.wanted.co.kr/docs/components/selection-and-input/text-field/design). 남은 학기 수 입력칸(`3562:162844`)이 335×48·radius 12px로 실측 일치 |
| `Icon/Normal/Upload` | `IconUpload`(`@wanteddev/wds-icon`) | 메인 컴포넌트 Node ID `3716:22984`("내용을 업로드할 때 사용합니다") |
| `Icon/Normal/Trash` | `IconTrash`(`@wanteddev/wds-icon`) | 메인 컴포넌트 Node ID `3562:162692`("내용을 삭제할 때 사용합니다") |
| `Modal`(`3562:162972`) | 공용 `ConfirmModal` | 311×190·radius 24px·버튼 2개로 기존 `Modal`(`995:34701`)과 같은 인스턴스다 |

### `Image Upload Button`은 WDS가 아니다

업로드 버튼(`3716:23609`, 335×46·radius 10px·1px `Line/Normal/Neutral` 테두리 + primary 라벨)은
`search_design_system`에 같은 모양이 없다. 안쪽 아이콘만 WDS `Icon/Normal/Upload`고 껍데기는 Stream
로컬이다 — WDS `Button`의 outlined는 radius·높이가 달라서 쓰지 않았다.

### 파일 행 아이콘(`fa7-solid:image`)도 WDS가 아니다

업로드한 파일 행의 28px 이미지 아이콘(`3562:162924`)은 이름 그대로 FontAwesome 글리프다. WDS
`IconImage`는 외곽선 스타일이라 **이름은 비슷해도 모양이 달라서** SVG를 받아
`src/assets/icons/fee/image-file.svg`로 커밋했다.

### 48px 일러스트는 `export`로 받고 캔버스 배경을 걷어내야 한다

`Won Icon`(`3562:163032`)·`Send Fast Icon`(`3562:162980`)은 `svgAssets`가 레이어별로 쪼개져 나와
`download_assets`의 `export`(format `svg`)를 써야 한다. 그때 붙는 `<rect fill="#EFEFEF">`와 캔버스
전체를 덮는 `<g id="UI">` 조상 path들을 지우고 아이콘 그룹만 남겼다(사물함 유의사항 일러스트와 같은 처리).

### 송금 확인 화면의 Sub Action은 `ActionArea variant="strong"`이다

주 버튼 아래 텍스트 버튼을 세로로 쌓는 배치(`3562:162974`)는 WDS가 `variant="strong"`일 때만
`flex-direction: column` + `gap: 8px`가 된다(기본값은 가로 12px). 다만 `ActionAreaButton variant="sub"`가
세로 margin 8px을 따로 갖고 있어 그대로 두면 간격이 16px이 되므로 `sx`로 `marginBlock: 0`을 준다.
높이도 Figma가 44px인데 WDS는 28px이라 `paddingBlock: "12px"`로 보정한다.

### 카드 테두리를 `border`로 그리면 안쪽 폭이 2px 깎인다

업로드한 이미지 카드(`3562:162918`)는 Figma에서 335×104 안에 303px 행이 들어간다. CSS `border`는
`box-sizing: border-box` 때문에 가로·세로를 각각 2px씩 먹어서 333/102가 된다 — `outline-1`
`-outline-offset-1`로 그려야 Figma 수치와 맞는다.

### 계좌 송금은 useFunnel 퍼널 하나(`FeeTransferScreen`)다

남은 학기 수 → 학점이수현황 캡처 → 송금 방법 → 송금 확인(토스) 또는 송금 후 복귀 안내(계좌이체) → 확인요청 완료를 `@use-funnel/react-router-dom`의 `useFunnel`로 묶었다(라우트 `/fee/transfer`, 단계는 `?fee.step=`). 로그인·가입 퍼널(`AuthSignUpScreen`)과 같은 구성이다 — 퍼널 파일(`FeeTransferScreen.tsx`)은 단계 전환만 맡고, 단계 화면은 `features/fee/steps/`에 파일 하나씩(`FeeTransferSemesterStep`, `FeeTransferTranscriptStep`, `FeeTransferMethodStep`, `FeeTransferReturnGuideStep`, `FeeTransferConfirmStep`, `FeeTransferCompleteStep`) 두며 전환은 콜백 prop으로 받는다. 단계·context 타입과 `guard`는 `constants/feeTransferFunnel.ts`에 있고, 단계 화면이 공유하는 뼈대는 `components/FeeTransferStepLayout.tsx`다(뒤로가기는 `onBack` prop으로 받아서 첫 단계는 플로우 밖으로, 나머지는 이전 단계로 간다).

처음에는 단계마다 라우트를 따로 뒀는데(`/fee/transfer/semester` 등 5개), 그러면 단계 사이에 값을 navigate state로 넘겨야 해서 남은 학기 수가 캡처 단계에서 읽히지 않고 고른 파일도 다음 단계로 넘어가지 않았다. 퍼널 context로 바꾸면서 두 값이 플로우 끝까지 이어지고, 송금 단계에서 뒤로 돌아와도 입력이 남는다. 학기 수 입력은 단계를 바꾸지 않고 `history.replace`로 context만 갈아 끼운다(히스토리가 늘지 않음). 앞 단계 값 없이 중간 단계로 들어오면(새로고침·주소 직접 입력) `guard`가 걸러서 첫 단계로 돌려보낸다.

**캡처 이미지(`File`)는 context에 담지 않는다.** context는 history.state에 실리는데, Chromium(Android WebView 포함)은 `File`이 든 history.state를 뒤로가기로 되살리지 못하고 state를 통째로 `null`로 돌려준다 — 처음엔 `File`을 context에 담았다가 송금 단계에서 뒤로 가면 퍼널이 첫 단계로 초기화되는 걸 확인하고 바꿨다. 고른 파일은 퍼널 화면(`FeeTransferScreen`)의 state가 들고 있고(단계를 오가도 화면은 그대로라 남는다), context에는 문자열·숫자만 싣는다. 새로고침하면 캡처만 다시 고르면 된다. 캡처 단계에서 "다음"을 누르면 퍼널이 캡처를 올리고(`useUploadFileMutation`) 송금 링크를 받아(`feeQueries.transferGuide`) 파일 키(`proofImageKey`)와 링크(`transferLinkUrl`)를 다음 단계 context에 싣는다 — 업로드 실패를 송금하기 **전에** 알리기 위해서다. 토스에서 돌아와 같은 파일로 다시 누르면 또 올리지 않는다.

퍼널은 들어올 때 내 납부 상태(`feeQueries.me`)를 한 번만 보고, 미납·확인필요가 아니면 납부내역으로 보낸다. 들어올 때의 값만 보는 이유는 납부 요청을 보내면 상태가 납부확인중으로 바뀌는데, 그때 완료 단계에서 쫓겨나면 안 되기 때문이다. 단계를 넘기지 못한 실패(업로드·송금 링크·납부 요청)는 퍼널이 토스트 하나로 알린다 — 납부 요청(송금 확인·복귀 안내)의 실패는 이미 송금한 뒤라 "다시 송금하라"로 읽히지 않게 요청 실패로만 안내한다.

토스 이동 실패(`3562:163046`)와 캡처 업로드 전/후(`3562:162845` / `3562:162891`)는 각각 **한 단계 안의 state**다. Figma가 프레임을 나눠 뒀지만 퍼널 단계로는 올리지 않았다 — 뒤로가기로 돌아갈 지점이 아니기 때문이다.

**송금 방법 단계(`FeeTransferMethodStep`, Figma `5365:89327`)** — 토스를 쓰지 않는 학생도 낼 수 있게 토스 이동 안내(`3562:163025`) 자리를 "어떻게 송금할까요?"로 바꿨다. WDS `RadioGroup` 안에 선택 카드 두 개(`FeeTransferMethodOption` — `RadioGroupItem`에 label prop이 없어서 카드 전체를 `<label htmlFor>`로 감쌌다)를 두고, 고른 방법에 따라 메인 버튼만 "토스로 이동하기" / "계좌번호 복사하기"로 바뀐다. 토스는 송금 확인 단계로, 계좌이체는 송금 후 복귀 안내 단계로 넘어간다.

- **이 화면만 제목이 Heading 2(20px) + Label/Normal**이다(`FeeTransferStepLayout`의 `titleVariant="heading2"`). 안내 문구와 카드 사이는 12px(`contentGap={12}`).
- **카드**: 335×74, 안쪽 여백 세로 14px·가로 16px, 고르지 않은 테두리는 Line/Normal/Normal(`outline-line-normal-normal`, 0.22 — Neutral 0.16보다 진하다), 제목 Body 2 Bold(15px)·설명 Label 2(13px), 둘 사이 4px.
- **라디오 행 정렬(수정 `5364:3183`)**: 라디오를 높이 24px 틀 가운데에 두고 제목 줄도 최소 24px로 가운데 맞춘다 — 카드 위끝에 붙이면 제목보다 2px 위로 뜬다. WDS small 라디오는 원(16px) 둘레에 padding 2px을 둔 20px 상자라 틀을 왼쪽으로 2px 당겨(`-ml-0.5`) 원이 카드 안쪽 끝(16px)에, 제목이 42px에 오게 했다(Figma와 같은 자리).

- **계좌번호는 화면에 보여 주지 않는다.** 복사(`lib/copyText` — `navigator.clipboard`가 막히면 `execCommand("copy")`로 한 번 더)하고 `positive` 토스트("계좌번호를 복사했어요.")로 알린다. 복사 문자열은 `{은행} {계좌번호}`(예: `국민 94160201434699`)다 — 은행 앱이 붙여 넣은 계좌를 알아보기 쉽다. 둘 다 막히면 계좌번호를 담은 `cautionary` 토스트를 15초 띄우고 그래도 송금 후 복귀 안내로 넘긴다 — 멈추면 다음으로 갈 길이 없다.
- **설명에 금액 근거를 적는다:** "학생회비는 한 학기에 10,000원이에요. 남은 3학기만큼 **30,000원**을 보내 주세요." 보낼 금액은 계좌이체면 은행 앱에 직접 넣어야 해서 `Typography color="semantic.primary.normal" weight="bold"`로 강조하고, 토스트에는 다시 적지 않는다. 한 학기 금액은 서버가 따로 주지 않아서 송금 금액 ÷ 남은 학기 수로 구한다(서버가 남은 학기 수 × 한 학기 금액으로 계산한다).
- 고른 방법은 퍼널 화면 state라 송금 확인·복귀 안내에서 뒤로 와도 남는다. 토스 이동 실패 화면의 뒤로가기는 방법 고르기로 돌아온다(계좌이체로 바꿀 수 있게).
- 문구는 토스 UX 라이팅 규칙(해요체·능동형 "복사했어요"·긍정형·한자어 명사 나열 풀어 쓰기)에 맞췄다.

**송금 후 복귀 안내(`FeeTransferReturnGuideStep`, Figma `5365:88979`, 수정 `5364:3200`)** — 계좌이체는 계좌번호를 복사하자마자 "송금을 완료하셨나요?"를 묻는 게 어색해서, 먼저 "송금 후 이 화면으로 돌아와 주세요"를 보여 준다. 은행 앱에서 보내고 돌아와 "송금 완료하고 계속하기"를 누르면 바로 납부 확인을 요청한다 — 계좌이체에서는 이 화면이 송금 확인을 대신해서 같은 확인을 두 번 묻지 않는다(#258 리뷰). 토스는 앱이 금액까지 채워 열려서 이 안내 없이 송금 확인으로 간다. 납부 요청은 두 단계가 퍼널의 같은 함수(`submitTransfer`)로 보내서 실패 처리(이미 요청됨·캡처 없음·그 밖)가 같다. 종이비행기·뼈대는 송금 확인과 같고, 송금 확인과 이 화면 모두 아이콘·제목·설명 사이가 8px이다(송금 확인은 수정 전 12px).

**"다음에 할게요" 확인 모달(`FeeTransferPostponeModal`, Figma `5365:88888`)** — 송금 확인·복귀 안내의 "다음에 할게요"는 바로 빠져나가지 않고 공용 `ConfirmModal`(Figma Modal `995:34701`)로 "송금 확인을 다음에 할까요?"를 묻는다(잘못 눌러 이탈하지 않게). 왼쪽 "계속 진행하기"는 닫기, 오른쪽 "다음에 하기"가 플로우를 빠져나간다. 설명 "송금했다면 계속 진행해서 [○○] 버튼을 눌러 주세요."의 버튼 이름은 그 화면의 메인 버튼에 맞춘다 — 송금 확인은 [네, 송금했어요](Figma 그대로), 복귀 안내는 [송금 완료하고 계속하기].

캡처 단계의 "K스마트멘토↗"는 밑줄도 글자와 같은 Primary 색이다(수정 `5364:3182`) — 밑줄을 버튼이 아니라 글자(`Typography`)에 그어야 제목 색(검정)이 되지 않는다.
