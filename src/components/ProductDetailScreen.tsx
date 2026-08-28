import React, { useState } from 'react';
import { Product, ViewType } from '../types';
import { 
  Star, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowLeft, 
  Check, 
  ShieldCheck, 
  Sparkles, 
  Flame, 
  Leaf, 
  AlertTriangle,
  Truck,
  Heart
} from 'lucide-react';

interface ProductDetailScreenProps {
  product: Product;
  onNavigate: (view: ViewType) => void;
  onAddToCart: (product: Product, weightLabel: string, price: number, quantity: number) => void;
  onBuyNow: (product: Product, weightLabel: string, price: number, quantity: number) => void;
}

export const ProductDetailScreen: React.FC<ProductDetailScreenProps> = ({
  product,
  onNavigate,
  onAddToCart,
  onBuyNow
}) => {
  const [selectedWeight, setSelectedWeight] = useState(
    product.weights.find(w => w.isDefault) || product.weights[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isAddedSuccess, setIsAddedSuccess] = useState(false);

  const images = product.galleryImages && product.galleryImages.length > 0
    ? product.galleryImages
    : [product.image];

  const handleAddToCart = () => {
    onAddToCart(product, selectedWeight.label, selectedWeight.price, quantity);
    setIsAddedSuccess(true);
    setTimeout(() => setIsAddedSuccess(false), 2000);
  };

  const handleBuyNow = () => {
    onBuyNow(product, selectedWeight.label, selectedWeight.price, quantity);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs font-medium text-[#827472]">
        <button 
          onClick={() => onNavigate('home')} 
          className="hover:text-[#4a2c2a] transition-colors"
        >
          Home
        </button>
        <span>/</span>
        <button 
          onClick={() => onNavigate('menu')} 
          className="hover:text-[#4a2c2a] transition-colors"
        >
          Kitchen Menu
        </button>
        <span>/</span>
        <span className="text-[#321716] font-semibold">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Left Column: Visuals & Tradition Story */}
        <div className="lg:col-span-7 space-y-8">
          {/* Main Photo */}
          <div className="rounded-2xl overflow-hidden bg-white border border-[#e4e2de] soft-shadow relative aspect-4/3 sm:aspect-16/11">
            <img
              src={images[activeImageIndex] || product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-300"
            />
            {product.tag && (
              <span className="absolute top-4 left-4 bg-[#fed65b] text-[#745c00] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                {product.tag}
              </span>
            )}
          </div>

          {/* Thumbnail Gallery */}
          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-3 sm:gap-4">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                    activeImageIndex === idx
                      ? 'border-[#4a2c2a] scale-98 shadow-md'
                      : 'border-[#e4e2de] opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          {/* The Tradition Section */}
          <div className="bg-[#f5f3ef] rounded-2xl p-6 sm:p-8 border border-[#e4e2de] space-y-4 kolam-pattern">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#745c00]">
              <Sparkles className="w-4 h-4" />
              <span>The Tradition</span>
            </div>
            <h3 className="font-headline text-2xl font-bold text-[#321716]">
              A Labor of Love & Heritage
            </h3>
            <p className="text-sm text-[#504443] leading-relaxed whitespace-pre-line">
              {product.theTradition || product.description}
            </p>
          </div>

          {/* Ingredients & Allergens */}
          {product.ingredients && product.ingredients.length > 0 && (
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#e4e2de] soft-shadow space-y-6">
              <div className="flex items-center gap-2">
                <Leaf className="w-5 h-5 text-[#153c0c]" />
                <h4 className="font-headline text-xl font-bold text-[#321716]">
                  Ingredients & Pure Sourcing
                </h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.ingredients.map((ing, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs text-[#504443] bg-[#fbf9f5] p-2.5 rounded-lg border border-[#f5f3ef]">
                    <div className="w-2 h-2 rounded-full bg-[#735c00] shrink-0" />
                    <span className="font-medium">{ing}</span>
                  </div>
                ))}
              </div>

              {product.allergenInfo && (
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#ffdad6]/40 border border-[#ffdad6] text-[#93000a] text-xs">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <p><strong>Allergen Notice:</strong> {product.allergenInfo}</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column: Pricing, Weights, Purchase & Nutrition */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#e4e2de] soft-shadow space-y-6 sticky top-28">
            {/* Title & Rating */}
            <div className="space-y-2">
              <h1 className="font-headline text-3xl font-extrabold text-[#321716] leading-tight">
                {product.name}
              </h1>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 text-[#735c00]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-bold text-[#321716]">{product.rating}</span>
                <span className="text-xs text-[#827472]">({product.reviewCount} customer reviews)</span>
              </div>
            </div>

            {/* Price display */}
            <div className="flex items-baseline gap-3 pb-4 border-b border-[#f5f3ef]">
              <span className="font-headline text-3xl sm:text-4xl font-extrabold text-[#4a2c2a]">
                ₹{selectedWeight.price * quantity}
              </span>
              <span className="text-xs text-[#827472]">
                (₹{selectedWeight.price} per {selectedWeight.label})
              </span>
            </div>

            {/* Short Description */}
            <p className="text-xs sm:text-sm text-[#504443] leading-relaxed">
              {product.description}
            </p>

            {/* Select Weight */}
            <div className="space-y-2.5">
              <label className="text-xs font-bold uppercase tracking-wider text-[#321716] block">
                Select Weight & Packaging
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {product.weights.map((w) => {
                  const isSelected = selectedWeight.label === w.label;
                  return (
                    <button
                      key={w.label}
                      onClick={() => setSelectedWeight(w)}
                      className={`py-3 px-2 rounded-xl text-xs font-bold border transition-all text-center flex flex-col items-center justify-center ${
                        isSelected
                          ? 'border-[#4a2c2a] bg-[#4a2c2a] text-white shadow-sm'
                          : 'border-[#d4c3c1] bg-[#fbf9f5] text-[#504443] hover:border-[#827472]'
                      }`}
                    >
                      <span>{w.label}</span>
                      <span className={`text-[11px] font-normal mt-0.5 ${isSelected ? 'text-[#fed65b]' : 'text-[#827472]'}`}>
                        ₹{w.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center justify-between pt-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#321716]">
                Quantity
              </span>
              <div className="flex items-center border border-[#d4c3c1] rounded-xl bg-[#fbf9f5] overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 text-[#504443] hover:bg-[#eae8e4] transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 text-sm font-bold text-[#321716]">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 text-[#504443] hover:bg-[#eae8e4] transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-3 pt-2">
              <button
                id="product-add-cart-btn"
                onClick={handleAddToCart}
                className={`w-full py-3.5 px-6 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                  isAddedSuccess
                    ? 'bg-[#153c0c] text-white shadow-md'
                    : 'bg-[#4a2c2a] hover:bg-[#321716] text-white shadow-md hover:shadow-lg'
                }`}
              >
                {isAddedSuccess ? (
                  <>
                    <Check className="w-4 h-4 text-[#fed65b]" />
                    <span>Added to Your Basket!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-[#fed65b]" />
                    <span>Add to Basket</span>
                  </>
                )}
              </button>

              <button
                id="product-buy-now-btn"
                onClick={handleBuyNow}
                className="w-full py-3.5 px-6 rounded-xl font-bold text-sm bg-[#fed65b] hover:bg-[#ffe088] text-[#745c00] border border-[#fed65b] shadow-xs hover:shadow-sm transition-all"
              >
                Buy Now with Instant Dispatch
              </button>
            </div>

            {/* Delivery Perks */}
            <div className="pt-4 border-t border-[#f5f3ef] space-y-2.5 text-xs text-[#504443]">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#735c00] shrink-0" />
                <span>Freshly prepared on the morning of dispatch</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#735c00] shrink-0" />
                <span>Eco-friendly vacuum-sealed clay container packaging</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#735c00] shrink-0" />
                <span>Free delivery on orders above ₹999</span>
              </div>
            </div>

            {/* Nutrition Card */}
            {product.nutrition && (
              <div className="p-4 rounded-xl bg-[#f5f3ef] border border-[#e4e2de] space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-[#321716]">
                  <span>Nutrition Facts (per {product.nutrition.servingSize})</span>
                  <span className="text-[#735c00]">{product.nutrition.calories}</span>
                </div>
                <div className="grid grid-cols-4 gap-2 text-center text-xs">
                  <div className="bg-white p-2 rounded-lg border border-[#e4e2de]">
                    <span className="block text-[10px] text-[#827472]">Carbs</span>
                    <span className="font-bold text-[#321716]">{product.nutrition.carbs}g</span>
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-[#e4e2de]">
                    <span className="block text-[10px] text-[#827472]">Protein</span>
                    <span className="font-bold text-[#321716]">{product.nutrition.protein}g</span>
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-[#e4e2de]">
                    <span className="block text-[10px] text-[#827472]">Fat</span>
                    <span className="font-bold text-[#321716]">{product.nutrition.fat}g</span>
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-[#e4e2de]">
                    <span className="block text-[10px] text-[#827472]">Sugar</span>
                    <span className="font-bold text-[#321716]">{product.nutrition.sugar}g</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
