/**
 * The circled badge heading each solution card.
 *
 * These ship from the design as complete artwork — circle, tint and glyph in
 * one PNG — so they are chosen by the card's position rather than by
 * `caseStudy.solutions[].icon`. A case study with more than three solutions
 * cycles back to the first badge.
 */
const BADGES = [
  '/windows/project-details/challenge-1.png',
  '/windows/project-details/challenge-2.png',
  '/windows/project-details/challenge-3.png',
];

export function SolutionIcon({ index }: { index: number }) {
  return <img src={BADGES[index % BADGES.length]} alt="" aria-hidden className="h-10 w-10 shrink-0 object-contain" />;
}

export default SolutionIcon;
