import { ExternalLink } from 'lucide-react';
import { Kit, Pattern } from '@/data/yarnQuizDatabase';
import { getProductUrl } from '@/lib/recommendationEngine';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  title: string;
  image: string | null;
  price: number | null;
  handle: string;
  subtitle?: string;
  className?: string;
}

function ProductCard({ title, image, price, handle, url_us, subtitle, className }: ProductCardProps & { url_us?: string }) {
  const url = url_us || getProductUrl({ handle });
  
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group quiz-card overflow-hidden flex flex-col hover:shadow-md transition-all duration-200",
        className
      )}
    >
      <div className="aspect-square bg-muted overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              const img = e.currentTarget;
              img.src = '/placeholder.svg';
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
            No image
          </div>
        )}
      </div>
      <div className="p-3 flex flex-col flex-1">
        <h4 className="font-semibold text-sm text-foreground line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </h4>
        {subtitle && (
          <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
        )}
        <div className="mt-auto pt-2 flex items-center justify-between">
          {price !== null && (
            <span className="text-sm font-semibold text-foreground">
              ${price.toFixed(2)}
            </span>
          )}
          <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
        </div>
      </div>
    </a>
  );
}

interface ProductGridProps {
  title: string;
  items: (Kit | Pattern)[];
  emptyMessage?: string;
}

export function ProductGrid({ title, items, emptyMessage }: ProductGridProps) {
  if (items.length === 0) {
    return emptyMessage ? (
      <div className="text-center py-6 text-muted-foreground text-sm">
        {emptyMessage}
      </div>
    ) : null;
  }

  return (
    <div className="animate-slide-up">
      <h2 className="text-xl font-bold text-foreground mb-4 font-heading">
        {title}
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
        {items.slice(0, 6).map((item) => (
          <ProductCard
            key={item.id}
            title={item.title}
            image={item.image}
            price={item.price}
            handle={item.handle}
            url_us={item.url_us}
            subtitle={item.yarn_range || undefined}
          />
        ))}
      </div>
    </div>
  );
}
