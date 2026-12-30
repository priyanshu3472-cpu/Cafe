import { DietaryType, MenuCategory, MenuItem } from '../data/cafeData';

export type DietaryFilter = 'all' | DietaryType;

export function filterMenuItems(
  items: MenuItem[],
  category: MenuCategory,
  searchQuery: string,
  dietaryFilter: DietaryFilter = 'all'
): MenuItem[] {
  const q = searchQuery.trim().toLowerCase();

  return items.filter((item) => {
    const matchesCategory =
      q.length > 0
        ? true
        : category === 'Popular Picks'
          ? Boolean(item.isPopular)
          : item.category === category;

    if (!matchesCategory) return false;

    if (dietaryFilter !== 'all' && item.dietary !== dietaryFilter) {
      return false;
    }

    if (!q) return true;

    return (
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });
}

export function applyPriceOverrides(
  items: MenuItem[],
  overrides: Record<string, number | null>
): MenuItem[] {
  return items.map((item) => {
    if (Object.prototype.hasOwnProperty.call(overrides, item.id)) {
      return {
        ...item,
        price: overrides[item.id],
      };
    }
    return item;
  });
}

export function formatRupeePrice(price: number | null): string {
  if (price === null || Number.isNaN(price)) {
    return 'See live menu';
  }
  return `₹${price.toLocaleString('en-IN')}`;
}
