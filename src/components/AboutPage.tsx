import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Building2, Globe, Code, Palette, Smartphone, Monitor, Mail, ExternalLink, Phone, ChevronRight, Shield, FileText, Instagram } from 'lucide-react';
import ceoImage from '@/assets/ceo.jpeg';
import digitalPartnerImage from '@/assets/digital-partner.jpeg';
import logo from '@/assets/logo.jpeg';
import PrivacyPolicy from './about/PrivacyPolicy';
import AboutApp from './about/AboutApp';
import TermsConditions from './about/TermsConditions';

type AboutSubPage = 'main' | 'privacy' | 'aboutApp' | 'terms';

const AboutPage: React.FC = () => {
  const { t, language } = useLanguage();
  const [currentPage, setCurrentPage] = useState<AboutSubPage>('main');
  const [showContactOptions, setShowContactOptions] = useState(false);

  const menuLabels = {
    hi: {
      privacyPolicy: 'गोपनीयता नीति',
      aboutApp: 'ऐप के बारे में',
      termsConditions: 'नियम और शर्तें'
    },
    en: {
      privacyPolicy: 'Privacy Policy',
      aboutApp: 'About App',
      termsConditions: 'Terms & Conditions'
    },
    ur: {
      privacyPolicy: 'رازداری کی پالیسی',
      aboutApp: 'ایپ کے بارے میں',
      termsConditions: 'شرائط و ضوابط'
    }
  };

  const labels = menuLabels[language];

  if (currentPage === 'privacy') {
    return <PrivacyPolicy onBack={() => setCurrentPage('main')} />;
  }

  if (currentPage === 'aboutApp') {
    return <AboutApp onBack={() => setCurrentPage('main')} />;
  }

  if (currentPage === 'terms') {
    return <TermsConditions onBack={() => setCurrentPage('main')} />;
  }

  return (
    <div className="min-h-screen bg-muted pb-24 safe-top">
      <div className="bg-gradient-primary p-6 pt-10 pb-8 rounded-b-3xl">
        <div className="flex items-center justify-center gap-2">
          <Building2 className="w-6 h-6 text-primary-foreground" />
          <h1 className="text-xl font-bold text-primary-foreground">{t('about')}</h1>
        </div>
      </div>

      <div className="px-4 py-6 -mt-4 space-y-6">
        {/* Company Card */}
        <div className="bg-card rounded-2xl shadow-app overflow-hidden animate-fade-in-up opacity-0">
          <div className="bg-gradient-secondary p-4 flex items-center gap-3">
            <div className="w-16 h-16 rounded-xl bg-card/20 backdrop-blur overflow-hidden p-1">
              <img src={logo} alt="BastiSeva" className="w-full h-full object-contain" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-secondary-foreground">BastiSeva</h2>
              <p className="text-sm text-secondary-foreground/80">Delivery Startup</p>
            </div>
          </div>
          <div className="p-4">
            <p className="text-sm text-muted-foreground leading-relaxed">
              BastiSeva ek Bugrasi (Zila Bulandshahr, Uttar Pradesh) se shuru hua local delivery startup hai. 
              Hum <strong>Food, Grocery, Medicine, Cosmetics, Sweets, Fruits & Vegetables</strong> ki fast 
              aur reliable delivery provide karte hain.
            </p>
          </div>
        </div>

        {/* Quick Links */}
        <div className="bg-card rounded-2xl shadow-app overflow-hidden animate-fade-in-up opacity-0 delay-50">
          <button onClick={() => setCurrentPage('privacy')} className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-primary" />
              <span className="font-medium">{labels.privacyPolicy}</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
          <div className="border-t border-border" />
          <button onClick={() => setCurrentPage('aboutApp')} className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors">
            <div className="flex items-center gap-3">
              <Smartphone className="w-5 h-5 text-secondary" />
              <span className="font-medium">{labels.aboutApp}</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
          <div className="border-t border-border" />
          <button onClick={() => setCurrentPage('terms')} className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-app-yellow" />
              <span className="font-medium">{labels.termsConditions}</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* CEO Card */}
        <div className="bg-card rounded-2xl shadow-app overflow-hidden animate-fade-in-up opacity-0 delay-100">
          <div className="bg-gradient-primary p-4">
            <h3 className="text-lg font-bold text-primary-foreground">{t('ceoFounder')}</h3>
          </div>
          <div className="p-4 flex gap-4">
            <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 shadow-app">
              <img src={ceoImage} alt="Mr. Arbaz Khan" className="w-full h-full object-cover" />
            </div>
            <div>
              <h4 className="font-bold text-lg text-foreground">Mr. Arbaz Khan</h4>
              <p className="text-sm text-primary font-medium mb-2">CEO & Founder, BastiSeva</p>
              <p className="text-sm text-muted-foreground">
                Arbaz Khan ne BastiSeva ki shuruaat local community ki zaroorat ko samajhte hue ki.
              </p>
            </div>
          </div>
        </div>

        {/* Digital Partner Card */}
        <div className="bg-card rounded-2xl shadow-app overflow-hidden animate-fade-in-up opacity-0 delay-200">
          <div className="bg-gradient-to-r from-secondary to-app-green p-4">
            <h3 className="text-lg font-bold text-secondary-foreground">{t('digitalPartner')}</h3>
          </div>
          <div className="p-4">
            <div className="flex gap-4 mb-4">
              <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 shadow-app">
                <img src={digitalPartnerImage} alt="Digital Partner" className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-foreground">BulandTech Solutions</h4>
                <p className="text-sm text-primary font-medium">Digital Branding & Development</p>
                <a href="https://bulandtech.in" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm text-secondary mt-1">
                  <Globe className="w-4 h-4" />Bulandtech.in<ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center gap-2 p-2 bg-muted rounded-lg"><Code className="w-4 h-4 text-primary" /><span className="text-xs">Java, PHP</span></div>
              <div className="flex items-center gap-2 p-2 bg-muted rounded-lg"><Smartphone className="w-4 h-4 text-secondary" /><span className="text-xs">iOS & Android</span></div>
              <div className="flex items-center gap-2 p-2 bg-muted rounded-lg"><Monitor className="w-4 h-4 text-app-yellow" /><span className="text-xs">Web & Desktop</span></div>
              <div className="flex items-center gap-2 p-2 bg-muted rounded-lg"><Palette className="w-4 h-4 text-app-red" /><span className="text-xs">Graphic Design</span></div>
            </div>

            <div className="flex gap-3 mt-4">
              <a href="https://bulandtech.in" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 p-3 bg-primary/10 text-primary rounded-xl font-medium">
                <Globe className="w-4 h-4" />Visit Website
              </a>
              <button onClick={() => setShowContactOptions(!showContactOptions)} className="flex-1 flex items-center justify-center gap-2 p-3 bg-secondary/10 text-secondary rounded-xl font-medium">
                <Mail className="w-4 h-4" />Contact
              </button>
            </div>

            {/* Contact Options Dropdown */}
            {showContactOptions && (
              <div className="mt-3 space-y-2 animate-fade-in">
                <a href="tel:8265999762" className="flex items-center gap-3 p-3 bg-app-green/10 text-app-green rounded-xl font-medium">
                  <Phone className="w-5 h-5" />
                  <span>Call: 8265999762</span>
                </a>
                <a href="mailto:djsonusaifi@gmail.com" className="flex items-center gap-3 p-3 bg-secondary/10 text-secondary rounded-xl font-medium">
                  <Mail className="w-5 h-5" />
                  <span>Email: djsonusaifi@gmail.com</span>
                </a>
              </div>
            )}
          </div>
        </div>

        {/* BastiSeva Contact */}
        <div className="bg-card rounded-2xl shadow-app p-4 animate-fade-in-up opacity-0 delay-300">
          <h3 className="font-semibold mb-3">{t('helpSupport')}</h3>
          <div className="space-y-3">
            <a href="mailto:bastisevaa@gmail.com" className="flex items-center gap-2 text-primary">
              <Mail className="w-5 h-5" />bastisevaa@gmail.com
            </a>
            <a href="tel:7895191482" className="flex items-center gap-2 text-app-green">
              <Phone className="w-5 h-5" />7895191482
            </a>
            <a href="https://www.instagram.com/bastiseva?igsh=MzRlODBiNWFlZA==" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-pink-500">
              <Instagram className="w-5 h-5" />@bastiseva
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
