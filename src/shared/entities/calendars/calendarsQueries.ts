import { queryOptions } from "@tanstack/react-query";
import { z } from "zod";

import { api } from "@/shared/api";
import { calendarsKeys } from "@/shared/entities/calendars/calendarsKeys";

// 날짜는 "2026-11-19" 형식이고, 하루짜리 일정은 시작일과 종료일이 같다.
// 서버가 시작일 순으로 내려준다.
export const calendarSchedulesResponseSchema = z.looseObject({
  schedules: z.array(
    z.looseObject({
      scheduleId: z.number(),
      title: z.string(),
      startDate: z.string(),
      endDate: z.string(),
    }),
  ),
});

export const calendarsQueries = {
  // 기간(양 끝 포함)과 하루라도 겹치는 학사 일정(GET /v1/app/calendar-schedules)
  schedules: (startDate: string, endDate: string) =>
    queryOptions({
      queryKey: calendarsKeys.schedules(startDate, endDate),
      queryFn: async ({ signal }) =>
        calendarSchedulesResponseSchema.parse(
          await api.get<unknown>("/v1/app/calendar-schedules", {
            params: { startDate, endDate },
            signal,
          }),
        ).schedules,
    }),
};
