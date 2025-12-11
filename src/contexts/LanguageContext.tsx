import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'hi' | 'en' | 'ur';

interface Translations {
  [key: string]: { hi: string; en: string; ur: string; };
}

const translations: Translations = {
  tagline: { hi: 'Bugrasi ka Apna Delivery Partner', en: 'Your Own Delivery Partner from Bugrasi', ur: 'بگراسی کا اپنا ڈیلیوری پارٹنر' },
  slogan: { hi: 'Ghar Baithe, Market Ke Daam Par', en: 'Home Delivery at Market Prices', ur: 'گھر بیٹھے، مارکیٹ کے دام پر' },
  login: { hi: 'लॉगिन करें', en: 'Login', ur: 'لاگ ان کریں' },
  createAccount: { hi: 'अकाउंट बनाएं', en: 'Create Account', ur: 'اکاؤنٹ بنائیں' },
  emailAddress: { hi: 'ईमेल पता', en: 'Email Address', ur: 'ای میل ایڈریس' },
  password: { hi: 'पासवर्ड', en: 'Password', ur: 'پاس ورڈ' },
  alreadyHaveAccount: { hi: 'पहले से अकाउंट है? लॉगिन करें', en: 'Already have an account? Login', ur: 'پہلے سے اکاؤنٹ ہے؟ لاگ ان کریں' },
  dontHaveAccount: { hi: 'अकाउंट नहीं है? रजिस्टर करें', en: 'Don\'t have an account? Sign up', ur: 'اکاؤنٹ نہیں ہے؟ سائن اپ کریں' },
  mobileNumber: { hi: 'मोबाइल नंबर', en: 'Mobile Number', ur: 'موبائل نمبر' },
  enterMobile: { hi: 'अपना मोबाइल नंबर दर्ज करें', en: 'Enter your mobile number', ur: 'اپنا موبائل نمبر درج کریں' },
  getOtp: { hi: 'OTP प्राप्त करें', en: 'Get OTP', ur: 'OTP حاصل کریں' },
  enterOtp: { hi: 'OTP दर्ज करें', en: 'Enter OTP', ur: 'OTP درج کریں' },
  verifyOtp: { hi: 'OTP सत्यापित करें', en: 'Verify OTP', ur: 'OTP تصدیق کریں' },
  helpSupport: { hi: 'मदद और सहायता', en: 'Help & Support', ur: 'مدد اور سہارا' },
  selectArea: { hi: 'अपना शॉपिंग एरिया चुनें', en: 'Select Your Shopping Area', ur: 'اپنا شاپنگ ایریا منتخب کریں' },
  deliveryCharge: { hi: 'डिलीवरी चार्ज', en: 'Delivery Charge', ur: 'ڈیلیوری چارج' },
  serviceCharge: { hi: 'सर्विस चार्ज', en: 'Service Charge', ur: 'سروس چارج' },
  codCharge: { hi: 'COD चार्ज', en: 'COD Charge', ur: 'COD چارج' },
  free: { hi: 'मुफ्त', en: 'Free', ur: 'مفت' },
  prepaidFree: { hi: 'Prepaid में मुफ्त', en: 'Free with Prepaid', ur: 'پری پیڈ میں مفت' },
  fullName: { hi: 'पूरा नाम', en: 'Full Name', ur: 'پورا نام' },
  fullAddress: { hi: 'पूरा पता', en: 'Full Address', ur: 'پورا پتہ' },
  landmark: { hi: 'नजदीकी लैंडमार्क (वैकल्पिक)', en: 'Navigation Landmark (optional)', ur: 'قریبی لینڈ مارک (اختیاری)' },
  orderDetails: { hi: 'आपको जो सामान चाहिए यहाँ लिखिए...', en: 'Write items you need here...', ur: 'آپ کو جو سامان چاہیے یہاں لکھیے...' },
  paymentMethod: { hi: 'भुगतान का तरीका', en: 'Payment Method', ur: 'ادائیگی کا طریقہ' },
  cod: { hi: 'कैश ऑन डिलीवरी', en: 'Cash on Delivery', ur: 'کیش آن ڈیلیوری' },
  prepaid: { hi: 'प्रीपेड (UPI)', en: 'Prepaid (UPI)', ur: 'پری پیڈ (UPI)' },
  placeOrder: { hi: 'ऑर्डर प्लेस करें', en: 'Place Order', ur: 'آرڈر پلیس کریں' },
  importantNotice: { hi: 'महत्वपूर्ण सूचना', en: 'Important Notice', ur: 'اہم نوٹس' },
  noticeText: { hi: 'अगर आपका सामान दूसरे एरिया से आता है तो उस एरिया का additional डिलीवरी चार्ज add होगा। Order place करने पर आप इन terms को accept करते हैं।', en: 'If your items come from another area, additional delivery charges will apply. By placing an order, you accept these terms.', ur: 'اگر آپ کا سامان دوسرے ایریا سے آتا ہے تو اس ایریا کا اضافی ڈیلیوری چارج لاگو ہوگا۔' },
  iAccept: { hi: 'मैं स्वीकार करता/करती हूं', en: 'I Accept', ur: 'میں قبول کرتا/کرتی ہوں' },
  home: { hi: 'होम', en: 'Home', ur: 'ہوم' },
  order: { hi: 'ऑर्डर', en: 'Order', ur: 'آرڈر' },
  about: { hi: 'अबाउट', en: 'About', ur: 'اباؤٹ' },
  profile: { hi: 'प्रोफाइल', en: 'Profile', ur: 'پروفائل' },
  ceoFounder: { hi: 'CEO और संस्थापक', en: 'CEO & Founder', ur: 'CEO اور بانی' },
  aboutCompany: { hi: 'कंपनी के बारे में', en: 'About Company', ur: 'کمپنی کے بارے میں' },
  developedBy: { hi: 'द्वारा विकसित', en: 'Developed By', ur: 'تیار کردہ' },
  digitalPartner: { hi: 'डिजिटल पार्टनर', en: 'Digital Partner', ur: 'ڈیجیٹل پارٹنر' },
  downloadApp: { hi: 'ऐप डाउनलोड करें', en: 'Download App Now', ur: 'ایپ ڈاؤن لوڈ کریں' },
  chatWithUs: { hi: 'हमसे चैट करें', en: 'Chat with us', ur: 'ہم سے چیٹ کریں' },
  transactionId: { hi: 'Transaction ID (अगर भुगतान किया)', en: 'Transaction ID (if paid)', ur: 'ٹرانزیکشن آئی ڈی (اگر ادائیگی کی)' },
  continueBtn: { hi: 'जारी रखें', en: 'Continue', ur: 'جاری رکھیں' },
  logout: { hi: 'लॉगआउट', en: 'Logout', ur: 'لاگ آؤٹ' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('bastiseva-language');
    return (saved as Language) || 'hi';
  });

  useEffect(() => {
    localStorage.setItem('bastiseva-language', language);
  }, [language]);

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
