import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, User, ShoppingBag, Menu, X, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { useCart } from '../context/CartContext';
import CartDrawer from './CartDrawer';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = React.useState(false);
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);
  const [isCartOpen, setIsCartOpen] = React.useState(false);
  const { totalItems } = useCart();
  const location = useLocation();

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.plants'), path: '/plants' },
    { name: t('nav.animals'), path: '/animals' },
    { name: t('nav.accessories'), path: '/accessories' },
    { name: t('nav.about'), path: '/about' },
  ];

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'ar' : 'en';
    i18n.changeLanguage(newLang);
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-surface sticky top-0 z-50 transition-colors duration-300 border-b border-outline-variant/20">
      <div className="flex justify-between items-center w-full px-8 py-4 max-w-screen-2xl mx-auto">
        <Link to="/" className="text-2xl font-bold tracking-tight text-primary font-headline">
          {t('hero.title')}
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-all hover:text-primary-container ${
                isActive(link.path)
                  ? 'text-primary border-b-2 border-primary pb-1 font-bold'
                  : 'text-on-surface-variant'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          <button 
            className="flex items-center gap-2 text-primary hover:scale-110 transition-transform text-sm font-bold"
            onClick={toggleLanguage}
          >
            <Globe size={18} />
            <span className="uppercase">{i18n.language === 'en' ? 'AR' : 'EN'}</span>
          </button>
          <button 
            className="text-primary hover:scale-110 transition-transform"
            onClick={() => setIsSearchOpen(true)}
          >
            <Search size={20} />
          </button>
          <button className="text-primary hover:scale-110 transition-transform">
            <User size={20} />
          </button>
          <button 
            className="text-primary hover:scale-110 transition-transform relative"
            onClick={() => setIsCartOpen(true)}
          >
            <ShoppingBag size={20} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {i18n.language === 'ar' ? totalItems.toString().replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[parseInt(d)]) : totalItems}
              </span>
            )}
          </button>
          <button 
            className="md:hidden text-primary"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-primary/95 flex items-center justify-center p-8"
          >
            <button 
              className="absolute top-8 right-8 text-on-primary hover:rotate-90 transition-transform duration-300"
              onClick={() => setIsSearchOpen(false)}
            >
              <X size={40} />
            </button>
            <div className="w-full max-w-3xl">
              <input 
                autoFocus
                type="text" 
                placeholder={t('nav.searchPlaceholder')} 
                className="w-full bg-transparent border-b-4 border-on-primary text-on-primary text-3xl md:text-5xl font-headline focus:outline-none placeholder:text-on-primary/30 pb-4"
              />
              <div className="mt-8 flex flex-wrap gap-4">
                <span className="text-on-primary/60 text-sm font-bold uppercase tracking-widest">{t('nav.trending')}:</span>
                {Object.entries(t('nav.trendingTags', { returnObjects: true })).map(([key, tag]) => (
                  <button key={key} className="text-on-primary hover:underline text-sm font-medium">{tag as string}</button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-surface border-t border-outline-variant/20 overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-lg font-medium ${
                    isActive(link.path) ? 'text-primary font-bold' : 'text-on-surface-variant'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
