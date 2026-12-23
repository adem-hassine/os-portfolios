/**
 * Utility for generating stable React keys in carousel components.
 * Uses object IDs when available, falls back to index as last resort.
 */

export const getCarouselItemKey = <T extends { id?: string | number } | string>(item: T, fallbackIndex: number): string | number => {
  // If item is a string (like image URLs), use it directly
  if (typeof item === 'string') {
    return item;
  }

  // If item has an id, use it
  if (typeof item === 'object' && item !== null && 'id' in item) {
    return (item as any).id;
  }

  // Fallback to index (not ideal but safe)
  return fallbackIndex;
};

export const getDotKey = <T extends { id?: string | number }>(item: T, index: number): string | number => {
  return getCarouselItemKey(item, index);
};
