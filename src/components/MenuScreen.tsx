import React, { useState } from 'react';
import { Product, CategoryType } from '../types';
import { 
  Search, 
  Sparkles, 
  Star, 
  Plus, 
  Check, 
  Filter, 
  Flame, 
  Leaf, 
  Heart,
  ShoppingBag
} from 'lucide-react';

interface MenuScreenProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, weightLabel: string, price: number) => void;
}

export const MenuScreen: React.FC<MenuScreenProps> = ({
  products,
  onSelectProduct,
  onAddToCart
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [addedProductId, setAddedProductId] = useState<string | null>(null);

  const categories: { id: CategoryType; label: string }[] = [
    { id: 'all', label: 'All Items' },
    { id: 'classic', label: 'Classic Sakkarai Pongal' },
    { id: 'premium', label: 'Premium & A2 Ghee' },
    { id: 'festival', label: 'Festival Offerings' },
    { id: 'gift', label: 'Heirloom Gift Boxes' },
  ];

  const filtered = products.filter(p => {
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    const defaultWeight = product.weights.find(w => w.isDefault) || product.weights[0];
    onAddToCart(product, defaultWeight.label, defaultWeight.price);
    setAddedProductId(product.id);
    setTimeout(() => setAddedProductId(null), 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      {/* Menu Header Banner */}
      <div className="bg-[#4a2c2a] text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden kolam-pattern shadow-xl">
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fed65b]/20 text-[#fed65b] text-xs font-semibold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Freshly Made to Order</span>
          </div>

          <h1 className="font-headline text-3xl sm:text-5xl font-extrabold tracking-tight text-[#ffdad7]">
            Paati's Kitchen Menu
          </h1>

          <p className="text-sm sm:text-base text-[#d4c3c1] leading-relaxed">
            Every delicacy is prepared strictly following satvik heirloom recipes. We use zero preservatives, zero white sugar, and pure A2 cow ghee slow-cooked in traditional clay vessels.
          </p>
        </div>

        {/* Decorative corner seal */}
        <div className="absolute -right-8 -bottom-8 w-48 h-48 rounded-full bg-[#fed65b]/10 border border-[#fed65b]/30 flex items-center justify-center pointer-events-none hidden sm:flex">
          <span className="font-headline text-5xl font-bold text-[#fed65b]/20">1954</span>
        </div>
      </div>

      {/* Controls: Search & Category Pills */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#4a2c2a] text-white shadow-sm'
                  : 'bg-[#efeeea] text-[#504443] hover:bg-[#eae8e4] hover:text-[#321716]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#827472] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search items, ingredients..."
            className="w-full pl-9 pr-4 py-2 bg-white border border-[#d4c3c1] rounded-full text-xs text-[#321716] focus:outline-none focus:border-[#4a2c2a]"
          />
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-[#e4e2de] p-8 space-y-3">
          <p className="font-headline text-xl font-bold text-[#321716]">No items found</p>
          <p className="text-xs text-[#827472]">Try adjusting your search keyword or selected category.</p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
            }}
            className="px-4 py-2 bg-[#4a2c2a] text-white text-xs font-semibold rounded-full"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filtered.map((product) => {
            const defaultWeight = product.weights.find(w => w.isDefault) || product.weights[0];
            const isAdded = addedProductId === product.id;

            return (
              <div
                key={product.id}
                id={`menu-item-${product.id}`}
                onClick={() => onSelectProduct(product)}
                className="group bg-white rounded-2xl border border-[#e4e2de] overflow-hidden soft-shadow hover:border-[#827472] transition-all cursor-pointer flex flex-col justify-between"
              >
                {/* Image */}
                <div className="relative aspect-4/3 overflow-hidden bg-[#f5f3ef]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.tag && (
                    <span className="absolute top-3 left-3 bg-[#fed65b] text-[#745c00] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-xs">
                      {product.tag}
                    </span>
                  )}
                  <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full text-xs font-bold text-[#321716] flex items-center gap-1 shadow-sm">
                    <Star className="w-3.5 h-3.5 fill-[#735c00] text-[#735c00]" />
                    <span>{product.rating}</span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-headline text-xl font-bold text-[#321716] group-hover:text-[#4a2c2a] transition-colors leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#504443] line-clamp-2 mt-1.5 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  {/* Pricing and Weight Select */}
                  <div className="pt-3 border-t border-[#f5f3ef] flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-semibold text-[#827472] block">
                        Starts at ({defaultWeight.label})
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
      )}
    </div>
  );
};
