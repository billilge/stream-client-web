/**
 * 웹 → 앱 postMessage 브리지.
 *
 * `window.ReactNativeWebView.postMessage(JSON.stringify({ type, payload }))`로 보낸다.
 * `type`은 메시지 표식, `payload`는 메시지별 본문이다. 송신하는 쪽은 봉투 형식을 모르고
 * `postBridgeMessage(type, payload)`만 부른다.
 *
 * 수신부: stream-client-app의 `src/features/webview/bridge/bridge.ts`.
 * 앱 → 웹은 앱이 `window`에 `streamapp` CustomEvent를 쏘고 `detail`에 같은 봉투를 싣는다.
 *
 * 메시지 추가 절차:
 *   1. `messages/<이름>.ts`에 type 상수 · payload 인터페이스 (앱과 같은 이름·같은 필드)
 *   2. 아래 `BridgePayloads`에 한 줄 등록 — `postBridgeMessage`의 타입은 여기서 파생된다
 *   3. stream-client-app에 같은 type 상수로 파서·핸들러 작성 (PR을 서로 링크)
 */

import {
  AUTH_LOGGED_IN_MESSAGE_TYPE,
  AUTH_LOGOUT_MESSAGE_TYPE,
  AUTH_REFRESH_REQUEST_MESSAGE_TYPE,
  type AuthRefreshRequestPayload,
} from "@/lib/bridge/messages/auth";
import {
  SAFE_AREA_COLORS_MESSAGE_TYPE,
  type SafeAreaColorsPayload,
} from "@/lib/bridge/messages/safeAreaColors";

// stream-client-app(WebView 셸)이 주입하는 전역. 브라우저로 열면 없다.
declare global {
  interface Window {
    ReactNativeWebView?: { postMessage: (message: string) => void };
    __STREAM_SHELL__?: { auth?: unknown };
  }
}

interface BridgePayloads {
  [AUTH_LOGGED_IN_MESSAGE_TYPE]: Record<string, never>;
  [AUTH_LOGOUT_MESSAGE_TYPE]: Record<string, never>;
  [AUTH_REFRESH_REQUEST_MESSAGE_TYPE]: AuthRefreshRequestPayload;
  [SAFE_AREA_COLORS_MESSAGE_TYPE]: SafeAreaColorsPayload;
}

type BridgeMessageType = keyof BridgePayloads;

/** 앱 셸 안에서 열렸는지. 브라우저·개발 뷰에서는 `false`. */
export function isInAppShell(): boolean {
  return window.ReactNativeWebView !== undefined;
}

/**
 * 앱 셸에 메시지를 보낸다. 셸 밖(브라우저)이면 아무것도 하지 않는다.
 * 단방향이라 앱이 받았는지는 알 수 없다 — 앱은 모르는 메시지·형식 불일치를 조용히 버린다.
 */
export function postBridgeMessage<K extends BridgeMessageType>(
  type: K,
  payload: BridgePayloads[K],
): void {
  window.ReactNativeWebView?.postMessage(JSON.stringify({ payload, type }));
}

/** 앱이 로그인 유지(`auth.*`)를 맡는지. 없으면 브라우저처럼 리프레시 쿠키로 재발급한다. */
export function hasAppAuth(): boolean {
  return window.__STREAM_SHELL__?.auth === 1;
}

const APP_TO_WEB_EVENT = "streamapp";

/** 앱이 보낸 메시지를 받는다. payload 검증은 받는 쪽이 한다. 돌려준 함수로 구독을 끊는다. */
export function subscribeAppMessage(
  type: string,
  listener: (payload: unknown) => void,
): () => void {
  const handle = (event: Event) => {
    const detail: unknown = (event as CustomEvent).detail;
    if (
      typeof detail === "object" &&
      detail !== null &&
      "type" in detail &&
      detail.type === type
    ) {
      listener("payload" in detail ? detail.payload : undefined);
    }
  };
  window.addEventListener(APP_TO_WEB_EVENT, handle);
  return () => window.removeEventListener(APP_TO_WEB_EVENT, handle);
}
