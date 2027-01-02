// 서버가 로그인·재발급 응답 본문으로 주는 액세스 토큰(1시간)을 localStorage에 둔다. 리프레시 토큰은 HttpOnly 쿠키라
// 웹이 다루지 않는다(authSession.ts). sessionStorage는 앱 웹뷰끼리 공유되지 않아 스택 웹뷰에 토큰이 없어서 쓰지 않는다.
// 요청 코드는 아래 함수로만 토큰을 다룬다.
const ACCESS_TOKEN_STORAGE_KEY = "stream:auth:access-token";

export function getAccessToken(): string | null {
  try {
    return window.localStorage.getItem(ACCESS_TOKEN_STORAGE_KEY);
  } catch (error) {
    console.warn("액세스 토큰을 읽지 못했어요.", error);
    return null;
  }
}

export function setAccessToken(token: string): void {
  try {
    window.localStorage.setItem(ACCESS_TOKEN_STORAGE_KEY, token);
  } catch (error) {
    console.warn("액세스 토큰을 저장하지 못했어요.", error);
  }
}

// 로그아웃·탈퇴, 그리고 리프레시 토큰까지 만료됐을 때 부른다
export function clearAccessToken(): void {
  try {
    window.localStorage.removeItem(ACCESS_TOKEN_STORAGE_KEY);
  } catch (error) {
    console.warn("액세스 토큰을 지우지 못했어요.", error);
  }
}
