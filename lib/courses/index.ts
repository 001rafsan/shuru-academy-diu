import { cse112 } from "./cse112"; import { cse115 } from "./cse115"; import { eng101 } from "./eng101"; import { mat101 } from "./mat101";
import type { Course, Lesson } from "./types";
export type { Course, Lesson } from "./types";
export const courses: Course[] = [cse112, mat101, cse115, eng101];
export const course = (slug: string) => courses.find((c) => c.slug === slug);
export const lessons = courses.flatMap((c) => c.lessons.map((l) => ({ c, l })));
export const lesson = (c: string, l: string) => lessons.find((x) => x.c.slug === c && x.l.slug === l);
export const lessonHref = (c: Course, l: Lesson) => `/courses/${c.slug}/${l.slug}`;
export const minutes = (c: Course) => Math.round(c.lessons.reduce((s, l) => s + l.secs, 0) / 60);
