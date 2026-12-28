import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import { ACCOUNT_EXIT_PATH } from "@/features/settings/constants/settings";
import { logout } from "@/shared/entities/auth/authQueries";

// 로그아웃 확정과 회원 탈퇴 완료는 "계정에서 나가기"라는 같은 동작이라 한곳에 둔다 —
// 두 화면이 각자 navigate를 들고 있으면 세션 정리를 붙일 때 한쪽을 빠뜨리기 쉽다
// (사물함 신청의 useLockersApplySubmit과 같은 이유).
// 서버 로그아웃으로 리프레시 쿠키를, logout()이 저장한 액세스 토큰을 지운다 — 탈퇴한 뒤에도 남아 있어서 부른다.
// 요청이 실패해도 화면은 나간다.
// 떠난 계정의 캐시(내 정보 등)도 비운다. 남으면 다음 로그인 전까지 가드가 떠난 계정으로 화면을 연다.
export function useAccountExit() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return async () => {
    try {
      await logout();
    } catch (error) {
      console.warn("로그아웃 요청에 실패했어요.", error);
    }
    // 떠난 계정 화면으로 뒤로가기로 돌아오지 않게 히스토리를 치환한다. 화면을 먼저 떠나야 캐시를 비울 때
    // 열려 있던 화면이 내 정보를 다시 요청하지 않는다
    navigate(ACCOUNT_EXIT_PATH, { replace: true });
    queryClient.clear();
  };
}
