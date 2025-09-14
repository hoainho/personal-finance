
/**
 * Formats a number into a compact, human-readable currency string with suffixes.
 * Uses Vietnamese terms for million (Triệu) and billion (Tỷ).
 * @param value The number to format.
 * @returns A formatted currency string (e.g., "1.5 Triệu", "250K", "1.2 Tỷ").
 */
export const formatCurrency = (value: number): string => {
  if (typeof value !== 'number') {
    return '0';
  }

  const absValue = Math.abs(value);
  const sign = value < 0 ? '-' : '';

  if (absValue >= 1_000_000_000) {
    return `${sign}${(absValue / 1_000_000_000).toFixed(1).replace(/\.0$/, '')} Tỷ`;
  }
  if (absValue >= 1_000_000) {
    return `${sign}${(absValue / 1_000_000).toFixed(1).replace(/\.0$/, '')} Triệu`;
  }
  if (absValue >= 1_000) {
    return `${sign}${Math.floor(absValue / 1000)}K`;
  }
  return `${sign}${absValue}`;
};
