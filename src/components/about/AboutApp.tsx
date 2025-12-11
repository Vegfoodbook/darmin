import React from 'react';
import { ArrowLeft, Smartphone, Star, Zap, Heart, MapPin, Clock, Package } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import logo from '@/assets/logo.jpeg';

interface AboutAppProps {
  onBack: () => void;
}

const AboutApp: React.FC<AboutAppProps> = ({ onBack }) => {
  const { language } = useLanguage();

  const content = {
    hi: {
      title: 'ऐप के बारे में',
      appName: 'BastiSeva',
      version: 'वर्जन 1.0.0',
      tagline: 'Bugrasi ka Apna Delivery Partner',
      description: 'BastiSeva एक स्थानीय डिलीवरी स्टार्टअप है जो Bugrasi और Syana क्षेत्रों में सेवा प्रदान करता है। हम Food, Grocery, Medicine, Cosmetics, Sweets, Fruits & Vegetables की तेज और विश्वसनीय डिलीवरी प्रदान करते हैं।',
      features: 'मुख्य विशेषताएं',
      featuresList: [
        { icon: Zap, text: 'तेज डिलीवरी' },
        { icon: MapPin, text: 'स्थानीय सेवा' },
        { icon: Clock, text: 'समय पर डिलीवरी' },
        { icon: Package, text: 'सुरक्षित पैकेजिंग' },
        { icon: Heart, text: 'ग्राहक संतुष्टि' },
        { icon: Star, text: 'गुणवत्ता सेवा' }
      ],
      serviceAreas: 'सेवा क्षेत्र',
      areas: ['Bugrasi', 'Syana'],
      contact: 'संपर्क जानकारी',
      email: 'bastisevaa@gmail.com',
      phone: '7895191482',
      instagram: '@bastiseva'
    },
    en: {
      title: 'About App',
      appName: 'BastiSeva',
      version: 'Version 1.0.0',
      tagline: 'Your Own Delivery Partner from Bugrasi',
      description: 'BastiSeva is a local delivery startup serving Bugrasi and Syana areas. We provide fast and reliable delivery of Food, Grocery, Medicine, Cosmetics, Sweets, Fruits & Vegetables.',
      features: 'Key Features',
      featuresList: [
        { icon: Zap, text: 'Fast Delivery' },
        { icon: MapPin, text: 'Local Service' },
        { icon: Clock, text: 'On-time Delivery' },
        { icon: Package, text: 'Safe Packaging' },
        { icon: Heart, text: 'Customer Satisfaction' },
        { icon: Star, text: 'Quality Service' }
      ],
      serviceAreas: 'Service Areas',
      areas: ['Bugrasi', 'Syana'],
      contact: 'Contact Information',
      email: 'bastisevaa@gmail.com',
      phone: '7895191482',
      instagram: '@bastiseva'
    },
    ur: {
      title: 'ایپ کے بارے میں',
      appName: 'BastiSeva',
      version: 'ورژن 1.0.0',
      tagline: 'بگراسی کا اپنا ڈیلیوری پارٹنر',
      description: 'BastiSeva ایک مقامی ڈیلیوری اسٹارٹ اپ ہے جو Bugrasi اور Syana علاقوں میں خدمات فراہم کرتا ہے۔ ہم Food, Grocery, Medicine, Cosmetics, Sweets, Fruits & Vegetables کی تیز اور قابل اعتماد ڈیلیوری فراہم کرتے ہیں۔',
      features: 'اہم خصوصیات',
      featuresList: [
        { icon: Zap, text: 'تیز ڈیلیوری' },
        { icon: MapPin, text: 'مقامی سروس' },
        { icon: Clock, text: 'وقت پر ڈیلیوری' },
        { icon: Package, text: 'محفوظ پیکیجنگ' },
        { icon: Heart, text: 'گاہک کی اطمینان' },
        { icon: Star, text: 'معیاری سروس' }
      ],
      serviceAreas: 'سروس کے علاقے',
      areas: ['Bugrasi', 'Syana'],
      contact: 'رابطہ کی معلومات',
      email: 'bastisevaa@gmail.com',
      phone: '7895191482',
      instagram: '@bastiseva'
    }
  };

  const c = content[language];

  return (
    <div className="min-h-screen bg-muted pb-24 safe-top">
      <div className="bg-gradient-primary p-6 pt-10 pb-8 rounded-b-3xl">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 rounded-full bg-white/20">
            <ArrowLeft className="w-5 h-5 text-primary-foreground" />
          </button>
          <Smartphone className="w-6 h-6 text-primary-foreground" />
          <h1 className="text-xl font-bold text-primary-foreground">{c.title}</h1>
        </div>
      </div>

      <div className="px-4 py-6 -mt-4 space-y-4">
        {/* App Info Card */}
        <div className="bg-card rounded-2xl shadow-app p-6 animate-fade-in-up text-center">
          <div className="w-24 h-24 mx-auto rounded-2xl overflow-hidden shadow-app mb-4">
            <img src={logo} alt="BastiSeva" className="w-full h-full object-contain" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">{c.appName}</h2>
          <p className="text-sm text-muted-foreground">{c.version}</p>
          <p className="text-primary font-medium mt-2">{c.tagline}</p>
          <p className="text-sm text-muted-foreground mt-4">{c.description}</p>
        </div>

        {/* Features */}
        <div className="bg-card rounded-2xl shadow-app p-4 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          <h3 className="font-bold text-foreground mb-3">{c.features}</h3>
          <div className="grid grid-cols-2 gap-3">
            {c.featuresList.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="flex items-center gap-2 p-3 bg-muted rounded-xl">
                  <Icon className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium">{feature.text}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Service Areas */}
        <div className="bg-card rounded-2xl shadow-app p-4 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          <h3 className="font-bold text-foreground mb-3">{c.serviceAreas}</h3>
          <div className="flex gap-3">
            {c.areas.map((area, index) => (
              <div key={index} className="flex-1 p-3 bg-primary/10 rounded-xl text-center">
                <MapPin className="w-5 h-5 text-primary mx-auto mb-1" />
                <span className="text-sm font-medium text-primary">{area}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="bg-card rounded-2xl shadow-app p-4 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
          <h3 className="font-bold text-foreground mb-3">{c.contact}</h3>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>📧 {c.email}</p>
            <p>📞 {c.phone}</p>
            <p>📷 {c.instagram}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutApp;
