import React from 'react';
import { ShieldCheck, Heart, Award, Users, Target, Eye, Sparkles, CheckCircle2, Clock, MapPin, Pill, ArrowRight } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { BUSINESS_INFO, TIMELINE_MILESTONES, WHY_CHOOSE_US } from '../data/pharmacyData';
import { Link } from 'react-router-dom';

interface AboutProps {
  onOpenWhatsAppModal: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenWhatsAppModal }) => {
  return (
    <>
      <SEOHead
        title="About Us - Story, Mission & Values"
        description="Learn about Jay Maa Gayatri Medical Hall in Shakurabad, Bihar. Our story, mission, verified distributor sourcing, owner message, and healthcare commitment."
        pageName="About"
      />

      {/* Page Header Banner */}
      <section className="bg-gradient-to-r from-emerald-900 via-slate-900 to-emerald-950 text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
              <Pill className="w-3.5 h-3.5" />
              <span>Dedicated Healthcare Provider</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              About Jay Maa Gayatri Medical Hall
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Serving Shakurabad and Jehanabad district with total commitment to 100% genuine pharmaceuticals, patient safety, and accessible healthcare essentials.
            </p>
          </div>
        </div>
      </section>

      {/* Business Story & Overview */}
      <section className="py-16 bg-white dark:bg-slate-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                Our Story & Genesis
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-snug">
                Built On Trust, Integrity & Genuine Medicine Assurance
              </h2>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Jay Maa Gayatri Medical Hall was founded in Shakurabad with a simple yet powerful mission: to ensure that no family in our community ever suffers from substandard or counterfeit medicines. 
              </p>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Starting as a small neighborhood chemist store at Shakurabad Main Chowk, we have grown into a comprehensive healthcare supply store carrying cardiac, diabetic, respiratory, pediatric, surgical, and wellness products from India's most reputed pharmaceutical manufacturers.
              </p>

              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 flex items-start space-x-3">
                <ShieldCheck className="w-6 h-6 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                <div className="text-xs text-emerald-900 dark:text-emerald-200">
                  <span className="font-bold block text-sm">Direct Distributor Sourcing</span>
                  We maintain strict supply chain traceability. Every batch is received directly from licensed pharmaceutical companies with verified expiry dates and cold-chain integrity.
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-800">
                  <img
                    src="https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=800"
                    alt="Store exterior Shakurabad"
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="p-5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-center">
                  <span className="block text-3xl font-black text-emerald-600 dark:text-emerald-400">10,000+</span>
                  <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">Families Served</span>
                </div>
              </div>

              <div className="space-y-4 pt-6">
                <div className="p-5 rounded-2xl bg-emerald-600 text-white text-center shadow-lg">
                  <span className="block text-3xl font-black">100%</span>
                  <span className="text-xs text-emerald-100 font-medium">Genuine Guarantee</span>
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-800">
                  <img
                    src="https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&q=80&w=800"
                    alt="Pharmacy shelves"
                    className="w-full h-48 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900/50 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Guiding Principles
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1">
              Mission, Vision & Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Our Mission</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                To provide authentic, affordable, and timely medical supplies, prescription pharmaceuticals, and digital health equipment to every household in Shakurabad and neighboring villages.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 flex items-center justify-center">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Our Vision</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                To be the most respected and digitally connected community pharmacy in Jehanabad district, known for total transparency, compassionate care, and rapid medicine delivery.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 flex items-center justify-center">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Our Core Values</h3>
              <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-2">
                <li className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Uncompromising Quality & Authenticity</span>
                </li>
                <li className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Affordability for Rural Families</span>
                </li>
                <li className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Helpful Pharmacist Guidance</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Owner Message & Store Overview */}
      <section className="py-16 bg-white dark:bg-slate-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 text-white rounded-3xl p-8 lg:p-12 shadow-2xl relative overflow-hidden">
            <div className="relative z-10 max-w-3xl space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-800 text-emerald-200 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Message From Management</span>
              </div>

              <blockquote className="text-lg sm:text-xl font-medium italic text-slate-200 leading-relaxed">
                "We treat every medicine request not merely as a transaction, but as a solemn responsibility towards a patient's health and well-being. Our team at Jay Maa Gayatri Medical Hall is dedicated to serving Shakurabad with genuine medicines and compassionate support every single day."
              </blockquote>

              <div className="pt-2">
                <p className="font-extrabold text-base text-white">Pharmacist Team & Management</p>
                <p className="text-xs text-emerald-400">Jay Maa Gayatri Medical Hall, Shakurabad</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Timeline */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900/50 transition-colors">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Growth Milestone
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1">
              Our Journey Over The Years
            </h2>
          </div>

          <div className="relative border-l-2 border-emerald-500/30 ml-4 md:ml-32 space-y-8">
            {TIMELINE_MILESTONES.map((item, index) => (
              <div key={index} className="relative pl-6 md:pl-8 group">
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-emerald-600 border-4 border-white dark:border-slate-900 group-hover:scale-125 transition-transform"></div>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950 px-2.5 py-1 rounded-md mb-2 inline-block">
                  {item.year}
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-xl leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="py-12 bg-emerald-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-4">
          <h2 className="text-2xl font-bold">Have Questions About Medicine Availability?</h2>
          <p className="text-xs text-emerald-100">
            Contact us on WhatsApp or visit our store at Shakurabad Main Chowk.
          </p>
          <div className="pt-2 flex items-center justify-center gap-3">
            <button
              onClick={onOpenWhatsAppModal}
              className="px-6 py-3 rounded-xl bg-white text-emerald-900 font-bold text-xs shadow-md hover:bg-emerald-50"
            >
              Order on WhatsApp
            </button>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs shadow-md"
            >
              Contact Details
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
