/**
 * 로그인 유지 메시지. 앱 웹뷰에서는 리프레시 토큰을 앱이 보안 저장소에 두고 재발급·로그아웃도 앱이 한다.
 * 앱이 `__STREAM_SHELL__.auth`를 넣었을 때만 쓴다.
 *
 * 수신·송신부: stream-client-app의 `src/features/webview/bridge/messages/auth.ts`.
 * 표식 문자열과 payload 필드 이름은 양쪽이 맞춰야 한다.
 */

import { z } from "zod";

// 웹 → 앱

/** 로그인을 마쳤다. 앱이 웹뷰의 리프레시 쿠키를 보안 저장소로 옮긴다. */
export const AUTH_LOGGED_IN_MESSAGE_TYPE = "auth.loggedIn";
export const AUTH_REFRESH_REQUEST_MESSAGE_TYPE = "auth.refreshRequest";
/** 로그아웃·탈퇴. 앱이 서버 로그아웃을 부르고 보안 저장소를 비운다. */
export const AUTH_LOGOUT_MESSAGE_TYPE = "auth.logout";

export interface AuthRefreshRequestPayload {
  requestId: string;
}

// 앱 → 웹

export const AUTH_REFRESH_RESULT_MESSAGE_TYPE = "auth.refreshResult";

export const authRefreshResultSchema = z.object({
  accessToken: z.string().nullable(),
  error: z
    .enum(["INVALID_REFRESH_TOKEN", "SERVICE_UNAVAILABLE", "NETWORK"])
    .nullable(),
  requestId: z.string(),
});
