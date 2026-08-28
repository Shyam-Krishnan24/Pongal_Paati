import React, { useState } from 'react';
import { Product, ViewType, CategoryType } from '../types';
import { 
  Sparkles, 
  ArrowRight, 
  Star, 
  Plus, 
  Check, 
  Flame, 
  Clock, 
  ShieldCheck, 
  Heart, 
  ShoppingBag,
  Award,
  ChevronRight
} from 'lucide-react';

interface HomeScreenProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, weightLabel: string, price: number) => void;
  onNavigate: (view: ViewType) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  products,
  onSelectProduct,
  onAddToCart,
  onNavigate
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');
  const [addedProductId, setAddedProductId] = useState<string | null>(null);

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory);

  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    const defaultWeight = product.weights.find(w => w.isDefault) || product.weights[0];
    onAddToCart(product, defaultWeight.label, defaultWeight.price);
    setAddedProductId(product.id);
    setTimeout(() => setAddedProductId(null), 1500);
  };

  const categories: { id: CategoryType; label: string }[] = [
    { id: 'all', label: 'All Specialties' },
    { id: 'classic', label: 'Classic Pongal' },
    { id: 'premium', label: 'Premium & Ghee' },
    { id: 'festival', label: 'Festival Specials' },
    { id: 'gift', label: 'Gift Boxes' },
  ];

  return (
    <div className="space-y-16 sm:space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-8 sm:pt-14 pb-12 sm:pb-20 bg-gradient-to-b from-[#f5f3ef] to-[#fbf9f5] border-b border-[#e4e2de] kolam-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Hero Text */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fed65b]/25 border border-[#fed65b]/60 text-[#745c00] text-xs font-semibold tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-[#735c00]" />
                <span>Heirloom Kumbakonam Recipe • Since 1954</span>
              </div>

              <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#321716] tracking-tight leading-[1.15]">
                Authentic Sakkarai Pongal, <br className="hidden sm:inline" />
                <span className="italic font-normal text-[#4a2c2a]">Crafted with Love.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#504443] leading-relaxed max-w-2xl">
                Freshly made with unrefined organic palm jaggery, pure golden cow ghee, slow-cooked in traditional clay vessels, delivering the sacred warmth of home straight to your doorstep.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  id="hero-order-now-btn"
                  onClick={() => onNavigate('menu')}
                  className="px-7 py-3.5 bg-[#4a2c2a] hover:bg-[#321716] text-white font-semibold text-sm rounded-full shadow-lg hover:shadow-xl transition-all flex items-center gap-2.5 group"
                >
                  <span>Order Fresh Now</span>
                  <ArrowRight className="w-4 h-4 text-[#fed65b] group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  id="hero-explore-menu-btn"
                  onClick={() => onNavigate('menu')}
                  className="px-7 py-3.5 bg-white hover:bg-[#eae8e4] text-[#321716] font-semibold text-sm rounded-full border border-[#d4c3c1] transition-all"
                >
                  Explore Kitchen Menu
                </button>
              </div>

              {/* Quality Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#e4e2de]">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-[#fed65b]/20 flex items-center justify-center text-[#745c00] shrink-0">
                    <Flame className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-semibold text-[#504443]">100% Pure Desi Ghee</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-[#fed65b]/20 flex items-center justify-center text-[#745c00] shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-semibold text-[#504443]">Earthen Pot Cooked</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-[#fed65b]/20 flex items-center justify-center text-[#745c00] shrink-0">
                    <Award className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-semibold text-[#504443]">Organic Jaggery</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-[#fed65b]/20 flex items-center justify-center text-[#745c00] shrink-0">
                    <Clock className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-semibold text-[#504443]">Made Fresh Daily</span>
                </div>
              </div>
            </div>

            {/* Right Hero Image Frame */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-72 h-72 sm:w-96 sm:h-96 lg:w-[420px] lg:h-[420px]">
                {/* Decorative outer rings */}
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#fed65b]/60 animate-spin-slow" />
                <div className="absolute -inset-3 rounded-full bg-radial from-[#fed65b]/20 via-transparent to-transparent blur-xl" />

                {/* Main hero circular image */}
                <div 
                  onClick={() => onSelectProduct(products[0])}
                  className="w-full h-full rounded-full overflow-hidden border-4 border-white shadow-2xl relative cursor-pointer group"
                >
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8AVj1xDM5zFYAFqWNWA7js3we2b50xiHe7c1nO4nWD-idp_f2-n83bVmljWPZaPvsRMSzsDNIxaZPEenDAwkAVApRZ0A5ZWgL9eFc5qq345JzlGG4vSQoeylJNUKrW7f4kUGzncAC5DY_nr6x74RZa_dQPqvv2yg70L62J6u1E-Q9EC_mzjgRc3bsszXKAl2djn7IJi6OslIls3NtzmY2oYW5CKjwXLouyZgRp9gBCHamoUf6xlOd-g"
                    alt="Authentic Sakkarai Pongal in clay and bronze"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-8">
                    <span className="text-white text-xs font-semibold bg-[#4a2c2a]/90 px-4 py-1.5 rounded-full backdrop-blur-xs">
                      View Signature Recipe
                    </span>
                  </div>
                </div>

                {/* Floating Heritage Badge */}
                <div className="absolute -bottom-4 -left-4 sm:bottom-4 sm:left-0 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-[#e4e2de] flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#4a2c2a] flex items-center justify-center text-[#fed65b]">
                    <Heart className="w-5 h-5 fill-[#fed65b]" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-[#321716]">Grandmother's Secret</span>
                    <span className="block text-[11px] text-[#827472]">Slow-simmered for 4 hours</span>
                  </div>
                </div>

                {/* Floating Rating Pill */}
                <div className="absolute -top-2 -right-2 sm:top-4 sm:right-0 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-full shadow-xl border border-[#e4e2de] flex items-center gap-1.5">
                  <Star className="w-4 h-4 fill-[#735c00] text-[#735c00]" />
                  <span className="text-xs font-bold text-[#321716]">4.9 / 5.0</span>
                  <span className="text-[10px] text-[#827472]">(1,400+ reviews)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Collection Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#745c00] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Handmade Daily</span>
            </div>
            <h2 className="font-headline text-3xl sm:text-4xl font-bold text-[#321716]">
              Paati's Signature Collection
            </h2>
            <p className="text-sm text-[#504443] mt-1 max-w-xl">
              Every preparation honors time-tested recipes with zero compromises on ingredients.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#4a2c2a] text-white shadow-sm'
                    : 'bg-[#efeeea] text-[#504443] hover:bg-[#eae8e4] hover:text-[#321716]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProducts.map((product) => {
            const defaultWeight = product.weights.find(w => w.isDefault) || product.weights[0];
            const isAdded = addedProductId === product.id;

            return (
              <div
                key={product.id}
                id={`product-card-${product.id}`}
                onClick={() => onSelectProduct(product)}
                className="group bg-white rounded-2xl border border-[#e4e2de] overflow-hidden soft-shadow hover:border-[#827472] transition-all cursor-pointer flex flex-col justify-between"
              >
                {/* Image Container */}
                <div className="relative aspect-4/3 overflow-hidden bg-[#f5f3ef]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Badge */}
                  {product.tag && (
                    <div className="absolute top-3 left-3">
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase ${
                        product.tagType === 'secondary'
                          ? 'bg-[#fed65b] text-[#745c00]'
                          : product.tagType === 'tertiary'
                          ? 'bg-[#153c0c] text-[#ffdad7]'
                          : 'bg-[#4a2c2a] text-white'
                      }`}>
                        {product.tag}
                      </span>
                    </div>
                  )}

                  {/* Rating Overlay */}
                  <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-full text-xs font-bold text-[#321716] flex items-center gap-1 shadow-sm">
                    <Star className="w-3.5 h-3.5 fill-[#735c00] text-[#735c00]" />
                    <span>{product.rating}</span>
                    <span className="text-[10px] text-[#827472]">({product.reviewCount})</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-headline text-xl font-bold text-[#321716] group-hover:text-[#4a2c2a] transition-colors leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#504443] line-clamp-2 mt-1.5 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  {/* Weight preview and Price */}
                  <div className="pt-3 border-t border-[#f5f3ef] flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider font-semibold text-[#827472] block">
                        From ({defaultWeight.label})
                      </span>
                      <span className="font-headline text-2xl font-bold text-[#4a2c2a]">
                        ₹{defaultWeight.price}
                      </span>
                    </div>

                    <button
                      onClick={(e) => handleQuickAdd(e, product)}
                      className={`px-4 py-2.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
                        isAdded
                          ? 'bg-[#153c0c] text-white'
                          : 'bg-[#4a2c2a] hover:bg-[#321716] text-white'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Added!</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add to Basket</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View Full Menu CTA */}
        <div className="text-center mt-12">
          <button
            onClick={() => onNavigate('menu')}
            className="px-8 py-3.5 bg-[#efeeea] hover:bg-[#eae8e4] text-[#321716] font-semibold text-sm rounded-full border border-[#d4c3c1] inline-flex items-center gap-2 transition-colors"
          >
            <span>View All {products.length} Kitchen Items & Boxes</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* The Story of Tradition Section */}
      <section className="bg-[#f5f3ef] py-16 border-y border-[#e4e2de] kolam-pattern-dense">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Story Visual */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border-2 border-[#e4e2de] shadow-xl">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDE5AVhuqj7PACAed6xJczms3bmTuKeeVkVv42t6aM0EFnIs9hos2i3qrG0F6l02qMD2-3861MBnzSC2h4gdJX8FKPLtyEnJh-hELhDRl6EQviqAmjxvSG0AK0A4DSc3fQ61dYiJs1frnm9LX78gHMC3D4oLuZmMJtElkipt6x8FXEwLbvJn_NGkWfBMAtNJq4Ax19iaNYCjn9DCdKjdQSeC99NzwPpbkC9Sr3TWNLerzyHAqT74Zc2mQ"
                  alt="Paati stirring traditional sweet pongal over clay stove"
                  className="w-full h-80 sm:h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
                  <p className="text-white text-xs italic font-garamond text-base sm:text-lg">
                    "Every pinch of cardamom and drop of ghee carries my blessings." — Paati Kamalam
                  </p>
                </div>
              </div>
            </div>

            {/* Story Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#745c00]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Our Heritage & Process</span>
              </div>

              <h2 className="font-headline text-3xl sm:text-4xl font-bold text-[#321716] leading-tight">
                Bringing the sacred warmth of Paati's kitchen to your celebrations.
              </h2>

              <p className="text-sm sm:text-base text-[#504443] leading-relaxed">
                For over seven decades, our family kitchen in the temple town of Kumbakonam has celebrated the harvest festival by cooking Sakkarai Pongal in heavy bronze Urulis over slow woodfires. 
              </p>

              <div className="space-y-3 text-sm text-[#504443]">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#4a2c2a] text-[#fed65b] flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">1</div>
                  <p><strong>Heirloom Raw Rice & Roasted Moong:</strong> Selected from local single-origin farms, hand-cleaned and dry-roasted to a nutty golden aroma.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#4a2c2a] text-[#fed65b] flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">2</div>
                  <p><strong>Organic Palm Jaggery (Vellam):</strong> Melted into a rich, deep-caramel syrup, filtered meticulously without artificial bleaching.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#4a2c2a] text-[#fed65b] flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">3</div>
                  <p><strong>A2 Cow Desi Ghee & Dry Fruits:</strong> Simmered with freshly crushed green cardamoms and hand-fried golden cashews.</p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onNavigate('story')}
                  className="px-6 py-3 bg-[#4a2c2a] hover:bg-[#321716] text-white text-xs font-semibold rounded-full inline-flex items-center gap-2 transition-colors"
                >
                  <span>Read the Full Kumbakonam Story</span>
                  <ChevronRight className="w-4 h-4 text-[#fed65b]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#745c00]">Honored Traditions</span>
          <h2 className="font-headline text-3xl sm:text-4xl font-bold text-[#321716] mt-1">
            Loved by Families Across India
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-[#e4e2de] soft-shadow space-y-4">
            <div className="flex items-center gap-1 text-[#735c00]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-xs text-[#504443] leading-relaxed italic">
              "Takes me straight back to my grandmother's home in Mylapore. The aroma of cardamom and pure cow ghee hit us the moment we opened the sealed box."
            </p>
            <div className="pt-2 border-t border-[#f5f3ef]">
              <span className="font-bold text-xs text-[#321716] block">Dr. Preethi Sundar</span>
              <span className="text-[11px] text-[#827472]">Verified Order • Chennai</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#e4e2de] soft-shadow space-y-4">
            <div className="flex items-center gap-1 text-[#735c00]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-xs text-[#504443] leading-relaxed italic">
              "We ordered the Festival Brass Box for our company Diwali and Pongal celebrations in Bengaluru. Every single client phoned us asking where we got it!"
            </p>
            <div className="pt-2 border-t border-[#f5f3ef]">
              <span className="font-bold text-xs text-[#321716] block">Arun V. Raman</span>
              <span className="text-[11px] text-[#827472]">Corporate Gifting • Bengaluru</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#e4e2de] soft-shadow space-y-4">
            <div className="flex items-center gap-1 text-[#735c00]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-xs text-[#504443] leading-relaxed italic">
              "The Thinai Millet Pongal is a masterpiece. Finally a healthy traditional dessert without refined sugar that still tastes divine."
            </p>
            <div className="pt-2 border-t border-[#f5f3ef]">
              <span className="font-bold text-xs text-[#321716] block">Gayathri Chandran</span>
              <span className="text-[11px] text-[#827472]">Verified Order • Coimbatore</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
