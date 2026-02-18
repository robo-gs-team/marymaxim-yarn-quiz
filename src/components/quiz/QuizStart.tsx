import { Button } from '@/components/ui/button';
import yarnHeroImg from '@/assets/projects/yarn-hero.jpg';
import { MaryMaximLogo } from './MaryMaximLogo';

interface QuizStartProps {
  onStart: () => void;
}

export function QuizStart({ onStart }: QuizStartProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header with logo */}
      <header className="border-b border-border px-4 py-3">
        <div className="max-w-4xl mx-auto flex justify-center">
          <MaryMaximLogo size="md" />
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center p-4">
        <div className="max-w-xl w-full text-center animate-fade-in">
        {/* Hero Image */}
        <div className="mb-8">
          <img
            src={yarnHeroImg}
            alt="Colorful yarn skeins"
            className="w-32 h-32 mx-auto rounded-full object-cover shadow-lg border-4 border-primary/20"
          />
        </div>

        {/* Header */}
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3 font-heading">
          Yarn Match
        </h1>
        <p className="text-lg text-primary font-semibold mb-4 font-heading tracking-wide">
          Find Your Perfect Yarn
        </p>

        {/* Subtitle */}
        <p className="text-muted-foreground text-base mb-6 max-w-md mx-auto leading-relaxed">
          Answer a few quick questions and we'll match you with the ideal yarn for your next project.
        </p>

        {/* Time estimate */}
        <div className="flex items-center justify-center gap-2 text-muted-foreground mb-8">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <circle cx="12" cy="12" r="10" strokeWidth="2" />
            <polyline points="12,6 12,12 16,14" strokeWidth="2" />
          </svg>
          <span className="text-sm">Takes about 60 seconds</span>
        </div>

        {/* CTA Button */}
        <Button 
          onClick={onStart}
          className="btn-quiz-primary text-base h-auto"
          size="lg"
        >
          Find My Yarn Match
          <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Button>

        {/* Trust elements */}
        <div className="mt-10 pt-6 border-t border-border">
          <p className="text-xs text-muted-foreground mb-4">
            Trusted by crafters since 1956
          </p>
          <div className="flex items-center justify-center gap-6 text-center">
            <div>
              <div className="text-xl font-bold text-foreground">65+</div>
              <div className="text-xs text-muted-foreground">Years</div>
            </div>
            <div className="w-px h-8 bg-border" />
            <div>
              <div className="text-xl font-bold text-foreground">1000+</div>
              <div className="text-xs text-muted-foreground">Yarns</div>
            </div>
            <div className="w-px h-8 bg-border" />
            <div>
              <div className="text-xl font-bold text-foreground">Free</div>
              <div className="text-xs text-muted-foreground">Help</div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}