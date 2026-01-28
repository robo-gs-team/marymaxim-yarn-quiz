import placeholderImg from '@/assets/yarns/placeholder.jpg';

/**
 * Get yarn image - uses CDN URL from database, falls back to placeholder
 * @param yarnId - The yarn ID (unused, kept for backwards compatibility)
 * @param externalUrl - The image URL from the database
 */
export function getYarnImage(_yarnId: string, externalUrl?: string | null): string {
  // Use the CDN URL from the database if provided
  if (externalUrl) {
    return externalUrl;
  }
  
  // Fall back to placeholder
  return placeholderImg;
}

export const yarnPlaceholderImage = placeholderImg;
