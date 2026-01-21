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

const yarnImageById: Record<string, string> = {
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
  'bag-o-day-tonal': bagODayTonalImg,
  'red-heart-super-saver': redHeartSuperSaverImg,
  'caron-simply-soft': caronSimplySoftImg,
  'premier-parfait-chunky': premierParfaitChunkyImg,
  'bernat-blanket': bernatBlanketImg,
};

export function getYarnImage(yarnId: string, externalUrl?: string) {
  return yarnImageById[yarnId] ?? externalUrl ?? placeholderImg;
}

export const yarnPlaceholderImage = placeholderImg;
