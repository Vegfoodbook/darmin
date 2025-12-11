import React from 'react';
import { useLanguage, Language } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { FileText, CheckCircle2 } from 'lucide-react';
import logo from '@/assets/logo.jpeg';

interface TermsPageProps {
  onAccept: () => void;
}

const termsContent = {
  hi: {
    title: 'नियम एवं शर्तें',
    seoTitle: 'SEO: Arbaz Khan | Company: Bugrasi, District Bulandshahr',
    intro: 'कृपया Bastiseva की Medicine Order सेवा का उपयोग करने से पहले नीचे दिए गए सभी नियम व शर्तें ध्यानपूर्वक पढ़ें। "Agree & Continue" पर क्लिक करते ही आप इन सभी शर्तों से पूर्णतः सहमत माने जाएंगे।',
    sections: [
      {
        title: '1. सेवा क्षेत्र (Service Area)',
        content: 'Bastiseva वर्तमान में निम्न क्षेत्रों में मेडिसिन डिलीवरी प्रदान करता है:\n• Bugrasi\n• Syana'
      },
      {
        title: '2. डिलीवरी चार्जेस',
        content: 'Bugrasi:\n• डिलीवरी चार्ज: ₹50\n• सर्विस चार्ज: ₹10\n• COD चार्ज: ₹2\n\nSyana:\n• डिलीवरी चार्ज: ₹100\n• सर्विस चार्ज: ₹10\n• COD चार्ज: ₹2\n\nचार्जेस परिस्थितियों और लोकेशन के अनुसार बदल सकते हैं।'
      },
      {
        title: '3. गलत लोकेशन / दूरी बदलने पर अतिरिक्त शुल्क',
        content: 'यदि ग्राहक द्वारा दी गई लोकेशन गलत पाई जाती है, या वास्तविक लोकेशन/दूरी में अंतर मिलता है, तो:\n➡️ प्रति किलोमीटर ₹8 अतिरिक्त शुल्क ऑर्डर में स्वतः जोड़ दिया जाएगा।'
      },
      {
        title: '4. प्रतिबंधित व नियंत्रित दवाएँ',
        content: 'निम्न दवाइयाँ बिना वैध मेडिकल प्रिस्क्रिप्शन के डिलीवर नहीं की जाएँगी:\n• Anxiety की दवाएँ\n• Sleeping Pills (नींद की गोलियाँ)\n• Depression Medicines\n• Codeine/Narcotic आधारित Cough Syrup\n• Alcohol-Based Medicines\n• कोई भी Schedule H / Schedule X / Narcotic दवा\n\n➡️ इन दवाओं के लिए MBBS Doctor / Psychiatrist / Registered Practitioner का प्रिस्क्रिप्शन अनिवार्य है।\n➡️ Bastiseva किसी भी प्रतिबंधित दवा वाले ऑर्डर को रद्द करने का अधिकार रखता है।'
      },
      {
        title: '5. कानूनी अस्वीकरण',
        content: '• Bastiseva केवल डिलीवरी सेवा प्रदान करता है।\n• हम किसी भी दवा की गुणवत्ता, खुराक, प्रभाव या प्रामाणिकता के लिए उत्तरदायी नहीं हैं।\n• दवाओं की खरीद और उपयोग की जिम्मेदारी पूर्णतः ग्राहक की स्वयं की होगी।\n• गलत जानकारी, फर्जी प्रिस्क्रिप्शन या दवाओं के दुरुपयोग की पूरी जिम्मेदारी ग्राहक की होगी।\n• नियमों के उल्लंघन की स्थिति में कंपनी किसी भी ऑर्डर को रद्द कर सकती है।'
      },
      {
        title: '6. रिफंड व कैंसिलेशन नीति',
        content: '• एक बार दवा पैक होने के बाद डिलीवरी व सर्विस चार्ज रिफंड नहीं होंगे।\n• गलत पता, गलत प्रिस्क्रिप्शन या नियम उल्लंघन की स्थिति में रिफंड लागू नहीं होगा।'
      },
      {
        title: '7. उपयोगकर्ता सहमति',
        content: '"Agree & Continue" दबाने पर ग्राहक पुष्टि करता है कि:\n• उसने सभी नियम व शर्तें पढ़ ली हैं और उन्हें स्वीकार करता है।\n• वह सभी डिलीवरी चार्जेस और अतिरिक्त दूरी चार्जेस से सहमत है।\n• वह प्रतिबंधित दवाओं के प्रिस्क्रिप्शन नियमों का पालन करेगा।\n• गलत जानकारी या दुरुपयोग के लिए Bastiseva कानूनी रूप से जिम्मेदार नहीं होगा।'
      }
    ],
    acceptText: 'मैं सभी नियम एवं शर्तें स्वीकार करता/करती हूं',
    continueBtn: 'Agree & Continue'
  },
  en: {
    title: 'Terms & Conditions',
    seoTitle: 'SEO: Arbaz Khan | Company: Bugrasi, District Bulandshahr',
    intro: 'Please read all terms and conditions carefully before using Bastiseva\'s Medicine Order service. By clicking "Agree & Continue", you agree to all these terms.',
    sections: [
      {
        title: '1. Service Area',
        content: 'Bastiseva currently provides medicine delivery in:\n• Bugrasi\n• Syana'
      },
      {
        title: '2. Delivery Charges',
        content: 'Bugrasi:\n• Delivery Charge: ₹50\n• Service Charge: ₹10\n• COD Charge: ₹2\n\nSyana:\n• Delivery Charge: ₹100\n• Service Charge: ₹10\n• COD Charge: ₹2\n\nCharges may vary based on circumstances and location.'
      },
      {
        title: '3. Additional Charges for Wrong Location',
        content: 'If the location provided by customer is found incorrect, or there is difference in actual location/distance:\n➡️ ₹8 per kilometer additional charge will be automatically added to the order.'
      },
      {
        title: '4. Restricted & Controlled Medicines',
        content: 'Following medicines will NOT be delivered without valid medical prescription:\n• Anxiety medicines\n• Sleeping Pills\n• Depression Medicines\n• Codeine/Narcotic based Cough Syrup\n• Alcohol-Based Medicines\n• Any Schedule H / Schedule X / Narcotic medicine\n\n➡️ Prescription from MBBS Doctor / Psychiatrist / Registered Practitioner is mandatory.\n➡️ Bastiseva reserves the right to cancel any order with restricted medicines.'
      },
      {
        title: '5. Legal Disclaimer',
        content: '• Bastiseva only provides delivery service.\n• We are not responsible for quality, dosage, effect or authenticity of any medicine.\n• Purchase and use of medicines is entirely customer\'s responsibility.\n• Customer is fully responsible for wrong information, fake prescription or misuse.\n• Company can cancel any order in case of rule violation.'
      },
      {
        title: '6. Refund & Cancellation Policy',
        content: '• Delivery and service charges will not be refunded once medicine is packed.\n• Refund will not apply in case of wrong address, wrong prescription or rule violation.'
      },
      {
        title: '7. User Agreement',
        content: 'By pressing "Agree & Continue", customer confirms that:\n• They have read and accept all terms and conditions.\n• They agree to all delivery charges and additional distance charges.\n• They will follow prescription rules for restricted medicines.\n• Bastiseva will not be legally responsible for wrong information or misuse.'
      }
    ],
    acceptText: 'I accept all terms and conditions',
    continueBtn: 'Agree & Continue'
  },
  ur: {
    title: 'شرائط و ضوابط',
    seoTitle: 'SEO: Arbaz Khan | Company: Bugrasi, District Bulandshahr',
    intro: 'براہ کرم Bastiseva کی میڈیسن آرڈر سروس استعمال کرنے سے پہلے تمام شرائط و ضوابط غور سے پڑھیں۔ "Agree & Continue" پر کلک کرنے سے آپ ان تمام شرائط سے مکمل طور پر متفق سمجھے جائیں گے۔',
    sections: [
      {
        title: '1. سروس ایریا',
        content: 'Bastiseva فی الحال درج ذیل علاقوں میں میڈیسن ڈیلیوری فراہم کرتا ہے:\n• بگراسی\n• سیانا'
      },
      {
        title: '2. ڈیلیوری چارجز',
        content: 'بگراسی:\n• ڈیلیوری چارج: ₹50\n• سروس چارج: ₹10\n• COD چارج: ₹2\n\nسیانا:\n• ڈیلیوری چارج: ₹100\n• سروس چارج: ₹10\n• COD چارج: ₹2\n\nچارجز حالات اور لوکیشن کے مطابق بدل سکتے ہیں۔'
      },
      {
        title: '3. غلط لوکیشن پر اضافی چارج',
        content: 'اگر کسٹمر کی دی گئی لوکیشن غلط پائی جائے، یا اصل لوکیشن/فاصلے میں فرق ہو:\n➡️ ₹8 فی کلومیٹر اضافی چارج آرڈر میں خود بخود شامل ہو جائے گا۔'
      },
      {
        title: '4. ممنوعہ و کنٹرولڈ دوائیں',
        content: 'درج ذیل دوائیں درست میڈیکل پرسکرپشن کے بغیر ڈیلیور نہیں کی جائیں گی:\n• Anxiety کی دوائیں\n• نیند کی گولیاں\n• Depression کی دوائیں\n• Codeine/Narcotic کھانسی کی شربت\n• الکحل پر مبنی دوائیں\n• کوئی بھی Schedule H / Schedule X / Narcotic دوا\n\n➡️ MBBS ڈاکٹر / ماہر نفسیات / رجسٹرڈ پریکٹیشنر کی پرسکرپشن لازمی ہے۔\n➡️ Bastiseva کسی بھی ممنوعہ دوا والے آرڈر کو منسوخ کرنے کا حق رکھتا ہے۔'
      },
      {
        title: '5. قانونی دستبرداری',
        content: '• Bastiseva صرف ڈیلیوری سروس فراہم کرتا ہے۔\n• ہم کسی بھی دوا کے معیار، خوراک، اثر یا صداقت کے ذمہ دار نہیں ہیں۔\n• دوائیوں کی خریداری اور استعمال مکمل طور پر کسٹمر کی ذمہ داری ہے۔\n• غلط معلومات، جعلی پرسکرپشن یا غلط استعمال کی پوری ذمہ داری کسٹمر کی ہے۔\n• قواعد کی خلاف ورزی پر کمپنی کسی بھی آرڈر کو منسوخ کر سکتی ہے۔'
      },
      {
        title: '6. ریفنڈ اور کینسلیشن پالیسی',
        content: '• دوا پیک ہونے کے بعد ڈیلیوری اور سروس چارج واپس نہیں ہوں گے۔\n• غلط پتہ، غلط پرسکرپشن یا قواعد کی خلاف ورزی پر ریفنڈ لاگو نہیں ہوگا۔'
      },
      {
        title: '7. صارف کی رضامندی',
        content: '"Agree & Continue" دبانے پر کسٹمر تصدیق کرتا ہے کہ:\n• اس نے تمام شرائط و ضوابط پڑھ لی ہیں اور قبول کرتا ہے۔\n• وہ تمام ڈیلیوری چارجز اور اضافی فاصلے کے چارجز سے متفق ہے۔\n• وہ ممنوعہ دوائیوں کے پرسکرپشن کے قواعد کی پیروی کرے گا۔\n• غلط معلومات یا غلط استعمال کے لیے Bastiseva قانونی طور پر ذمہ دار نہیں ہوگا۔'
      }
    ],
    acceptText: 'میں تمام شرائط و ضوابط قبول کرتا/کرتی ہوں',
    continueBtn: 'Agree & Continue'
  }
};

