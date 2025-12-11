import React from 'react';
import { useLanguage, Language } from '@/contexts/LanguageContext';
import { Globe } from 'lucide-react';

const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  const languages: { code: Language; label: string }[] = [
    { code: 'hi', label: 'हिंदी' },
    { code: 'en', label: 'EN' },
    { code: 'ur', label: 'اردو' },
  ];

  return (
    <div className="flex items-center gap-1 bg-card/20 backdrop-blur-sm rounded-full p-1">
      <Globe className="w-4 h-4 text-primary-foreground/70 ml-2" />
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => setLanguage(lang.code)}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
            language === lang.code
              ? 'bg-card text-foreground shadow-sm'
              : 'text-primary-foreground/80 hover:text-primary-foreground'
          }`}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
