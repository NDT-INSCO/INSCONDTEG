/**
 * The academy tab list, in its own module.
 *
 * The academy is code-split (it carries the whole NDT library), but the router
 * in `App.tsx` has to know which `#tab` values open the academy. Importing this
 * tiny file keeps the app shell from pulling the library back into the first
 * payload just to read a list of strings.
 */
export const ACADEMY_TABS = [
  'knowledge', 'textbooks', 'curriculum', 'courses', 'paths', 'edb',
  'flashcards', 'workshops', 'defects', 'pwht_curve', 'methods', 'standards',
  'quiz', 'ask_ai', 'video_gen', 'notebooks_lab', 'certificates', 'practical', 'leaderboard',
  'completion_map', 'roadmap', 'certification_center', 'exam_simulation', 'paut_controller',
  'weld_simulator', 'dac_builder', 'v1_v2_calibration', 'rt_lab', 'rt_techniques', 'sim_labs_rt', 'sim_labs_ar', 'ar_rt_codes', 'ge_exposure_time', 'simulation_history', 'university',
] as const;

export type AcademyTab = (typeof ACADEMY_TABS)[number];

export function isAcademyTab(value: string): value is AcademyTab {
  return (ACADEMY_TABS as readonly string[]).includes(value);
}

/**
 * Tabs that were folded into another tab. The academy merged its separate
 * encyclopedia section into the books, so `#encyclopedia` now opens the
 * textbooks page — an old bookmark must never land on a blank section.
 */
const RETIRED_TABS: Record<string, AcademyTab> = {
  encyclopedia: 'textbooks',
};

/** `#courses` → `'courses'`; a retired tab → its successor; anything else → `undefined`. */
export function readAcademyTab(hash: string): AcademyTab | undefined {
  const candidate = hash.replace(/^#/, '').trim();
  if (isAcademyTab(candidate)) return candidate;
  return RETIRED_TABS[candidate];
}
