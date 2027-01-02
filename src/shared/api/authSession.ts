import axios from "axios";
import { z } from "zod";

import { hasAppAuth } from "@/lib/bridge/bridge";
import { requestAppRefresh } from "@/shared/api/appRefresh";
import { API_BASE_URL } from "@/shared/api/config";
import { NetworkError } from "@/shared/api/errors";
import {
  clearAccessToken,
  getAccessToken,
  setAccessToken,
} from "@/shared/api/token";

// 리프레시 토큰은 서버가 HttpOnly 쿠키(refresh_token, Path=/v1/auth)로 주고받아 웹은 읽지 않는다.
// 재발급 응답 본문의 새 액세스 토큰만 저장한다(token.ts). 앱 웹뷰들은 쿠키 저장소와 localStorage를 같이 써서,
// 한 웹뷰에서 재발급하면 다른 웹뷰도 새 토큰으로 요청한다.

type SessionEndListener = () => void;

const listeners = new Set<SessionEndListener>();

// 회전 방식이라 같은 리프레시 쿠키로 동시에 재발급하면 하나만 성공한다. 진 쪽은 잠시 뒤 이긴 쪽이 저장해 둔 새 액세스
// 토큰을 쓰고, 없으면 이긴 쪽이 받아 둔 새 쿠키로 한 번 더 시도한다
const REFRESH_RETRY_DELAY_MS = 300;

const refreshResponseSchema = z.object({
  data: z.object({ accessToken: z.string() }),
});

// expired: 리프레시 쿠키가 없거나 만료됐다(401) — 로그아웃 상태다.
// failed: 서버 장애(503 등)·네트워크 끊김 — 로그인은 살아 있을 수 있어 로그아웃으로 보내지 않는다.
type RefreshResult = "refreshed" | "expired" | "failed";

let pendingRefresh: Promise<RefreshResult> | null = null;

// 401을 받은 요청이 부른다. true면 새 토큰으로 한 번 다시 보내고, false면 세션이 끝났다
export async function recoverSession(
  rejectedToken: string | null,
  isRetry: boolean,
): Promise<boolean> {
  const result = isRetry ? "expired" : await refreshSession(rejectedToken);
  if (result === "failed") {
    throw new NetworkError("로그인을 확인하지 못했어요.");
  }
  if (result === "expired") {
    endSession();
  }
  return result === "refreshed";
}

// 서버가 401로 거절한 토큰(`rejectedToken`) 대신 쓸 토큰을 구한다. 그사이 다른 요청·웹뷰가 이미 새 토큰을 저장했으면
// 재발급하지 않고 그걸 쓴다. 401을 받은 요청들이 같이 기다린다 — 재발급은 동시에 한 번만 보낸다.
function refreshSession(rejectedToken: string | null): Promise<RefreshResult> {
  if (hasNewerToken(rejectedToken)) {
    return Promise.resolve("refreshed");
  }
  pendingRefresh ??= (
    hasAppAuth() ? requestAppRefresh() : refreshWithRetry(rejectedToken)
  ).finally(() => {
    pendingRefresh = null;
  });
  return pendingRefresh;
}

function hasNewerToken(rejectedToken: string | null): boolean {
  const current = getAccessToken();
  return current !== null && current !== rejectedToken;
}

async function refreshWithRetry(
  rejectedToken: string | null,
): Promise<RefreshResult> {
  const result = await requestRefresh();
  if (result !== "expired") {
    return result;
  }
  await new Promise((resolve) => setTimeout(resolve, REFRESH_RETRY_DELAY_MS));
  if (hasNewerToken(rejectedToken)) {
    return "refreshed";
  }
  const retried = await requestRefresh();
  // 이긴 쪽 응답이 늦으면 두 번째도 401이다
  if (retried === "expired" && hasNewerToken(rejectedToken)) {
    return "refreshed";
  }
  return retried;
}

// apiClient를 거치지 않는다 — 재발급 401이 다시 재발급을 부르지 않게 한다
async function requestRefresh(): Promise<RefreshResult> {
  try {
    const response = await axios.post<unknown>(
      `${API_BASE_URL}/v1/auth/refresh`,
      undefined,
      { timeout: 10_000, withCredentials: true },
    );
    setAccessToken(refreshResponseSchema.parse(response.data).data.accessToken);
    return "refreshed";
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      return "expired";
    }
    console.warn("토큰을 다시 받지 못했어요.", error);
    return "failed";
  }
}

// 세션을 끝낼 때(재발급 401·로그아웃) 부른다 — 저장한 액세스 토큰을 지우고 알린다. 로그인 화면으로 보내는 가드(AuthEntryGate)가 구독한다.
// 요청 코드(apiClient)가 라우터를 직접 부르지 않게 하려고 둔다(router → 화면 → entities → apiClient 순환 import).
export function endSession(): void {
  clearAccessToken();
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
