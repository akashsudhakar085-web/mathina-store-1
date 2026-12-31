import {
  Apple,
  Bean,
  Carrot,
  Coffee,
  Cookie,
  CupSoda,
  Droplet,
  Flame,
  Heart,
  Home,
  Milk,
  Package,
  Sparkles,
  SprayCan,
  Wheat,
} from 'lucide-react';
import type { Category } from '../data/catalog';

interface CategoryIconProps {
  iconKey: Category['iconKey'];
  className?: string;
}

export function CategoryIcon({ iconKey, className = 'h-4 w-4' }: CategoryIconProps) {
  switch (iconKey) {
    case 'wheat':
      return <Wheat className={className} aria-hidden="true" />;
    case 'bean':
      return <Bean className={className} aria-hidden="true" />;
    case 'droplet':
      return <Droplet className={className} aria-hidden="true" />;
    case 'flame':
      return <Flame className={className} aria-hidden="true" />;
    case 'carrot':
      return <Carrot className={className} aria-hidden="true" />;
    case 'apple':
      return <Apple className={className} aria-hidden="true" />;
    case 'cookie':
      return <Cookie className={className} aria-hidden="true" />;
    case 'coffee':
      return <Coffee className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'milk':
      return <Milk className={className} aria-hidden="true" />;
    case 'cup':
      return <CupSoda className={className} aria-hidden="true" />;
    case 'heart':
      return <Heart className={className} aria-hidden="true" />;
    case 'home':
      return <Home className={className} aria-hidden="true" />;
    case 'spray':
      return <SprayCan className={className} aria-hidden="true" />;
    case 'package':
    default:
      return <Package className={className} aria-hidden="true" />;
  }
}
