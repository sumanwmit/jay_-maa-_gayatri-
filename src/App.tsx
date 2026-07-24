import React, { Suspense, lazy, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingControls } from './components/FloatingControls';
import { WhatsAppOrderModal } from './components/WhatsAppOrderModal';

// Lazy load the 5 required React pages
const Home = lazy(() => import('./pages/Home').then(m => ({ default: m.Home })));
const About = lazy(() => import('./pages/About').then(m => ({ default: m.About })));
const Services = lazy(() => import('./pages/Services').then(m => ({ default: m.Services })));
const Gallery = lazy(() => import('./pages/Gallery').then(m => ({ default: m.Gallery })));
const Contact = lazy(() => import('./pages/Contact').then(m => ({ default: m.Contact })));

// Loading Spinner Component
const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-slate-50 dark:bg-slate-900 transition-colors">
    <div className="flex flex-col items-center space-y-3">
      <div className="w-10 h-10 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin"></div>
      <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Loading Jay Maa Gayatri Medical Hall...</span>
    </div>
  </div>
);

// Component to scroll page to top on route navigation
function ScrollToTopOnNavigate() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);
  const [prefilledMedicine, setPrefilledMedicine] = useState('');

  const handleOpenWhatsAppModal = (medicineName: string = '') => {
    setPrefilledMedicine(medicineName);
    setIsWhatsAppModalOpen(true);
  };

  const handleCloseWhatsAppModal = () => {
    setIsWhatsAppModalOpen(false);
    setPrefilledMedicine('');
  };

  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTopOnNavigate />
        <div className="min-h-screen flex flex-col bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors font-sans antialiased">
          {/* Global Sticky Navbar */}
          <Navbar onOpenWhatsAppModal={() => handleOpenWhatsAppModal('')} />

          {/* Main Page Routing with Suspense */}
          <main className="flex-1">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<Home onOpenWhatsAppModal={handleOpenWhatsAppModal} />} />
                <Route path="/about" element={<About onOpenWhatsAppModal={() => handleOpenWhatsAppModal('')} />} />
                <Route path="/services" element={<Services onOpenWhatsAppModal={handleOpenWhatsAppModal} />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/contact" element={<Contact onOpenWhatsAppModal={() => handleOpenWhatsAppModal('')} />} />
                {/* Fallback route back to Home */}
                <Route path="*" element={<Home onOpenWhatsAppModal={handleOpenWhatsAppModal} />} />
              </Routes>
            </Suspense>
          </main>

          {/* Floating Action Controls */}
          <FloatingControls onOpenWhatsAppModal={() => handleOpenWhatsAppModal('')} />

          {/* Global WhatsApp Order Form Modal */}
          <WhatsAppOrderModal
            isOpen={isWhatsAppModalOpen}
            onClose={handleCloseWhatsAppModal}
            prefilledMedicine={prefilledMedicine}
          />

          {/* Global Footer with Tracking Script */}
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
