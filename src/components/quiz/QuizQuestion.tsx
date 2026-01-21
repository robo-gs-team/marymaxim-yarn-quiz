import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { QuizQuestion as QuizQuestionType, QuizOption } from '@/data/quizQuestions';
import { QuizProgress } from './QuizProgress';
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
    // Initialize selected from currentAnswer
    if (currentAnswer) {
      setSelected(Array.isArray(currentAnswer) ? currentAnswer : [currentAnswer]);
    } else {
      setSelected([]);
    }
    // Trigger animation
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
        // Replace oldest selection
        newSelected = [...selected.slice(1), optionId];
      }
    } else {
      newSelected = [optionId];
    }

    setSelected(newSelected);
    
    // For single-select, auto-advance after a brief delay
    if (!question.multiSelect && newSelected.length > 0) {
      onAnswer(newSelected[0]);
      setTimeout(() => onNext(), 300);
    } else {
      onAnswer(newSelected);
    }
  };

  const isSelected = (optionId: string) => selected.includes(optionId);
  const hasSelection = selected.length > 0;

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      {/* Progress bar */}
      <div className="bg-card border-b border-border/50 px-4 py-4 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto">
          <QuizProgress currentStep={currentStep} totalSteps={totalSteps} />
        </div>
      </div>

      {/* Question content */}
      <div className="flex-1 flex items-center justify-center p-4 py-8">
        <div 
          className={cn(
            "max-w-2xl w-full transition-all duration-400",
            isAnimating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
          )}
        >
          {/* Question text */}
          <div className="text-center mb-8">
            <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-semibold text-foreground mb-3">
              {question.question}
            </h2>
            {question.subtitle && (
              <p className="text-muted-foreground text-lg">
                {question.subtitle}
              </p>
            )}
          </div>

          {/* Options grid */}
          <div className={cn(
            "grid gap-3",
            question.options.length <= 3 ? "grid-cols-1 max-w-md mx-auto" : 
            question.options.length <= 6 ? "grid-cols-1 md:grid-cols-2" :
            "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          )}>
            {question.options.map((option, index) => (
              <OptionButton
                key={option.id}
                option={option}
                isSelected={isSelected(option.id)}
                onClick={() => handleOptionClick(option.id)}
                delay={index * 50}
              />
            ))}
          </div>

          {/* Multi-select helper text */}
          {question.multiSelect && (
            <p className="text-center text-sm text-muted-foreground mt-4">
              {selected.length}/{question.maxSelections || 2} selected
            </p>
          )}
        </div>
      </div>

      {/* Navigation buttons */}
      <div className="bg-card border-t border-border/50 px-4 py-4 sticky bottom-0">
        <div className="max-w-2xl mx-auto flex justify-between items-center">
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

interface OptionButtonProps {
  option: QuizOption;
  isSelected: boolean;
  onClick: () => void;
  delay: number;
}

function OptionButton({ option, isSelected, onClick, delay }: OptionButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "btn-quiz-option flex items-start gap-4 group animate-slide-up",
        isSelected && "btn-quiz-option-selected"
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Icon */}
      {option.icon && (
        <span className="text-2xl flex-shrink-0 mt-0.5">
          {option.icon}
        </span>
      )}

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
        "w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all",
        isSelected 
          ? "border-primary bg-primary" 
          : "border-border group-hover:border-primary/50"
      )}>
        {isSelected && (
          <Check className="w-4 h-4 text-primary-foreground" />
        )}
      </div>
    </button>
  );
}
