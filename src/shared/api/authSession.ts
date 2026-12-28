import axios from "axios";

import { API_BASE_URL } from "@/shared/api/config";

// 토큰은 서버가 HttpOnly 쿠키(access_token·refresh_token)로 주고받아서 웹은 읽지도 저장하지도 않는다.
// 앱 웹뷰들은 쿠키 저장소를 같이 써서, 한 웹뷰에서 재발급하면 다른 웹뷰도 새 쿠키로 요청한다.

type SessionEndListener = () => void;

const listeners = new Set<SessionEndListener>();

// 회전 방식이라 같은 리프레시 쿠키로 동시에 재발급하면 하나만 성공한다. 진 쪽은 잠시 뒤 이긴 쪽이 받아 둔 새 쿠키로 한 번 더 시도한다
const REFRESH_RETRY_DELAY_MS = 300;

// expired: 리프레시 쿠키가 없거나 만료됐다(401) — 로그아웃 상태다.
// failed: 서버 장애(503 등)·네트워크 끊김 — 로그인은 살아 있을 수 있어 로그아웃으로 보내지 않는다.
export type RefreshResult = "refreshed" | "expired" | "failed";

let pendingRefresh: Promise<RefreshResult> | null = null;

// 401을 받은 요청들이 같이 기다린다 — 재발급은 동시에 한 번만 보낸다.
export function refreshSession(): Promise<RefreshResult> {
  pendingRefresh ??= refreshWithRetry().finally(() => {
    pendingRefresh = null;
  });
  return pendingRefresh;
}

async function refreshWithRetry(): Promise<RefreshResult> {
  const result = await requestRefresh();
  if (result !== "expired") {
    return result;
  }
  await new Promise((resolve) => setTimeout(resolve, REFRESH_RETRY_DELAY_MS));
  return requestRefresh();
}

// apiClient를 거치지 않는다 — 재발급 401이 다시 재발급을 부르지 않게 한다
async function requestRefresh(): Promise<RefreshResult> {
  try {
    await axios.post(`${API_BASE_URL}/v1/auth/refresh`, undefined, {
      timeout: 10_000,
      withCredentials: true,
    });
    return "refreshed";
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      return "expired";
    }
    console.warn("토큰을 다시 받지 못했어요.", error);
    return "failed";
  }
}

// 재발급이 401로 끝났을 때 부른다 — 로그인 화면으로 보내는 가드(AuthEntryGate)가 구독한다.
// 요청 코드(apiClient)가 라우터를 직접 부르지 않게 하려고 둔다(router → 화면 → entities → apiClient 순환 import).
export function endSession(): void {
  for (const listener of listeners) {
    listener();
  }
}

export function subscribeSessionEnd(listener: SessionEndListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
