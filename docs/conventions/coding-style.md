# Coding Style

> TypeScript/React 코드 작성 시 지키는 공통 컨벤션.

## TypeScript

- `strict: true`. `any` 금지 — 불가피하면 `unknown` + 좁히기.
- 컴포넌트 props·외부에 노출하는 함수는 타입을 명시한다. 내부 지역 변수는 추론에 맡긴다.
- **객체 형태(컴포넌트 Props 등)는 `interface`**, `type`이어야만 하는 것(유니온·유틸리티 조합·별칭·조건부 타입)만 `type`으로 쓴다.
  - 근거: TS 공식 핸드북의 휴리스틱 — *"use `interface` until you need to use features from `type`"*.
  - 참고: [Handbook — Type Aliases vs Interfaces](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#differences-between-type-aliases-and-interfaces)

## 네이밍

- 컴포넌트 파일/이름: PascalCase (`UserCard.tsx`).
- 훅: `useXxx`. 일반 함수/변수: camelCase. 상수: `UPPER_SNAKE_CASE`.
- 불리언: `is` / `has` / `should` 접두사.
- 폴더: 도메인명 소문자 또는 kebab-case.
- **도메인 이름은 임의로 번역/축약하지 않는다.** `features/<기능>/` 폴더명, 라우트 경로, 도메인 접두사가 붙는 컴포넌트/타입명은 `docs/conventions/terminology.md`(용어 사전)의 코드 용어를 그대로 쓴다 — 백엔드 API 엔드포인트 네이밍과 맞추기 위함이다. 사전에 없는 새 도메인이면 먼저 그 문서에 추가한 뒤 코드에 반영한다.

## 폴더 구조

- 기능 기반(feature-based) 구조를 쓴다. `app/`(라우팅 껍데기)·`components/ui/`(공용 UI)·`hooks/`·`lib/`·`utils/`·`constants/`는 실제로 내용이 생길 때 만든다 — 빈 폴더를 미리 만들지 않는다.
- 화면 단위 기능이 생기면 `features/<기능>/`, 여러 화면이 공유하는 서버 계약(API·쿼리·타입)이 생기면 `shared/entities/<도메인>/`을 그때 도입한다.
- 서버와 주고받는 코드는 `shared/`에 둔다 — 요청 클라이언트는 `shared/api/`, 도메인 조회는 `shared/entities/<도메인>/`. `lib/`에는 요청을 직접 보내지 않는 도구(`queryClient`·날짜 포맷·앱 브리지 등)만 둔다.
- import는 절대경로 `@/`(`./src/*`)를 쓴다. 상대경로는 같은 기능 폴더 내부에서만.
- 그룹 순서: ① 외부 라이브러리 → ② `@/` → ③ 상대경로. 저장 시 Biome의 `organizeImports`가 자동 정렬한다.

## 라우팅

- 라우트는 `src/app/router.tsx`의 **객체 배열 한곳**에서 `createBrowserRouter`로 정의하고, `satisfies RouteObject[]`로 형태를 검사한다. JSX `<Routes>`/`<Route>`로 선언하지 않는다 — 화면별 옵션(`handle`)을 선언 시점에 타입 검사하기 위해서다.
- 새 화면은 `ScreenLayoutRoute` 레이아웃 라우트의 `children`에 추가한다. 옵션이 다른 화면이 생겨도 **레이아웃 라우트를 따로 선언하지 않는다**(따로 두면 화면을 오갈 때 레이아웃이 다시 마운트된다).
- 화면별 레이아웃 옵션은 라우트 `handle`에 `satisfies ScreenRouteHandle`로 지정한다. 오타(`hasBottomnav` 등)는 타입 검사에서 걸린다.

  ```tsx
  {
    element: <EventsApplicationScreen />,
    handle: { hasBottomNav: false } satisfies ScreenRouteHandle,
    path: "/events/:eventId/apply",
  }
  ```

  새 옵션이 필요하면 `src/app/ScreenLayoutRoute.tsx`의 `ScreenRouteHandle`에 필드를 추가하고, 그 값을 `ScreenLayout` prop으로 넘긴다. 현재 필드는 `hasBottomNav`(하단 탭 표시)와 `background`(375×812 프레임 배경 — 헤더 뒤까지 포함이라 화면 본문에서 칠할 수 없다. 신청 완료처럼 Figma가 흰 배경으로 그린 화면만 `"normal"`), `bottomNavValue`(하단 탭에서 선택돼 보일 탭 — 행사 신청내역 `/events/applications`처럼 하단 탭 경로와 주소가 다른 탭 화면만 지정)다. 같은 화면을 탭마다 다른 경로로 쓸 때는 화면이 주소를 해석하지 않고 라우터가 `<EventsListScreen tab="application" />`처럼 prop으로 넘긴다.
- **로그인 가드는 전역이다.** `AuthEntryGate`가 `ScreenLayoutRoute`를 감싸서 모든 화면에 걸리고, 로그인 없이 열려야 하는 라우트만 `handle`에 `isPublic: true`를 `satisfies ScreenRouteHandle & AuthRouteHandle`로 표시한다(현재 `/login`, `/oauth/kconnect`). 표시가 없으면 보호 화면이라 새 화면에는 아무것도 적지 않으면 된다. 홈·로그인처럼 여러 곳이 이동 대상으로 쓰는 경로는 문자열을 직접 쓰지 않고 `HOME_PATH`(`features/home/constants/home.ts`)·`LOGIN_PATH`(`features/auth/constants/auth.ts`)를 쓴다. 다른 경로 상수처럼 그 화면의 기능 폴더 `constants/`에 두며, `components/ui/`처럼 기능을 모르는 공용 코드는 기능 폴더를 import하지 않으므로 경로 문자열을 직접 쓴다(`ScreenLayout`의 하단 탭 경로).
- `ScreenLayout`은 **라우터를 모르는 prop 기반 컴포넌트**로 유지한다. 라우트 정보(`useMatches`)는 `ScreenLayoutRoute`만 읽는다.
- 헤더는 `useScreenHeader`로 `ScreenLayout`의 헤더 자리에 등록한다. 예외는 홈 하나다 — Figma 홈은 헤더 배경이 없어 배너 그림자가 헤더까지 번지는데, 헤더 자리에 두면 경계에서 그림자가 잘려 선이 생긴다. 그래서 홈만 스크롤 영역 안에 `sticky` 헤더를 직접 그린다(`wds-component-usage.md` 홈 섹션 참고).
- 화면 스택을 쌓는 이동(목록→상세, 상세→신청 등)은 `navigate(to, { viewTransition: true })`·`<Link viewTransition>`으로 슬라이드 전환을 켠다. 뒤로가기는 react-router가 그 이동을 기억해 반대 방향으로 자동 적용하므로 `navigate(-1)`은 그대로 둔다. 브라우저 앞으로가기도 POP이라, `ScreenLayoutRoute`는 히스토리 위치(`history.state.idx`)가 줄어든 POP만 뒤로 방향으로 본다. Bottom Nav·상단 탭처럼 형제 화면을 오가는 이동과 홈으로 돌아가는 이동은 켜지 않는다(즉시 전환). 애니메이션은 `index.css`, 방향은 `ScreenLayoutRoute`가 정한다.
- **헤더 뒤로가기는 `useBackNavigation(fallbackPath)`를 쓴다**(`src/hooks/`). 화면으로 바로 들어오면(딥링크·앱 WebView 진입·주소 직접 입력) 뒤에 갈 화면이 없어 `navigate(-1)`이 아무 일도 하지 않는다 — 훅이 그때 `fallbackPath`(그 화면의 한 단계 위)로 `replace`해서 보낸다. `fallbackPath` 없이 `navigate(-1)`만 쓰면 그 화면은 딥링크로 열렸을 때 뒤로가기가 먹통이 된다. 히스토리 위치(`history.state.idx`)는 react-router 내부 형태라 `lib/historyIndex.ts`에서만 읽는다.
- 라우트가 없는 경로는 레이아웃 안의 `path: "*"` 라우트(`ComingSoonScreen`)가 받는다. 하단 탭이 유지돼서 다른 화면으로 돌아갈 수 있다. 구체적인 경로가 `*`보다 항상 우선하므로 배열 순서는 신경 쓰지 않아도 된다.

## 데이터 로딩

- 서버 데이터는 TanStack Query로 받는다. 조회 정의와 타입은 `shared/entities/<도메인>/`에 역할별 파일로 둔다 — `<도메인>Keys.ts`(조회 key)·`<도메인>Queries.ts`(조회·mutation)·`<도메인>Types.ts`(타입)·`<도메인>Mock.ts`(목데이터). 파일 이름은 레포의 다른 파일처럼 camelCase다. 조회 파일은 `<도메인>Queries` 객체에 조회마다 `queryOptions`를 돌려주는 함수를 두고(`eventsQueries.detail(id)`), 화면은 데이터 컴포넌트에서 `const { data } = useSuspenseQuery(eventsQueries.detail(id))`로 읽는다. 화면 모양으로 바꿔야 하면 화면 쪽에서 `select`를 더한다 — 캐시에는 응답 그대로 둔다. 같은 데이터를 여러 화면이 다른 모양으로 쓰고(내 납부 상태 → 학생회비 화면·행사 상세), 캐시가 Swagger 응답과 같아야 `setQueryData`·디버깅이 단순하다. 여러 화면이 같은 변환을 쓰면 변환 함수를 `shared/entities/<도메인>/`에 하나 두고 `select`로 넘긴다.
- 조회 key는 `<도메인>Keys.ts`의 key 함수 하나(`eventsKeys`)로 만든다. key만 따로 둬서 다른 도메인이 캐시를 무효화할 때 조회 파일 전체를 가져오지 않게 한다. 도메인 이름으로 시작하는 배열을 쌓아서(`root()` → `["events"]`, `application(id)` → `["events", "applications", id]`) 앞부분 key 하나로 아래 조회를 함께 무효화할 수 있게 한다. 조회와 무효화가 같은 key 함수를 써야 한쪽만 바뀌어 무효화가 조용히 빗나가지 않는다.
- 요청은 `@/shared/api`의 `api.get<T>(url, { signal })`·`api.post<T>(url, body)` 등으로 보낸다. 서버 응답 봉투(`{ success, code, message, data }`)를 벗겨 `data`만 돌려주고, 실패는 `ApiError`(`status`·`code`·`message`)·`NetworkError`·`TimeoutError`로 던진다(`shared/api/errors.ts`). `shared/api` 밖에서는 `@/shared/api`(`index.ts`)로만 가져온다. 화면은 `api`를 직접 부르지 않고 entities의 `queryOptions`·mutation 훅만 쓴다.
- 파일은 `shared/entities/files/filesQueries.ts`의 `useUploadFileMutation`으로 올린다. 서버에서 업로드 URL을 받고(`POST /v1/files/presigned-url`, 용도는 `category`) 그 주소로 파일을 바로 PUT한 뒤, 다른 API에 넘길 파일 키를 돌려준다. 이 PUT만 `apiClient`를 거치지 않는다 — 스토리지 주소라 baseURL·인증 헤더가 붙으면 안 되고 응답도 서버 봉투가 아니다. 서버는 형식을 MIME이 아니라 파일 이름의 확장자로, 크기는 용도별 상한으로 거절하므로 고를 때 먼저 걸러 둔다(학생회비 캡처 `isAcceptableTranscript`).
- 챗봇 답변(`POST /v1/app/chat/messages`)도 `apiClient`를 거치지 않고 `shared/entities/chat/chatStream.ts`의 `streamChatMessage`가 fetch로 받는다. 답변이 SSE(`text/event-stream`)로 조각조각 오는데, 브라우저의 axios는 응답을 다 받은 뒤에야 넘겨주고 10초 timeout이 답변 생성을 끊는다. 토큰(`getAccessToken`, 401이면 `recoverSession`)과 스트림 시작 전 실패의 에러(`ApiError`·`NetworkError`)는 apiClient와 같게 쓰고, 시작 뒤 실패(`event: error`·끊김)는 `ChatStreamError`, 조각 사이 40초 무응답은 `TimeoutError`로 던진다. 챗봇은 `Queries` 파일이 없어서 이벤트 data(`delta`·`error`)의 zod 스키마도 `chatStream.ts`에 둔다. TanStack Query는 쓰지 않는다 — 캐시할 조회가 아니고, 조각이 쌓이는 진행 상태는 `features/chat/hooks/useChatStream`이 들고 있다.
- 액세스 토큰은 로그인·재발급 응답 본문으로 받아 `shared/api/token.ts`로만 읽고 쓴다(localStorage — sessionStorage는 앱 웹뷰끼리 공유되지 않는다). 요청마다 `Authorization: Bearer`가 붙는다. 리프레시 토큰은 서버가 HttpOnly 쿠키로 주고받아 웹은 읽지 않는다(재발급·로그아웃에 쿠키가 붙도록 `withCredentials`). 401이면 `shared/api/authSession.ts`의 `recoverSession`으로 재발급(동시 요청 공유, 다른 요청·웹뷰가 이미 새 토큰을 저장했으면 그걸 쓰고, 401이면 잠시 뒤 한 번 더)한 뒤 원래 요청을 한 번 다시 보낸다. 로그인·재발급·로그아웃(`/v1/auth/`)에는 토큰을 붙이지 않고 401이어도 재발급하지 않는다. 재발급이 401로 끝나면 `endSession`이 토큰을 지우고 알리고, 로그인 화면 이동은 알림을 구독하는 가드(`AuthEntryGate`)가 맡는다(요청 코드가 라우터를 import하면 router → 화면 → entities → client 순환이 생긴다). 재발급이 503·네트워크 오류면 로그아웃으로 보내지 않는다. 로그인 상태·가입 여부·관리자 여부는 내 정보(`membersQueries.me()`)로 정한다.
- 앱 웹뷰가 `__STREAM_SHELL__.auth`를 넣었으면(`hasAppAuth()`) 리프레시 토큰은 앱이 보안 저장소에 둔다. 로그인하면 `auth.loggedIn`을 보내 앱이 리프레시 쿠키를 가져가게 하고, 재발급은 `auth.refreshRequest`로 앱에 맡겨 같은 `requestId`의 `auth.refreshResult`(`streamapp` 이벤트)를 기다린다(`shared/api/appRefresh.ts`). `INVALID_REFRESH_TOKEN`이면 세션을 끝내고, 그 밖의 오류·10초 무응답은 연결 실패다. 앱이 동시 요청을 묶으므로 다시 시도하지 않는다. 표시가 없는 셸(옛 앱)과 브라우저는 쿠키로 재발급한다.
- 조회 기본값은 `lib/queryClient.ts`에 있다: 1분 안에 다시 들어온 화면은 요청 없이 캐시를 쓰고(`staleTime`), 실패는 네트워크·5xx만 한 번 더 시도한다(4xx는 다시 보내도 같다). 도메인마다 다르게 해야 하면 그 `queryOptions`에 덮어쓴다.
- 실 API 전까지 `queryFn`은 `<도메인>Mock.ts`의 목데이터를 `mockupResponse(() => data)`(`lib/mockupApi.ts`)로 돌려준다. 개발 서버에서는 스켈레톤을 확인할 수 있게 500ms 늦게 응답하고, 배포 빌드에서는 바로 응답한다. API가 붙으면 `queryFn` 안쪽만 `api.get(...)`으로 바꾼다.
- 서버 응답 검사(zod 스키마)는 실 API를 붙이는 도메인부터 `<도메인>Queries.ts`에 넣는다(`lockersQueries.ts`: `api.get<unknown>(...)`을 스키마의 `parse`로 감싸고, 타입은 `<도메인>Types.ts`에서 `z.infer`로 만든다). 목데이터는 서버 응답이 아니라 화면 모양이라, 미리 만든 스키마는 서버와 다른 계약이 된다.
- 데이터를 바꾸는 요청(신청 취소 등)은 조회 파일에 `use<동작>Mutation` 훅(`useCancelEventApplicationMutation`)으로 두고, `onSuccess`에서 바뀐 조회 key를 `invalidateQueries`로 무효화한다(화면은 무효화를 모른다). 무효화 Promise를 돌려줘서 다시 받은 데이터가 들어온 뒤에 mutation이 끝나게 한다. 지금 화면에 없는데 돌아갔을 때 바로 보여야 하는 조회(신청내역 목록 등)는 `refetchQueries({ queryKey, exact: true })`로 그것만 같이 받는다 — `refetchType: "all"`은 열어 봤던 상세까지 전부 다시 받는다. 데이터가 이미 있는 조회는 다시 받는 동안 서스펜드되지 않고 지금 화면을 유지한다.
- 커서로 이어 받는 목록(서버 `CursorSliceResponse` — 행사 목록·신청내역)은 `infiniteQueryOptions`로 정의하고, 화면은 `useSuspenseInfiniteQuery`로 읽어 `select`로 페이지를 한 배열로 편다. 목록 끝에 둔 요소에 `useInfiniteScroll`(`hooks/`)이 돌려주는 ref를 달면 그 요소가 보일 때 다음 페이지를 받는다. 필터는 받은 페이지를 거르지 말고 서버 파라미터로 보낸다 — 받은 것만 거르면 다음 페이지의 항목이 빠진다. 필터 값은 `useDeferredValue`로 넘겨서, 칩은 바로 바뀌고 목록은 새 필터를 받는 동안 스켈레톤 대신 지금 목록을 띄워 둔다(`EventsListScreen`).
- 화면이 빈 상태나 이동으로 처리하는 실패(없는 행사 `EVENT_NOT_FOUND`, 마감된 신청서 등)는 `queryFn`에서 `null`로 바꿔 돌려주고 화면이 `null`을 보고 그린다. 그 밖의 실패는 그대로 던진다. 화면이 갈라 처리하는 서버 에러 코드는 `<도메인>Queries.ts`의 `<도메인>_ERROR_CODES` 상수로 모아 둔다(`EVENTS_ERROR_CODES`).
- 화면(`<화면>Screen.tsx`)은 헤더 등록, UI 상태, 이동 같은 동작을 맡고, 데이터를 받는 영역만 `<Suspense fallback={<전용 스켈레톤 />}>`으로 감싼다. `useSuspenseQuery`로 데이터를 읽고 그리는 부분은 `features/<기능>/components/`의 컴포넌트(`EventsList`, `EventsDetailContent` 등)로 분리하고, 이동 같은 동작은 콜백 prop으로 받는다.
- 데이터와 무관한 헤더·탭·필터는 Suspense 밖에서 바로 그리고, 스켈레톤은 데이터 영역의 배치만 따라 그린다. 전용 스켈레톤은 `features/<기능>/components/<화면>Skeleton.tsx`에 두고 WDS `Skeleton`으로 그린다. 헤더가 데이터에 따라 달라지는 화면(공지 상세)은 헤더도 데이터 컴포넌트가 등록하고, 스켈레톤이 `useScreenHeaderSkeleton`으로 헤더 자리를 채운다.

## 에러 / 비동기

- async는 try/catch 또는 TanStack Query의 에러 상태(mutation `onError` 등)로 다룬다. **빈 catch 금지**.
- 사용자에게 보이는 메시지와 개발 로깅을 구분한다.

## 주석

- "왜"를 적는다. "무엇"은 코드로 드러나게 한다.
- 주변 코드의 주석 밀도·언어를 따른다. 불필요한 주석 금지.

## Lint · Format

- **Biome 단일 도구**로 lint + format + import 정리. ESLint/Prettier는 쓰지 않는다.
- `pnpm check` — 검증만 (커밋·PR 전).
- `pnpm check:fix` — 자동 수정 + 포맷.
- 설정·룰셋: `biome.jsonc` 참고.

## 금지

- `console.log` 커밋 금지 (디버깅 후 제거; `console.info`/`warn`/`error`는 허용 — `biome.jsonc`의 `noConsole` 참고).
- 주석 처리된 죽은 코드 커밋 금지.
- 동일 기능 중복 구현 금지 — 새로 만들기 전에 기존 코드부터 검색한다.
