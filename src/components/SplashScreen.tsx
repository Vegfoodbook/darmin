import React, { useEffect, useState } from 'react';
import logo from '@/assets/logo.jpeg';

interface SplashScreenProps {
  onComplete: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const [showTagline, setShowTagline] = useState(false);

  useEffect(() => {
    const taglineTimer = setTimeout(() => setShowTagline(true), 500);
    const completeTimer = setTimeout(onComplete, 2500);

    return () => {
      clearTimeout(taglineTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-hero">
      <div className="flex flex-col items-center gap-6">
        {/* Logo */}
        <div className="animate-bounce-in">
          <div className="relative w-40 h-40 rounded-3xl bg-card shadow-app-lg overflow-hidden p-4">
            <img 
              src={logo} 
              alt="BastiSeva Logo" 
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* App Name */}
        <div className="animate-fade-in-up delay-200 opacity-0">
          <h1 className="text-4xl font-bold text-primary-foreground tracking-tight">
            BastiSeva
          </h1>
        </div>

        {/* Tagline */}
        {showTagline && (
          <div className="animate-fade-in opacity-0">
            <p className="text-lg text-primary-foreground/90 font-medium text-center px-8">
              "Bugrasi ka Apna Delivery Partner"
            </p>
          </div>
        )}

        {/* Loading indicator */}
        <div className="mt-8 animate-fade-in delay-300 opacity-0">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-primary-foreground/50 animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="w-3 h-3 rounded-full bg-primary-foreground/50 animate-bounce" style={{ animationDelay: '150ms' }} />
            <div className="w-3 h-3 rounded-full bg-primary-foreground/50 animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        </div>
      </div>

      {/* Bottom branding */}
      <div className="absolute bottom-8 animate-fade-in delay-500 opacity-0">
        <p className="text-sm text-primary-foreground/70">
          Powered by BulandTech Solutions
        </p>
      </div>
    </div>
  );
};

export default SplashScreen;
