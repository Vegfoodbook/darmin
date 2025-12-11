import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { ShoppingBag, Truck, Clock, Star, ChevronRight, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import logo from '@/assets/logo.jpeg';

interface HomePageProps {
  onOrderClick: () => void;
  selectedArea: 'Bugrasi' | 'Syana' | null;
  onAreaChange: () => void;
  onCategoryClick?: (category: string, requiresTerms?: boolean) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onOrderClick, selectedArea, onAreaChange, onCategoryClick }) => {
  const { t } = useLanguage();

  const services = [
    { icon: '🍕', name: 'Food', nameHi: 'खाना', requiresTerms: false },
    { icon: '🛒', name: 'Grocery', nameHi: 'किराना', requiresTerms: false },
    { icon: '💊', name: 'Medicine', nameHi: 'दवाई', requiresTerms: true },
    { icon: '💄', name: 'Cosmetics', nameHi: 'कॉस्मेटिक्स', requiresTerms: false },
    { icon: '🍬', name: 'Sweets', nameHi: 'मिठाई', requiresTerms: false },
    { icon: '🍎', name: 'Fruits', nameHi: 'फल', requiresTerms: false },
    { icon: '🥬', name: 'Vegetables', nameHi: 'सब्जियां', requiresTerms: false },
    { icon: '📦', name: 'Others', nameHi: 'अन्य', requiresTerms: false },
  ];

  const features = [
    { icon: Truck, title: 'Fast Delivery', titleHi: 'तेज़ डिलीवरी', desc: 'Same day delivery' },
    { icon: Clock, title: 'On Time', titleHi: 'समय पर', desc: 'Always punctual' },
    { icon: Star, title: 'Best Quality', titleHi: 'बेस्ट क्वालिटी', desc: 'Fresh products' },
  ];

  const handleServiceClick = (service: typeof services[0]) => {
    if (onCategoryClick) {
      onCategoryClick(service.name, service.requiresTerms);
    } else {
      onOrderClick();
    }
  };

  return (
    <div className="min-h-screen bg-muted pb-24 safe-top">
      <div className="bg-gradient-primary p-6 pt-10 pb-20 rounded-b-[2.5rem]">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-card/20 backdrop-blur p-1 overflow-hidden">
              <img src={logo} alt="BastiSeva" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary-foreground">BastiSeva</h1>
              <p className="text-xs text-primary-foreground/80">{t('slogan')}</p>
            </div>
          </div>
        </div>

        <button onClick={onAreaChange} className="w-full bg-card/20 backdrop-blur rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary-foreground" />
            <div className="text-left">
              <p className="text-xs text-primary-foreground/70">Delivering to</p>
              <p className="font-semibold text-primary-foreground">{selectedArea || 'Select Area'}</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-primary-foreground" />
        </button>
      </div>

      <div className="px-4 -mt-10">
        <div className="bg-card rounded-2xl shadow-app-lg p-6 animate-fade-in-up opacity-0">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-secondary flex items-center justify-center">
              <ShoppingBag className="w-7 h-7 text-secondary-foreground" />
            </div>
            <div>
              <h2 className="font-semibold text-lg">Order Now</h2>
              <p className="text-sm text-muted-foreground">Write anything you need</p>
            </div>
          </div>
          <Button onClick={onOrderClick} className="w-full h-12 text-base font-semibold rounded-xl bg-gradient-primary hover:opacity-90">
            <ShoppingBag className="w-5 h-5 mr-2" />{t('placeOrder')}
          </Button>
        </div>
      </div>

      <div className="px-4 mt-6">
        <h3 className="font-semibold text-lg mb-4">Our Services</h3>
        <div className="grid grid-cols-4 gap-3">
          {services.map((service, index) => (
            <button
              key={service.name}
              onClick={() => handleServiceClick(service)}
              className="bg-card rounded-xl p-3 flex flex-col items-center gap-2 shadow-app hover:shadow-app-lg transition-shadow animate-fade-in-up opacity-0"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <span className="text-2xl">{service.icon}</span>
              <span className="text-xs font-medium text-center">{service.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 mt-6">
        <h3 className="font-semibold text-lg mb-4">Why Choose Us?</h3>
        <div className="grid grid-cols-3 gap-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="bg-card rounded-xl p-4 text-center shadow-app animate-fade-in-up opacity-0" style={{ animationDelay: `${(index + 8) * 50}ms` }}>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <p className="text-xs font-medium">{feature.title}</p>
                <p className="text-[10px] text-muted-foreground">{feature.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="px-4 mt-6">
        <div className="bg-gradient-to-r from-secondary to-app-green rounded-2xl p-6 text-secondary-foreground animate-fade-in-up opacity-0 delay-500">
          <h3 className="font-bold text-lg mb-1">Free Delivery in Bugrasi!</h3>
          <p className="text-sm text-secondary-foreground/80 mb-4">Order now and get free delivery on all orders</p>
          <Button onClick={onOrderClick} variant="secondary" className="bg-card/20 text-secondary-foreground border-secondary-foreground/20 hover:bg-card/30">
            Order Now<ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
