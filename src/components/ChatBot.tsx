import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const ChatBot: React.FC = () => {
  const { t, language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const greeting = language === 'hi' 
        ? 'नमस्ते! मैं BastiSeva का AI Assistant हूं। मैं आपकी कैसे मदद कर सकता हूं?'
        : language === 'ur'
        ? 'السلام علیکم! میں BastiSeva کا AI اسسٹنٹ ہوں۔ میں آپ کی کیسے مدد کر سکتا ہوں؟'
        : 'Hello! I am BastiSeva AI Assistant. How can I help you?';

      setMessages([{
        id: '1',
        text: greeting,
        sender: 'bot',
        timestamp: new Date(),
      }]);
    }
  }, [isOpen, language]);

  const getBotResponse = (userMessage: string): string => {
    const msg = userMessage.toLowerCase();

    // Delivery status queries
    if (msg.includes('delivery') || msg.includes('status') || msg.includes('order') || msg.includes('कब') || msg.includes('ڈیلیوری')) {
      return language === 'hi'
        ? 'आपका order status check करने के लिए WhatsApp पर +91 9354875849 पर contact करें। हम जल्द से जल्द update देंगे!'
        : language === 'ur'
        ? 'آپ کے آرڈر کی حیثیت جاننے کے لیے واٹس ایپ پر +91 9354875849 پر رابطہ کریں۔'
        : 'To check your order status, please contact us on WhatsApp at +91 9354875849. We\'ll update you soon!';
    }

    // Charges queries
    if (msg.includes('charge') || msg.includes('price') || msg.includes('cost') || msg.includes('चार्ज') || msg.includes('کتنا')) {
      return language === 'hi'
        ? 'Bugrasi: Delivery Free, Service ₹15, COD ₹2\nSyana: Delivery ₹50, Service ₹10, COD ₹5\nPrepaid payment करने पर COD charge नहीं लगता!'
        : language === 'ur'
        ? 'بگراسی: ڈیلیوری مفت، سروس ₹15، COD ₹2\nسیانا: ڈیلیوری ₹50، سروس ₹10، COD ₹5'
        : 'Bugrasi: Delivery Free, Service ₹15, COD ₹2\nSyana: Delivery ₹50, Service ₹10, COD ₹5\nNo COD charge on Prepaid orders!';
    }

    // How to order
    if (msg.includes('how') || msg.includes('कैसे') || msg.includes('order') || msg.includes('آرڈر')) {
      return language === 'hi'
        ? '1. अपना Area चुनें\n2. Order details लिखें\n3. Address भरें\n4. Payment method चुनें\n5. Place Order करें\nआपका order WhatsApp पर send हो जाएगा!'
        : 'Select your area → Write order details → Fill address → Choose payment → Place Order. Your order will be sent via WhatsApp!';
    }

    // UPI/Payment
    if (msg.includes('upi') || msg.includes('payment') || msg.includes('pay') || msg.includes('भुगतान')) {
      return language === 'hi'
        ? 'Prepaid payment के लिए UPI: 8265999762 (PhonePe All-in-One) पर payment करें और Transaction ID order में डालें।'
        : 'For Prepaid payment, send to UPI: 8265999762 (PhonePe All-in-One) and enter Transaction ID in order.';
    }

    // Default response
    return language === 'hi'
      ? 'मैं आपकी और मदद के लिए यहां हूं! Delivery, Charges, या Order के बारे में पूछें। या WhatsApp पर contact करें: +91 9354875849'
      : language === 'ur'
      ? 'میں آپ کی مزید مدد کے لیے حاضر ہوں! ڈیلیوری، چارجز، یا آرڈر کے بارے میں پوچھیں۔'
      : 'I\'m here to help! Ask about Delivery, Charges, or Orders. Or contact us on WhatsApp: +91 9354875849';
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input.trim(),
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // Simulate bot typing
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(input),
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMessage]);
    }, 800);
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-24 right-4 z-40 w-14 h-14 rounded-full bg-gradient-primary shadow-glow flex items-center justify-center transition-all hover:scale-110 ${
          isOpen ? 'scale-0' : 'scale-100'
        }`}
      >
        <MessageCircle className="w-6 h-6 text-primary-foreground" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-background animate-fade-in safe-top">
          {/* Header */}
          <div className="bg-gradient-primary p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-card/20 flex items-center justify-center">
                <Bot className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-primary-foreground">BastiSeva AI</h3>
                <p className="text-xs text-primary-foreground/70">Online</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-card/20 rounded-full transition"
            >
              <X className="w-6 h-6 text-primary-foreground" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl p-3 ${
                    message.sender === 'user'
                      ? 'bg-primary text-primary-foreground rounded-br-none'
                      : 'bg-muted text-foreground rounded-bl-none'
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{message.text}</p>
                  <span className="text-xs opacity-60 mt-1 block">
                    {message.timestamp.toLocaleTimeString('en-IN', { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </span>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border safe-bottom">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder={t('chatWithUs')}
                className="flex-1 h-12 rounded-full px-4"
              />
              <Button
                onClick={handleSend}
                disabled={!input.trim()}
                className="w-12 h-12 rounded-full bg-gradient-primary p-0"
              >
                <Send className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;
