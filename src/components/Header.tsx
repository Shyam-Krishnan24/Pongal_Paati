import React, { useState } from 'react';
import { ViewType } from '../types';
import { ShoppingBag, Menu, X, ShieldCheck, Heart, Sparkles, ChevronRight } from 'lucide-react';

interface HeaderProps {
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  cartCount,
  onOpenCart
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { label: string; view: ViewType }[] = [
    { label: 'Home', view: 'home' },
    { label: 'Menu', view: 'menu' },
    { label: 'Our Story', view: 'story' },
    { label: 'About', view: 'about' },
    { label: 'Contact', view: 'contact' }
  ];

  const handleNavClick = (view: ViewType) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#fbf9f5]/95 backdrop-blur-md border-b border-[#e4e2de] transition-all">
      {/* Top festival announcement strip */}
      <div className="bg-[#4a2c2a] text-[#ffdad7] text-xs py-1.5 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-[#fed65b]" />
        <span>Freshly prepared daily in bronze & clay pots • Free delivery on festive orders over ₹999</span>
        <span className="hidden md:inline text-[#fed65b] font-semibold underline cursor-pointer ml-1" onClick={() => onNavigate('menu')}>
          Use code PONGALFEST
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <div 
            id="brand-logo"
            onClick={() => handleNavClick('home')}
            className="cursor-pointer flex items-center gap-3 group"
          >
            <div className="w-11 h-11 rounded-full bg-[#fed65b]/20 border border-[#fed65b] flex items-center justify-center text-[#745c00] group-hover:scale-105 transition-transform">
              <span className="font-headline text-2xl font-bold text-[#4a2c2a]">பொ</span>
            </div>
            <div>
              <span className="font-headline text-2xl sm:text-3xl font-bold tracking-tight text-[#321716] group-hover:text-[#4a2c2a] transition-colors">
                Pongal Paati
              </span>
              <span className="block text-[10px] tracking-widest uppercase font-semibold text-[#827472]">
                Digital Heirloom Traditions
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = currentView === link.view;
              return (
                <button
                  key={link.view}
                  id={`nav-link-${link.view}`}
                  onClick={() => handleNavClick(link.view)}
                  className={`text-sm tracking-wide font-medium transition-colors relative py-1 ${
                    isActive
                      ? 'text-[#4a2c2a] font-semibold'
                      : 'text-[#504443] hover:text-[#321716]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#4a2c2a] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Admin Switcher Pill */}
            <button
              id="admin-toggle-btn"
              onClick={() => handleNavClick(currentView === 'admin' ? 'home' : 'admin')}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                currentView === 'admin'
                  ? 'bg-[#4a2c2a] text-white border-[#4a2c2a] shadow-sm'
                  : 'bg-[#f5f3ef] text-[#504443] border-[#e4e2de] hover:bg-[#eae8e4] hover:text-[#321716]'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#735c00]" />
              <span>{currentView === 'admin' ? 'Exit Admin' : 'Admin Portal'}</span>
            </button>

            {/* Cart Button */}
            <button
              id="header-cart-btn"
              onClick={onOpenCart}
              className="relative p-2.5 rounded-full bg-[#efeeea] hover:bg-[#eae8e4] text-[#321716] transition-colors"
              aria-label="Open Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#4a2c2a] text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#fbf9f5] animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-full bg-[#efeeea] text-[#321716]"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#fbf9f5] border-b border-[#e4e2de] px-4 pt-3 pb-6 space-y-3">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.view}
                onClick={() => handleNavClick(link.view)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-base font-medium flex items-center justify-between ${
                  currentView === link.view
                    ? 'bg-[#eae8e4] text-[#321716] font-semibold'
                    : 'text-[#504443] hover:bg-[#efeeea]'
                }`}
              >
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 text-[#827472]" />
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-[#e4e2de]">
            <button
              onClick={() => handleNavClick('admin')}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg bg-[#4a2c2a] text-white text-sm font-semibold"
            >
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#fed65b]" />
                Store Admin Portal
              </span>
              <ChevronRight className="w-4 h-4 text-[#fed65b]" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
