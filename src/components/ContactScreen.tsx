import React, { useState } from 'react';
import { ViewType } from '../types';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Sparkles } from 'lucide-react';

interface ContactScreenProps {
  onNavigate: (view: ViewType) => void;
}

export const ContactScreen: React.FC<ContactScreenProps> = ({ onNavigate }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    occasion: 'Festival Catering & Bulk Gifting',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fed65b]/20 text-[#745c00] text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Vanakkam! We'd Love to Hear from You</span>
        </div>
        <h1 className="font-headline text-4xl font-extrabold text-[#321716]">
          Contact Paati's Kitchen
        </h1>
        <p className="text-sm text-[#504443]">
          Reach out for corporate gifting, wedding pooja orders, or custom batch preparation requests.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Information Cards */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-[#e4e2de] soft-shadow space-y-4">
            <h3 className="font-headline text-xl font-bold text-[#321716]">
              Main Kitchen & Dispatch Hubs
            </h3>

            <div className="space-y-3 text-xs text-[#504443]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#745c00] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#321716] block">Kumbakonam Heritage Kitchen:</strong>
                  <span>#48 Agrahara Street, Near Sarangapani Temple, Kumbakonam, TN - 612001</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#745c00] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#321716] block">Chennai Dispatch Center:</strong>
                  <span>#14 South Mada Street, Mylapore, Chennai, TN - 600004</span>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2 border-t border-[#f5f3ef]">
                <Phone className="w-4 h-4 text-[#745c00] shrink-0" />
                <span>+91 (044) 2498-7654 / +91 98401 23456</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#745c00] shrink-0" />
                <span>vanakkam@pongalpaati.com</span>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#745c00] shrink-0" />
                <span>Daily kitchen operations: 5:30 AM – 8:30 PM</span>
              </div>
            </div>
          </div>

          <div className="bg-[#f5f3ef] p-6 rounded-2xl border border-[#e4e2de] space-y-2 kolam-pattern">
            <h4 className="font-headline text-base font-bold text-[#321716]">Bulk & Festival Inquiries</h4>
            <p className="text-xs text-[#504443] leading-relaxed">
              We specialize in custom terracotta pot gift packing for corporate gifting, family poojas, and Diwali/Pongal celebration boxes.
            </p>
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7">
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#e4e2de] soft-shadow">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#153c0c]/10 text-[#153c0c] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-headline text-2xl font-bold text-[#321716]">Message Received!</h3>
                <p className="text-xs text-[#504443] max-w-sm mx-auto">
                  Nandri! Paati's team will contact you directly within 2 hours to confirm your custom request.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 bg-[#4a2c2a] text-white text-xs font-semibold rounded-full"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-headline text-2xl font-bold text-[#321716] pb-2 border-b border-[#f5f3ef]">
                  Send an Inquiry
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-[#504443] block mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Senthil Nathan"
                      className="w-full bg-[#fbf9f5] border border-[#d4c3c1] rounded-xl px-3.5 py-2.5 text-xs text-[#1b1c1a] focus:outline-none focus:border-[#4a2c2a]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-[#504443] block mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@domain.com"
                      className="w-full bg-[#fbf9f5] border border-[#d4c3c1] rounded-xl px-3.5 py-2.5 text-xs text-[#1b1c1a] focus:outline-none focus:border-[#4a2c2a]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-[#504443] block mb-1">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98401 XXXXX"
                      className="w-full bg-[#fbf9f5] border border-[#d4c3c1] rounded-xl px-3.5 py-2.5 text-xs text-[#1b1c1a] focus:outline-none focus:border-[#4a2c2a]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-[#504443] block mb-1">Occasion / Type</label>
                    <select
                      value={formData.occasion}
                      onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
                      className="w-full bg-[#fbf9f5] border border-[#d4c3c1] rounded-xl px-3.5 py-2.5 text-xs text-[#1b1c1a] focus:outline-none focus:border-[#4a2c2a]"
                    >
                      <option value="Festival Catering & Bulk Gifting">Festival Catering & Bulk Gifting</option>
                      <option value="Wedding / Pooja Special Batch">Wedding / Pooja Special Batch</option>
                      <option value="General Question / Feedback">General Question / Feedback</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#504443] block mb-1">Message or Special Requirements</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about the quantity, delivery date, preferred packaging..."
                    className="w-full bg-[#fbf9f5] border border-[#d4c3c1] rounded-xl px-3.5 py-2.5 text-xs text-[#1b1c1a] focus:outline-none focus:border-[#4a2c2a]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#4a2c2a] hover:bg-[#321716] text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <Send className="w-4 h-4 text-[#fed65b]" />
                  <span>Send Inquiry to Kitchen</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
