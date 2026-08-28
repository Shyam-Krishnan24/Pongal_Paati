import React, { useState } from 'react';
import { 
  ViewType, 
  Product, 
  CartItem, 
  Order, 
  Coupon, 
  InventoryAlert, 
  Customer, 
  Review 
} from './types';
import { 
  initialProducts, 
  initialOrders, 
  initialInventoryAlerts, 
  initialCustomers, 
  initialCoupons, 
  initialReviews 
} from './data/products';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { HomeScreen } from './components/HomeScreen';
import { MenuScreen } from './components/MenuScreen';
import { ProductDetailScreen } from './components/ProductDetailScreen';
import { CheckoutScreen } from './components/CheckoutScreen';
import { StoryScreen } from './components/StoryScreen';
import { AboutScreen } from './components/AboutScreen';
import { ContactScreen } from './components/ContactScreen';
import { AdminScreen } from './components/AdminScreen';

export function App() {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [selectedProduct, setSelectedProduct] = useState<Product>(initialProducts[0]);
  const [cart, setCart] = useState<CartItem[]>([
    {
      id: `${initialProducts[0].id}-500g`,
      productId: initialProducts[0].id,
      name: initialProducts[0].name,
      image: initialProducts[0].image,
      selectedWeight: '500g',
      unitPrice: 450,
      quantity: 1
    }
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(initialCoupons[1]); // PONGALFEST preloaded
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [inventoryAlerts, setInventoryAlerts] = useState<InventoryAlert[]>(initialInventoryAlerts);
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [coupons, setCoupons] = useState<Coupon[]>(initialCoupons);
  const [reviews, setReviews] = useState<Review[]>(initialReviews);

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleNavigate = (view: ViewType) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (
    product: Product,
    weightLabel: string,
    price: number,
    quantity: number = 1
  ) => {
    const itemId = `${product.id}-${weightLabel}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === itemId);
      if (existing) {
        return prev.map((item) =>
          item.id === itemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          id: itemId,
          productId: product.id,
          name: product.name,
          image: product.image,
          selectedWeight: weightLabel,
          unitPrice: price,
          quantity
        }
      ];
    });
  };

  const handleBuyNow = (
    product: Product,
    weightLabel: string,
    price: number,
    quantity: number = 1
  ) => {
    handleAddToCart(product, weightLabel, price, quantity);
    setCurrentView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateQuantity = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === cartItemId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
  };

  const handleApplyCoupon = (code: string) => {
    const found = coupons.find(
      (c) => c.code.toLowerCase() === code.trim().toLowerCase() && c.isActive
    );
    if (!found) {
      return { success: false, message: 'Invalid or expired coupon code.' };
    }
    const subtotal = cart.reduce((acc, it) => acc + it.unitPrice * it.quantity, 0);
    if (subtotal < found.minOrder) {
      return {
        success: false,
        message: `Minimum order of ₹${found.minOrder} required for ${found.code}.`
      };
    }
    setAppliedCoupon(found);
    return {
      success: true,
      message: `Coupon ${found.code} applied! (${found.discountPercent}% discount)`
    };
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
  };

  const handlePlaceOrder = (newOrder: Order) => {
    setOrders([newOrder, ...orders]);
    setCart([]);
  };

  const handleUpdateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  const handleUpdateProductStock = (productId: string, newStock: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, stockCount: newStock } : p))
    );
  };

  const handleAddCoupon = (newCoupon: Coupon) => {
    setCoupons([newCoupon, ...coupons]);
  };

  const handleToggleCoupon = (couponId: string) => {
    setCoupons((prev) =>
      prev.map((c) => (c.id === couponId ? { ...c, isActive: !c.isActive } : c))
    );
  };

  // If viewing admin portal, render dedicated full layout
  if (currentView === 'admin') {
    return (
      <AdminScreen
        products={products}
        orders={orders}
        inventoryAlerts={inventoryAlerts}
        customers={customers}
        coupons={coupons}
        reviews={reviews}
        onUpdateOrderStatus={handleUpdateOrderStatus}
        onUpdateProductStock={handleUpdateProductStock}
        onAddCoupon={handleAddCoupon}
        onToggleCoupon={handleToggleCoupon}
        onNavigateToStore={handleNavigate}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf9f5] text-[#1b1c1a]">
      {/* Main Header */}
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Main Content Router */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomeScreen
            products={products}
            onSelectProduct={handleSelectProduct}
            onAddToCart={(p, w, pr) => handleAddToCart(p, w, pr, 1)}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'menu' && (
          <MenuScreen
            products={products}
            onSelectProduct={handleSelectProduct}
            onAddToCart={(p, w, pr) => handleAddToCart(p, w, pr, 1)}
          />
        )}

        {currentView === 'product-detail' && (
          <ProductDetailScreen
            product={selectedProduct}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
          />
        )}

        {currentView === 'checkout' && (
          <CheckoutScreen
            items={cart}
            appliedCoupon={appliedCoupon}
            onApplyCoupon={handleApplyCoupon}
            onRemoveCoupon={handleRemoveCoupon}
            onPlaceOrder={handlePlaceOrder}
            onBackToShopping={() => handleNavigate('menu')}
          />
        )}

        {currentView === 'story' && (
          <StoryScreen onNavigate={handleNavigate} />
        )}

        {currentView === 'about' && (
          <AboutScreen onNavigate={handleNavigate} />
        )}

        {currentView === 'contact' && (
          <ContactScreen onNavigate={handleNavigate} />
        )}
      </main>

      {/* Cart Drawer Modal */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          handleNavigate('checkout');
        }}
        appliedCoupon={appliedCoupon}
        onApplyCoupon={handleApplyCoupon}
        onRemoveCoupon={handleRemoveCoupon}
      />

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
