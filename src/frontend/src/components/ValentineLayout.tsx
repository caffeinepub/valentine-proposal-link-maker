import { Heart } from 'lucide-react';
import { ReactNode } from 'react';

interface ValentineLayoutProps {
  children: ReactNode;
}

export default function ValentineLayout({ children }: ValentineLayoutProps) {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background image with overlay */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: 'url(/assets/generated/valentine-bg.dim_1920x1080.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-rose-50/95 via-pink-50/90 to-red-50/95 dark:from-rose-950/95 dark:via-pink-950/90 dark:to-red-950/95" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <header className="py-6 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto flex items-center justify-center gap-3">
            <img 
              src="/assets/generated/heart-icon.dim_256x256.png" 
              alt="Heart" 
              className="w-10 h-10 sm:w-12 sm:h-12 animate-pulse"
            />
            <h1 className="text-3xl sm:text-4xl font-bold text-rose-700 dark:text-rose-300 tracking-tight">
              Valentine Proposal
            </h1>
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-8">
          <div className="container mx-auto max-w-3xl">
            {children}
          </div>
        </main>

        {/* Footer */}
        <footer className="py-6 px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-rose-600/80 dark:text-rose-400/80">
            © 2026. Built with <Heart className="inline w-4 h-4 fill-rose-500 text-rose-500 mx-1" /> using{' '}
            <a 
              href="https://caffeine.ai" 
              target="_blank" 
              rel="noopener noreferrer"
              className="underline hover:text-rose-700 dark:hover:text-rose-300 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
