import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Phone, MessageSquare, Sun, Moon, Menu, X, Clock, MapPin, Pill, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/pharmacyData';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  onOpenWhatsAppModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenWhatsAppModal }) => {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services & Stock', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact Us', path: '/contact' }
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors shadow-xs">
      {/* Top Bar / Emergency Header */}
      <div className="hidden lg:block bg-emerald-800 dark:bg-emerald-950 text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-300" />
              <span>{BUSINESS_INFO.fullAddress}</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <Clock className="w-3.5 h-3.5 text-emerald-300" />
              <span>Mon-Sat: 7:00 AM - 10:00 PM | Sun: 8:00 AM - 8:00 PM</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1 font-semibold text-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>100% Genuine Medicines Guaranteed</span>
            </span>
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="inline-flex items-center space-x-1 font-bold bg-emerald-700 hover:bg-emerald-600 px-2.5 py-0.5 rounded-full text-white transition-colors"
            >
              <Phone className="w-3 h-3" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand Name */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-lg bg-[#0A8F6A] flex items-center justify-center text-white font-bold text-xl shadow-sm group-hover:scale-105 transition-transform">
              G
            </div>
            <div>
              <span className="block font-bold text-lg text-slate-900 dark:text-white leading-tight uppercase tracking-tight">
                Jay Maa Gayatri
              </span>
              <span className="block text-[10px] text-[#0A8F6A] font-semibold uppercase tracking-[0.2em]">
                Medical Hall
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `px-3 py-2 text-sm font-medium transition-all ${
                    isActive
                      ? 'text-[#0A8F6A] border-b-2 border-[#0A8F6A] font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#0A8F6A]'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Action Buttons & Dark Mode */}
          <div className="hidden sm:flex items-center space-x-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors"
              aria-label="Toggle Theme"
              title="Toggle Dark/Light Mode"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>

            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="bg-slate-900 text-white px-5 py-2 rounded-full text-xs font-semibold hover:bg-slate-800 transition-colors"
            >
              Emergency Call
            </a>

            <button
              onClick={onOpenWhatsAppModal}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-[#0A8F6A] hover:bg-[#087859] text-white font-semibold text-xs shadow-sm transition-all active:scale-95"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Order</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex sm:hidden items-center space-x-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 pt-2 pb-6 space-y-3 animate-in slide-in-from-top-2">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl text-base font-semibold transition-all ${
                    isActive
                      ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/80'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenWhatsAppModal();
              }}
              className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl bg-emerald-600 text-white font-semibold text-sm shadow-md"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Medicine Order</span>
            </button>

            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-semibold text-sm"
            >
              <Phone className="w-4 h-4 text-emerald-600" />
              <span>Call Store: {BUSINESS_INFO.phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
