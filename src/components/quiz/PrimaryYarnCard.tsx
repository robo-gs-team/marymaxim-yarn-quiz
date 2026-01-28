import { ExternalLink } from 'lucide-react';
import { YarnRange, getProductUrl } from '@/data/yarnQuizDatabase';
import { cn } from '@/lib/utils';

interface PrimaryYarnCardProps {
  yarn: YarnRange;
  matchReason: string;
}

export function PrimaryYarnCard({ yarn, matchReason }: PrimaryYarnCardProps) {
  const url = getProductUrl(yarn.handle);

  return (
    <div className="quiz-card p-5 md:p-6 animate-slide-up">
      <div className="grid md:grid-cols-2 gap-6">
        {/* Yarn image */}
        <div className="relative">
          <div className="aspect-square rounded-lg overflow-hidden bg-muted">
            {yarn.image ? (
              <img
                src={yarn.image}
                alt={yarn.full_name}
                loading="eager"
                onError={(e) => {
                  const img = e.currentTarget;
                  img.src = '/placeholder.svg';
                }}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                No image available
              </div>
            )}
          </div>
          <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded">
            Mary Maxim Exclusive
          </div>
        </div>

        {/* Yarn details */}
        <div className="flex flex-col">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
            {yarn.weight || 'Yarn'}
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2 font-heading">
            {yarn.full_name}
          </h1>

          {/* Fiber */}
          {yarn.fiber && (
            <p className="text-sm text-muted-foreground mb-3">
              {yarn.fiber}
            </p>
          )}

          {/* Price & Colors */}
          <div className="flex items-baseline gap-3 mb-3">
            {yarn.price !== null && (
              <span className="text-2xl font-bold text-foreground">
                ${yarn.price.toFixed(2)}
              </span>
            )}
            {yarn.colors && yarn.colors.length > 0 && (
              <span className="text-sm text-muted-foreground">
                • {yarn.colors.length} Colors
              </span>
            )}
          </div>

          {/* Tags based on fiber/weight */}
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-secondary text-secondary-foreground text-xs px-2.5 py-1 rounded capitalize">
              {yarn.fiber_category}
            </span>
            {yarn.weight_num && (
              <span className="bg-secondary text-secondary-foreground text-xs px-2.5 py-1 rounded">
                Weight {yarn.weight_num}
              </span>
            )}
          </div>

          {/* Match reason */}
          <div className="bg-secondary/50 border border-border rounded-lg p-4 mb-5">
            <h3 className="font-semibold text-foreground mb-1 text-sm">
              Why It's Your Match
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {matchReason}
            </p>
          </div>

          {/* CTA */}
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-quiz-primary text-center flex items-center justify-center gap-2"
          >
            Shop {yarn.name}
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
