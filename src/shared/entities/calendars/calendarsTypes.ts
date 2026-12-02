import type { z } from "zod";

import type { calendarSchedulesResponseSchema } from "@/shared/entities/calendars/calendarsQueries";

export type CalendarSchedule = z.infer<
  typeof calendarSchedulesResponseSchema
>["schedules"][number];
