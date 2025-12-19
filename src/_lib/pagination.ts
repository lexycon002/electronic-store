export interface PaginatedResult<T> {
  items: T[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  perPage: number;
}

/**
 * Simple client-side pagination helper.
 * - items: full array of items
 * - page: 1-based page index
 * - perPage: items per page
 */
export function paginate<T>(items: T[], page: number, perPage: number): PaginatedResult<T> {
  const totalItems = Array.isArray(items) ? items.length : 0;
  const per = Math.max(1, perPage || 1);
  const totalPages = Math.max(1, Math.ceil(totalItems / per));
  const currentPage = Math.min(Math.max(1, page || 1), totalPages);

  const start = (currentPage - 1) * per;
  const end = start + per;
  const pageItems = items.slice(start, end);

  return {
    items: pageItems,
    totalItems,
    totalPages,
    currentPage,
    perPage: per,
  };
}

/**
 * Returns a simple range of page numbers to show in pagination controls.
 * This returns numbers [1..totalPages]. Keep as a separate helper in case
 * you want to make fancier ranges (with ellipses) later.
 */
export function getPageRange(totalPages: number): number[] {
  return Array.from({ length: totalPages }, (_, i) => i + 1);
}

export type PageItem = number | "...";

/**
 * Compact page range generator with ellipses.
 * Rules:
 * - If totalPages <= 6, return all pages.
 * - If currentPage <= 4, return [1,2,3,4,'...', last]
 * - If currentPage >= totalPages - 3, return [1,'...', totalPages-3, totalPages-2, totalPages-1, totalPages]
 * - Otherwise, return [1,'...', currentPage-1, currentPage, currentPage+1, '...', last]
 */
export function getCompactPageRange(totalPages: number, currentPage: number): PageItem[] {
  const pages: PageItem[] = [];
  if (totalPages <= 6) {
    return getPageRange(totalPages);
  }

  // Beginning range
  if (currentPage <= 3) {
    pages.push(1, 2, 3);
    pages.push("...");
    pages.push(totalPages);
    return pages;
  }

  // Ending range
  if (currentPage >= totalPages - 3) {
    pages.push(1);
    pages.push("...");
    for (let p = totalPages - 3; p <= totalPages; p++) pages.push(p);
    return pages;
  }

  // Middle range
  pages.push(1);
  pages.push("...");
  pages.push(currentPage - 1);
  pages.push(currentPage);
  pages.push(currentPage + 1);
  pages.push("...");
  pages.push(totalPages);
  return pages;
}
