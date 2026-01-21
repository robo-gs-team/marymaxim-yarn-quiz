import { useEffect, useState } from 'react';
import inspireImg from '@/assets/projects/inspire.jpg';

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
          setTimeout(onComplete, 200);
          return 100;
        }
        return prev + 2;
      });
    }, 40);

    const messageInterval = setInterval(() => {
      setMessage(prev => {
        const currentIndex = messages.indexOf(prev);
        const nextIndex = (currentIndex + 1) % messages.length;
        return messages[nextIndex];
      });
    }, 900);

    return () => {
      clearInterval(progressInterval);
      clearInterval(messageInterval);
    };
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="text-center max-w-sm animate-fade-in">
        {/* Yarn image */}
        <div className="relative w-24 h-24 mx-auto mb-6">
          <img 
            src={inspireImg}
            alt="Yarn"
            className="w-full h-full rounded-full object-cover shadow-md animate-pulse-soft"
          />
          <div 
            className="absolute inset-0 rounded-full border-4 border-primary/30"
            style={{
              background: `conic-gradient(hsl(var(--primary)) ${progress * 3.6}deg, transparent 0deg)`,
              mask: 'radial-gradient(farthest-side, transparent calc(100% - 4px), black calc(100% - 4px))',
              WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 4px), black calc(100% - 4px))',
            }}
          />
        </div>

        {/* Progress percentage */}
        <div className="text-3xl font-bold text-foreground mb-2 font-heading">
          {progress}%
        </div>

        {/* Loading message */}
        <p className="text-muted-foreground">
          {message}
        </p>

        {/* Progress bar */}
        <div className="mt-6 max-w-xs mx-auto">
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