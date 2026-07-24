import React, { useState } from 'react';
import { Phone, MessageSquare, MapPin, Clock, Mail, Send, CheckCircle2, ExternalLink, ShieldCheck } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { BUSINESS_INFO, FAQS } from '../data/pharmacyData';

interface ContactProps {
  onOpenWhatsAppModal: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenWhatsAppModal }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.phone) {
      // Form submission triggers formatted WhatsApp or email action
      const text = `Hello Jay Maa Gayatri Medical Hall,\n\nInquiry from Website:\nName: ${formData.name}\nPhone: ${formData.phone}\nSubject: ${formData.subject}\nMessage: ${formData.message}`;
      const url = `https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank');
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <>
      <SEOHead
        title="Contact Us - Phone, WhatsApp, Google Map & Store Address"
        description="Contact Jay Maa Gayatri Medical Hall in Shakurabad, Bihar. Phone: 9931256364, WhatsApp medicine order, Google Map directions, and operating hours."
        pageName="Contact"
        schemaType="FAQPage"
        faqData={FAQS}
      />

      {/* Banner */}
      <section className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
              <MapPin className="w-3.5 h-3.5" />
              <span>Shakurabad Main Chowk, Bihar</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Contact Us & Visit Store
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              We are here to assist you with genuine medicine orders, stock checks, and health product inquiries.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-16 bg-white dark:bg-slate-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Col 1: Store Information & Quick Actions (5 Cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                  Direct Store Connect
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                  Store Details & Hours
                </h2>
              </div>

              {/* Business Info Card */}
              <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-4 shadow-sm">
                <div className="flex items-start space-x-3">
                  <div className="p-2.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-300 rounded-xl">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-sm">Store Address</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                      {BUSINESS_INFO.fullAddress}
                    </p>
                    <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium mt-1">
                      Landmark: {BUSINESS_INFO.landmark}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 border-t border-slate-200 dark:border-slate-700 pt-4">
                  <div className="p-2.5 bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-300 rounded-xl">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-sm">Phone Number</h3>
                    <a
                      href={`tel:${BUSINESS_INFO.phone}`}
                      className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline block mt-0.5"
                    >
                      {BUSINESS_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3 border-t border-slate-200 dark:border-slate-700 pt-4">
                  <div className="p-2.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-300 rounded-xl">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-sm">WhatsApp Order</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                      +91 {BUSINESS_INFO.whatsapp.replace('91', '')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 border-t border-slate-200 dark:border-slate-700 pt-4">
                  <div className="p-2.5 bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-300 rounded-xl">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-sm">Working Hours</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                      {BUSINESS_INFO.workingHoursWeekdays}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      {BUSINESS_INFO.workingHoursSunday}
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Action Buttons (Call, WhatsApp, Directions) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="flex items-center justify-center space-x-2 py-3 px-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </a>

                <button
                  onClick={onOpenWhatsAppModal}
                  className="flex items-center justify-center space-x-2 py-3 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp</span>
                </button>

                <a
                  href={BUSINESS_INFO.googleMapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 py-3 px-4 rounded-2xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs shadow-md"
                >
                  <MapPin className="w-4 h-4 text-emerald-400" />
                  <span>Directions</span>
                </a>
              </div>
            </div>

            {/* Col 2: Quick Contact Form (7 Cols) */}
            <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-800/40 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                  Quick Inquiry Form
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1 mb-2">
                  Send A Message To Our Pharmacist
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 mb-6">
                  Have a question about a medicine, dosage instruction, or stock availability? Fill in the form below.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                        Your Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Ramesh Singh"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. 9931256364"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. name@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                        Inquiry Topic
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Medicine Availability Check">Medicine Availability Check</option>
                        <option value="Health Device Guidance">Health Device Guidance</option>
                        <option value="Bulk Order Request">Bulk Order Request</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                      Message / Medicine List
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your inquiry or list of required medicines here..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center space-x-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Inquiry via WhatsApp</span>
                  </button>

                  {submitted && (
                    <div className="p-3 bg-emerald-100 text-emerald-800 rounded-xl text-xs font-semibold flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Thank you! Your inquiry has been generated for WhatsApp dispatch.</span>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Google Map Section */}
      <section className="py-12 bg-slate-100 dark:bg-slate-950 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Google Maps Location - Shakurabad, Bihar
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Easily navigate to Jay Maa Gayatri Medical Hall at Main Chowk.
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-300 dark:border-slate-800 h-96 w-full relative">
            <iframe
              title="Jay Maa Gayatri Medical Hall Shakurabad Map"
              src={BUSINESS_INFO.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>
    </>
  );
};
