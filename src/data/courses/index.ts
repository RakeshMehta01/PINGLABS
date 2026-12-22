import type { CourseDefinition } from "@/types";
import { ccnaCourse } from "./ccna";

/**
 * Multi-course registry.
 * Adding Cybersecurity, Cloud, or IT Infrastructure courses later only requires
 * creating a new file in src/data/courses/ and registering it here.
 */
export const courses: CourseDefinition[] = [ccnaCourse];

export const activeCourses = courses.filter((c) => c.status === "active");

export function getCourseBySlug(slug: string): CourseDefinition | undefined {
  return courses.find((c) => c.slug === slug);
}

/** Planned future pillars aligned with sitelogo - pinglabs.png (not open for enrolment yet) */
export const plannedPillars = [
  {
    name: "Networking",
    status: "Active — Cisco CCNA",
    active: true,
    description: "Foundational routing, switching, IP services, wireless, and troubleshooting.",
  },
  {
    name: "Cybersecurity",
    status: "Planned",
    active: false,
    description: "Future practical courses in network security and defensive fundamentals.",
  },
  {
    name: "Cloud Computing",
    status: "Planned",
    active: false,
    description: "Future training connecting core networking skills with cloud infrastructure.",
  },
  {
    name: "IT Infrastructure",
    status: "Planned",
    active: false,
    description: "Future hands-on operations, monitoring, and infrastructure tracks.",
  },
] as const;
