import React from 'react';
import { ViewType } from '../types';
import { Sparkles, Heart, Award, Flame, Leaf, ArrowRight } from 'lucide-react';

interface StoryScreenProps {
  onNavigate: (view: ViewType) => void;
}

export const StoryScreen: React.FC<StoryScreenProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Top Heritage Story Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fed65b]/20 text-[#745c00] text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Heirloom Kumbakonam Roots Since 1954</span>
        </div>
        <h1 className="font-headline text-4xl sm:text-5xl font-extrabold text-[#321716] leading-tight">
          A Legacy Cooked Over Seven Decades
        </h1>
        <p className="text-base text-[#504443] leading-relaxed">
          How Paati Kamalam’s temple street kitchen transformed sacred South Indian harvest rituals into an enduring gift of family love.
        </p>
      </div>

      {/* Main Visual Story Block */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 relative">
          <div className="rounded-3xl overflow-hidden border border-[#e4e2de] shadow-xl">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDE5AVhuqj7PACAed6xJczms3bmTuKeeVkVv42t6aM0EFnIs9hos2i3qrG0F6l02qMD2-3861MBnzSC2h4gdJX8FKPLtyEnJh-hELhDRl6EQviqAmjxvSG0AK0A4DSc3fQ61dYiJs1frnm9LX78gHMC3D4oLuZmMJtElkipt6x8FXEwLbvJn_NGkWfBMAtNJq4Ax19iaNYCjn9DCdKjdQSeC99NzwPpbkC9Sr3TWNLerzyHAqT74Zc2mQ"
              alt="Paati Kamalam cooking Sakkarai Pongal"
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-[#4a2c2a] text-white p-5 rounded-2xl shadow-xl max-w-xs hidden sm:block">
            <p className="font-headline text-base italic text-[#fed65b]">
              "Cooking is not merely a recipe; it is a sacred offering to the senses."
            </p>
            <span className="text-[11px] text-[#d4c3c1] block mt-1">— Paati Kamalam</span>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6 text-sm text-[#504443] leading-relaxed">
          <h2 className="font-headline text-3xl font-bold text-[#321716]">
            The Secret of Bronze Uruli & Firewood
          </h2>
          <p>
            In the delta town of Kumbakonam, renowned for sacred temples and brass craftsmanship, Paati began cooking festive Sakkarai Pongal for village gatherings during Thai Pongal. 
          </p>
          <p>
            Unlike modern commercial sweets that rely on refined white sugar and industrial emulsifiers, Paati’s recipe insists on three uncompromised principles:
          </p>
          
          <div className="space-y-3 pt-2">
            <div className="p-3.5 bg-white rounded-xl border border-[#e4e2de] soft-shadow flex items-start gap-3">
              <Flame className="w-4 h-4 text-[#745c00] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#321716] block text-xs">Unrefined Palm Jaggery</strong>
                <span className="text-xs text-[#827472]">Sourced directly from Palmyra farmers in southern Tamil Nadu for mineral-rich caramel undertones.</span>
              </div>
            </div>

            <div className="p-3.5 bg-white rounded-xl border border-[#e4e2de] soft-shadow flex items-start gap-3">
              <Heart className="w-4 h-4 text-[#745c00] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#321716] block text-xs">A2 Desi Cow Bilona Ghee</strong>
                <span className="text-xs text-[#827472]">Slow-churned using traditional wooden bilona methods to preserve vitamins and golden nutty aroma.</span>
              </div>
            </div>

            <div className="p-3.5 bg-white rounded-xl border border-[#e4e2de] soft-shadow flex items-start gap-3">
              <Leaf className="w-4 h-4 text-[#745c00] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#321716] block text-xs">Sacred Pachai Karpooram & Saffron</strong>
                <span className="text-xs text-[#827472]">Natural edible camphor and Kashmiri saffron filaments creating an unmistakable temple prasadam bouquet.</span>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <button
              onClick={() => onNavigate('menu')}
              className="px-7 py-3.5 bg-[#4a2c2a] hover:bg-[#321716] text-white font-semibold text-xs rounded-full inline-flex items-center gap-2 transition-all shadow-md"
            >
              <span>Taste Paati's Creation</span>
              <ArrowRight className="w-4 h-4 text-[#fed65b]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
