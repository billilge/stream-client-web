import { TopNavigationButton, Typography } from "@wanteddev/wds";
import { IconChevronLeft } from "@wanteddev/wds-icon";
import { Suspense, useState } from "react";
import { useNavigate } from "react-router-dom";

import ConfirmModal from "@/components/ui/ConfirmModal";
import ScreenHeader from "@/components/ui/ScreenHeader";
import ScreenToast from "@/components/ui/ScreenToast";
import { useScreenHeader } from "@/components/ui/useScreenHeader";
import { NOTIFICATIONS_SETTINGS_PATH } from "@/features/notifications/constants/notifications";
import SettingsAccountRows from "@/features/settings/components/SettingsAccountRows";
import SettingsAccountRowsSkeleton from "@/features/settings/components/SettingsAccountRowsSkeleton";
import SettingsAppVersionRow from "@/features/settings/components/SettingsAppVersionRow";
import SettingsAppVersionRowSkeleton from "@/features/settings/components/SettingsAppVersionRowSkeleton";
import SettingsRow from "@/features/settings/components/SettingsRow";
import SettingsSection from "@/features/settings/components/SettingsSection";
import SettingsServiceLinkRows from "@/features/settings/components/SettingsServiceLinkRows";
import SettingsServiceLinkRowsSkeleton from "@/features/settings/components/SettingsServiceLinkRowsSkeleton";
import {
  LOGOUT_FAILURE_MESSAGE,
  SETTINGS_PATHS,
} from "@/features/settings/constants/settings";
import { logout } from "@/shared/entities/auth/authQueries";

// Figma: 설정 (nodeId 3524:152322) — 계정 정보 / 알림 설정 / 서비스 정보 / 로그아웃 네 장의 흰
// 카드가 회색 배경 위에 8px 간격으로 쌓이고, 맨 아래에 Copyright가 깔린다.
//
// 계정 정보, 의견 보내기·개인정보 처리방침 링크, 앱 버전은 각각 다른 요청이라 데이터 영역마다
// Suspense를 따로 둔다 — 하나가 늦어도 나머지 카드는 먼저 그린다.
// 로그아웃은 확인 모달(3524:152426)을 공용 ConfirmModal(tone="negative")로 붙였고,
// 회원 탈퇴는 별도 화면(3524:152473)으로 이동한다.
//
// "알림 설정"은 알림 화면이 이미 가진 화면으로 보낸다 — Figma가 설정 섹션(3524:152367)과 알림
// 섹션(3628:110837)에 같은 화면을 복제해 뒀을 뿐, 진입점만 둘이고 화면은 하나다.
function SettingsScreen() {
  const navigate = useNavigate();
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutFailed, setLogoutFailed] = useState(false);
  const [toastToken, setToastToken] = useState(0);

  // 요청 중에는 모달을 열어 두고, 실패하면 닫고 알린다. 성공하면 AuthEntryGate가 로그인으로 보낸다
  const handleLogout = async () => {
    if (isLoggingOut) {
      return;
    }
    setIsLoggingOut(true);
    try {
      await logout();
    } catch (error) {
      console.warn(LOGOUT_FAILURE_MESSAGE, error);
      setLogoutOpen(false);
      setLogoutFailed(true);
      setToastToken((token) => token + 1);
    } finally {
      setIsLoggingOut(false);
    }
  };

  // 설정 아래로 화면을 쌓는 이동이라 슬라이드를 켠다(coding-style.md의 화면 전환 규칙).
  const pushScreen = (to: string) => navigate(to, { viewTransition: true });

  useScreenHeader(
    <ScreenHeader
      leading={
        <TopNavigationButton
          aria-label="뒤로가기"
          onClick={() => navigate(-1)}
          variant="icon"
        >
          <IconChevronLeft />
        </TopNavigationButton>
      }
      title="설정"
      variant="normal"
    />,
  );

  return (
    <div className="scrollbar-hidden flex h-full flex-col overflow-y-auto px-5 pb-5">
      <div className="flex flex-col gap-2">
        <SettingsSection title="계정 정보">
          <Suspense fallback={<SettingsAccountRowsSkeleton />}>
            <SettingsAccountRows
              onChangePhone={() => pushScreen(SETTINGS_PATHS.phoneChange)}
            />
          </Suspense>
        </SettingsSection>

        <SettingsSection>
          <SettingsRow
            label="알림 설정"
            onClick={() => pushScreen(NOTIFICATIONS_SETTINGS_PATH)}
          />
        </SettingsSection>

        <SettingsSection title="서비스 정보">
          <Suspense fallback={<SettingsServiceLinkRowsSkeleton />}>
            <SettingsServiceLinkRows />
          </Suspense>
          <Suspense fallback={<SettingsAppVersionRowSkeleton />}>
            <SettingsAppVersionRow />
          </Suspense>
        </SettingsSection>

        <SettingsSection>
          <SettingsRow
            label="로그아웃"
            onClick={() => setLogoutOpen(true)}
            tone="alternative"
          />
          <SettingsRow
            label="회원 탈퇴"
            onClick={() => pushScreen(SETTINGS_PATHS.withdrawal)}
            tone="negative"
          />
        </SettingsSection>
      </div>

      {/* Copyright는 카드 묶음 아래 남는 공간 맨 끝에 붙는다(Figma 3524:152366) */}
      <Typography
        align="center"
        as="p"
        className="mt-auto pt-6"
        color="semantic.label.disable"
        variant="caption1"
        weight="regular"
      >
        © 2026 stream
      </Typography>

      <ConfirmModal
        cancelLabel="취소"
        confirmLabel="로그아웃"
        onCancel={() => setLogoutOpen(false)}
        onConfirm={handleLogout}
        open={logoutOpen}
        title="정말 로그아웃할까요?"
        tone="negative"
      />
      <ScreenToast
        key={toastToken}
        message={LOGOUT_FAILURE_MESSAGE}
        onOpenChange={setLogoutFailed}
        open={logoutFailed}
      />
    </div>
  );
}

export default SettingsScreen;
