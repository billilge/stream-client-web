import { api } from "@/shared/api";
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
// 서버가 K-CONNECT 토큰 교환과 재학생 확인을 하고 서비스 토큰을 쿠키로 내려 준다(POST /v1/auth/login/kconnect).
// 쿠키는 가입을 마치지 않은 회원에게도 내려오므로 신규 사용자도 이어서 가입 제출 요청을 보낼 수 있다.
export async function exchangeKConnectCode(
  credentials: KConnectCredentials,
): Promise<KConnectUser> {
  const response = await api.post<KConnectLoginResponse>(
    "/v1/auth/login/kconnect",
    credentials,
  );
  return { isNewUser: response.signUpRequired, name: response.name };
}

// 로그아웃(POST /v1/auth/logout) — 서버가 리프레시 토큰을 지우고 두 토큰 쿠키를 지운다. 탈퇴 뒤에도 쿠키를 지우려고 부른다.
export async function logout(): Promise<void> {
  await api.post("/v1/auth/logout");
}
