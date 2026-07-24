import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, ArrowUp } from 'lucide-react';
import { BUSINESS_INFO } from '../data/pharmacyData';

interface FloatingControlsProps {
  onOpenWhatsAppModal: () => void;
}

export const FloatingControls: React.FC<FloatingControlsProps> = ({ onOpenWhatsAppModal }) => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      {/* Floating Buttons (Bottom Right Desktop & Mobile) */}
      <div className="fixed bottom-20 sm:bottom-8 right-4 sm:right-8 z-40 flex flex-col space-y-3">
        {/* Back To Top Button */}
        {showBackToTop && (
          <button
            onClick={scrollToTop}
            className="w-12 h-12 bg-slate-800/90 hover:bg-slate-900 text-white rounded-full shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-105 flex items-center justify-center"
            aria-label="Back to Top"
            title="Back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}

        {/* Floating Call Button */}
        <a
          href={`tel:${BUSINESS_INFO.phone}`}
          className="w-14 h-14 bg-slate-900 hover:bg-slate-800 text-white rounded-full shadow-lg transition-all duration-300 hover:scale-105 flex items-center justify-center ring-4 ring-white dark:ring-slate-800"
          aria-label="Call Jay Maa Gayatri Medical Hall"
          title="Call Store Now"
        >
          <Phone className="w-6 h-6" />
        </a>

        {/* Floating WhatsApp Order Button */}
        <button
          onClick={onOpenWhatsAppModal}
          className="w-14 h-14 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full shadow-lg transition-all duration-300 hover:scale-105 flex items-center justify-center relative ring-4 ring-white dark:ring-slate-800"
          aria-label="Order on WhatsApp"
          title="Send WhatsApp Order"
        >
          <MessageSquare className="w-6 h-6" />
        </button>
      </div>

      {/* Sticky Mobile Bottom CTA Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 p-2.5 flex items-center gap-2 shadow-2xl">
        <a
          href={`tel:${BUSINESS_INFO.phone}`}
          className="flex-1 flex items-center justify-center space-x-1.5 py-2.5 px-3 rounded-xl bg-blue-600 text-white text-xs font-bold shadow-md"
        >
          <Phone className="w-4 h-4" />
          <span>Call Store</span>
        </a>

        <button
          onClick={onOpenWhatsAppModal}
          className="flex-1 flex items-center justify-center space-x-1.5 py-2.5 px-3 rounded-xl bg-emerald-600 text-white text-xs font-bold shadow-md"
        >
          <MessageSquare className="w-4 h-4" />
          <span>WhatsApp Order</span>
        </button>
      </div>
    </>
  );
};
