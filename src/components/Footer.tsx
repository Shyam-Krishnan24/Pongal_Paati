import React from 'react';
import { ViewType } from '../types';
import { Heart, Sparkles, MapPin, Phone, Mail, Award, CheckCircle2 } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: ViewType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#321716] text-[#e4e2de] border-t border-[#4a2c2a] pt-16 pb-12 relative overflow-hidden kolam-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#4a2c2a]/80">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#fed65b]/20 border border-[#fed65b] flex items-center justify-center">
                <span className="font-headline text-2xl font-bold text-[#fed65b]">பொ</span>
              </div>
              <span className="font-headline text-2xl font-bold tracking-tight text-[#ffdad7]">
                Pongal Paati
              </span>
            </div>
            <p className="text-sm text-[#d4c3c1] leading-relaxed">
              Preserving authentic South Indian culinary heirlooms since 1954. Made with pure ghee, slow-cooked in traditional clay vessels, and delivered fresh to your door.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#fed65b] pt-1">
              <Award className="w-4 h-4" />
              <span>FSSAI Certified Heirloom Kitchen</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-headline text-lg text-[#ffdad7] font-semibold tracking-wide">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-sm text-[#d4c3c1]">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#fed65b] transition-colors"
                >
                  Home & Specials
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('menu')}
                  className="hover:text-[#fed65b] transition-colors"
                >
                  Full Kitchen Menu
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('story')}
                  className="hover:text-[#fed65b] transition-colors"
                >
                  Paati's Story & Heritage
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#fed65b] transition-colors"
                >
                  Purity & Sourcing
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('admin')}
                  className="hover:text-[#fed65b] transition-colors text-xs text-[#fed65b]/80"
                >
                  Admin Management Portal
                </button>
              </li>
            </ul>
          </div>

          {/* Traditional Specialties */}
          <div className="space-y-3">
            <h4 className="font-headline text-lg text-[#ffdad7] font-semibold tracking-wide">
              Our Specialties
            </h4>
            <ul className="space-y-2 text-sm text-[#d4c3c1]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#fed65b]" />
                <span>Classic Sakkarai Pongal</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#fed65b]" />
                <span>Premium Desi Cow Ghee Pongal</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#fed65b]" />
                <span>Nutritious Thinai Millet Pongal</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#fed65b]" />
                <span>Festive Brass Box Gift Sets</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#fed65b]" />
                <span>Traditional Adhirasam & Pickles</span>
              </li>
            </ul>
          </div>

          {/* Contact & Dispatch */}
          <div className="space-y-3">
            <h4 className="font-headline text-lg text-[#ffdad7] font-semibold tracking-wide">
              Kitchen & Contact
            </h4>
            <div className="space-y-2.5 text-sm text-[#d4c3c1]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#fed65b] shrink-0 mt-0.5" />
                <span>#48 Agrahara Street, Kumbakonam & Mylapore, Chennai, Tamil Nadu</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#fed65b] shrink-0" />
                <span>+91 (044) 2498-7654 / +91 98401 23456</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#fed65b] shrink-0" />
                <span>vanakkam@pongalpaati.com</span>
              </div>
              <div className="pt-2 text-xs text-[#ffdad7]/70">
                Fresh preparation dispatch slots: 6:00 AM & 2:00 PM Daily
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#827472]">
          <p>© {new Date().getFullYear()} Pongal Paati Inc. Handcrafted with devotion in Tamil Nadu.</p>
          <div className="flex items-center gap-6">
            <span>Terms of Service</span>
            <span>Privacy Policy</span>
            <span>FSSAI Lic. #12421008000492</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
