import { cn } from '@/lib/utils';
import logoImg from '@/assets/images/mary-maxim-logo.webp';

interface MaryMaximLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function MaryMaximLogo({ className, size = 'md' }: MaryMaximLogoProps) {
  const sizeClasses = {
    sm: 'h-8',
    md: 'h-10',
    lg: 'h-12',
  };

  return (
    <a 
      href="https://www.marymaxim.com" 
      target="_blank" 
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center hover:opacity-80 transition-opacity",
        className
      )}
    >
      <img 
        src={logoImg} 
        alt="Mary Maxim" 
        className={cn("w-auto object-contain", sizeClasses[size])}
      />
    </a>
  );
}
