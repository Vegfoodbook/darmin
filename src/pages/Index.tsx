import React, { useState, useEffect } from 'react';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import SplashScreen from '@/components/SplashScreen';
import TermsPage from '@/components/TermsPage';
import LoginPage from '@/components/LoginPage';
import AreaSelection from '@/components/AreaSelection';
import HomePage from '@/components/HomePage';
import OrderForm from '@/components/OrderForm';
import AboutPage from '@/components/AboutPage';
import ProfilePage from '@/components/ProfilePage';
import MyOrders from '@/components/MyOrders';
import AdminDashboard from '@/components/AdminDashboard';
import BottomNavigation from '@/components/BottomNavigation';
import ChatBot from '@/components/ChatBot';
import MedicineTermsModal from '@/components/MedicineTermsModal';

type AppState = 'splash' | 'terms' | 'login' | 'areaSelection' | 'main';
type TabType = 'home' | 'track' | 'about' | 'profile';

const AppContent: React.FC = () => {
  const { isAuthenticated, isAdmin, isLoading } = useAuth();
  const [appState, setAppState] = useState<AppState>('splash');
  const [termsAccepted, setTermsAccepted] = useState(() => localStorage.getItem('bastiseva-terms') === 'true');
  const [selectedArea, setSelectedArea] = useState<'Bugrasi' | 'Syana' | null>(() => {
    const saved = localStorage.getItem('bastiseva-area');
    return saved as 'Bugrasi' | 'Syana' | null;
  });
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showMedicineTerms, setShowMedicineTerms] = useState(false);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    const handler = (e: any) => { e.preventDefault(); setDeferredPrompt(e); };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      setDeferredPrompt(null);
    } else {
      alert('To install: Open browser menu → Add to Home Screen');
    }
  };

  const handleSplashComplete = () => {
    if (!termsAccepted) {
      setAppState('terms');
    } else if (isAuthenticated && selectedArea) {
      setAppState('main');
    } else if (isAuthenticated) {
      setAppState('areaSelection');
    } else {
      setAppState('login');
    }
  };

  const handleTermsAccept = () => {
    localStorage.setItem('bastiseva-terms', 'true');
    setTermsAccepted(true);
    setAppState('login');
  };

  const handleLoginSuccess = () => {
    if (selectedArea) {
      setAppState('main');
    } else {
      setAppState('areaSelection');
    }
  };

  const handleAreaSelect = (area: 'Bugrasi' | 'Syana') => {
    setSelectedArea(area);
    localStorage.setItem('bastiseva-area', area);
    setAppState('main');
  };

  const handleCategoryClick = (categoryName: string, requiresTerms?: boolean) => {
    if (categoryName === 'Medicine' || requiresTerms) {
      setShowMedicineTerms(true);
      setSelectedCategory(categoryName);
    } else {
      setSelectedCategory(categoryName);
      setShowOrderForm(true);
    }
  };

  const handleMedicineTermsAccept = () => {
    setShowMedicineTerms(false);
    setShowOrderForm(true);
  };

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    setShowOrderForm(false);
  };

  if (isLoading) {
    return <SplashScreen onComplete={() => {}} />;
  }

  if (appState === 'splash') {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  if (appState === 'terms') {
    return <TermsPage onAccept={handleTermsAccept} />;
  }

  if (appState === 'login') {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  if (appState === 'areaSelection') {
    return <AreaSelection onSelect={handleAreaSelect} />;
  }

  // Admin Dashboard
  if (isAdmin) {
    return <AdminDashboard />;
  }

  return (
    <div className="min-h-screen bg-background">
      {showOrderForm && selectedArea ? (
        <OrderForm 
          selectedArea={selectedArea} 
          category={selectedCategory || undefined}
          requiresPrescription={selectedCategory === 'Medicine'}
          onBack={() => setShowOrderForm(false)}
        />
      ) : (
        <>
          {activeTab === 'home' && (
            <HomePage 
              onOrderClick={() => setShowOrderForm(true)} 
              selectedArea={selectedArea}
              onAreaChange={() => setAppState('areaSelection')}
              onCategoryClick={handleCategoryClick}
            />
          )}
          {activeTab === 'track' && (
            <MyOrders />
          )}
          {activeTab === 'about' && <AboutPage />}
          {activeTab === 'profile' && (
            <ProfilePage 
              onInstallClick={handleInstall} 
              onMyOrdersClick={() => setActiveTab('track')}
            />
          )}
        </>
      )}
      
      <BottomNavigation activeTab={activeTab} onTabChange={handleTabChange} />
      <ChatBot />

      <MedicineTermsModal
        isOpen={showMedicineTerms}
        onClose={() => setShowMedicineTerms(false)}
        onAccept={handleMedicineTermsAccept}
      />
    </div>
  );
};

const Index: React.FC = () => {
  return (
    <LanguageProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </LanguageProvider>
  );
};

export default Index;
