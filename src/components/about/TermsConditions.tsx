import React from 'react';
import { ArrowLeft, FileText } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface TermsConditionsProps {
  onBack: () => void;
}

const TermsConditions: React.FC<TermsConditionsProps> = ({ onBack }) => {
  const { language } = useLanguage();

  const content = {
    hi: {
      title: 'नियम और शर्तें',
      lastUpdated: 'अंतिम अपडेट: दिसंबर 2024',
      sections: [
        {
          title: '1. सेवा की स्वीकृति',
          content: 'BastiSeva ऐप का उपयोग करके, आप इन नियमों और शर्तों से सहमत होते हैं। यदि आप इनसे सहमत नहीं हैं, तो कृपया हमारी सेवाओं का उपयोग न करें।'
        },
        {
          title: '2. सेवा क्षेत्र',
          content: 'हमारी डिलीवरी सेवाएं वर्तमान में Bugrasi और Syana क्षेत्रों में उपलब्ध हैं। अन्य क्षेत्रों के लिए अतिरिक्त शुल्क लागू हो सकते हैं।'
        },
        {
          title: '3. ऑर्डर और डिलीवरी',
          content: '• ऑर्डर की पुष्टि के बाद रद्द करना संभव नहीं हो सकता\n• डिलीवरी का समय ट्रैफिक और मौसम पर निर्भर करता है\n• गलत पते के कारण देरी की जिम्मेदारी ग्राहक की होगी'
        },
        {
          title: '4. भुगतान',
          content: '• COD और प्रीपेड दोनों विकल्प उपलब्ध हैं\n• प्रीपेड भुगतान पर कुछ शुल्क माफ हो सकते हैं\n• भुगतान संबंधी विवाद 48 घंटे के भीतर सूचित करें'
        },
        {
          title: '5. दवाई ऑर्डर',
          content: '• Schedule H, X, और नारकोटिक दवाइयों के लिए वैध प्रिस्क्रिप्शन अनिवार्य है\n• बिना प्रिस्क्रिप्शन के ऐसी दवाइयां नहीं दी जाएंगी\n• प्रिस्क्रिप्शन की सत्यता की जिम्मेदारी ग्राहक की है'
        },
        {
          title: '6. रिफंड नीति',
          content: '• क्षतिग्रस्त या गलत सामान के लिए रिफंड उपलब्ध है\n• रिफंड अनुरोध डिलीवरी के 24 घंटे के भीतर करें\n• जांच के बाद रिफंड प्रोसेस किया जाएगा'
        },
        {
          title: '7. संपर्क',
          content: 'किसी भी प्रश्न के लिए:\nईमेल: bastisevaa@gmail.com\nफोन: 7895191482'
        }
      ]
    },
    en: {
      title: 'Terms & Conditions',
      lastUpdated: 'Last Updated: December 2024',
      sections: [
        {
          title: '1. Acceptance of Service',
          content: 'By using the BastiSeva app, you agree to these terms and conditions. If you do not agree, please do not use our services.'
        },
        {
          title: '2. Service Area',
          content: 'Our delivery services are currently available in Bugrasi and Syana areas. Additional charges may apply for other areas.'
        },
        {
          title: '3. Orders and Delivery',
          content: '• Cancellation may not be possible after order confirmation\n• Delivery time depends on traffic and weather conditions\n• Customer is responsible for delays due to incorrect address'
        },
        {
          title: '4. Payment',
          content: '• Both COD and prepaid options are available\n• Some charges may be waived for prepaid payments\n• Report payment disputes within 48 hours'
        },
        {
          title: '5. Medicine Orders',
          content: '• Valid prescription is mandatory for Schedule H, X, and Narcotic medicines\n• Such medicines will not be delivered without prescription\n• Customer is responsible for prescription authenticity'
        },
        {
          title: '6. Refund Policy',
          content: '• Refund available for damaged or wrong items\n• Submit refund request within 24 hours of delivery\n• Refund will be processed after verification'
        },
        {
          title: '7. Contact',
          content: 'For any questions:\nEmail: bastisevaa@gmail.com\nPhone: 7895191482'
        }
      ]
    },
    ur: {
      title: 'شرائط و ضوابط',
      lastUpdated: 'آخری اپ ڈیٹ: دسمبر 2024',
      sections: [
        {
          title: '1. سروس کی قبولیت',
          content: 'BastiSeva ایپ استعمال کرکے، آپ ان شرائط و ضوابط سے متفق ہوتے ہیں۔ اگر آپ متفق نہیں ہیں، تو براہ کرم ہماری خدمات استعمال نہ کریں۔'
        },
        {
          title: '2. سروس ایریا',
          content: 'ہماری ڈیلیوری سروسز فی الحال Bugrasi اور Syana علاقوں میں دستیاب ہیں۔ دوسرے علاقوں کے لیے اضافی چارجز لاگو ہو سکتے ہیں۔'
        },
        {
          title: '3. آرڈرز اور ڈیلیوری',
          content: '• آرڈر کی تصدیق کے بعد منسوخی ممکن نہیں ہو سکتی\n• ڈیلیوری کا وقت ٹریفک اور موسم پر منحصر ہے\n• غلط پتے کی وجہ سے تاخیر کی ذمہ داری گاہک کی ہوگی'
        },
        {
          title: '4. ادائیگی',
          content: '• COD اور پری پیڈ دونوں آپشنز دستیاب ہیں\n• پری پیڈ ادائیگی پر کچھ چارجز معاف ہو سکتے ہیں\n• ادائیگی کے تنازعات 48 گھنٹے کے اندر رپورٹ کریں'
        },
        {
          title: '5. دوائی کے آرڈرز',
          content: '• Schedule H, X اور نارکوٹک دوائیوں کے لیے درست نسخہ لازمی ہے\n• ایسی دوائیں بغیر نسخے کے نہیں دی جائیں گی\n• نسخے کی صداقت کی ذمہ داری گاہک کی ہے'
        },
        {
          title: '6. رقم واپسی کی پالیسی',
          content: '• خراب یا غلط اشیاء کے لیے رقم واپسی دستیاب ہے\n• ڈیلیوری کے 24 گھنٹے کے اندر رقم واپسی کی درخواست جمع کریں\n• تصدیق کے بعد رقم واپسی پراسیس کی جائے گی'
        },
        {
          title: '7. رابطہ',
          content: 'کسی بھی سوال کے لیے:\nای میل: bastisevaa@gmail.com\nفون: 7895191482'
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
          <FileText className="w-6 h-6 text-primary-foreground" />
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

export default TermsConditions;
