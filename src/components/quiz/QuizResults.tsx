import { Yarn } from '@/data/yarns';
import { Kit, Pattern } from '@/data/yarnQuizDatabase';
import { getProductUrl } from '@/lib/recommendationEngine';
import { getYarnImage } from '@/lib/yarnImages';
import { PrimaryYarnCard } from './PrimaryYarnCard';
import { ProductGrid } from './ProductGrid';
import { MaryMaximLogo } from './MaryMaximLogo';
import { Button } from '@/components/ui/button';
import { Check, RotateCcw, Share2, ExternalLink } from 'lucide-react';

interface QuizResultsProps {
  primaryYarn: Yarn;
  alternateYarns: Yarn[];
  matchingKits: Kit[];
  matchingPatterns: Pattern[];
  matchReason: string;
  onRetake: () => void;
}

export function QuizResults({ 
  primaryYarn, 
  alternateYarns,
  matchingKits,
  matchingPatterns,
  matchReason, 
  onRetake 
}: QuizResultsProps) {
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My Yarn Match Results',
          text: `I found my perfect yarn match: ${primaryYarn.title} from Mary Maxim!`,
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
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-8">
        {/* Primary recommendation */}
        <PrimaryYarnCard yarn={primaryYarn} matchReason={matchReason} />

        {/* Alternate yarns */}
        {alternateYarns.length > 0 && (
          <div className="animate-slide-up animation-delay-100">
            <h2 className="text-xl font-bold text-foreground mb-4 font-heading">
              Also Great For You
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
            {alternateYarns.map((yarn) => {
              const alternateImage = getYarnImage(yarn.id, yarn.image ?? undefined);
              const alternateUrl = yarn.url || getProductUrl(yarn);
              return (
                <a
                  key={yarn.id}
                  href={alternateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="quiz-card p-4 flex gap-4 hover:shadow-md transition-all group"
                  >
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-muted shrink-0">
                      <img
                        src={alternateImage}
                        alt={yarn.title}
                        className="w-full h-full object-cover"
                        onError={(e) => { e.currentTarget.src = '/placeholder.svg'; }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-muted-foreground mb-1">
                        {yarn.weight || yarn.fiber_category}
                      </p>
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                        {yarn.title}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        {yarn.price !== null && (
                          <span className="text-sm font-semibold">
                            ${yarn.price.toFixed(2)}
                          </span>
                        )}
                        <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" />
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        )}

        {/* Matching Kits */}
        {matchingKits.length > 0 && (
          <div className="animation-delay-200">
            <ProductGrid 
              title="Matching Kits" 
              items={matchingKits}
            />
          </div>
        )}

        {/* Matching Patterns */}
        {matchingPatterns.length > 0 && (
          <div className="animation-delay-300">
            <ProductGrid 
              title="Matching Patterns" 
              items={matchingPatterns}
            />
          </div>
        )}

        {/* Free patterns CTA */}
        <div className="quiz-card p-5 text-center animate-slide-up animation-delay-400">
          <h3 className="text-lg font-bold text-foreground mb-2 font-heading">
            Explore More Patterns
          </h3>
          <p className="text-sm text-muted-foreground mb-3">
            Browse our full collection of free patterns perfect for your new yarn.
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
        <div className="flex flex-wrap justify-center gap-3 animate-slide-up animation-delay-500">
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
        <div className="pt-6 border-t border-border text-center">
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
