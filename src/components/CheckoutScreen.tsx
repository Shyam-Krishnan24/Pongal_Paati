import React, { useState } from 'react';
import { CartItem, Coupon, DeliveryAddress, DeliveryMethod, PaymentMethodType, Order } from '../types';
import { 
  ShieldCheck, 
  Truck, 
  CreditCard, 
  QrCode, 
  Banknote, 
  Building, 
  Sparkles, 
  ArrowLeft, 
  CheckCircle2, 
  Lock, 
  Tag, 
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface CheckoutScreenProps {
  items: CartItem[];
  appliedCoupon: Coupon | null;
  onApplyCoupon: (code: string) => { success: boolean; message: string };
  onRemoveCoupon: () => void;
  onPlaceOrder: (order: Order) => void;
  onBackToShopping: () => void;
}

export const CheckoutScreen: React.FC<CheckoutScreenProps> = ({
  items,
  appliedCoupon,
  onApplyCoupon,
  onRemoveCoupon,
  onPlaceOrder,
  onBackToShopping
}) => {
  const [step, setStep] = useState<number>(1);
  const [address, setAddress] = useState<DeliveryAddress>({
    fullName: 'Anita Lakshmi',
    mobileNumber: '+91 98401 23456',
    building: 'No. 14, Karpagam Avenue',
    street: 'R.A. Puram, Mylapore',
    city: 'Chennai',
    state: 'Tamil Nadu',
    pincode: '600028',
    landmark: 'Near Kapaleeshwarar Temple West Gate'
  });

  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('standard');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('upi');
  const [couponInput, setCouponInput] = useState('');
  const [couponMessage, setCouponMessage] = useState<{ text: string; isError: boolean } | null>(null);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  const subtotal = items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);
  const discount = appliedCoupon ? Math.round((subtotal * appliedCoupon.discountPercent) / 100) : 0;
  
  let deliveryCharge = 0;
  if (deliveryMethod === 'standard') {
    deliveryCharge = subtotal >= 999 ? 0 : 50;
  } else if (deliveryMethod === 'express') {
    deliveryCharge = 120;
  } else if (deliveryMethod === 'festival-slot') {
    deliveryCharge = 150;
  }

  const tax = Math.round((subtotal - discount) * 0.05); // 5% GST on sweets
  const grandTotal = Math.max(0, subtotal - discount + deliveryCharge + tax);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = onApplyCoupon(couponInput.trim());
    setCouponMessage({ text: res.message, isError: !res.success });
    if (res.success) setCouponInput('');
  };

  const handleCompleteOrder = () => {
    const newOrder: Order = {
      id: `#ORD-${Math.floor(100 + Math.random() * 900)}`,
      customerName: address.fullName,
      email: 'customer@pongalpaati.com',
      phone: address.mobileNumber,
      address: `${address.building}, ${address.street}`,
      city: address.city,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      amount: grandTotal,
      status: 'Pending',
      items: items.map(item => ({
        productName: item.name,
        weight: item.selectedWeight,
        qty: item.quantity,
        price: item.unitPrice * item.quantity
      }))
    };

    onPlaceOrder(newOrder);
    setCompletedOrder(newOrder);

    // Fire festive confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#fed65b', '#4a2c2a', '#745c00', '#153c0c']
      });
    } catch {
      // ignore in iframe fallback
    }
  };

  if (completedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center space-y-8">
        <div className="w-20 h-20 rounded-full bg-[#153c0c]/10 text-[#153c0c] flex items-center justify-center mx-auto border border-[#153c0c]/30">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#fed65b]/20 text-[#745c00] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Order Confirmed & Sacred Preparation Slotted</span>
          </div>
          <h1 className="font-headline text-3xl sm:text-4xl font-extrabold text-[#321716]">
            Vanakkam! Your Order {completedOrder.id} is Placed
          </h1>
          <p className="text-sm text-[#504443] max-w-md mx-auto">
            Paati and our temple kitchen artisans are preparing your fresh batch. We will notify you when it leaves Kumbakonam.
          </p>
        </div>

        {/* Order Details Receipt Box */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#e4e2de] text-left space-y-4 soft-shadow">
          <div className="flex justify-between items-center pb-4 border-b border-[#f5f3ef]">
            <div>
              <span className="text-xs text-[#827472]">Delivery To:</span>
              <p className="font-bold text-sm text-[#321716]">{completedOrder.customerName}</p>
              <p className="text-xs text-[#504443]">{completedOrder.address}, {completedOrder.city}</p>
            </div>
            <div className="text-right">
              <span className="text-xs text-[#827472]">Total Paid:</span>
              <p className="font-headline text-2xl font-bold text-[#4a2c2a]">₹{completedOrder.amount}</p>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase text-[#827472] tracking-wider">Ordered Items:</h4>
            {completedOrder.items.map((it, idx) => (
              <div key={idx} className="flex justify-between text-xs text-[#321716]">
                <span>{it.qty}x {it.productName} ({it.weight})</span>
                <span className="font-semibold">₹{it.price}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-4 pt-4">
          <button
            onClick={onBackToShopping}
            className="px-8 py-3.5 bg-[#4a2c2a] hover:bg-[#321716] text-white font-bold text-xs rounded-full shadow-md transition-all"
          >
            Continue Exploring Delicacies
          </button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="font-headline text-2xl font-bold text-[#321716]">Your Basket is Empty</h2>
        <p className="text-xs text-[#827472]">Please add items from the menu before proceeding to checkout.</p>
        <button
          onClick={onBackToShopping}
          className="px-6 py-3 bg-[#4a2c2a] text-white text-xs font-semibold rounded-full"
        >
          Browse Kitchen Menu
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Back button and title */}
      <div className="flex items-center gap-4">
        <button
          onClick={onBackToShopping}
          className="p-2 rounded-full bg-[#efeeea] hover:bg-[#eae8e4] text-[#321716] transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="font-headline text-3xl font-extrabold text-[#321716]">
            Secure Checkout
          </h1>
          <p className="text-xs text-[#827472]">Complete your delivery details and choose payment</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Left Forms */}
        <div className="lg:col-span-7 space-y-8">
          {/* Step 1: Delivery Address */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#e4e2de] soft-shadow space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#4a2c2a] text-white flex items-center justify-center font-bold text-xs">
                  1
                </div>
                <h3 className="font-headline text-xl font-bold text-[#321716]">
                  Delivery Address
                </h3>
              </div>
              <span className="text-xs text-[#153c0c] font-medium flex items-center gap-1">
                <Lock className="w-3.5 h-3.5" /> Direct Kitchen Dispatch
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-[#504443] block mb-1">Full Name</label>
                <input
                  type="text"
                  value={address.fullName}
                  onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                  className="w-full bg-[#fbf9f5] border border-[#d4c3c1] rounded-xl px-3.5 py-2.5 text-xs text-[#1b1c1a] focus:outline-none focus:border-[#4a2c2a]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#504443] block mb-1">Mobile Number</label>
                <input
                  type="text"
                  value={address.mobileNumber}
                  onChange={(e) => setAddress({ ...address, mobileNumber: e.target.value })}
                  className="w-full bg-[#fbf9f5] border border-[#d4c3c1] rounded-xl px-3.5 py-2.5 text-xs text-[#1b1c1a] focus:outline-none focus:border-[#4a2c2a]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-[#504443] block mb-1">Flat, House No., Building Name</label>
                <input
                  type="text"
                  value={address.building}
                  onChange={(e) => setAddress({ ...address, building: e.target.value })}
                  className="w-full bg-[#fbf9f5] border border-[#d4c3c1] rounded-xl px-3.5 py-2.5 text-xs text-[#1b1c1a] focus:outline-none focus:border-[#4a2c2a]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-[#504443] block mb-1">Street, Locality, Area</label>
                <input
                  type="text"
                  value={address.street}
                  onChange={(e) => setAddress({ ...address, street: e.target.value })}
                  className="w-full bg-[#fbf9f5] border border-[#d4c3c1] rounded-xl px-3.5 py-2.5 text-xs text-[#1b1c1a] focus:outline-none focus:border-[#4a2c2a]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#504443] block mb-1">City</label>
                <input
                  type="text"
                  value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  className="w-full bg-[#fbf9f5] border border-[#d4c3c1] rounded-xl px-3.5 py-2.5 text-xs text-[#1b1c1a] focus:outline-none focus:border-[#4a2c2a]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#504443] block mb-1">Pincode</label>
                <input
                  type="text"
                  value={address.pincode}
                  onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                  className="w-full bg-[#fbf9f5] border border-[#d4c3c1] rounded-xl px-3.5 py-2.5 text-xs text-[#1b1c1a] focus:outline-none focus:border-[#4a2c2a]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-[#504443] block mb-1">Landmark</label>
                <input
                  type="text"
                  value={address.landmark}
                  onChange={(e) => setAddress({ ...address, landmark: e.target.value })}
                  className="w-full bg-[#fbf9f5] border border-[#d4c3c1] rounded-xl px-3.5 py-2.5 text-xs text-[#1b1c1a] focus:outline-none focus:border-[#4a2c2a]"
                />
              </div>
            </div>
          </div>

          {/* Step 2: Delivery Option */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#e4e2de] soft-shadow space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#4a2c2a] text-white flex items-center justify-center font-bold text-xs">
                2
              </div>
              <h3 className="font-headline text-xl font-bold text-[#321716]">
                Delivery Speed & Packaging
              </h3>
            </div>

            <div className="space-y-3">
              <label 
                className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  deliveryMethod === 'standard'
                    ? 'border-[#4a2c2a] bg-[#fbf9f5]'
                    : 'border-[#e4e2de] hover:border-[#d4c3c1]'
                }`}
                onClick={() => setDeliveryMethod('standard')}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="deliveryMethod"
                    checked={deliveryMethod === 'standard'}
                    onChange={() => setDeliveryMethod('standard')}
                    className="accent-[#4a2c2a]"
                  />
                  <div>
                    <span className="block text-xs font-bold text-[#321716]">
                      Standard Express (Fresh Morning Batch)
                    </span>
                    <span className="block text-[11px] text-[#827472]">
                      Dispatched within 24 hours in insulated earthen tins
                    </span>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#4a2c2a]">
                  {subtotal >= 999 ? 'FREE' : '₹50'}
                </span>
              </label>

              <label 
                className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  deliveryMethod === 'festival-slot'
                    ? 'border-[#4a2c2a] bg-[#fbf9f5]'
                    : 'border-[#e4e2de] hover:border-[#d4c3c1]'
                }`}
                onClick={() => setDeliveryMethod('festival-slot')}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="deliveryMethod"
                    checked={deliveryMethod === 'festival-slot'}
                    onChange={() => setDeliveryMethod('festival-slot')}
                    className="accent-[#4a2c2a]"
                  />
                  <div>
                    <span className="block text-xs font-bold text-[#321716]">
                      Auspicious Morning Slot (6:00 AM - 8:00 AM)
                    </span>
                    <span className="block text-[11px] text-[#827472]">
                      Prepared at Brahmamuhurtham for poojas and festivities
                    </span>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#4a2c2a]">₹150</span>
              </label>
            </div>
          </div>

          {/* Step 3: Payment Method */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#e4e2de] soft-shadow space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#4a2c2a] text-white flex items-center justify-center font-bold text-xs">
                3
              </div>
              <h3 className="font-headline text-xl font-bold text-[#321716]">
                Payment Method
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('upi')}
                className={`p-4 rounded-xl border-2 text-left flex items-start gap-3 transition-all ${
                  paymentMethod === 'upi'
                    ? 'border-[#4a2c2a] bg-[#fbf9f5]'
                    : 'border-[#e4e2de] hover:border-[#d4c3c1]'
                }`}
              >
                <QrCode className="w-5 h-5 text-[#735c00] shrink-0" />
                <div>
                  <span className="block text-xs font-bold text-[#321716]">UPI / Instant QR</span>
                  <span className="block text-[11px] text-[#827472]">Google Pay, PhonePe, Paytm</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-4 rounded-xl border-2 text-left flex items-start gap-3 transition-all ${
                  paymentMethod === 'card'
                    ? 'border-[#4a2c2a] bg-[#fbf9f5]'
                    : 'border-[#e4e2de] hover:border-[#d4c3c1]'
                }`}
              >
                <CreditCard className="w-5 h-5 text-[#735c00] shrink-0" />
                <div>
                  <span className="block text-xs font-bold text-[#321716]">Credit / Debit Card</span>
                  <span className="block text-[11px] text-[#827472]">Visa, Mastercard, RuPay</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('netbanking')}
                className={`p-4 rounded-xl border-2 text-left flex items-start gap-3 transition-all ${
                  paymentMethod === 'netbanking'
                    ? 'border-[#4a2c2a] bg-[#fbf9f5]'
                    : 'border-[#e4e2de] hover:border-[#d4c3c1]'
                }`}
              >
                <Building className="w-5 h-5 text-[#735c00] shrink-0" />
                <div>
                  <span className="block text-xs font-bold text-[#321716]">Net Banking</span>
                  <span className="block text-[11px] text-[#827472]">All major Indian banks</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('cod')}
                className={`p-4 rounded-xl border-2 text-left flex items-start gap-3 transition-all ${
                  paymentMethod === 'cod'
                    ? 'border-[#4a2c2a] bg-[#fbf9f5]'
                    : 'border-[#e4e2de] hover:border-[#d4c3c1]'
                }`}
              >
                <Banknote className="w-5 h-5 text-[#735c00] shrink-0" />
                <div>
                  <span className="block text-xs font-bold text-[#321716]">Cash on Delivery</span>
                  <span className="block text-[11px] text-[#827472]">Pay upon arrival</span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#e4e2de] soft-shadow space-y-6 sticky top-28">
            <h3 className="font-headline text-2xl font-bold text-[#321716] pb-4 border-b border-[#f5f3ef]">
              Order Summary
            </h3>

            {/* Items review */}
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.id} className="flex items-center justify-between text-xs gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-10 h-10 rounded-lg object-cover border border-[#e4e2de] shrink-0"
                    />
                    <div className="truncate">
                      <p className="font-bold text-[#321716] truncate">{item.name}</p>
                      <p className="text-[10px] text-[#827472]">{item.selectedWeight} × {item.quantity}</p>
                    </div>
                  </div>
                  <span className="font-bold text-[#4a2c2a] shrink-0">
                    ₹{item.unitPrice * item.quantity}
                  </span>
                </div>
              ))}
            </div>

            {/* Promo Code Input */}
            <div className="pt-2">
              {appliedCoupon ? (
                <div className="flex items-center justify-between bg-[#153c0c]/10 border border-[#153c0c]/20 px-3 py-2 rounded-lg text-xs">
                  <div className="flex items-center gap-2 text-[#153c0c] font-medium">
                    <Tag className="w-3.5 h-3.5" />
                    <span><strong>{appliedCoupon.code}</strong> ({appliedCoupon.discountPercent}% OFF)</span>
                  </div>
                  <button
                    onClick={onRemoveCoupon}
                    className="text-[#ba1a1a] hover:underline font-semibold text-[11px]"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    placeholder="Coupon Code"
                    className="flex-1 bg-[#fbf9f5] border border-[#d4c3c1] rounded-lg px-3 py-2 text-xs uppercase font-semibold focus:outline-none focus:border-[#4a2c2a]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#4a2c2a] text-white text-xs font-semibold rounded-lg hover:bg-[#321716] transition-colors"
                  >
                    Apply
                  </button>
                </form>
              )}
              {couponMessage && (
                <p className={`text-[11px] mt-1 font-medium ${couponMessage.isError ? 'text-[#ba1a1a]' : 'text-[#153c0c]'}`}>
                  {couponMessage.text}
                </p>
              )}
            </div>

            {/* Calculations Breakdown */}
            <div className="space-y-2 text-xs text-[#504443] border-t border-[#f5f3ef] pt-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-[#1b1c1a]">₹{subtotal}</span>
              </div>
              {appliedCoupon && (
                <div className="flex justify-between text-[#153c0c] font-medium">
                  <span>Festival Discount</span>
                  <span>-₹{discount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Delivery & Handling</span>
                <span>{deliveryCharge === 0 ? <strong className="text-[#153c0c]">FREE</strong> : `₹${deliveryCharge}`}</span>
              </div>
              <div className="flex justify-between">
                <span>GST (5% Tax)</span>
                <span>₹{tax}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#321716] pt-3 border-t border-[#e4e2de]">
                <span>Total Amount</span>
                <span className="font-headline text-2xl font-bold text-[#4a2c2a]">₹{grandTotal}</span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              id="place-order-final-btn"
              onClick={handleCompleteOrder}
              className="w-full py-4 px-6 bg-[#4a2c2a] hover:bg-[#321716] text-white font-bold text-sm rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4 text-[#fed65b]" />
              <span>Place Order & Pay ₹{grandTotal}</span>
            </button>

            {/* Guarantees */}
            <div className="pt-2 space-y-2 text-[11px] text-[#827472] text-center">
              <p>🔒 256-Bit Bank-Grade Secure Payment</p>
              <p>🌱 Prepared strictly under satvik hygienic conditions</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
