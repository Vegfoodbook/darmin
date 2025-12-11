import React from 'react';
import { ArrowLeft, Shield } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface PrivacyPolicyProps {
  onBack: () => void;
}

const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onBack }) => {
  const { language } = useLanguage();

  const content = {
    hi: {
      title: 'गोपनीयता नीति',
      lastUpdated: 'अंतिम अपडेट: दिसंबर 2024',
      sections: [
        {
          title: 'परिचय',
          content: 'BastiSeva में हम आपकी गोपनीयता की रक्षा करने के लिए प्रतिबद्ध हैं। यह नीति बताती है कि हम आपकी व्यक्तिगत जानकारी कैसे एकत्र, उपयोग और सुरक्षित करते हैं।'
        },
        {
          title: 'हम कौन सी जानकारी एकत्र करते हैं',
          content: '• नाम और संपर्क जानकारी (फोन नंबर, ईमेल)\n• डिलीवरी पता\n• ऑर्डर विवरण और भुगतान जानकारी\n• दवाई ऑर्डर के लिए प्रिस्क्रिप्शन'
        },
        {
          title: 'जानकारी का उपयोग',
          content: '• आपके ऑर्डर प्रोसेस और डिलीवर करने के लिए\n• ऑर्डर अपडेट के बारे में आपसे संपर्क करने के लिए\n• हमारी सेवाओं में सुधार करने के लिए\n• कानूनी आवश्यकताओं का पालन करने के लिए'
        },
        {
          title: 'डेटा सुरक्षा',
          content: 'हम आपकी जानकारी को अनधिकृत पहुंच से बचाने के लिए उद्योग-मानक सुरक्षा उपायों का उपयोग करते हैं। आपकी भुगतान जानकारी सुरक्षित तरीकों से प्रोसेस की जाती है।'
        },
        {
          title: 'जानकारी साझा करना',
          content: 'हम आपकी व्यक्तिगत जानकारी तीसरे पक्षों को नहीं बेचते। हम केवल डिलीवरी पार्टनर्स और भुगतान प्रोसेसर के साथ जरूरी जानकारी साझा करते हैं।'
        },
        {
          title: 'संपर्क करें',
          content: 'किसी भी प्रश्न के लिए, कृपया हमसे संपर्क करें:\nईमेल: bastisevaa@gmail.com\nफोन: 7895191482'
        }
      ]
    },
    en: {
      title: 'Privacy Policy',
      lastUpdated: 'Last Updated: December 2024',
      sections: [
        {
          title: 'Introduction',
          content: 'At BastiSeva, we are committed to protecting your privacy. This policy explains how we collect, use, and safeguard your personal information.'
        },
        {
          title: 'Information We Collect',
          content: '• Name and contact information (phone number, email)\n• Delivery address\n• Order details and payment information\n• Prescriptions for medicine orders'
        },
        {
          title: 'Use of Information',
          content: '• To process and deliver your orders\n• To communicate with you about order updates\n• To improve our services\n• To comply with legal requirements'
        },
        {
          title: 'Data Security',
          content: 'We use industry-standard security measures to protect your information from unauthorized access. Your payment information is processed securely.'
        },
        {
          title: 'Information Sharing',
          content: 'We do not sell your personal information to third parties. We only share necessary information with delivery partners and payment processors.'
        },
        {
          title: 'Contact Us',
          content: 'For any questions, please contact us:\nEmail: bastisevaa@gmail.com\nPhone: 7895191482'
        }
      ]
    },
    ur: {
      title: 'رازداری کی پالیسی',
      lastUpdated: 'آخری اپ ڈیٹ: دسمبر 2024',
      sections: [
        {
          title: 'تعارف',
          content: 'BastiSeva میں ہم آپ کی رازداری کی حفاظت کے لیے پرعزم ہیں۔ یہ پالیسی بتاتی ہے کہ ہم آپ کی ذاتی معلومات کیسے جمع، استعمال اور محفوظ کرتے ہیں۔'
        },
        {
          title: 'ہم کون سی معلومات جمع کرتے ہیں',
          content: '• نام اور رابطہ معلومات (فون نمبر، ای میل)\n• ڈیلیوری کا پتہ\n• آرڈر کی تفصیلات اور ادائیگی کی معلومات\n• دوائی کے آرڈر کے لیے نسخہ'
        },
        {
          title: 'معلومات کا استعمال',
          content: '• آپ کے آرڈر کو پراسیس اور ڈیلیور کرنے کے لیے\n• آرڈر اپ ڈیٹس کے بارے میں آپ سے رابطہ کرنے کے لیے\n• ہماری خدمات کو بہتر بنانے کے لیے\n• قانونی تقاضوں کی تعمیل کے لیے'
        },
        {
          title: 'ڈیٹا سیکیورٹی',
          content: 'ہم آپ کی معلومات کو غیر مجاز رسائی سے بچانے کے لیے صنعتی معیار کے حفاظتی اقدامات استعمال کرتے ہیں۔'
        },
        {
          title: 'معلومات کا اشتراک',
          content: 'ہم آپ کی ذاتی معلومات تیسرے فریقوں کو نہیں بیچتے۔ ہم صرف ڈیلیوری پارٹنرز کے ساتھ ضروری معلومات شیئر کرتے ہیں۔'
        },
        {
          title: 'ہم سے رابطہ کریں',
          content: 'کسی بھی سوال کے لیے، براہ کرم ہم سے رابطہ کریں:\nای میل: bastisevaa@gmail.com\nفون: 7895191482'
        }
      ]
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
          <Shield className="w-6 h-6 text-primary-foreground" />
          <h1 className="text-xl font-bold text-primary-foreground">{c.title}</h1>
        </div>
      </div>

      <div className="px-4 py-6 -mt-4 space-y-4">
        <div className="bg-card rounded-2xl shadow-app p-4 animate-fade-in-up">
          <p className="text-sm text-muted-foreground">{c.lastUpdated}</p>
        </div>

        {c.sections.map((section, index) => (
          <div key={index} className="bg-card rounded-2xl shadow-app p-4 animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
            <h2 className="font-bold text-foreground mb-2">{section.title}</h2>
            <p className="text-sm text-muted-foreground whitespace-pre-line">{section.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PrivacyPolicy;
