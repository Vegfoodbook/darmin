import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { User, Phone, MapPin, LogOut, Download, Globe, Package } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';
import logo from '@/assets/logo.jpeg';

interface ProfilePageProps {
  onInstallClick: () => void;
  onMyOrdersClick: () => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ onInstallClick, onMyOrdersClick }) => {
  const { t } = useLanguage();
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-muted pb-24 safe-top">
      <div className="bg-gradient-primary p-6 pt-10 pb-16 rounded-b-3xl">
        <div className="flex items-center justify-center gap-2">
          <User className="w-6 h-6 text-primary-foreground" />
          <h1 className="text-xl font-bold text-primary-foreground">{t('profile')}</h1>
        </div>
      </div>

      <div className="px-4 -mt-10 space-y-4">
        <div className="bg-card rounded-2xl shadow-app-lg p-6 animate-fade-in-up opacity-0">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center">
              <User className="w-8 h-8 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">{user?.name || 'BastiSeva User'}</h2>
              <p className="text-sm text-muted-foreground">{user?.email}</p>
              {user?.phone && (
                <div className="flex items-center gap-1 text-muted-foreground text-sm">
                  <Phone className="w-3 h-3" />
                  <span>+91 {user.phone}</span>
                </div>
              )}
            </div>
          </div>

          {user?.area && (
            <div className="flex items-center gap-2 p-3 bg-muted rounded-xl mb-4">
              <MapPin className="w-5 h-5 text-primary" />
              <span className="font-medium">{user.area}</span>
            </div>
          )}
        </div>

        {/* My Orders */}
        <button 
          onClick={onMyOrdersClick}
          className="w-full bg-card rounded-2xl shadow-app p-4 animate-fade-in-up opacity-0 delay-100 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <Package className="w-5 h-5 text-primary" />
            <span className="font-medium">My Orders</span>
          </div>
          <span className="text-muted-foreground">→</span>
        </button>

        {/* Language */}
        <div className="bg-card rounded-2xl shadow-app p-4 animate-fade-in-up opacity-0 delay-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-muted-foreground" />
              <span className="font-medium">Language / भाषा</span>
            </div>
            <LanguageSwitcher />
          </div>
        </div>

        {/* Download */}
        <div className="bg-card rounded-2xl shadow-app p-4 animate-fade-in-up opacity-0 delay-300">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl overflow-hidden shadow-app">
              <img src={logo} alt="BastiSeva" className="w-full h-full object-contain" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">{t('downloadApp')}</h3>
              <p className="text-sm text-muted-foreground">Install for offline access</p>
            </div>
            <Button onClick={onInstallClick} className="bg-gradient-secondary hover:opacity-90">
              <Download className="w-4 h-4 mr-1" />Install
            </Button>
          </div>
        </div>

        <Button onClick={logout} variant="outline" className="w-full h-14 text-destructive border-destructive/30 hover:bg-destructive/10 rounded-xl animate-fade-in-up opacity-0 delay-400">
          <LogOut className="w-5 h-5 mr-2" />{t('logout')}
        </Button>
      </div>
    </div>
  );
};

export default ProfilePage;
