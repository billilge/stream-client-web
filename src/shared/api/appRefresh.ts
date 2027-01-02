import { postBridgeMessage, subscribeAppMessage } from "@/lib/bridge/bridge";
import {
  AUTH_REFRESH_REQUEST_MESSAGE_TYPE,
  AUTH_REFRESH_RESULT_MESSAGE_TYPE,
  authRefreshResultSchema,
} from "@/lib/bridge/messages/auth";
import { setAccessToken } from "@/shared/api/token";

const APP_REFRESH_TIMEOUT_MS = 10_000;

// 답은 요청한 웹뷰로만 오니 이 페이지 안에서만 겹치지 않으면 된다. 새로고침 전 요청의 늦은 답과 겹치지 않게 시각을 붙인다
// (crypto.randomUUID는 http로 연 개발 웹에서 없다)
let requestSeq = 0;

// 앱 웹뷰에서는 리프레시 토큰이 앱에 있어 앱에 재발급을 맡긴다. 앱이 동시 요청을 한 번으로 묶으므로 다시 시도하지 않는다.
// 답이 없으면(옛 앱·처리 중 오류) 시간 초과로 failed다
export function requestAppRefresh(): Promise<
  "refreshed" | "expired" | "failed"
> {
  const requestId = `${Date.now()}-${++requestSeq}`;
  return new Promise((resolve) => {
    const finish = (result: "refreshed" | "expired" | "failed") => {
      clearTimeout(timer);
      unsubscribe();
      resolve(result);
    };
    const timer = setTimeout(() => finish("failed"), APP_REFRESH_TIMEOUT_MS);
    const unsubscribe = subscribeAppMessage(
      AUTH_REFRESH_RESULT_MESSAGE_TYPE,
      (payload) => {
        const parsed = authRefreshResultSchema.safeParse(payload);
        if (!parsed.success || parsed.data.requestId !== requestId) {
          return;
        }
        const { accessToken, error } = parsed.data;
        if (accessToken !== null) {
          setAccessToken(accessToken);
          finish("refreshed");
        } else {
          finish(error === "INVALID_REFRESH_TOKEN" ? "expired" : "failed");
        }
      },
    );
    postBridgeMessage(AUTH_REFRESH_REQUEST_MESSAGE_TYPE, { requestId });
  });
}
