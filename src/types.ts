export type ViewType = 
  | 'home' 
  | 'menu' 
  | 'product-detail' 
  | 'checkout' 
  | 'about' 
  | 'story' 
  | 'contact' 
  | 'admin';

export type CategoryType = 'all' | 'classic' | 'premium' | 'festival' | 'gift';

export interface WeightOption {
  label: string;
  price: number;
  isDefault?: boolean;
}

export interface NutritionInfo {
  servingSize: string;
  calories: string;
  carbs: number;
  protein: number;
  fat: number;
  sugar: number;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryType;
  basePrice: number;
  rating: number;
  reviewCount: number;
  description: string;
  tag?: string;
  tagType?: 'secondary' | 'tertiary' | 'primary';
  image: string;
  galleryImages?: string[];
  weights: WeightOption[];
  theTradition?: string;
  theStory?: string;
  ingredients?: string[];
  allergenInfo?: string;
  nutrition?: NutritionInfo;
  stockCount: number;
  isFeatured?: boolean;
}

export interface CartItem {
  id: string; // unique cart item id (productId + weight)
  productId: string;
  name: string;
  image: string;
  selectedWeight: string;
  unitPrice: number;
  quantity: number;
}

export interface DeliveryAddress {
  fullName: string;
  mobileNumber: string;
  building: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
  landmark: string;
}

export type DeliveryMethod = 'standard' | 'express' | 'festival-slot';
export type PaymentMethodType = 'upi' | 'card' | 'netbanking' | 'cod';

export interface Order {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  date: string;
  amount: number;
  status: 'Delivered' | 'Shipped' | 'Pending' | 'Processing';
  items: {
    productName: string;
    weight: string;
    qty: number;
    price: number;
  }[];
}

export interface InventoryAlert {
  id: string;
  name: string;
  type: 'critical' | 'warning';
  message: string;
  currentStock: number;
  threshold: number;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  ordersCount: number;
  totalSpent: number;
  joinedDate: string;
  city: string;
}

export interface Coupon {
  id: string;
  code: string;
  discountPercent: number;
  minOrder: number;
  expiryDate: string;
  usageCount: number;
  isActive: boolean;
}

export interface Review {
  id: string;
  productName: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}
