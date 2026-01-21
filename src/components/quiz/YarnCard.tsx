import { Yarn } from '@/data/yarnDatabase';
import { Star, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';
import { getYarnImage, yarnPlaceholderImage } from '@/lib/yarnImages';

interface YarnCardProps {
  yarn: Yarn;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function YarnCard({ yarn, variant = 'secondary', className }: YarnCardProps) {
  const isPrimary = variant === 'primary';

  return (
    <a
      href={yarn.url}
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
          src={getYarnImage(yarn.id, yarn.image)}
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
          {yarn.isExclusive && (
            <span className="bg-primary text-primary-foreground text-xs font-semibold px-2 py-0.5 rounded">
              Exclusive
            </span>
          )}
          {yarn.originalPrice && (
            <span className="bg-primary text-primary-foreground text-xs font-semibold px-2 py-0.5 rounded">
              Sale
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-3">
        {/* Brand */}
        <p className="text-xs text-muted-foreground mb-0.5">
          {yarn.brand}
        </p>

        {/* Name */}
        <h3 className={cn(
          "font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors",
          isPrimary ? "text-lg" : "text-base"
        )}>
          {yarn.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-1">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={cn(
                  "w-3.5 h-3.5",
                  i < Math.floor(yarn.rating)
                    ? "text-rating-filled fill-rating-filled"
                    : "text-rating-empty stroke-rating-empty"
                )}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">
            ({yarn.reviewCount.toLocaleString()})
          </span>
        </div>

        {/* Price and weight */}
        <div className="flex items-baseline justify-between mt-2">
          <div className="flex items-baseline gap-1.5">
            <span className={cn(
              "font-bold text-foreground",
              isPrimary ? "text-xl" : "text-lg"
            )}>
              ${yarn.price.toFixed(2)}
            </span>
            {yarn.originalPrice && (
              <span className="text-xs text-muted-foreground line-through">
                ${yarn.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          <span className="text-xs text-muted-foreground">
            {yarn.weightLabel}
          </span>
        </div>

        {/* Color count */}
        <p className="text-xs text-muted-foreground mt-1">
          {yarn.colorCount} colors available
        </p>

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