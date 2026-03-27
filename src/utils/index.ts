/**
 * Formats a number as Peruvian currency (Soles).
 */
export const formatPrice = (price: number): string =>
  new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: 'PEN',
    minimumFractionDigits: 2,
  }).format(price);

/**
 * Calculates the discount percentage between original and current price.
 */
export const getDiscountPercent = (originalPrice: number, currentPrice: number): number =>
  Math.round(((originalPrice - currentPrice) / originalPrice) * 100);

/**
 * Generates a slug from a string.
 */
export const slugify = (text: string): string =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

/**
 * Truncates a string to a max length with ellipsis.
 */
export const truncate = (text: string, maxLength: number): string =>
  text.length <= maxLength ? text : `${text.slice(0, maxLength).trimEnd()}...`;

/**
 * Simulates an async API delay.
 */
export const simulateApiDelay = (ms = 800): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Generates a placeholder color from a string (for avatars, etc.)
 */
export const stringToColor = (str: string): string => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = hash % 360;
  return `hsl(${hue}, 60%, 55%)`;
};

/**
 * Returns initials from a full name.
 */
export const getInitials = (name: string): string =>
  name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
