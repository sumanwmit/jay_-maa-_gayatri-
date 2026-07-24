import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, MessageSquare, Clock, Mail, ExternalLink, Pill, ShieldCheck, Heart } from 'lucide-react';
import { BUSINESS_INFO } from '../data/pharmacyData';

export const Footer: React.FC = () => {
  const [showLegalModal, setShowLegalModal] = useState<'privacy' | 'terms' | 'disclaimer' | null>(null);

  // Global Tracking Hook integration from prompt
  useEffect(() => {
    const TRACKING_ENDPOINT = 'https://tools.cprajapati.com/tracker/track.php';
    const urlParams = new URLSearchParams(window.location.search);
    let cid = urlParams.get('cid') || localStorage.getItem('wmit_active_cid');
    if (urlParams.get('cid')) {
      localStorage.setItem('wmit_active_cid', urlParams.get('cid')!);
    }
    if (!cid) return;

    let visitorId = localStorage.getItem('wmit_visitor_id') || 'wmit_' + Math.random().toString(36).substring(2, 15);
    localStorage.setItem('wmit_visitor_id', visitorId);

    let sessionId = sessionStorage.getItem('wmit_session_id') || 'wmit_' + Math.random().toString(36).substring(2, 15);
    sessionStorage.setItem('wmit_session_id', sessionId);

    const getPageName = () => {
      const path = window.location.pathname;
      const segment = path.replace(/\/$/, "").split("/").pop();
      return segment ? segment.split('?')[0] : 'Home';
    };

    const sendInitPayload = () => {
      const payload = {
        cid: cid,
        visitor_id: visitorId,
        session_id: sessionId,
        page_name: getPageName(),
        referrer: document.referrer || '',
        device: window.innerWidth < 768 ? 'Mobile' : 'Desktop',
        browser: navigator.userAgent,
        action: 'init'
      };
      fetch(TRACKING_ENDPOINT, {
        method: 'POST',
        mode: 'cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).catch(() => {});
    };

    const sendExitPayload = () => {
      const payload = {
        cid: cid,
        session_id: sessionId,
        page_name: getPageName(),
        action: 'page_change'
      };

      if (navigator.sendBeacon) {
        const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
        navigator.sendBeacon(TRACKING_ENDPOINT, blob);
      } else {
        fetch(TRACKING_ENDPOINT, {
          method: 'POST',
          mode: 'cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          keepalive: true
        }).catch(() => {});
      }
    };

    sendInitPayload();

    const handleLocationChange = () => {
      sendExitPayload();
      setTimeout(sendInitPayload, 100);
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('pagehide', sendExitPayload);

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        sendExitPayload();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('pagehide', sendExitPayload);
      window.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-24 sm:pb-12 border-t border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1: Business Overview */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-[#0A8F6A] flex items-center justify-center text-white font-bold text-xl shadow-sm">
                G
              </div>
              <div>
                <h3 className="font-bold text-lg text-white leading-tight uppercase tracking-tight">
                  Jay Maa Gayatri
                </h3>
                <span className="text-xs font-semibold text-[#0A8F6A]">
                  Medical Hall • Shakurabad
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              {BUSINESS_INFO.tagline}. Serving Shakurabad and Jehanabad district with 100% verified genuine pharmaceuticals, surgical items, and quick WhatsApp ordering.
            </p>

            <div className="pt-2">
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#0A8F6A]/20 text-[#0A8F6A] border border-[#0A8F6A]/30">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Licensed Pharma Licensee</span>
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wide uppercase border-b border-slate-800 pb-2">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/" className="hover:text-emerald-400 transition-colors inline-block py-1">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-emerald-400 transition-colors inline-block py-1">
                  About Our Store & Team
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-emerald-400 transition-colors inline-block py-1">
                  Services & Medicine Stock Checker
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-emerald-400 transition-colors inline-block py-1">
                  Store Photos & Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-emerald-400 transition-colors inline-block py-1">
                  Contact & Directions Map
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact Details & Working Hours */}
          <div className="space-y-3 text-xs">
            <h4 className="text-white font-bold text-sm tracking-wide uppercase border-b border-slate-800 pb-2">
              Store Information
            </h4>
            
            <div className="flex items-start space-x-2.5 text-slate-300">
              <MapPin className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>{BUSINESS_INFO.fullAddress}</span>
            </div>

            <div className="flex items-center space-x-2.5 text-slate-300">
              <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <a href={`tel:${BUSINESS_INFO.phone}`} className="hover:text-emerald-400 font-semibold">
                {BUSINESS_INFO.phone}
              </a>
            </div>

            <div className="flex items-center space-x-2.5 text-slate-300">
              <MessageSquare className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400"
              >
                WhatsApp Order: +91 {BUSINESS_INFO.whatsapp.replace('91', '')}
              </a>
            </div>

            <div className="pt-1 text-slate-400 space-y-1">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-amber-400" />
                <span className="font-semibold text-slate-200">Opening Hours:</span>
              </div>
              <p className="pl-6 text-[11px]">{BUSINESS_INFO.workingHoursWeekdays}</p>
              <p className="pl-6 text-[11px]">{BUSINESS_INFO.workingHoursSunday}</p>
            </div>
          </div>

          {/* Col 4: Google Map Preview */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wide uppercase border-b border-slate-800 pb-2">
              Location Map
            </h4>
            <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-800/50 h-32 relative group">
              <iframe
                title="Jay Maa Gayatri Medical Hall Location Map"
                src={BUSINESS_INFO.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="opacity-80 group-hover:opacity-100 transition-opacity"
              ></iframe>
            </div>
            <a
              href={BUSINESS_INFO.googleMapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 text-xs text-emerald-400 hover:text-emerald-300 font-semibold pt-1"
            >
              <span>Get Directions on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Legal buttons & Disclaimer */}
        <div className="pt-6 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => setShowLegalModal('privacy')}
              className="hover:text-emerald-400 transition-colors"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button
              onClick={() => setShowLegalModal('terms')}
              className="hover:text-emerald-400 transition-colors"
            >
              Terms of Service
            </button>
            <span>•</span>
            <button
              onClick={() => setShowLegalModal('disclaimer')}
              className="hover:text-emerald-400 transition-colors"
            >
              Medical Disclaimer
            </button>
          </div>

          <div className="text-center md:text-right text-[11px] text-slate-400">
            <p>&copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
            <p className="mt-0.5">
              Developed by{' '}
              <a
                href="https://main.webmakerit.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#0A8F6A] hover:underline inline-flex items-center space-x-0.5"
              >
                <span>WMIT</span>
                <ExternalLink className="w-3 h-3 ml-0.5" />
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Legal Content Modal */}
      {showLegalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 text-slate-200 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
            <h3 className="text-lg font-bold text-white mb-3 capitalize">
              {showLegalModal} Policy
            </h3>
            <div className="text-xs text-slate-300 space-y-3 max-h-60 overflow-y-auto pr-2">
              {showLegalModal === 'privacy' && (
                <p>
                  At Jay Maa Gayatri Medical Hall, we value your privacy. Information submitted via our website or WhatsApp order forms is used solely to process your medicine orders and fulfill customer inquiries. We do not sell or share your phone number or medical data with third parties.
                </p>
              )}
              {showLegalModal === 'terms' && (
                <p>
                  Prescription medicines require a valid doctor prescription. Our pharmacist reserves the right to verify prescriptions before dispensing controlled pharmaceuticals. Prices listed online are indicative and subject to batch MRP updates.
                </p>
              )}
              {showLegalModal === 'disclaimer' && (
                <p>
                  Information on this website is for educational and inventory check purposes only and does not substitute professional medical advice, diagnosis, or treatment. Always consult a qualified physician or healthcare provider regarding medical conditions.
                </p>
              )}
            </div>
            <div className="mt-5 text-right">
              <button
                onClick={() => setShowLegalModal(null)}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold text-xs transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
