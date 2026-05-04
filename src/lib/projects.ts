export type ProjectLike = {
  slug: string;
  data: { date: Date };
};

export function sortByDateDesc<T extends ProjectLike>(projects: T[]): T[] {
  return [...projects].sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function getPrevNext<T extends ProjectLike>(
  sorted: T[],
  currentSlug: string,
): { prev: T | null; next: T | null } {
  const idx = sorted.findIndex((p) => p.slug === currentSlug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? sorted[idx - 1] : null,
    next: idx < sorted.length - 1 ? sorted[idx + 1] : null,
  };
}
