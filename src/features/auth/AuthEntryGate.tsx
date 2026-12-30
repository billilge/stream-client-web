import { useQuery, useQueryClient } from "@tanstack/react-query";
import { type ReactNode, useEffect } from "react";
import { Navigate, useMatches, useNavigate } from "react-router-dom";

import { LOGIN_PATH } from "@/features/auth/constants/auth";
import type { AuthLocationState } from "@/features/auth/utils/authLocationState";
import {
  getAccessToken,
  isUnauthorizedError,
  subscribeSessionEnd,
} from "@/shared/api";
import { membersQueries } from "@/shared/entities/members/membersQueries";

// 로그인 없이 열 수 있는 라우트의 표시 — router.tsx에서 `handle: { isPublic: true } satisfies AuthRouteHandle`로 지정한다
// (레이아웃 옵션 handle과 한 객체에 같이 쓰면 `ScreenRouteHandle & AuthRouteHandle`로 검사한다).
// 표시하지 않은 라우트는 모두 로그인이 필요한 화면으로 본다 — 새 화면을 추가해도 가드가 자동으로 걸리고,
// 로그인·콜백처럼 열려 있어야 하는 화면만 의식적으로 표시한다.
export interface AuthRouteHandle {
  isPublic?: boolean;
}

// useMatches()는 handle을 unknown으로 준다. AuthRouteHandle은 필드가 선택이라 객체면 이 타입으로 본다.
function isAuthRouteHandle(handle: unknown): handle is AuthRouteHandle {
  return typeof handle === "object" && handle !== null;
}

interface AuthEntryGateProps {
  children: ReactNode;
}

// 모든 화면의 로그인 가드 — router.tsx에서 레이아웃 라우트(ScreenLayoutRoute)를 감싸서 그 아래 모든 라우트에 건다.
// 공개 라우트(`isPublic`)가 아닌 화면은 로그인을 확인한다. 주소에 없는 경로(`*`)도 로그인 전에는 로그인으로 간다.
// 이 가드는 화면 이동을 정리할 뿐이고 접근 통제가 아니다 — 실제 인증은 서버 API가 검증한다.
// 로그인한 상태에서 로그인 화면으로 오는 경우는 이 가드가 아니라 로그인 퍼널(AuthSignUpScreen)이 홈으로 보낸다.
function AuthEntryGate({ children }: AuthEntryGateProps) {
  const isPublic = useMatches().some(
    (match) => isAuthRouteHandle(match.handle) && match.handle.isPublic,
  );

  if (isPublic) {
    return children;
  }
  return <SignedInGate>{children}</SignedInGate>;
}

// 내 정보(GET /v1/app/members/me)로 로그인 상태를 정한다 — 토큰만으로는 가입을 마쳤는지 알 수 없다.
// 401이면(재발급도 실패) 로그인으로, 가입을 마치지 않았으면 로그인 퍼널의 연락처 단계로 보낸다.
// 다른 실패(네트워크·서버 오류)는 화면을 그대로 열어 화면마다 오류를 보여 준다.
// 쓰다가 세션이 끝나면(다른 요청의 재발급이 401) 알림(subscribeSessionEnd)을 받아 로그인으로 보낸다 —
// 요청 코드가 라우터를 직접 부르면 import가 순환해서 여기서 받는다.
function SignedInGate({ children }: AuthEntryGateProps) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: member, error, isPending } = useQuery(membersQueries.me());

  // 끝난 세션의 캐시(내 정보 등)도 비운다 — 남으면 로그인 퍼널이 로그인한 회원으로 보고 홈으로 되돌려 보낸다.
  // 화면을 먼저 떠나야 캐시를 비울 때 열려 있던 화면이 다시 요청하지 않는다
  useEffect(
    () =>
      subscribeSessionEnd(() => {
        navigate(LOGIN_PATH, { replace: true });
        queryClient.clear();
      }),
    [navigate, queryClient],
  );

  // 토큰이 있으면 내 정보를 기다리지 않고 화면부터 연다 — 401·가입 미완료는 도착하면 보낸다.
  // 토큰이 없으면 리프레시 쿠키만 남은 경우라 확인될 때까지 기다린다
  if (isPending) {
    return getAccessToken() ? (
      children
    ) : (
      <div aria-busy className="h-full bg-background-normal" />
    );
  }
  if (isUnauthorizedError(error)) {
    return <Navigate replace to={LOGIN_PATH} />;
  }
  if (member?.signUpRequired) {
    return (
      <Navigate
        replace
        state={{ kConnectName: member.name } satisfies AuthLocationState}
        to={LOGIN_PATH}
      />
    );
  }
  return children;
}

export default AuthEntryGate;
