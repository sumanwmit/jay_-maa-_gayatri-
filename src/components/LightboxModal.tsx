import React from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { GalleryItem } from '../data/pharmacyData';

interface LightboxModalProps {
  item: GalleryItem | null;
  onClose: () => void;
  onNext?: () => void;
  onPrev?: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  item,
  onClose,
  onNext,
  onPrev
}) => {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-in fade-in">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 text-white bg-slate-800/80 hover:bg-slate-800 rounded-full transition-colors z-50"
        aria-label="Close lightbox"
      >
        <X className="w-6 h-6" />
      </button>

      {onPrev && (
        <button
          onClick={onPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-3 text-white bg-slate-800/80 hover:bg-slate-800 rounded-full transition-colors z-50"
          aria-label="Previous photo"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      {onNext && (
        <button
          onClick={onNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-3 text-white bg-slate-800/80 hover:bg-slate-800 rounded-full transition-colors z-50"
          aria-label="Next photo"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}

      <div className="max-w-4xl w-full bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
        <div className="relative aspect-video max-h-[70vh] bg-black flex items-center justify-center">
          <img
            src={item.imageUrl}
            alt={item.title}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="p-5 text-white flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded-md mb-1 inline-block">
              {item.category}
            </span>
            <h3 className="text-lg font-bold">{item.title}</h3>
            <p className="text-xs text-slate-400 mt-1">{item.caption}</p>
          </div>

          <div className="text-xs text-slate-500 hidden sm:block">
            Jay Maa Gayatri Medical Hall • Shakurabad
          </div>
        </div>
      </div>
    </div>
  );
};
