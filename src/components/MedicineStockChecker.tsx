import React, { useState, useMemo } from 'react';
import { Search, CheckCircle2, AlertTriangle, XCircle, ShoppingBag, Filter, ShieldCheck, Tag } from 'lucide-react';
import medicineData from '../data/medicineStock.json';

export interface MedicineItem {
  id: string;
  name: string;
  brand: string;
  category: string;
  mrp: number;
  discountPrice: number;
  quantity: number;
  expiry: string;
  status: 'Available' | 'Limited Stock' | 'Out of Stock';
  description: string;
}

interface MedicineStockCheckerProps {
  onSelectOrder?: (medicineName: string) => void;
}

export const MedicineStockChecker: React.FC<MedicineStockCheckerProps> = ({ onSelectOrder }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const cats = Array.from(new Set(medicineData.map(item => item.category)));
    return ['All', ...cats];
  }, []);

  const filteredMedicines = useMemo(() => {
    return (medicineData as MedicineItem[]).filter(item => {
      const matchesSearch = 
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const getStatusBadge = (status: MedicineItem['status']) => {
    switch (status) {
      case 'Available':
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Available</span>
          </span>
        );
      case 'Limited Stock':
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>Limited Stock</span>
          </span>
        );
      case 'Out of Stock':
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800 dark:bg-red-950/80 dark:text-red-300 border border-red-300 dark:border-red-800">
            <XCircle className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
            <span>Out of Stock</span>
          </span>
        );
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-8 shadow-xl border border-slate-200 dark:border-slate-800">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-semibold mb-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Live Inventory Database</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Medicine Stock Checker</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Search genuine medicines, health monitors & surgical supplies available in store.
          </p>
        </div>

        {/* Quick Stats Pill */}
        <div className="flex items-center space-x-3 text-xs">
          <div className="px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-center">
            <span className="block font-bold text-slate-900 dark:text-white text-base">{medicineData.length}</span>
            <span className="text-slate-500 dark:text-slate-400">Total Items</span>
          </div>
          <div className="px-3 py-2 bg-emerald-50 dark:bg-emerald-950/50 rounded-xl text-center border border-emerald-200 dark:border-emerald-800">
            <span className="block font-bold text-emerald-700 dark:text-emerald-300 text-base">100%</span>
            <span className="text-emerald-600 dark:text-emerald-400">Verified Stock</span>
          </div>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="space-y-4 mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search medicine name..."
            className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-[#0A8F6A] text-slate-900 dark:text-white"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              Clear
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none text-xs">
          <span className="flex items-center text-slate-500 dark:text-slate-400 whitespace-nowrap font-semibold pr-1">
            <Filter className="w-3.5 h-3.5 mr-1" /> Category:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl whitespace-nowrap font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-[#0A8F6A] text-white shadow-sm'
                  : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Table / Cards */}
      {filteredMedicines.length === 0 ? (
        <div className="text-center py-12 px-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700">
          <p className="text-slate-600 dark:text-slate-400 font-medium text-base mb-2">No matching medicines found for "{searchTerm}"</p>
          <p className="text-xs text-slate-500 dark:text-slate-500 mb-4">You can still request this medicine directly on WhatsApp!</p>
          <button
            onClick={() => onSelectOrder && onSelectOrder(searchTerm)}
            className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow transition-all"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Order "{searchTerm || 'Special Medicine'}" on WhatsApp</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
          {filteredMedicines.map((item) => (
            <div
              key={item.id}
              className="p-5 rounded-2xl bg-slate-50/70 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 hover:border-emerald-500 dark:hover:border-emerald-500 transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/80 px-2 py-0.5 rounded-md">
                      {item.category}
                    </span>
                    <h4 className="font-bold text-slate-900 dark:text-white text-base mt-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {item.name}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                      Brand: {item.brand}
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    {getStatusBadge(item.status)}
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 my-2">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-700/60 flex items-center justify-between mt-2">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                      ₹{item.discountPrice.toFixed(2)}
                    </span>
                    {item.mrp > item.discountPrice && (
                      <span className="text-xs text-slate-400 line-through">
                        MRP ₹{item.mrp.toFixed(2)}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Expiry: <span className="font-semibold text-slate-700 dark:text-slate-300">{item.expiry}</span>
                  </p>
                </div>

                <button
                  onClick={() => onSelectOrder && onSelectOrder(item.name)}
                  className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-[#0A8F6A] hover:opacity-90 text-white font-semibold text-xs shadow-sm transition-all active:scale-95"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Order Now</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
