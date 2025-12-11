import React, { useState } from 'react';
import { useLanguage, Language } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { X, AlertTriangle, FileText } from 'lucide-react';

interface MedicineTermsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAccept: () => void;
}

const medicineTerms = {
  hi: {
    title: 'मेडिसिन ऑर्डर के नियम',
    sections: [
      {
        title: 'डिलीवरी चार्जेस',
        content: 'Bugrasi: ₹50 डिलीवरी + ₹10 सर्विस + ₹2 COD\nSyana: ₹100 डिलीवरी + ₹10 सर्विस + ₹2 COD'
      },
      {
        title: 'प्रतिबंधित दवाएँ',
        content: 'बिना प्रिस्क्रिप्शन नहीं मिलेंगी:\n• Anxiety/Depression की दवाएँ\n• नींद की गोलियाँ\n• Narcotic दवाएँ'
      },
      {
        title: 'अस्वीकरण',
        content: 'Bastiseva सिर्फ डिलीवरी करता है। दवा की जिम्मेदारी ग्राहक की है।'
      }
    ],
    acceptText: 'मैं सभी शर्तें मानता/मानती हूं',
    continueBtn: 'Continue to Order'
  },
  en: {
    title: 'Medicine Order Terms',
    sections: [
      {
        title: 'Delivery Charges',
        content: 'Bugrasi: ₹50 delivery + ₹10 service + ₹2 COD\nSyana: ₹100 delivery + ₹10 service + ₹2 COD'
      },
      {
        title: 'Restricted Medicines',
        content: 'Not available without prescription:\n• Anxiety/Depression medicines\n• Sleeping pills\n• Narcotic medicines'
      },
      {
        title: 'Disclaimer',
        content: 'Bastiseva only delivers. Medicine responsibility is customer\'s.'
      }
    ],
    acceptText: 'I accept all terms',
    continueBtn: 'Continue to Order'
  },
  ur: {
    title: 'میڈیسن آرڈر کی شرائط',
    sections: [
      {
        title: 'ڈیلیوری چارجز',
        content: 'بگراسی: ₹50 ڈیلیوری + ₹10 سروس + ₹2 COD\nسیانا: ₹100 ڈیلیوری + ₹10 سروس + ₹2 COD'
      },
      {
        title: 'ممنوعہ دوائیں',
        content: 'پرسکرپشن کے بغیر نہیں ملیں گی:\n• Anxiety/Depression کی دوائیں\n• نیند کی گولیاں\n• نارکوٹک دوائیں'
      },
      {
        title: 'دستبرداری',
        content: 'Bastiseva صرف ڈیلیوری کرتا ہے۔ دوا کی ذمہ داری کسٹمر کی ہے۔'
      }
    ],
    acceptText: 'میں تمام شرائط مانتا/مانتی ہوں',
    continueBtn: 'Continue to Order'
  }
};

const MedicineTermsModal: React.FC<MedicineTermsModalProps> = ({ isOpen, onClose, onAccept }) => {
  const { language } = useLanguage();
  const [accepted, setAccepted] = useState(false);
  
  const content = medicineTerms[language as Language] || medicineTerms.hi;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/50 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-lg bg-card rounded-t-3xl p-6 animate-slide-up max-h-[85vh] overflow-y-auto safe-bottom">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-app-yellow">
            <AlertTriangle className="w-5 h-5" />
            <h3 className="font-semibold">{content.title}</h3>
          </div>
          <button onClick={onClose} className="p-2">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 mb-6">
          {content.sections.map((section, index) => (
            <div key={index} className="bg-muted rounded-xl p-4">
              <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                <FileText className="w-4 h-4 text-primary" />
                {section.title}
              </h4>
              <p className="text-sm text-muted-foreground whitespace-pre-line">{section.content}</p>
            </div>
          ))}
        </div>

        <label className="flex items-start gap-3 mb-6 cursor-pointer">
          <Checkbox
            checked={accepted}
            onCheckedChange={(checked) => setAccepted(checked as boolean)}
            className="mt-0.5"
          />
          <span className="text-sm font-medium">{content.acceptText}</span>
        </label>

        <Button
          onClick={onAccept}
          disabled={!accepted}
          className="w-full h-14 text-lg font-semibold rounded-xl bg-gradient-primary hover:opacity-90 disabled:opacity-50"
        >
          {content.continueBtn}
        </Button>
      </div>
    </div>
  );
};

export default MedicineTermsModal;
