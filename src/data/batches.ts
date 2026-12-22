import type { BatchSchedule } from "@/types";

/**
 * Upcoming Batch Schedule (Configurable Data Source)
 * IMPORTANT: Do NOT invent start dates, days, timings, time zone, duration, or live hours.
 * Keep unconfirmed fields as `null` until finalized by the founder.
 */
export const upcomingBatches: BatchSchedule[] = [
  {
    id: "ccna-weekday-founding",
    courseSlug: "ccna",
    type: "weekday",
    label: "Weekday Batch (Intended)",
    startDate: null,
    days: null,
    timing: null,
    timeZone: null,
    duration: null,
    liveHours: "40 Live Hours",
    status: "tbc",
    statusNote:
      "Exact class days, timings, time zone, start date, and calendar duration will be announced before enrolment opens.",
  },
  {
    id: "ccna-weekend-founding",
    courseSlug: "ccna",
    type: "weekend",
    label: "Weekend Batch (Intended)",
    startDate: null,
    days: null,
    timing: null,
    timeZone: null,
    duration: null,
    liveHours: "40 Live Hours",
    status: "tbc",
    statusNote:
      "Intended for working professionals and students preferring weekend sessions. Exact schedule details to be announced.",
  },
];
