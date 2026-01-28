import starletteImg from '@/assets/yarns/starlette.jpg';
import mellowspunDkImg from '@/assets/yarns/mellowspun-dk.jpg';
import prismImg from '@/assets/yarns/prism.jpg';
import babysBestImg from '@/assets/yarns/babys-best.jpg';
import starletteSparkleImg from '@/assets/yarns/starlette-sparkle.jpg';
import maximumValueImg from '@/assets/yarns/maximum-value.jpg';
import titanImg from '@/assets/yarns/titan.jpg';
import marvelousChunkyImg from '@/assets/yarns/marvelous-chunky.jpg';
import naturalAlpacaTweedImg from '@/assets/yarns/natural-alpaca-tweed.jpg';
import livingImg from '@/assets/yarns/living.jpg';
import bagODayTonalImg from '@/assets/yarns/bag-o-day-tonal.jpg';
import redHeartSuperSaverImg from '@/assets/yarns/red-heart-super-saver.jpg';
import caronSimplySoftImg from '@/assets/yarns/caron-simply-soft.jpg';
import premierParfaitChunkyImg from '@/assets/yarns/premier-parfait-chunky.jpg';
import bernatBlanketImg from '@/assets/yarns/bernat-blanket.jpg';
import placeholderImg from '@/assets/yarns/placeholder.jpg';

// Map yarn IDs (full database IDs) to local image assets
const yarnImageById: Record<string, string> = {
  // Primary Mary Maxim yarns - using full database IDs
  'mary-maxim-starlette': starletteImg,
  'mary-maxim-mellowspun-dk': mellowspunDkImg,
  'mary-maxim-prism': prismImg,
  'mary-maxim-babys-best': babysBestImg,
  'mary-maxim-starlette-sparkle': starletteSparkleImg,
  'mary-maxim-maximum-value': maximumValueImg,
  'mary-maxim-titan': titanImg,
  'mary-maxim-marvelous-chunky': marvelousChunkyImg,
  'mary-maxim-natural-alpaca-tweed': naturalAlpacaTweedImg,
  'mary-maxim-living': livingImg,
  
  // Legacy short IDs (for backward compatibility)
  starlette: starletteImg,
  'mellowspun-dk': mellowspunDkImg,
  prism: prismImg,
  'babys-best': babysBestImg,
  'starlette-sparkle': starletteSparkleImg,
  'maximum-value': maximumValueImg,
  titan: titanImg,
  'marvelous-chunky': marvelousChunkyImg,
  'natural-alpaca-tweed': naturalAlpacaTweedImg,
  living: livingImg,
  
  // Third-party yarns
  'bag-o-day-tonal': bagODayTonalImg,
  'red-heart-super-saver': redHeartSuperSaverImg,
  'caron-simply-soft': caronSimplySoftImg,
  'premier-parfait-chunky': premierParfaitChunkyImg,
  'bernat-blanket': bernatBlanketImg,
};

/**
 * Get yarn image by ID, with fallback to external URL then placeholder
 * @param yarnId - The yarn ID from the database (e.g., 'mary-maxim-titan-bulky-yarn-ca')
 * @param externalUrl - Optional external URL to try if local asset not found
 */
export function getYarnImage(yarnId: string, externalUrl?: string): string {
  // First check for local asset by full ID
  if (yarnImageById[yarnId]) {
    return yarnImageById[yarnId];
  }
  
  // Try extracting just the core yarn name (e.g., 'titan' from 'mary-maxim-titan-bulky-yarn-ca')
  // Remove common prefixes/suffixes: mary-maxim-, -yarn, -bulky, -worsted, -dk, -ca, etc.
  let shortId = yarnId
    .replace(/^mary-maxim-/, '')
    .replace(/-(bulky|worsted|dk|sport|super|chunky)?-?yarn(-ca)?$/, '')
    .replace(/-ca$/, '');
  
  if (yarnImageById[shortId]) {
    return yarnImageById[shortId];
  }
  
  // Try even shorter - just get the main name part before any weight descriptors
  const coreNameMatch = shortId.match(/^([a-z-]+?)(?:-(bulky|dk|worsted|chunky|sport))?$/i);
  if (coreNameMatch && yarnImageById[coreNameMatch[1]]) {
    return yarnImageById[coreNameMatch[1]];
  }
  
  // Use the external URL from the database if provided (CDN URLs)
  if (externalUrl) {
    return externalUrl;
  }
  
  // Fall back to placeholder
  return placeholderImg;
}

export const yarnPlaceholderImage = placeholderImg;
