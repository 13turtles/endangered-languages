/** The element id of a section heading on the facts and glossary pages. */
export const sectionId = (id: string) => `section-${id}`;

export function jumpTo(id: string) {
  const heading = document.getElementById(sectionId(id));
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  heading?.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
  heading?.focus({ preventScroll: true });
}
