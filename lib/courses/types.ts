import type { B } from "../i18n";
export interface Lesson {
  slug: string;
  title: B;
  /** What you can do afterwards, in one line */
  promise: B;
  /** Length of the animation in seconds */
  secs: number;
  /** Second at which the still picture of the lesson is taken */
  still: number;
  /** [second, sentence]: shown under the animation and used as its written version */
  says: [number, B][];
  steps: B[];
  example: { ask: B; lines: B[]; answer: B };
  mistakes: B[];
  practice: [B, B][];
  /** Extra words for the search, Banglish included */
  words: string;
  /** Your own recording: an .mp4 in public/ or a full address. It takes the place of the animation. */
  video?: string;
}
export interface Course {
  slug: string;
  code: string;
  name: B;
  line: B;
  about: B;
  /** Background and text colour of its cards and animations */
  tone: { bg: string; ink: string; accent: string };
  lessons: Lesson[];
}
