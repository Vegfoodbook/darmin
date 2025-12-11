import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Lock, ArrowRight, User, Eye, EyeOff } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import logo from '@/assets/logo.jpeg';
import LanguageSwitcher from './LanguageSwitcher';

interface LoginPageProps {
  onLoginSuccess: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const { t } = useLanguage();
  const { login, signup } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isSignup, setIsSignup] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      toast({
        title: 'Missing Information',
        description: 'Please enter email and password',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    const { error } = await login(email, password);
    
    if (error) {
      toast({
        title: 'Login Failed',
        description: error.message || 'Invalid email or password',
        variant: 'destructive',
      });
      setIsLoading(false);
      return;
    }
    
    toast({
      title: 'Welcome!',
      description: 'Login successful',
    });
    onLoginSuccess();
    setIsLoading(false);
  };

  const handleSignup = async () => {
    if (!email || !password || !name) {
      toast({
        title: 'Missing Information',
        description: 'Please fill all fields',
        variant: 'destructive',
      });
      return;
    }

    if (password.length < 6) {
      toast({
        title: 'Weak Password',
        description: 'Password must be at least 6 characters',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    const { error } = await signup(email, password, name);
    
    if (error) {
      let errorMessage = error.message;
      if (error.message.includes('already registered')) {
        errorMessage = 'This email is already registered. Please login instead.';
      }
      toast({
        title: 'Signup Failed',
        description: errorMessage,
        variant: 'destructive',
      });
      setIsLoading(false);
      return;
    }
    
    toast({
      title: 'Account Created!',
      description: 'You can now login',
    });
    setIsSignup(false);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background safe-top">
      {/* Header */}
      <div className="bg-gradient-primary p-6 pb-16 rounded-b-[2.5rem]">
        <div className="flex justify-end mb-4">
          <LanguageSwitcher />
        </div>
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 rounded-2xl bg-card shadow-app-lg overflow-hidden p-2 animate-scale-in">
            <img src={logo} alt="BastiSeva" className="w-full h-full object-contain" />
          </div>
          <h1 className="text-2xl font-bold text-primary-foreground mt-4 animate-fade-in delay-100 opacity-0">
            BastiSeva
          </h1>
          <p className="text-primary-foreground/80 text-sm mt-1 animate-fade-in delay-200 opacity-0">
            {t('tagline')}
          </p>
        </div>
      </div>

      {/* Login Form */}
      <div className="flex-1 px-6 -mt-8">
        <div className="bg-card rounded-2xl shadow-app-lg p-6 animate-slide-up">
          <h2 className="text-xl font-semibold text-foreground mb-6">
            {isSignup ? t('createAccount') : t('login')}
          </h2>

          <div className="space-y-4">
            {isSignup && (
              <div className="relative animate-fade-in">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder={t('fullName')}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="pl-11 h-14 text-lg rounded-xl border-border focus:border-primary"
                />
              </div>
            )}

            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="email"
                placeholder={t('emailAddress')}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-11 h-14 text-lg rounded-xl border-border focus:border-primary"
              />
            </div>
            
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder={t('password')}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-11 pr-11 h-14 text-lg rounded-xl border-border focus:border-primary"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            
            <Button
              onClick={isSignup ? handleSignup : handleLogin}
              disabled={isLoading}
              className="w-full h-14 text-lg font-semibold rounded-xl bg-gradient-primary hover:opacity-90 transition-opacity"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  {isSignup ? 'Creating...' : 'Logging in...'}
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  {isSignup ? t('createAccount') : t('login')}
                  <ArrowRight className="w-5 h-5" />
                </div>
              )}
            </Button>

            <button
              onClick={() => setIsSignup(!isSignup)}
              className="w-full text-center text-sm text-primary hover:underline mt-4"
            >
              {isSignup ? t('alreadyHaveAccount') : t('dontHaveAccount')}
            </button>
          </div>
        </div>

        {/* Help & Support */}
        <div className="mt-8 text-center animate-fade-in delay-400 opacity-0">
          <p className="text-sm text-muted-foreground mb-2">{t('helpSupport')}</p>
          <a 
            href="mailto:bastisevaa@gmail.com"
            className="flex items-center justify-center gap-2 text-primary font-medium"
          >
            <Mail className="w-4 h-4" />
            bastisevaa@gmail.com
          </a>
        </div>
      </div>

      {/* Bottom Safe Area */}
      <div className="safe-bottom" />
    </div>
  );
};

export default LoginPage;
