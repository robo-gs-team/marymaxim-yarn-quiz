import { useEffect, useState } from 'react';

interface LoadingAnimationProps {
  onComplete: () => void;
}

export function LoadingAnimation({ onComplete }: LoadingAnimationProps) {
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState('Analyzing your answers...');

  const messages = [
    'Analyzing your answers...',
    'Matching yarn characteristics...',
    'Finding your perfect yarn...',
  ];

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(onComplete, 300);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    const messageInterval = setInterval(() => {
      setMessage(prev => {
        const currentIndex = messages.indexOf(prev);
        const nextIndex = (currentIndex + 1) % messages.length;
        return messages[nextIndex];
      });
    }, 1000);

    return () => {
      clearInterval(progressInterval);
      clearInterval(messageInterval);
    };
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-4">
      <div className="text-center max-w-md animate-fade-in">
        {/* Yarn ball animation */}
        <div className="relative w-32 h-32 mx-auto mb-8">
          {/* Outer ring */}
          <svg 
            viewBox="0 0 100 100" 
            className="w-full h-full animate-spin-slow"
          >
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              strokeDasharray="283"
              strokeDashoffset={283 - (283 * progress) / 100}
              className="transition-all duration-100"
              strokeLinecap="round"
            />
          </svg>

          {/* Inner yarn ball */}
          <div className="absolute inset-4 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <svg 
              viewBox="0 0 50 50" 
              className="w-16 h-16 text-white/90"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              {/* Yarn texture lines */}
              <path d="M10 25 Q25 10 40 25 Q25 40 10 25" className="animate-pulse-soft" />
              <path d="M15 20 Q25 30 35 20" className="animate-pulse-soft animation-delay-100" />
              <path d="M15 30 Q25 20 35 30" className="animate-pulse-soft animation-delay-200" />
              <circle cx="25" cy="25" r="18" strokeDasharray="4 4" />
            </svg>
          </div>

          {/* Decorative dots */}
          <div className="absolute top-0 right-2 w-3 h-3 rounded-full bg-accent animate-bounce-gentle" />
          <div className="absolute bottom-2 left-0 w-2 h-2 rounded-full bg-primary/60 animate-bounce-gentle animation-delay-200" />
        </div>

        {/* Progress percentage */}
        <div className="text-4xl font-display font-bold text-primary mb-4">
          {progress}%
        </div>

        {/* Loading message */}
        <p className="text-lg text-muted-foreground animate-pulse-soft">
          {message}
        </p>

        {/* Progress bar */}
        <div className="mt-8 max-w-xs mx-auto">
          <div className="progress-track">
            <div 
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
