import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  User, Phone, MapPin, Navigation, ShoppingBag, 
  CreditCard, Wallet, AlertTriangle, Send, X, Upload, ArrowLeft
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

interface OrderFormProps {
  selectedArea: 'Bugrasi' | 'Syana';
  category?: string;
  requiresPrescription?: boolean;
  onBack?: () => void;
}

const OrderForm: React.FC<OrderFormProps> = ({ selectedArea, category, requiresPrescription, onBack }) => {
  const { t } = useLanguage();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    mobile: user?.phone || '',
    address: user?.address || '',
    landmark: '',
    orderDetails: '',
    paymentMethod: 'cod' as 'cod' | 'prepaid',
    transactionId: '',
    payerName: '',
  });

  const [prescriptionFile, setPrescriptionFile] = useState<File | null>(null);
  const [showTerms, setShowTerms] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const areaCharges = {
    Bugrasi: { delivery: 0, service: 15, cod: 2 },
    Syana: { delivery: 50, service: 10, cod: 5 },
  };

  const charges = areaCharges[selectedArea];
  const codCharge = formData.paymentMethod === 'cod' ? charges.cod : 0;
  const totalCharges = charges.delivery + charges.service + codCharge;

  const handleSubmit = () => {
    if (!formData.name || !formData.mobile || !formData.address || !formData.orderDetails) {
      toast({ title: 'Missing Information', description: 'Please fill all required fields', variant: 'destructive' });
      return;
    }
    if (requiresPrescription && !prescriptionFile) {
      toast({ title: 'Prescription Required', description: 'Please upload prescription for medicine orders', variant: 'destructive' });
      return;
    }
    setShowTerms(true);
  };

  const handlePlaceOrder = async () => {
    if (!termsAccepted) {
      toast({ title: 'Accept Terms', description: 'Please accept the terms to continue', variant: 'destructive' });
      return;
    }

    setIsSubmitting(true);
    let prescriptionUrl = '';

    try {
      // Upload prescription if exists
      if (prescriptionFile && user?.id) {
        const fileExt = prescriptionFile.name.split('.').pop();
        const fileName = `${user.id}/${Date.now()}.${fileExt}`;
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('prescriptions')
          .upload(fileName, prescriptionFile);
        
        if (!uploadError && uploadData) {
          const { data: urlData } = supabase.storage.from('prescriptions').getPublicUrl(fileName);
          prescriptionUrl = urlData.publicUrl;
        }
      }

      // Save order to database
      if (user?.id) {
        await supabase.from('orders').insert({
          user_id: user.id,
          full_name: formData.name,
          phone: formData.mobile,
          address: formData.address,
          area: selectedArea,
          landmark: formData.landmark,
          order_details: formData.orderDetails,
          payment_method: formData.paymentMethod,
          transaction_id: formData.transactionId || null,
          payer_name: formData.payerName || null,
          delivery_charge: charges.delivery,
          service_charge: charges.service,
          cod_charge: codCharge,
          total_charges: totalCharges,
          category: category,
          prescription_url: prescriptionUrl || null,
        });
      }

      // Send WhatsApp message
      const currentTime = new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
      const message = `🛒 *New Order – BastiSeva*

👤 *Name:* ${formData.name}
📱 *Mobile:* ${formData.mobile}
📍 *Address:* ${formData.address}
🗺️ *Area:* ${selectedArea}
📌 *Landmark:* ${formData.landmark || 'Not provided'}
📦 *Category:* ${category || 'General'}

📋 *Order Details:*
${formData.orderDetails}

💳 *Payment:* ${formData.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Prepaid (UPI)'}
${formData.paymentMethod === 'prepaid' && formData.transactionId ? `🧾 *Transaction ID:* ${formData.transactionId}\n👤 *Payer Name:* ${formData.payerName}` : ''}

💰 *Total:* ₹${totalCharges}
${prescriptionUrl ? `📄 *Prescription:* ${prescriptionUrl}` : ''}

⏰ *Time:* ${currentTime}`;

      window.open(`https://wa.me/919354875849?text=${encodeURIComponent(message)}`, '_blank');
      toast({ title: 'Order Sent!', description: 'Your order has been sent via WhatsApp' });
    } catch (err) {
      console.error('Error placing order:', err);
      toast({ title: 'Error', description: 'Failed to place order', variant: 'destructive' });
    }

    setIsSubmitting(false);
    setShowTerms(false);
  };

  return (
    <>
      <div className="min-h-screen bg-muted pb-24 safe-top">
        <div className="bg-gradient-primary p-6 pt-10 pb-8 rounded-b-3xl">
          <div className="flex items-center gap-3">
            {onBack && (
              <button onClick={onBack} className="p-2 rounded-full bg-white/20">
                <ArrowLeft className="w-5 h-5 text-primary-foreground" />
              </button>
            )}
            <ShoppingBag className="w-6 h-6 text-primary-foreground" />
            <h1 className="text-xl font-bold text-primary-foreground">{t('order')} - {selectedArea}</h1>
          </div>
        </div>

        <div className="px-4 py-6 -mt-4 space-y-4">
          {/* Name */}
          <div className="bg-card rounded-xl p-4 shadow-app">
            <label className="text-sm text-muted-foreground mb-2 block">{t('fullName')} *</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input placeholder="Enter your full name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="pl-11 h-12 rounded-lg" />
            </div>
          </div>

          {/* Mobile */}
          <div className="bg-card rounded-xl p-4 shadow-app">
            <label className="text-sm text-muted-foreground mb-2 block">{t('mobileNumber')} *</label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input type="tel" placeholder="Enter mobile number" value={formData.mobile} onChange={(e) => setFormData({ ...formData, mobile: e.target.value.replace(/\D/g, '').slice(0, 10) })} className="pl-11 h-12 rounded-lg" maxLength={10} />
            </div>
          </div>

          {/* Address */}
          <div className="bg-card rounded-xl p-4 shadow-app">
            <label className="text-sm text-muted-foreground mb-2 block">{t('fullAddress')} *</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
              <Textarea placeholder="Enter your complete address" value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} className="pl-11 min-h-[80px] rounded-lg resize-none" />
            </div>
          </div>

          {/* Landmark */}
          <div className="bg-card rounded-xl p-4 shadow-app">
            <label className="text-sm text-muted-foreground mb-2 block">{t('landmark')}</label>
            <div className="relative">
              <Navigation className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input placeholder="Nearby landmark" value={formData.landmark} onChange={(e) => setFormData({ ...formData, landmark: e.target.value })} className="pl-11 h-12 rounded-lg" />
            </div>
          </div>

          {/* Prescription Upload */}
          {requiresPrescription && (
            <div className="bg-card rounded-xl p-4 shadow-app">
              <label className="text-sm text-muted-foreground mb-2 block">Upload Prescription *</label>
              <label className="flex items-center justify-center gap-2 p-4 border-2 border-dashed border-primary/30 rounded-xl cursor-pointer hover:bg-primary/5">
                <Upload className="w-5 h-5 text-primary" />
                <span className="text-sm text-primary">{prescriptionFile ? prescriptionFile.name : 'Click to upload'}</span>
                <input type="file" accept="image/*" className="hidden" onChange={(e) => setPrescriptionFile(e.target.files?.[0] || null)} />
              </label>
            </div>
          )}

          {/* Order Details */}
          <div className="bg-card rounded-xl p-4 shadow-app">
            <label className="text-sm text-muted-foreground mb-2 block"><ShoppingBag className="inline w-4 h-4 mr-1" />Order Details *</label>
            <Textarea placeholder={t('orderDetails')} value={formData.orderDetails} onChange={(e) => setFormData({ ...formData, orderDetails: e.target.value })} className="min-h-[120px] rounded-lg resize-none text-base" />
          </div>

          {/* Payment Method */}
          <div className="bg-card rounded-xl p-4 shadow-app">
            <label className="text-sm text-muted-foreground mb-3 block">{t('paymentMethod')}</label>
            <div className="grid grid-cols-2 gap-3">
              <button onClick={() => setFormData({ ...formData, paymentMethod: 'cod' })} className={`flex items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all ${formData.paymentMethod === 'cod' ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground'}`}>
                <Wallet className="w-5 h-5" />
                <span className="font-medium">{t('cod')}</span>
              </button>
              <button onClick={() => setFormData({ ...formData, paymentMethod: 'prepaid' })} className={`flex items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all ${formData.paymentMethod === 'prepaid' ? 'border-secondary bg-secondary/10 text-secondary' : 'border-border text-muted-foreground'}`}>
                <CreditCard className="w-5 h-5" />
                <span className="font-medium">{t('prepaid')}</span>
              </button>
            </div>

            {formData.paymentMethod === 'prepaid' && (
              <div className="mt-4 space-y-3 animate-fade-in">
                <div className="bg-secondary/10 p-3 rounded-lg">
                  <p className="text-sm text-secondary font-medium">UPI: 8265999762 (PhonePe All-in-One)</p>
                </div>
                <Input placeholder="Payer Name" value={formData.payerName} onChange={(e) => setFormData({ ...formData, payerName: e.target.value })} className="h-12 rounded-lg" />
                <Input placeholder={t('transactionId')} value={formData.transactionId} onChange={(e) => setFormData({ ...formData, transactionId: e.target.value })} className="h-12 rounded-lg" />
              </div>
            )}
          </div>

          {/* Charges Summary */}
          <div className="bg-card rounded-xl p-4 shadow-app">
            <h3 className="font-semibold mb-3">Charges Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span className={charges.delivery === 0 ? 'text-secondary font-medium' : ''}>{charges.delivery === 0 ? 'Free' : `₹${charges.delivery}`}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Service</span><span>₹{charges.service}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">COD</span><span className={codCharge === 0 ? 'text-secondary' : ''}>{codCharge === 0 ? 'Free' : `₹${codCharge}`}</span></div>
              <div className="flex justify-between pt-2 border-t border-border font-semibold"><span>Total</span><span className="text-primary">₹{totalCharges}</span></div>
            </div>
          </div>
        </div>

        <div className="fixed bottom-20 left-0 right-0 px-4 safe-bottom">
          <Button onClick={handleSubmit} className="w-full h-14 text-lg font-semibold rounded-xl bg-gradient-primary hover:opacity-90 shadow-glow">
            <Send className="w-5 h-5 mr-2" />{t('placeOrder')}
          </Button>
        </div>
      </div>

      {showTerms && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/50 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-lg bg-card rounded-t-3xl p-6 animate-slide-up safe-bottom">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-app-yellow"><AlertTriangle className="w-5 h-5" /><h3 className="font-semibold">{t('importantNotice')}</h3></div>
              <button onClick={() => setShowTerms(false)} className="p-2"><X className="w-5 h-5" /></button>
            </div>
            <p className="text-sm text-muted-foreground mb-6">{t('noticeText')}</p>
            <label className="flex items-start gap-3 mb-6 cursor-pointer">
              <Checkbox checked={termsAccepted} onCheckedChange={(checked) => setTermsAccepted(checked as boolean)} className="mt-0.5" />
              <span className="text-sm">{t('iAccept')}</span>
            </label>
            <Button onClick={handlePlaceOrder} disabled={!termsAccepted || isSubmitting} className="w-full h-14 text-lg font-semibold rounded-xl bg-gradient-primary hover:opacity-90">
              {isSubmitting ? <div className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />Sending...</div> : <div className="flex items-center gap-2"><Send className="w-5 h-5" />Confirm & Send via WhatsApp</div>}
            </Button>
          </div>
        </div>
      )}
    </>
  );
};

export default OrderForm;
