import React, { useState } from 'react';
import { Pill, ShieldCheck, Activity, Stethoscope, Baby, Sparkles, HeartPulse, Heart, Search, CheckCircle2, ArrowRight } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { MedicineStockChecker } from '../components/MedicineStockChecker';
import { FEATURED_SERVICES, BUSINESS_INFO } from '../data/pharmacyData';

interface ServicesProps {
  onOpenWhatsAppModal: (medicineName?: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onOpenWhatsAppModal }) => {
  const [selectedServiceCategory, setSelectedServiceCategory] = useState('All');

  const categories = [
    'All',
    'Prescription Medicines',
    'OTC Medicines',
    'Health Devices',
    'Surgical Equipment',
    'Baby Care',
    'Supplements'
  ];

  const filteredServices = selectedServiceCategory === 'All'
    ? FEATURED_SERVICES
    : FEATURED_SERVICES.filter(s => s.category === selectedServiceCategory);

  return (
    <>
      <SEOHead
        title="Pharmacy Services & Medicine Stock Checker"
        description="Browse healthcare products, OTC medicines, prescription drugs, health devices, baby care, and check live medicine inventory at Jay Maa Gayatri Medical Hall in Shakurabad."
        pageName="Services"
      />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
              <Pill className="w-3.5 h-3.5" />
              <span>Comprehensive Pharmacy Range</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Pharmacy Services & Product Categories
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Explore our wide inventory of authentic prescription pharmaceuticals, healthcare monitors, surgical supplies, and baby care essentials.
            </p>
          </div>
        </div>
      </section>

      {/* Exclusive Feature: Live Medicine Stock Checker */}
      <section className="py-12 bg-slate-100 dark:bg-slate-950 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Instant Availability Search
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Search Medicine Inventory
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Check real-time stock status, pricing, and order directly on WhatsApp.
            </p>
          </div>

          {/* Render MedicineStockChecker Component */}
          <MedicineStockChecker onSelectOrder={(name) => onOpenWhatsAppModal(name)} />
        </div>
      </section>

      {/* Category Wise Services Cards */}
      <section className="py-16 bg-white dark:bg-slate-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Category Breakdown
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1">
              Detailed Pharmacy Offerings
            </h2>
          </div>

          {/* Category Filter Chips */}
          <div className="flex items-center justify-center space-x-2 overflow-x-auto pb-6 mb-8 scrollbar-none text-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedServiceCategory(cat)}
                className={`px-4 py-2 rounded-xl font-semibold transition-all whitespace-nowrap ${
                  selectedServiceCategory === cat
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Service Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="bg-slate-50 dark:bg-slate-800/60 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 hover:border-emerald-500 dark:hover:border-emerald-500 transition-all flex flex-col justify-between shadow-sm hover:shadow-xl"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mb-4 shadow-md">
                    {service.id === 'prescriptions' && <Pill className="w-6 h-6" />}
                    {service.id === 'otc-first-aid' && <ShieldCheck className="w-6 h-6" />}
                    {service.id === 'health-devices' && <Activity className="w-6 h-6" />}
                    {service.id === 'surgical-supplies' && <Stethoscope className="w-6 h-6" />}
                    {service.id === 'baby-mom-care' && <Baby className="w-6 h-6" />}
                    {service.id === 'supplements-herbal' && <Sparkles className="w-6 h-6" />}
                  </div>

                  <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                    {service.category}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {service.fullDesc}
                  </p>

                  <div className="space-y-2 mb-6">
                    <span className="text-xs font-bold text-slate-900 dark:text-white block">Key Highlights:</span>
                    <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1">
                      {service.features.map((feat, idx) => (
                        <li key={idx} className="flex items-center space-x-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-700/80">
                  <button
                    onClick={() => onOpenWhatsAppModal(service.title)}
                    className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-md transition-all"
                  >
                    <span>Order {service.category} on WhatsApp</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Categories List */}
      <section className="py-12 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
            Complete Pharmacy Category Coverage
          </h3>
          <div className="flex flex-wrap justify-center gap-2 text-xs">
            {[
              "Healthcare Products", "OTC Medicines", "Prescription Medicines", 
              "Health Devices", "Medical Equipment", "Home Care", 
              "Supplements", "Baby Care", "Personal Care", "Ayurvedic Syrups"
            ].map((tag, i) => (
              <span key={i} className="px-3 py-1.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium shadow-2xs">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
