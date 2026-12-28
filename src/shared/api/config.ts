// 서버 주소는 배포 빌드에서 환경변수로 넣는다(.env.example). 비어 있으면 `/v1/...`가 웹 주소로 나가
// 웹의 index.html이 돌아오고, 응답 봉투 검사(client.ts unwrap)가 에러로 만든다.
// 개발 서버는 같은 출처의 `/v1`로 보내고 Vite가 서버로 넘긴다(vite.config.ts) — 리프레시 토큰 쿠키는 SameSite=Lax라
// localhost에서 서버 주소로 바로 보내면 붙지 않는다.
export const API_BASE_URL = import.meta.env.DEV
  ? ""
  : (import.meta.env.VITE_API_BASE_URL ?? "");
