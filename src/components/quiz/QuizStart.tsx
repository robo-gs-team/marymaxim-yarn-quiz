import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';

interface QuizStartProps {
  onStart: () => void;
}

export function QuizStart({ onStart }: QuizStartProps) {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-4">
      <div className="max-w-2xl w-full text-center animate-fade-in">
        {/* Decorative yarn icon */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
              <svg 
                viewBox="0 0 100 100" 
                className="w-16 h-16 text-primary"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="50" cy="50" r="35" className="opacity-50" />
                <path 
                  d="M50 15 Q75 25 75 50 Q75 75 50 85 Q25 75 25 50 Q25 25 50 15" 
                  className="animate-pulse-soft"
                />
                <path 
                  d="M30 50 Q50 30 70 50 Q50 70 30 50" 
                />
              </svg>
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center animate-bounce-gentle">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>

        {/* Header */}
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-4">
          Yarn Match
        </h1>
        <p className="text-xl md:text-2xl text-primary font-medium mb-6">
          Find Your Perfect Yarn
        </p>

        {/* Subtitle */}
        <p className="text-muted-foreground text-lg md:text-xl mb-8 max-w-lg mx-auto leading-relaxed">
          Answer a few quick questions and we'll match you with the ideal yarn for your next project.
        </p>

        {/* Time estimate */}
        <div className="flex items-center justify-center gap-2 text-muted-foreground mb-10">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <circle cx="12" cy="12" r="10" strokeWidth="2" />
            <polyline points="12,6 12,12 16,14" strokeWidth="2" />
          </svg>
          <span className="text-sm font-medium">Takes about 60 seconds</span>
        </div>

        {/* CTA Button */}
        <Button 
          onClick={onStart}
          className="btn-quiz-primary text-lg h-auto"
          size="lg"
        >
          Find My Yarn Match
          <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Button>

        {/* Trust elements */}
        <div className="mt-12 pt-8 border-t border-border/50">
          <p className="text-sm text-muted-foreground mb-4">
            Trusted by crafters since 1956
          </p>
          <div className="flex items-center justify-center gap-8 opacity-60">
            <div className="text-center">
              <div className="text-2xl font-display font-bold text-foreground">65+</div>
              <div className="text-xs text-muted-foreground">Years of expertise</div>
            </div>
            <div className="w-px h-10 bg-border" />
            <div className="text-center">
              <div className="text-2xl font-display font-bold text-foreground">1000+</div>
              <div className="text-xs text-muted-foreground">Yarn options</div>
            </div>
            <div className="w-px h-10 bg-border" />
            <div className="text-center">
              <div className="text-2xl font-display font-bold text-foreground">Free</div>
              <div className="text-xs text-muted-foreground">Project help</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
