import { Yarn } from '@/data/yarnDatabase';
import { YarnCard } from './YarnCard';
import { MaryMaximLogo } from './MaryMaximLogo';
import { Button } from '@/components/ui/button';
import { Check, RotateCcw, Share2, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';
import { getYarnImage, yarnPlaceholderImage } from '@/lib/yarnImages';

interface QuizResultsProps {
  primaryYarn: Yarn;
  alternateYarns: Yarn[];
  matchReason: string;
  onRetake: () => void;
}

export function QuizResults({ 
  primaryYarn, 
  alternateYarns, 
  matchReason, 
  onRetake 
}: QuizResultsProps) {
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My Yarn Match Results',
          text: `I found my perfect yarn match: ${primaryYarn.name} from Mary Maxim!`,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header with logo */}
      <div className="bg-background border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <MaryMaximLogo size="sm" />
            <div className="inline-flex items-center gap-2 bg-success/10 text-success px-3 py-1.5 rounded-full animate-scale-in">
              <Check className="w-3.5 h-3.5" />
              <span className="font-semibold text-xs">Your Perfect Match</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Primary recommendation */}
        <div className="quiz-card p-5 md:p-6 mb-6 animate-slide-up">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Yarn image */}
            <div className="relative">
              <div className="aspect-square rounded-lg overflow-hidden bg-muted">
                <img
                  src={getYarnImage(primaryYarn.id, primaryYarn.image)}
                  alt={primaryYarn.name}
                  loading="eager"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (img.src !== yarnPlaceholderImage) img.src = yarnPlaceholderImage;
                  }}
                  className="w-full h-full object-cover"
                />
              </div>
              {primaryYarn.isExclusive && (
                <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded">
                  Mary Maxim Exclusive
                </div>
              )}
            </div>

            {/* Yarn details */}
            <div className="flex flex-col">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                {primaryYarn.brand}
              </p>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                {primaryYarn.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={cn(
                        "w-4 h-4",
                        i < Math.floor(primaryYarn.rating)
                          ? "text-rating-filled fill-rating-filled"
                          : "text-rating-empty"
                      )}
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  ({primaryYarn.reviewCount.toLocaleString()} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-3">
                <span className="text-2xl font-bold text-foreground">
                  ${primaryYarn.price.toFixed(2)}
                </span>
                <span className="text-sm text-muted-foreground">
                  {primaryYarn.weightLabel} • {primaryYarn.colorCount} Colors
                </span>
              </div>

              {/* Traits */}
              <div className="flex flex-wrap gap-2 mb-4">
                {primaryYarn.traits.map((trait, i) => (
                  <span 
                    key={i}
                    className="bg-secondary text-secondary-foreground text-xs px-2.5 py-1 rounded"
                  >
                    {trait}
                  </span>
                ))}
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
                href={primaryYarn.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-quiz-primary text-center flex items-center justify-center gap-2"
              >
                Shop {primaryYarn.name}
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Alternate recommendations */}
        {alternateYarns.length > 0 && (
          <div className="mb-6 animate-slide-up animation-delay-200">
            <h2 className="text-xl font-bold text-foreground mb-4">
              Also Great For You
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {alternateYarns.map((yarn) => (
                <YarnCard key={yarn.id} yarn={yarn} variant="secondary" />
              ))}
            </div>
          </div>
        )}

        {/* Free patterns CTA */}
        <div className="quiz-card p-5 text-center mb-6 animate-slide-up animation-delay-300">
          <h3 className="text-lg font-bold text-foreground mb-2">
            Ready to Start?
          </h3>
          <p className="text-sm text-muted-foreground mb-3">
            Browse our collection of free patterns perfect for your new yarn.
          </p>
          <a
            href="https://www.marymaxim.com/collections/free-patterns"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:underline text-sm"
          >
            Explore Free Patterns
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap justify-center gap-3 animate-slide-up animation-delay-400">
          <Button
            variant="outline"
            onClick={onRetake}
            className="flex items-center gap-2"
            size="sm"
          >
            <RotateCcw className="w-4 h-4" />
            Retake Quiz
          </Button>
          <Button
            variant="outline"
            onClick={handleShare}
            className="flex items-center gap-2"
            size="sm"
          >
            <Share2 className="w-4 h-4" />
            Share Results
          </Button>
        </div>

        {/* Footer */}
        <div className="mt-10 pt-6 border-t border-border text-center">
          <p className="text-xs text-muted-foreground mb-1">
            Need help choosing? Our team is here for you.
          </p>
          <a
            href="https://www.marymaxim.com/pages/about-marymaxim"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-primary font-medium hover:underline"
          >
            Contact Mary Maxim — Free Project Assistance Since 1956
          </a>
        </div>
      </div>
    </div>
  );
}