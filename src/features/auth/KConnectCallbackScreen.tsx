import { useKConnectCallback } from "@billilge/oauth-kconnect/react";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

import {
  LOGIN_FAILURE_MESSAGE,
  LOGIN_PATH,
} from "@/features/auth/constants/auth";
import type { AuthLocationState } from "@/features/auth/utils/authLocationState";
import { HOME_PATH } from "@/features/home/constants/home";
import { exchangeKConnectCode } from "@/shared/entities/auth/authQueries";
import { membersKeys } from "@/shared/entities/members/membersKeys";

// K-CONNECT가 인증을 마치고 되돌려 보내는 redirect URI 라우트(`/oauth/kconnect`) — 경로는 K-CONNECT에 등록한
// 값이자 @billilge/oauth-kconnect가 정한 값이라 바꾸지 않는다. 보여 줄 UI는 없고 결과를 받아 처리한 뒤 이동한다:
//   성공 → 서버로 보내 서비스 로그인을 마친다. 신규 사용자는 로그인 퍼널의 연락처 입력 단계로, 기존 사용자는 홈으로 간다
//   취소·오류(국민대 학생이 아니어서 K-CONNECT가 거부한 경우 포함) → 로그인 화면에서 실패 토스트를 띄운다
// 주소창에 `code`가 남지 않도록 어느 경우든 replace로 이동한다(oauth-kconnect README 안내).
function KConnectCallbackScreen() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const result = useKConnectCallback();
  // StrictMode가 효과를 두 번 돌려도 일회용 인증 code를 서버로 두 번 보내지 않는다
  const hasHandled = useRef(false);

  useEffect(() => {
    if (hasHandled.current) {
      return;
    }
    hasHandled.current = true;

    const goBackToLogin = () =>
      navigate(LOGIN_PATH, {
        replace: true,
        state: { loginFailed: true } satisfies AuthLocationState,
      });

    if (result.type !== "success") {
      if (result.type === "error") {
        console.warn(LOGIN_FAILURE_MESSAGE, result.error);
      }
      goBackToLogin();
      return;
    }

    // result에는 `type`도 들어 있어서, 서버가 쓰는 세 값만 꺼내 넘긴다
    const { code, codeVerifier, redirectUri } = result;
    exchangeKConnectCode({ code, codeVerifier, redirectUri })
      .then((user) => {
        // 로그인 화면이 로그인 전에 받아 둔 내 정보(401)를 지운다 — 남아 있으면 가드가 로그인으로 되돌려 보낸다
        queryClient.removeQueries({ queryKey: membersKeys.me() });
        if (user.isNewUser) {
          navigate(LOGIN_PATH, {
            replace: true,
            state: { kConnectName: user.name } satisfies AuthLocationState,
          });
          return;
        }
        navigate(HOME_PATH, { replace: true });
      })
      .catch((error: unknown) => {
        console.warn(LOGIN_FAILURE_MESSAGE, error);
        goBackToLogin();
      });
  }, [result, navigate, queryClient]);

  return <div aria-busy className="h-full bg-background-normal" />;
}

export default KConnectCallbackScreen;
