import React from 'react';
import { ViewType } from '../types';
import { Sparkles, ShieldCheck, Heart, Award, CheckCircle2, ArrowRight } from 'lucide-react';

interface AboutScreenProps {
  onNavigate: (view: ViewType) => void;
}

export const AboutScreen: React.FC<AboutScreenProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Top Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fed65b]/20 text-[#745c00] text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Our Uncompromised Principles</span>
        </div>
        <h1 className="font-headline text-4xl sm:text-5xl font-extrabold text-[#321716] leading-tight">
          Purity, Sourcing & Handcrafted Sanctity
        </h1>
        <p className="text-base text-[#504443] leading-relaxed">
          We believe true traditional flavor can never be rushed or industrialized. Discover the pure farm-to-pot standards behind every spoonful of Pongal Paati.
        </p>
      </div>

      {/* 4 Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-[#e4e2de] soft-shadow space-y-3">
          <div className="w-12 h-12 rounded-xl bg-[#fed65b]/20 flex items-center justify-center text-[#745c00]">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="font-headline text-xl font-bold text-[#321716]">100% Satvik Purity</h3>
          <p className="text-xs text-[#504443] leading-relaxed">
            Prepared in a pristine, dedicated kitchen adhering to traditional Vedic cooking rituals and sanctity guidelines.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-[#e4e2de] soft-shadow space-y-3">
          <div className="w-12 h-12 rounded-xl bg-[#fed65b]/20 flex items-center justify-center text-[#745c00]">
            <Heart className="w-6 h-6" />
          </div>
          <h3 className="font-headline text-xl font-bold text-[#321716]">Organic Palm Jaggery</h3>
          <p className="text-xs text-[#504443] leading-relaxed">
            Directly sourced from indigenous Tamil palmyra groves. No chemical clarifiers, refined sugars, or bleaching agents.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-[#e4e2de] soft-shadow space-y-3">
          <div className="w-12 h-12 rounded-xl bg-[#fed65b]/20 flex items-center justify-center text-[#745c00]">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="font-headline text-xl font-bold text-[#321716]">Desi Bilona Cow Ghee</h3>
          <p className="text-xs text-[#504443] leading-relaxed">
            A2 churned golden ghee that imparts genuine depth and authentic nutty warmth to every single batch.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-[#e4e2de] soft-shadow space-y-3">
          <div className="w-12 h-12 rounded-xl bg-[#fed65b]/20 flex items-center justify-center text-[#745c00]">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h3 className="font-headline text-xl font-bold text-[#321716]">Clay & Uruli Vessels</h3>
          <p className="text-xs text-[#504443] leading-relaxed">
            Slow-simmered in heavy cast bronze and clay pots to evenly distribute heat and lock in nutrients.
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-[#f5f3ef] rounded-3xl p-8 sm:p-12 text-center border border-[#e4e2de] space-y-4 max-w-4xl mx-auto kolam-pattern">
        <h2 className="font-headline text-3xl font-bold text-[#321716]">
          Experience Authentic Taste Delivered Fresh
        </h2>
        <p className="text-xs sm:text-sm text-[#504443] max-w-xl mx-auto">
          Orders are prepared in small morning batches to guarantee optimal texture, fragrance, and taste.
        </p>
        <div className="pt-2">
          <button
            onClick={() => onNavigate('menu')}
            className="px-8 py-3.5 bg-[#4a2c2a] hover:bg-[#321716] text-white text-xs font-bold rounded-full inline-flex items-center gap-2 shadow-md transition-all"
          >
            <span>Order from Paati's Kitchen</span>
            <ArrowRight className="w-4 h-4 text-[#fed65b]" />
          </button>
        </div>
      </div>
    </div>
  );
};
