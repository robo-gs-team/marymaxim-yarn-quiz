import { cn } from '@/lib/utils';

interface MaryMaximLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function MaryMaximLogo({ className, size = 'md' }: MaryMaximLogoProps) {
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  return (
    <a 
      href="https://www.marymaxim.com" 
      target="_blank" 
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-2 font-bold tracking-tight hover:opacity-80 transition-opacity",
        sizeClasses[size],
        className
      )}
    >
      {/* MM icon mark */}
      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold text-sm">
        MM
      </div>
      {/* Wordmark */}
      <span className="text-foreground">
        Mary<span className="text-primary">Maxim</span>
      </span>
    </a>
  );
}
