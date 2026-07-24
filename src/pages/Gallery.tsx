import React, { useState } from 'react';
import { Camera, ZoomIn, Filter, Pill } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { GALLERY_ITEMS, GalleryItem } from '../data/pharmacyData';
import { LightboxModal } from '../components/LightboxModal';

export const Gallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  const categories = ['All', 'Store View', 'Medicine Shelves', 'Health Devices', 'Baby Care', 'Products'];

  const filteredItems = selectedCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === selectedCategory);

  const activeItem = activeLightboxIndex !== null ? filteredItems[activeLightboxIndex] : null;

  const handleNext = () => {
    if (activeLightboxIndex !== null && activeLightboxIndex < filteredItems.length - 1) {
      setActiveLightboxIndex(activeLightboxIndex + 1);
    }
  };

  const handlePrev = () => {
    if (activeLightboxIndex !== null && activeLightboxIndex > 0) {
      setActiveLightboxIndex(activeLightboxIndex - 1);
    }
  };

  return (
    <>
      <SEOHead
        title="Store Gallery & Facilities Photo Tour"
        description="Explore photos of Jay Maa Gayatri Medical Hall store front in Shakurabad, medicine shelves, health devices, surgical products, and baby care counters."
        pageName="Gallery"
      />

      {/* Banner */}
      <section className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
              <Camera className="w-3.5 h-3.5" />
              <span>Store Tour & Photo Gallery</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Gallery & Store Overview
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Take a visual tour of our clean, well-stocked pharmacy, temperature-controlled drug racks, health testing equipment, and baby care counters in Shakurabad.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 bg-white dark:bg-slate-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filters */}
          <div className="flex items-center justify-center space-x-2 overflow-x-auto pb-6 mb-10 scrollbar-none text-xs">
            <span className="flex items-center text-slate-500 font-semibold mr-1">
              <Filter className="w-3.5 h-3.5 mr-1" /> Filter:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl font-semibold transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Photos Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                onClick={() => setActiveLightboxIndex(index)}
                className="group relative rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-2xl transition-all cursor-pointer aspect-4/3"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-5 text-white">
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded-md w-fit mb-1">
                    {item.category}
                  </span>
                  <h3 className="font-bold text-base leading-snug">{item.title}</h3>
                  <p className="text-xs text-slate-300 line-clamp-1 mt-0.5">{item.caption}</p>

                  <div className="mt-3 flex items-center space-x-1 text-[11px] text-emerald-300 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>Click to Zoom</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <LightboxModal
        item={activeItem}
        onClose={() => setActiveLightboxIndex(null)}
        onNext={activeLightboxIndex !== null && activeLightboxIndex < filteredItems.length - 1 ? handleNext : undefined}
        onPrev={activeLightboxIndex !== null && activeLightboxIndex > 0 ? handlePrev : undefined}
      />
    </>
  );
};
