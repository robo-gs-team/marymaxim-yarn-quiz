import { useState, useCallback } from 'react';
import { QuizStart } from '@/components/quiz/QuizStart';
import { QuizQuestion } from '@/components/quiz/QuizQuestion';
import { LoadingAnimation } from '@/components/quiz/LoadingAnimation';
import { QuizResults } from '@/components/quiz/QuizResults';
import { quizQuestions, getQuestionsForPath, SkillLevel } from '@/data/quizQuestions';
import { generateRecommendations, QuizAnswers, Kit, Pattern } from '@/lib/recommendationEngine';
import { Yarn } from '@/data/yarns';

type QuizState = 'start' | 'questions' | 'loading' | 'results';

const Index = () => {
  const [quizState, setQuizState] = useState<QuizState>('start');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [questions, setQuestions] = useState(quizQuestions);
  const [results, setResults] = useState<{
    primary: Yarn;
    alternates: Yarn[];
    matchingKits: Kit[];
    matchingPatterns: Pattern[];
    matchReason: string;
  } | null>(null);

  const handleStart = useCallback(() => {
    setQuizState('questions');
    setCurrentQuestionIndex(0);
    setAnswers({});
  }, []);

  const handleAnswer = useCallback((answer: string | string[]) => {
    const currentQuestion = questions[currentQuestionIndex];
    
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: answer,
    }));

    // If this is the skill level question, adjust the question path
    if (currentQuestion.id === 'skill-level' && typeof answer === 'string') {
      const skillLevel = answer as SkillLevel;
      const newQuestions = getQuestionsForPath(skillLevel);
      setQuestions(newQuestions);
    }
  }, [currentQuestionIndex, questions]);

  const handleNext = useCallback(() => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Show loading then results
      setQuizState('loading');
    }
  }, [currentQuestionIndex, questions.length]);

  const handleBack = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  }, [currentQuestionIndex]);

  const handleLoadingComplete = useCallback(() => {
    const recommendations = generateRecommendations(answers);
    setResults(recommendations);
    setQuizState('results');
  }, [answers]);

  const handleRetake = useCallback(() => {
    setQuizState('start');
    setCurrentQuestionIndex(0);
    setAnswers({});
    setQuestions(quizQuestions);
    setResults(null);
  }, []);

  // Render based on quiz state
  if (quizState === 'start') {
    return <QuizStart onStart={handleStart} />;
  }

  if (quizState === 'questions') {
    const currentQuestion = questions[currentQuestionIndex];
    const currentAnswer = answers[currentQuestion.id as keyof QuizAnswers];
    
    return (
      <QuizQuestion
        question={currentQuestion}
        currentStep={currentQuestionIndex + 1}
        totalSteps={questions.length}
        currentAnswer={currentAnswer}
        onAnswer={handleAnswer}
        onBack={handleBack}
        onNext={handleNext}
        canGoBack={currentQuestionIndex > 0}
        isLast={currentQuestionIndex === questions.length - 1}
      />
    );
  }

  if (quizState === 'loading') {
    return <LoadingAnimation onComplete={handleLoadingComplete} />;
  }

  if (quizState === 'results' && results) {
    return (
      <QuizResults
        primaryYarn={results.primary}
        alternateYarns={results.alternates}
        matchingKits={results.matchingKits}
        matchingPatterns={results.matchingPatterns}
        matchReason={results.matchReason}
        onRetake={handleRetake}
      />
    );
  }

  return null;
};

export default Index;
