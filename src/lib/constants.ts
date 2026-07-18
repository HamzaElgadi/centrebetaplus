export const SCHOOL_LEVELS = [
  "1ère année collège",
  "2ème année collège",
  "3ème année collège",
  "Tronc Commun",
  "1ère Bac",
  "2ème Bac",
] as const;

export type SchoolLevel = (typeof SCHOOL_LEVELS)[number];

/** Moroccan mobile numbers starting with 06 (10 digits total). */
export const MOROCCAN_PHONE_REGEX = /^06\d{8}$/;

export function examUnlockStorageKey(examId: string) {
  return `exam-unlocked:${examId}`;
}
