/**
 * Temporarily hidden content. Nothing is deleted — entries tagged with a
 * group below stay in the data files and are filtered out while their
 * flag is `false`.
 *
 * Toggle from the terminal:
 *   npm run show-hidden      → show everything
 *   npm run hide-hidden      → hide the groups again
 *   npm run visibility       → print current state
 * Or flip a single flag here by hand.
 */
export const VISIBILITY = {
  /** BUET M.Engg. entry on Education, its coursework, and the bio mention. */
  buetEducation: false,
  /** Experience roles other than SMEC and ETCBL. */
  otherExperience: false,
};

export type VisibilityGroup = keyof typeof VISIBILITY;

export function isVisible(item: { visibilityGroup?: VisibilityGroup }): boolean {
  return !item.visibilityGroup || VISIBILITY[item.visibilityGroup];
}
