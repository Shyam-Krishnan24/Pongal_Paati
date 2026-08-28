import React, { useState } from 'react';
import { CartItem, Coupon } from '../types';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Tag, Check, Sparkles } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onProceedToCheckout: () => void;
  appliedCoupon: Coupon | null;
  onApplyCoupon: (code: string) => { success: boolean; message: string };
  onRemoveCoupon: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  appliedCoupon,
  onApplyCoupon,
  onRemoveCoupon
}) => {
  const [couponInput, setCouponInput] = useState('');
  const [couponMessage, setCouponMessage] = useState<{ text: string; isError: boolean } | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);
  const discount = appliedCoupon ? Math.round((subtotal * appliedCoupon.discountPercent) / 100) : 0;
  const deliveryFee = subtotal > 999 || subtotal === 0 ? 0 : 50;
  const total = Math.max(0, subtotal - discount + deliveryFee);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = onApplyCoupon(couponInput.trim());
    setCouponMessage({ text: res.message, isError: !res.success });
    if (res.success) {
      setCouponInput('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#fbf9f5] shadow-2xl flex flex-col border-l border-[#e4e2de]">
          {/* Drawer Header */}
          <div className="p-5 border-b border-[#e4e2de] flex items-center justify-between bg-[#f5f3ef]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#4a2c2a] text-white flex items-center justify-center">
                <ShoppingBag className="w-4 h-4 text-[#fed65b]" />
              </div>
              <div>
                <h3 className="font-headline text-xl font-bold text-[#321716]">Your Basket</h3>
                <p className="text-xs text-[#827472]">
                  {items.reduce((acc, i) => acc + i.quantity, 0)} traditional specialties
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-[#504443] hover:text-[#321716] hover:bg-[#eae8e4] rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          <div className="bg-[#efeeea] px-5 py-2.5 border-b border-[#e4e2de] text-xs">
            {subtotal >= 999 ? (
              <div className="flex items-center gap-2 text-[#153c0c] font-medium">
                <Sparkles className="w-4 h-4 text-[#735c00]" />
                <span>You’ve unlocked <strong>Free Dispatch</strong> on this order!</span>
              </div>
            ) : (
              <div>
                <div className="flex justify-between text-[#504443] mb-1 font-medium">
                  <span>Add ₹{999 - subtotal} more for Free Delivery</span>
                  <span>{Math.round((subtotal / 999) * 100)}%</span>
                </div>
                <div className="w-full bg-[#dbdad6] rounded-full h-1.5 overflow-hidden">
                  <div 
                    className="bg-[#4a2c2a] h-full rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(100, (subtotal / 999) * 100)}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-16 px-4 space-y-4">
                <div className="w-20 h-20 rounded-full bg-[#efeeea] flex items-center justify-center mx-auto text-[#827472]">
                  <ShoppingBag className="w-10 h-10 stroke-1" />
                </div>
                <div>
                  <h4 className="font-headline text-lg font-bold text-[#321716]">Your basket is empty</h4>
                  <p className="text-xs text-[#827472] mt-1 max-w-xs mx-auto">
                    Explore our kitchen menu to add fresh Sakkarai Pongal, ghee sweets, and festival specials.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 bg-[#4a2c2a] text-white text-xs font-semibold rounded-full hover:bg-[#321716] transition-colors"
                >
                  Explore Kitchen Menu
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3.5 p-3 rounded-xl bg-white border border-[#e4e2de] soft-shadow"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg shrink-0 border border-[#e4e2de]"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-headline text-base font-bold text-[#321716] leading-tight truncate">
                          {item.name}
                        </h4>
                        <span className="inline-block text-[11px] font-semibold text-[#735c00] bg-[#fed65b]/20 px-2 py-0.5 rounded-full mt-0.5">
                          {item.selectedWeight}
                        </span>
                      </div>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-[#827472] hover:text-[#ba1a1a] p-1 transition-colors"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-1 border-t border-[#f5f3ef]">
                      <div className="flex items-center border border-[#e4e2de] rounded-lg bg-[#fbf9f5] overflow-hidden">
                        <button
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="p-1.5 text-[#504443] hover:bg-[#eae8e4] transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-bold text-[#321716]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="p-1.5 text-[#504443] hover:bg-[#eae8e4] transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="font-headline text-base font-bold text-[#4a2c2a]">
                        ₹{item.unitPrice * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Cart Footer */}
          {items.length > 0 && (
            <div className="p-5 border-t border-[#e4e2de] bg-[#f5f3ef] space-y-4">
              {/* Promo code input */}
              <div>
                {appliedCoupon ? (
                  <div className="flex items-center justify-between bg-[#153c0c]/10 border border-[#153c0c]/20 px-3 py-2 rounded-lg text-xs">
                    <div className="flex items-center gap-2 text-[#153c0c] font-medium">
                      <Tag className="w-3.5 h-3.5" />
                      <span>Code <strong>{appliedCoupon.code}</strong> applied ({appliedCoupon.discountPercent}% OFF)</span>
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
                      placeholder="Coupon (e.g. PONGALFEST)"
                      className="flex-1 bg-white border border-[#d4c3c1] rounded-lg px-3 py-2 text-xs uppercase font-medium tracking-wider focus:outline-none focus:border-[#4a2c2a]"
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

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-[#504443] border-t border-[#e4e2de] pt-3">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#1b1c1a]">₹{subtotal}</span>
                </div>
                {appliedCoupon && (
                  <div className="flex justify-between text-[#153c0c] font-medium">
                    <span>Festival Discount ({appliedCoupon.discountPercent}%)</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery Charges</span>
                  <span>
                    {deliveryFee === 0 ? (
                      <span className="text-[#153c0c] font-semibold">FREE</span>
                    ) : (
                      `₹${deliveryFee}`
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#321716] pt-2 border-t border-[#e4e2de]">
                  <span>Total Amount</span>
                  <span className="font-headline text-lg font-bold text-[#4a2c2a]">₹{total}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                id="cart-proceed-checkout-btn"
                onClick={() => {
                  onClose();
                  onProceedToCheckout();
                }}
                className="w-full py-3.5 px-4 bg-[#4a2c2a] hover:bg-[#321716] text-white font-semibold rounded-xl flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4 text-[#fed65b]" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
