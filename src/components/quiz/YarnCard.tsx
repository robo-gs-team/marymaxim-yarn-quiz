import { Yarn } from '@/data/yarnDatabase';
import { Star, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';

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
        "product-card block",
        isPrimary ? "hover:shadow-xl" : "hover:shadow-lg",
        className
      )}
    >
      {/* Image */}
      <div className={cn(
        "relative overflow-hidden bg-muted",
        isPrimary ? "aspect-square" : "aspect-[4/3]"
      )}>
        <img
          src={yarn.image}
          alt={yarn.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {yarn.isExclusive && (
            <span className="bg-primary text-primary-foreground text-xs font-semibold px-2 py-1 rounded-full">
              Exclusive
            </span>
          )}
          {yarn.originalPrice && (
            <span className="bg-accent text-accent-foreground text-xs font-semibold px-2 py-1 rounded-full">
              Sale
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className={cn("p-4", isPrimary && "p-5")}>
        {/* Brand */}
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
          {yarn.brand}
        </p>

        {/* Name */}
        <h3 className={cn(
          "font-display font-semibold text-foreground line-clamp-1",
          isPrimary ? "text-xl" : "text-lg"
        )}>
          {yarn.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mt-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={cn(
                  "w-4 h-4",
                  i < Math.floor(yarn.rating)
                    ? "text-rating-filled fill-rating-filled"
                    : "text-rating-empty stroke-rating-empty"
                )}
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground">
            ({yarn.reviewCount.toLocaleString()})
          </span>
        </div>

        {/* Price and weight */}
        <div className="flex items-baseline justify-between mt-3">
          <div className="flex items-baseline gap-2">
            <span className={cn(
              "font-bold text-foreground",
              isPrimary ? "text-2xl" : "text-xl"
            )}>
              ${yarn.price.toFixed(2)}
            </span>
            {yarn.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${yarn.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          <span className="text-sm text-muted-foreground">
            {yarn.weightLabel}
          </span>
        </div>

        {/* Color count */}
        <p className="text-sm text-muted-foreground mt-2">
          {yarn.colorCount} colors available
        </p>

        {/* Shop link for primary */}
        {isPrimary && (
          <div className="mt-4 flex items-center gap-2 text-primary font-semibold">
            <span>Shop Now</span>
            <ExternalLink className="w-4 h-4" />
          </div>
        )}
      </div>
    </a>
  );
}
