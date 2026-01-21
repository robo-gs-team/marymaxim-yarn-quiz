import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { QuizQuestion as QuizQuestionType, QuizOption } from '@/data/quizQuestions';
import { QuizProgress } from './QuizProgress';
import { MaryMaximLogo } from './MaryMaximLogo';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';

interface QuizQuestionProps {
  question: QuizQuestionType;
  currentStep: number;
  totalSteps: number;
  currentAnswer: string | string[] | undefined;
  onAnswer: (answer: string | string[]) => void;
  onBack: () => void;
  onNext: () => void;
  canGoBack: boolean;
  isLast: boolean;
}

export function QuizQuestion({
  question,
  currentStep,
  totalSteps,
  currentAnswer,
  onAnswer,
  onBack,
  onNext,
  canGoBack,
  isLast,
}: QuizQuestionProps) {
  const [selected, setSelected] = useState<string[]>([]);
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    if (currentAnswer) {
      setSelected(Array.isArray(currentAnswer) ? currentAnswer : [currentAnswer]);
    } else {
      setSelected([]);
    }
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 50);
    return () => clearTimeout(timer);
  }, [question.id, currentAnswer]);

  const handleOptionClick = (optionId: string) => {
    let newSelected: string[];

    if (question.multiSelect) {
      if (selected.includes(optionId)) {
        newSelected = selected.filter(id => id !== optionId);
      } else if (selected.length < (question.maxSelections || 2)) {
        newSelected = [...selected, optionId];
      } else {
        newSelected = [...selected.slice(1), optionId];
      }
    } else {
      newSelected = [optionId];
    }

    setSelected(newSelected);
    
    if (!question.multiSelect && newSelected.length > 0) {
      onAnswer(newSelected[0]);
      setTimeout(() => onNext(), 250);
    } else {
      onAnswer(newSelected);
    }
  };

  const isSelected = (optionId: string) => selected.includes(optionId);
  const hasSelection = selected.length > 0;

  const displayStyle = question.displayStyle || 'list';
  const hasImages = question.options.some(o => o.image);
  const hasSwatches = question.options.some(o => o.colorSwatches);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header with logo and progress */}
      <div className="bg-background border-b border-border px-4 py-3 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-3">
            <MaryMaximLogo size="sm" />
            <span className="text-xs text-muted-foreground">Step {currentStep} of {totalSteps}</span>
          </div>
          <QuizProgress currentStep={currentStep} totalSteps={totalSteps} />
        </div>
      </div>

      {/* Question content */}
      <div className="flex-1 flex items-center justify-center p-4 py-6">
        <div 
          className={cn(
            "w-full transition-all duration-300",
            displayStyle === 'grid' ? "max-w-4xl" : "max-w-2xl",
            isAnimating ? "opacity-0 translate-y-3" : "opacity-100 translate-y-0"
          )}
        >
          {/* Question text */}
          <div className="text-center mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2 font-heading">
              {question.question}
            </h2>
            {question.subtitle && (
              <p className="text-muted-foreground">
                {question.subtitle}
              </p>
            )}
          </div>

          {/* Options - Grid with images */}
          {displayStyle === 'grid' && hasImages && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {question.options.map((option, index) => (
                <ImageOptionButton
                  key={option.id}
                  option={option}
                  isSelected={isSelected(option.id)}
                  onClick={() => handleOptionClick(option.id)}
                  delay={index * 40}
                />
              ))}
            </div>
          )}

          {/* Options - Color swatches */}
          {displayStyle === 'color-swatches' && hasSwatches && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl mx-auto">
              {question.options.map((option, index) => (
                <ColorSwatchButton
                  key={option.id}
                  option={option}
                  isSelected={isSelected(option.id)}
                  onClick={() => handleOptionClick(option.id)}
                  delay={index * 40}
                />
              ))}
            </div>
          )}

          {/* Options - Simple list */}
          {displayStyle === 'list' && (
            <div className={cn(
              "grid gap-3",
              question.options.length <= 3 ? "grid-cols-1 max-w-md mx-auto" : 
              question.options.length <= 6 ? "grid-cols-1 md:grid-cols-2" :
              "grid-cols-1 md:grid-cols-2"
            )}>
              {question.options.map((option, index) => (
                <ListOptionButton
                  key={option.id}
                  option={option}
                  isSelected={isSelected(option.id)}
                  onClick={() => handleOptionClick(option.id)}
                  delay={index * 40}
                />
              ))}
            </div>
          )}

          {/* Multi-select helper text */}
          {question.multiSelect && (
            <p className="text-center text-sm text-muted-foreground mt-4">
              {selected.length}/{question.maxSelections || 2} selected
            </p>
          )}
        </div>
      </div>

      {/* Navigation buttons */}
      <div className="bg-background border-t border-border px-4 py-4 sticky bottom-0">
        <div className="max-w-3xl mx-auto flex justify-between items-center">
          <Button
            variant="ghost"
            onClick={onBack}
            disabled={!canGoBack}
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>

          {question.multiSelect && (
            <Button
              onClick={onNext}
              disabled={!hasSelection}
              className="btn-quiz-primary"
            >
              {isLast ? 'See My Results' : 'Continue'}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

// Image option button for project types and techniques
function ImageOptionButton({ 
  option, 
  isSelected, 
  onClick, 
  delay 
}: { 
  option: QuizOption; 
  isSelected: boolean; 
  onClick: () => void; 
  delay: number;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative overflow-hidden rounded-lg border-2 transition-all duration-200 animate-slide-up group",
        isSelected 
          ? "border-primary ring-2 ring-primary/20" 
          : "border-border hover:border-primary/50"
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Image */}
      <div className="aspect-square overflow-hidden">
        <img
          src={option.image}
          alt={option.label}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      
      {/* Label overlay */}
      <div className={cn(
        "absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent p-3 pt-8",
      )}>
        <p className="font-semibold text-white text-sm">{option.label}</p>
        {option.description && (
          <p className="text-white/70 text-xs mt-0.5">{option.description}</p>
        )}
      </div>
      
      {/* Selection indicator */}
      {isSelected && (
        <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
          <Check className="w-4 h-4 text-primary-foreground" />
        </div>
      )}
    </button>
  );
}

// Color swatch button for color preferences
function ColorSwatchButton({ 
  option, 
  isSelected, 
  onClick, 
  delay 
}: { 
  option: QuizOption; 
  isSelected: boolean; 
  onClick: () => void; 
  delay: number;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "btn-quiz-option flex items-center gap-3 animate-slide-up",
        isSelected && "btn-quiz-option-selected"
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Color swatches */}
      {option.colorSwatches && (
        <div className="flex gap-1 flex-shrink-0">
          {option.colorSwatches.slice(0, 5).map((color, i) => (
            <div
              key={i}
              className="w-5 h-5 rounded-full border border-border/50 shadow-sm"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      )}

      {/* Content */}
      <div className="flex-1 text-left min-w-0">
        <div className="font-semibold text-foreground text-sm">
          {option.label}
        </div>
        {option.description && (
          <div className="text-xs text-muted-foreground truncate">
            {option.description}
          </div>
        )}
      </div>

      {/* Checkmark */}
      <div className={cn(
        "w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all",
        isSelected 
          ? "border-primary bg-primary" 
          : "border-border"
      )}>
        {isSelected && (
          <Check className="w-3 h-3 text-primary-foreground" />
        )}
      </div>
    </button>
  );
}

// Simple list option button
function ListOptionButton({ 
  option, 
  isSelected, 
  onClick, 
  delay 
}: { 
  option: QuizOption; 
  isSelected: boolean; 
  onClick: () => void; 
  delay: number;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "btn-quiz-option flex items-center gap-3 group animate-slide-up",
        isSelected && "btn-quiz-option-selected"
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Content */}
      <div className="flex-1 text-left">
        <div className="font-semibold text-foreground group-hover:text-primary transition-colors">
          {option.label}
        </div>
        {option.description && (
          <div className="text-sm text-muted-foreground mt-0.5">
            {option.description}
          </div>
        )}
      </div>

      {/* Checkmark */}
      <div className={cn(
        "w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all",
        isSelected 
          ? "border-primary bg-primary" 
          : "border-border group-hover:border-primary/50"
      )}>
        {isSelected && (
          <Check className="w-3 h-3 text-primary-foreground" />
        )}
      </div>
    </button>
  );
}