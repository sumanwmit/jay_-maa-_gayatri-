import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, MessageSquare, MapPin, ShieldCheck, ArrowRight, Pill, Activity, 
  Stethoscope, Baby, Sparkles, CheckCircle2, Star, ChevronRight, HelpCircle, 
  Send, HeartPulse, Clock, Tag
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { BUSINESS_INFO, FEATURED_SERVICES, FAQS, HEALTH_TIPS, WHY_CHOOSE_US } from '../data/pharmacyData';
import medicineStockData from '../data/medicineStock.json';

interface HomeProps {
  onOpenWhatsAppModal: (medicineName?: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onOpenWhatsAppModal }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const featuredMedicines = medicineStockData.slice(0, 4);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSubmitted(true);
      setNewsletterEmail('');
      setTimeout(() => setNewsletterSubmitted(false), 4000);
    }
  };

  return (
    <>
      <SEOHead
        title="Genuine Medicines & Medical Store in Shakurabad, Bihar"
        description="Jay Maa Gayatri Medical Hall is Shakurabad's most trusted pharmacy providing 100% genuine medicines, surgical supplies, BP & sugar monitors, baby care, and instant WhatsApp ordering."
        pageName="Home"
        schemaType="Pharmacy"
      />

      {/* Hero Banner Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden py-16 sm:py-24 lg:py-28">
        {/* Background Overlay Image */}
        <div className="absolute inset-0 z-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=1600"
            alt="Jay Maa Gayatri Medical Hall Store Front"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Ambient Glows */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#0A8F6A]/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Hero Text & Buttons */}
            <div className="lg:col-span-7 space-y-6">
              <span className="px-4 py-1.5 bg-green-100 text-[#0A8F6A] rounded-full text-xs font-bold uppercase tracking-wider inline-block italic">
                Your Trusted Health Partner
              </span>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] tracking-tighter">
                Genuine Medicines & <span className="text-[#0A8F6A]">Healthcare</span> Needs.
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
                Providing surgical supplies, baby care, personal care, and daily medical essentials at affordable prices since inception in Shakurabad.
              </p>

              {/* Hero Buttons: WhatsApp Order, Call, Get Directions */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onOpenWhatsAppModal()}
                  className="bg-[#0A8F6A] text-white px-7 py-3.5 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 transition-opacity text-sm shadow-lg shadow-[#0A8F6A]/20"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>WhatsApp Order</span>
                </button>

                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="bg-slate-800 text-white px-7 py-3.5 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-700 transition-colors text-sm"
                >
                  <Phone className="w-5 h-5" />
                  <span>Call Store</span>
                </a>

                <a
                  href={BUSINESS_INFO.googleMapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 border border-white/20 text-white px-6 py-3.5 rounded-xl font-bold flex items-center gap-2 hover:bg-white/20 transition-colors text-sm backdrop-blur-md"
                >
                  <MapPin className="w-5 h-5 text-[#0A8F6A]" />
                  <span>Directions</span>
                </a>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800">
                <div className="p-4 bg-slate-800/80 rounded-2xl border border-slate-700/80 shadow-sm">
                  <div className="text-[#0A8F6A] font-bold text-2xl">100%</div>
                  <div className="text-[10px] sm:text-xs text-slate-400 font-semibold uppercase tracking-wider">Genuine Stock</div>
                </div>
                <div className="p-4 bg-slate-800/80 rounded-2xl border border-slate-700/80 shadow-sm">
                  <div className="text-[#0A8F6A] font-bold text-2xl">24/7</div>
                  <div className="text-[10px] sm:text-xs text-slate-400 font-semibold uppercase tracking-wider">Quick Support</div>
                </div>
                <div className="p-4 bg-slate-800/80 rounded-2xl border border-slate-700/80 shadow-sm">
                  <div className="text-[#0A8F6A] font-bold text-2xl">Free</div>
                  <div className="text-[10px] sm:text-xs text-slate-400 font-semibold uppercase tracking-wider">Expert Consult</div>
                </div>
              </div>
            </div>

            {/* Right Column: Mini Stock Card Preview */}
            <div className="lg:col-span-5">
              <div className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-[2rem] p-6 sm:p-8 shadow-2xl border border-slate-100 dark:border-slate-700">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold">Medicine Stock Checker</h3>
                  <span className="text-[10px] bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-300 px-2 py-1 rounded font-bold uppercase tracking-widest">Real-Time</span>
                </div>

                <div className="space-y-3 mb-6">
                  {featuredMedicines.map((med) => (
                    <div key={med.id} className="p-3.5 border border-slate-100 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-900/60 rounded-xl flex items-center justify-between">
                      <div>
                        <div className="font-bold text-sm text-slate-800 dark:text-slate-100">{med.name}</div>
                        <div className="text-[10px] text-slate-400">{med.brand}</div>
                      </div>
                      <span className="text-[10px] font-bold text-[#0A8F6A] bg-green-50 dark:bg-green-950/80 px-2.5 py-1 rounded uppercase tracking-wider">
                        Available
                      </span>
                    </div>
                  ))}
                </div>

                <Link
                  to="/services"
                  className="w-full py-3 text-sm font-bold text-[#0A8F6A] border border-[#0A8F6A] rounded-xl hover:bg-[#0A8F6A] hover:text-white transition-all flex items-center justify-center space-x-2"
                >
                  <span>Check Complete Inventory</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Short About Preview */}
      <section className="py-16 bg-white dark:bg-slate-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800">
                <img
                  src="https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&q=80&w=1000"
                  alt="Pharmacist dispensing genuine medicines"
                  className="w-full h-80 lg:h-96 object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-emerald-600 text-white p-6 rounded-3xl shadow-xl hidden sm:block">
                <p className="text-3xl font-black">12+ Years</p>
                <p className="text-xs font-semibold text-emerald-100">Serving Shakurabad Families</p>
              </div>
            </div>

            <div className="space-y-5">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-semibold">
                <Pill className="w-3.5 h-3.5 text-emerald-600" />
                <span>About Jay Maa Gayatri Medical Hall</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
                Shakurabad's Premier Store For Authentic Health Essentials
              </h2>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Located near Main Chowk in Shakurabad, Bihar, Jay Maa Gayatri Medical Hall has been a beacon of trust for healthcare products, prescription pharmaceuticals, OTC formulations, surgical dressings, and digital diagnostic devices.
              </p>

              <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-slate-800 dark:text-slate-200">
                <div className="flex items-center space-x-2 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Licensed Distributors</span>
                </div>
                <div className="flex items-center space-x-2 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Patient Guidance</span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-700 text-white font-semibold text-xs transition-all"
                >
                  <span>Read Full Business Story</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services (Maximum 6) */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900/50 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                What We Offer
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1">
                Featured Medical Services
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center space-x-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              <span>View All Services & Inventory</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED_SERVICES.slice(0, 6).map((service) => (
              <div
                key={service.id}
                className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-emerald-500 dark:hover:border-emerald-500 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    {service.id === 'prescriptions' && <Pill className="w-6 h-6" />}
                    {service.id === 'otc-first-aid' && <ShieldCheck className="w-6 h-6" />}
                    {service.id === 'health-devices' && <Activity className="w-6 h-6" />}
                    {service.id === 'surgical-supplies' && <Stethoscope className="w-6 h-6" />}
                    {service.id === 'baby-mom-care' && <Baby className="w-6 h-6" />}
                    {service.id === 'supplements-herbal' && <Sparkles className="w-6 h-6" />}
                  </div>

                  <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                    {service.category}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                    {service.shortDesc}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                  <span className="text-xs text-slate-500 dark:text-slate-400">100% Genuine</span>
                  <Link
                    to="/services"
                    className="inline-flex items-center space-x-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 group-hover:translate-x-1 transition-transform"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white dark:bg-slate-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Our Core Commitment
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1">
              Why Local Residents Trust Jay Maa Gayatri
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2">
              Serving the community with honesty, authentic pharmaceuticals, and prompt order support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_US.map((item, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 hover:border-emerald-500 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-sm mb-4">
                  0{index + 1}
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Preview */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900/50 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                Popular Essentials
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1">
                Featured Products & Devices
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center space-x-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              <span>Search Complete Stock</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredMedicines.map((med) => (
              <div
                key={med.id}
                className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-md">
                    {med.category}
                  </span>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base mt-2">
                    {med.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Brand: {med.brand}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 mt-4 flex items-center justify-between">
                  <div>
                    <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                      ₹{med.discountPrice.toFixed(2)}
                    </span>
                    <span className="block text-[10px] text-slate-400">MRP ₹{med.mrp.toFixed(2)}</span>
                  </div>

                  <button
                    onClick={() => onOpenWhatsAppModal(med.name)}
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-xs"
                  >
                    Order
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews Preview */}
      <section className="py-16 bg-white dark:bg-slate-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-1 text-amber-400 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400" />
              ))}
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Trusted by Local Community
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
              Feedback summarized from Shakurabad residents and nearby village customers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-3">
              <div className="flex items-center space-x-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 italic">
                "Prompt availability of all prescription heart and diabetes medicines. The owner is very polite and always gives authentic medicines with valid batch numbers."
              </p>
              <div className="pt-2 border-t border-slate-200 dark:border-slate-700 text-xs">
                <span className="font-bold text-slate-900 dark:text-white">Verified Customer</span>
                <span className="block text-[11px] text-slate-500">Shakurabad Resident</span>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-3">
              <div className="flex items-center space-x-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 italic">
                "WhatsApp order service is extremely convenient. I sent my prescription image on 9931256364 and my medicines were kept packed ready for pickup!"
              </p>
              <div className="pt-2 border-t border-slate-200 dark:border-slate-700 text-xs">
                <span className="font-bold text-slate-900 dark:text-white">Local Patient Family</span>
                <span className="block text-[11px] text-slate-500">Jehanabad Route</span>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-3">
              <div className="flex items-center space-x-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 italic">
                "Great stock of digital BP monitors and infant baby food formulas. Reasonable pricing and genuine advice always."
              </p>
              <div className="pt-2 border-t border-slate-200 dark:border-slate-700 text-xs">
                <span className="font-bold text-slate-900 dark:text-white">Healthcare Visitor</span>
                <span className="block text-[11px] text-slate-500">Shakurabad Market</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900/50 transition-colors">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Got Questions?
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.slice(0, 3).map((faq, index) => (
              <div
                key={index}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs"
              >
                <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center space-x-2">
                  <HelpCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>{faq.question}</span>
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 pl-6 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-6">
            <Link
              to="/contact"
              className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              <span>Have more questions? Visit Contact Page</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Emergency CTA Banner */}
      <section className="py-12 bg-gradient-to-r from-emerald-800 to-teal-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-700 text-emerald-200 text-xs font-semibold">
              <HeartPulse className="w-4 h-4" />
              <span>Fast WhatsApp & Emergency Support</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold">
              Need Essential Medicines Urgently?
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100">
              Send your prescription on WhatsApp 9931256364 or call store directly for immediate stock check.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="px-5 py-3 rounded-xl bg-white text-emerald-900 font-bold text-xs shadow-md hover:bg-emerald-50 transition-colors"
            >
              Call {BUSINESS_INFO.phone}
            </a>
            <button
              onClick={() => onOpenWhatsAppModal()}
              className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-colors"
            >
              WhatsApp Order
            </button>
          </div>
        </div>
      </section>

      {/* Health Tips Preview */}
      <section className="py-16 bg-white dark:bg-slate-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Wellness Guidance
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              Latest Health & Medicine Tips
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HEALTH_TIPS.map((tip) => (
              <div
                key={tip.id}
                className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 flex flex-col justify-between"
              >
                <div>
                  <img
                    src={tip.imageUrl}
                    alt={tip.title}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-5 space-y-2">
                    <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 rounded-md">
                      {tip.category}
                    </span>
                    <h3 className="font-bold text-slate-900 dark:text-white text-base leading-snug">
                      {tip.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                      {tip.snippet}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 text-[11px] text-slate-400 flex items-center justify-between border-t border-slate-200 dark:border-slate-700/60 mt-2">
                  <span>{tip.date}</span>
                  <span>{tip.readTime}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-slate-100 dark:bg-slate-950 transition-colors">
        <div className="max-w-3xl mx-auto px-4 text-center space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Subscribe For Health Awareness Updates
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Get seasonal health tips, medicine availability notifications, and wellness guidance directly in your inbox.
          </p>

          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto pt-2">
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address..."
              className="flex-1 px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button
              type="submit"
              className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-md"
            >
              Subscribe
            </button>
          </form>

          {newsletterSubmitted && (
            <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 pt-2 animate-in fade-in">
              Thank you for subscribing to Jay Maa Gayatri Medical Hall updates!
            </p>
          )}
        </div>
      </section>
    </>
  );
};
