import { hasAppAuth, postBridgeMessage } from "@/lib/bridge/bridge";
import {
  AUTH_LOGGED_IN_MESSAGE_TYPE,
  AUTH_LOGOUT_MESSAGE_TYPE,
} from "@/lib/bridge/messages/auth";
import { api, endSession, setAccessToken } from "@/shared/api";
import type {
  KConnectLoginResponse,
  KConnectUser,
} from "@/shared/entities/auth/authTypes";

// 서버로 보내는 K-CONNECT 인증 결과 — @billilge/oauth-kconnect가 돌려주는 값 중 서버가 쓰는 세 가지다.
export interface KConnectCredentials {
  code: string;
  codeVerifier: string;
  redirectUri: string;
}

// K-CONNECT 로그인 화면을 거쳐 돌려받은 `{ code, codeVerifier, redirectUri }`를 서버로 보내 서비스 로그인을 마친다.
// 서버가 K-CONNECT 토큰 교환과 재학생 확인을 하고 액세스 토큰은 본문으로, 리프레시 토큰은 쿠키로 내려 준다
// (POST /v1/auth/login/kconnect). 토큰은 가입을 마치지 않은 회원에게도 내려오므로 여기서 바로 저장한다 —
// 신규 사용자는 가입 제출 요청에 이 토큰이 필요하다.
export async function exchangeKConnectCode(
  credentials: KConnectCredentials,
): Promise<KConnectUser> {
  const response = await api.post<KConnectLoginResponse>(
    "/v1/auth/login/kconnect",
    credentials,
  );
  setAccessToken(response.accessToken);
  if (hasAppAuth()) {
    postBridgeMessage(AUTH_LOGGED_IN_MESSAGE_TYPE, {});
  }
  return { isNewUser: response.signUpRequired, name: response.name };
}

// 서버가 리프레시 쿠키를 지운다. 실패하면 쿠키가 남아 재발급으로 다시 로그인되므로 세션을 끝내지 않는다.
// 세션을 끝내면 AuthEntryGate가 로그인으로 보내고 캐시를 비운다. 앱 웹뷰에서는 리프레시 토큰을 가진 앱이 로그아웃한다
export async function logout(): Promise<void> {
  if (hasAppAuth()) {
    postBridgeMessage(AUTH_LOGOUT_MESSAGE_TYPE, {});
  } else {
    await api.post("/v1/auth/logout");
  }
  endSession();
}
