import React from 'react';
import { Home, Package, Info, User } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

type TabType = 'home' | 'track' | 'about' | 'profile';

interface BottomNavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const BottomNavigation: React.FC<BottomNavigationProps> = ({ activeTab, onTabChange }) => {
  const { language } = useLanguage();

  const trackLabel = {
    hi: 'ट्रैक ऑर्डर',
    en: 'Track Order',
    ur: 'ٹریک آرڈر'
  };

  const tabs = [
    { id: 'home' as TabType, icon: Home, label: language === 'hi' ? 'होम' : language === 'ur' ? 'ہوم' : 'Home' },
    { id: 'track' as TabType, icon: Package, label: trackLabel[language] },
    { id: 'about' as TabType, icon: Info, label: language === 'hi' ? 'अबाउट' : language === 'ur' ? 'اباؤٹ' : 'About' },
    { id: 'profile' as TabType, icon: User, label: language === 'hi' ? 'प्रोफाइल' : language === 'ur' ? 'پروفائل' : 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-card border-t border-border safe-bottom">
      <div className="flex items-center justify-around py-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center gap-1 px-4 py-2 min-w-[70px] transition-all ${
                isActive ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              <div
                className={`p-2 rounded-xl transition-all ${
                  isActive 
                    ? 'bg-primary/10 scale-110' 
                    : 'hover:bg-muted'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : ''}`} />
              </div>
              <span className={`text-xs font-medium ${isActive ? 'text-primary' : ''}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNavigation;
