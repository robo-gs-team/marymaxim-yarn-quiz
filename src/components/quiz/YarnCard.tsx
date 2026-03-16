import { Yarn } from '@/data/yarns';
import { ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';
import { getYarnImage, yarnPlaceholderImage } from '@/lib/yarnImages';

interface YarnCardProps {
  yarn: Yarn;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function YarnCard({ yarn, variant = 'secondary', className }: YarnCardProps) {
  const isPrimary = variant === 'primary';
  const yarnUrl = yarn.url;

  return (
    <a
      href={yarnUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "product-card block group",
        className
      )}
    >
      {/* Image */}
      <div className={cn(
        "relative overflow-hidden bg-muted",
        isPrimary ? "aspect-square" : "aspect-[4/3]"
      )}>
        <img
          src={getYarnImage(yarn.id, yarn.image ?? undefined)}
          alt={yarn.name}
          loading="lazy"
          onError={(e) => {
            const img = e.currentTarget;
            if (img.src !== yarnPlaceholderImage) img.src = yarnPlaceholderImage;
          }}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-wrap gap-1.5">
          <span className="bg-primary text-primary-foreground text-xs font-semibold px-2 py-0.5 rounded">
            MM Exclusive
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-3">
        {/* Weight badge */}
        <p className="text-xs text-muted-foreground mb-0.5">
          {yarn.weight}
        </p>

        {/* Name */}
        <h3 className={cn(
          "font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors",
          isPrimary ? "text-lg" : "text-base"
        )}>
          {yarn.name}
        </h3>

        {/* Fiber */}
        <p className="text-xs text-muted-foreground mt-1">
          {yarn.fiber}
        </p>

        {/* Price */}
        <div className="flex items-baseline justify-between mt-2">
          {yarn.price !== null && (
            <span className="text-sm font-medium text-foreground">
              C${yarn.price.toFixed(2)}
            </span>
          )}
        </div>

        {/* Shop link for primary */}
        {isPrimary && (
          <div className="mt-3 flex items-center gap-1.5 text-primary font-semibold text-sm">
            <span>Shop Now</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </div>
        )}
      </div>
    </a>
  );
}
