/**
 * Find an element by id on the page being shown. Next.js keeps recently
 * visited pages in the document, hidden, so one id can exist more than once.
 */
export function findVisible(id: string) {
  const matches = document.querySelectorAll<HTMLElement>(`[id="${id}"]`);
  return [...matches].find((element) => element.getClientRects().length > 0);
}