const TermsPage: React.FC<TermsPageProps> = ({ onAccept }) => {
  const { language } = useLanguage();
  const [accepted, setAccepted] = React.useState(false);
  
  const content = termsContent[language as Language] || termsContent.hi;

  return (
    <div className="min-h-screen bg-muted safe-top">
      {/* Header */}
      <div className="bg-gradient-primary p-6 pt-10 pb-8 rounded-b-3xl">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-xl bg-card/20 backdrop-blur overflow-hidden p-1 mb-3">
            <img src={logo} alt="BastiSeva" className="w-full h-full object-contain" />
          </div>
          <h1 className="text-xl font-bold text-primary-foreground">BastiSeva</h1>
          <p className="text-sm text-primary-foreground/80 mt-1">{content.seoTitle}</p>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-6 -mt-4">
        <div className="bg-card rounded-2xl shadow-app-lg p-6 mb-4">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-6 h-6 text-primary" />
            <h2 className="text-lg font-bold">{content.title}</h2>
          </div>
          
          <p className="text-sm text-muted-foreground mb-6">{content.intro}</p>
          
          <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-2">
            {content.sections.map((section, index) => (
              <div key={index} className="border-l-2 border-primary/30 pl-4">
                <h3 className="font-semibold text-sm mb-2">{section.title}</h3>
                <p className="text-sm text-muted-foreground whitespace-pre-line">{section.content}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Accept Checkbox */}
        <div className="bg-card rounded-2xl shadow-app p-4 mb-4">
          <label className="flex items-start gap-3 cursor-pointer">
            <Checkbox
              checked={accepted}
              onCheckedChange={(checked) => setAccepted(checked as boolean)}
              className="mt-0.5"
            />
            <span className="text-sm font-medium">{content.acceptText}</span>
          </label>
        </div>

        {/* Continue Button */}
        <Button
          onClick={onAccept}
          disabled={!accepted}
          className="w-full h-14 text-lg font-semibold rounded-xl bg-gradient-primary hover:opacity-90 disabled:opacity-50"
        >
          <CheckCircle2 className="w-5 h-5 mr-2" />
          {content.continueBtn}
        </Button>
      </div>
    </div>
  );
};

export default TermsPage;
