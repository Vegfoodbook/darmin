import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { MapPin, Truck, CreditCard, Wallet, Check } from 'lucide-react';

interface AreaSelectionProps {
  onSelect: (area: 'Bugrasi' | 'Syana') => void;
}

const AreaSelection: React.FC<AreaSelectionProps> = ({ onSelect }) => {
  const { t } = useLanguage();

  const areas = [
    {
      name: 'Bugrasi' as const,
      deliveryCharge: t('free'),
      serviceCharge: '₹15',
      codCharge: `₹2 (${t('prepaidFree')})`,
      upi: '8265999762',
      color: 'from-primary to-app-yellow',
      popular: true,
    },
    {
      name: 'Syana' as const,
      deliveryCharge: '₹50',
      serviceCharge: '₹10',
      codCharge: `₹5 (${t('prepaidFree')})`,
      upi: '8265999762',
      color: 'from-secondary to-app-green',
      popular: false,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-muted safe-top">
      {/* Header */}
      <div className="bg-gradient-primary p-6 pt-10 pb-8">
        <div className="flex items-center justify-center gap-2">
          <MapPin className="w-6 h-6 text-primary-foreground" />
          <h1 className="text-xl font-bold text-primary-foreground">
            {t('selectArea')}
          </h1>
        </div>
      </div>

      {/* Area Cards */}
      <div className="flex-1 px-4 py-6 -mt-4 space-y-4">
        {areas.map((area, index) => (
          <button
            key={area.name}
            onClick={() => onSelect(area.name)}
            className={`w-full bg-card rounded-2xl shadow-app overflow-hidden text-left animate-fade-in-up opacity-0`}
            style={{ animationDelay: `${index * 150}ms` }}
          >
            {/* Area Header */}
            <div className={`bg-gradient-to-r ${area.color} p-4 flex items-center justify-between`}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-card/20 backdrop-blur flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-primary-foreground">{area.name}</h2>
                  {area.popular && (
                    <span className="text-xs bg-card/30 px-2 py-0.5 rounded-full text-primary-foreground">
                      Most Popular
                    </span>
                  )}
                </div>
              </div>
              <div className="w-10 h-10 rounded-full bg-card/20 flex items-center justify-center">
                <Check className="w-5 h-5 text-primary-foreground" />
              </div>
            </div>

            {/* Charges */}
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between py-2 border-b border-border">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Truck className="w-4 h-4" />
                  <span>{t('deliveryCharge')}</span>
                </div>
                <span className={`font-semibold ${area.deliveryCharge === t('free') ? 'text-secondary' : 'text-foreground'}`}>
                  {area.deliveryCharge}
                </span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-border">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <CreditCard className="w-4 h-4" />
                  <span>{t('serviceCharge')}</span>
                </div>
                <span className="font-semibold text-foreground">{area.serviceCharge}</span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-border">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Wallet className="w-4 h-4" />
                  <span>{t('codCharge')}</span>
                </div>
                <span className="font-semibold text-foreground">{area.codCharge}</span>
              </div>

              <div className="flex items-center justify-between py-2 bg-muted/50 rounded-lg px-3">
                <span className="text-sm text-muted-foreground">Prepaid UPI:</span>
                <span className="font-mono font-semibold text-primary">{area.upi}</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Bottom Safe Area */}
      <div className="safe-bottom" />
    </div>
  );
};

export default AreaSelection;
