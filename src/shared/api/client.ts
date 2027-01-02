import axios, { type AxiosRequestConfig, type AxiosResponse } from "axios";

import type { ApiResponse } from "@/shared/api/apiTypes";
import { recoverSession } from "@/shared/api/authSession";
import { API_BASE_URL } from "@/shared/api/config";
import { ApiError, NetworkError, TimeoutError } from "@/shared/api/errors";
import { getAccessToken } from "@/shared/api/token";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  // 응답이 없을 때 화면이 스켈레톤에 오래 묶이지 않게 끊는다
  timeout: 10_000,
  // 시간 초과를 ETIMEDOUT으로 따로 받는다 — 기본값이면 브라우저가 끊은 요청과 같은 ECONNABORTED로 온다
  transitional: { clarifyTimeoutError: true },
  // 리프레시 토큰은 HttpOnly 쿠키로 오간다(authSession.ts) — 서버가 다른 출처라 명시해야 쿠키가 붙고 저장된다
  withCredentials: true,
});

// 로그인·재발급·로그아웃 — 토큰을 붙이지 않고 401이어도 재발급하지 않는다.
// 서버는 로그인 요청에도 헤더를 검사해서 만료된 토큰이 붙으면 401을 준다
const AUTH_PATH_PREFIX = "/v1/auth/";

apiClient.interceptors.request.use((config) => {
  const accessToken = getAccessToken();
  if (accessToken && !config.url?.startsWith(AUTH_PATH_PREFIX)) {
    config.headers.set("Authorization", `Bearer ${accessToken}`);
  }
  return config;
});

declare module "axios" {
  interface AxiosRequestConfig {
    // 재발급 뒤 다시 보낸 요청 — 또 401이면 재발급하지 않고 로그아웃 상태로 본다.
    // axios가 요청마다 config를 새로 만들어서 객체로는 구분할 수 없고, 직접 넣은 키는 그대로 옮겨 준다
    isRetryAfterRefresh?: boolean;
  }
}

apiClient.interceptors.response.use(undefined, async (error: unknown) => {
  // TanStack Query가 화면을 떠나며 취소한 요청은 에러로 바꾸지 않고 그대로 넘긴다
  if (!axios.isAxiosError(error) || axios.isCancel(error)) {
    throw error;
  }
  if (error.code === "ETIMEDOUT") {
    throw new TimeoutError("응답이 늦어 요청을 끊었어요.", { cause: error });
  }
  if (!error.response) {
    throw new NetworkError("서버에 연결하지 못했어요.", { cause: error });
  }
  // 재발급되면 원래 요청을 새 토큰으로 한 번 다시 보낸다. 로그인의 401은 인가 코드 오류라 재발급하지 않는다
  const { config } = error;
  if (
    error.response.status === 401 &&
    config &&
    !config.url?.startsWith(AUTH_PATH_PREFIX)
  ) {
    const rejectedToken =
      config.headers
        .get("Authorization")
        ?.toString()
        .replace(/^Bearer /, "") ?? null;
    if (
      await recoverSession(rejectedToken, config.isRetryAfterRefresh === true)
    ) {
      return apiClient.request({ ...config, isRetryAfterRefresh: true });
    }
  }
  const body = isApiResponse(error.response.data)
    ? error.response.data
    : undefined;
  throw new ApiError(error.response.status, body, { cause: error });
});

// 챗봇 스트림(shared/entities/chat/chatStream.ts)도 시작 전 실패 본문을 이걸로 가린다
export function isApiResponse(value: unknown): value is ApiResponse<unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    "success" in value &&
    "code" in value
  );
}

// 응답 봉투를 벗겨 data만 돌려준다. 서버 봉투가 아니면(주소를 잘못 넣어 웹의 index.html을 받은 경우 등)
// 빈 값으로 조용히 넘어가지 않게 에러로 만든다.
async function unwrap<T>(
  request: Promise<AxiosResponse<ApiResponse<T>>>,
): Promise<T> {
  const response = await request;
  if (!isApiResponse(response.data)) {
    throw new ApiError(response.status, undefined);
  }
  return response.data.data as T;
}

// entities의 queryFn·mutationFn이 쓰는 요청 함수. 화면은 이걸 직접 부르지 않는다.
export const api = {
  get: <T>(url: string, config?: AxiosRequestConfig) =>
    unwrap<T>(apiClient.get(url, config)),
  post: <T>(url: string, body?: unknown, config?: AxiosRequestConfig) =>
    unwrap<T>(apiClient.post(url, body, config)),
  put: <T>(url: string, body?: unknown, config?: AxiosRequestConfig) =>
    unwrap<T>(apiClient.put(url, body, config)),
  patch: <T>(url: string, body?: unknown, config?: AxiosRequestConfig) =>
    unwrap<T>(apiClient.patch(url, body, config)),
  delete: <T>(url: string, config?: AxiosRequestConfig) =>
    unwrap<T>(apiClient.delete(url, config)),
};
