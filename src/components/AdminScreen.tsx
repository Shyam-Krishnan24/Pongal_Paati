import React, { useState } from 'react';
import { Product, Order, InventoryAlert, Customer, Coupon, Review, ViewType } from '../types';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Users, 
  Tag, 
  MessageSquare, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Truck, 
  Search, 
  Bell, 
  Plus, 
  Edit, 
  ExternalLink,
  ArrowUpRight,
  ShieldCheck,
  RefreshCw
} from 'lucide-react';

interface AdminScreenProps {
  products: Product[];
  orders: Order[];
  inventoryAlerts: InventoryAlert[];
  customers: Customer[];
  coupons: Coupon[];
  reviews: Review[];
  onUpdateOrderStatus: (orderId: string, status: Order['status']) => void;
  onUpdateProductStock: (productId: string, newStock: number) => void;
  onAddCoupon: (newCoupon: Coupon) => void;
  onToggleCoupon: (couponId: string) => void;
  onNavigateToStore: (view: ViewType) => void;
}

export const AdminScreen: React.FC<AdminScreenProps> = ({
  products,
  orders,
  inventoryAlerts,
  customers,
  coupons,
  reviews,
  onUpdateOrderStatus,
  onUpdateProductStock,
  onAddCoupon,
  onToggleCoupon,
  onNavigateToStore
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'customers' | 'coupons' | 'reviews'>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingStockId, setEditingStockId] = useState<string | null>(null);
  const [stockInput, setStockInput] = useState<number>(0);
  const [selectedOrderDetails, setSelectedOrderDetails] = useState<Order | null>(null);

  // New Coupon state
  const [newCode, setNewCode] = useState('');
  const [newDiscount, setNewDiscount] = useState(15);
  const [newMinOrder, setNewMinOrder] = useState(800);

  const totalRevenue = orders.reduce((sum, o) => sum + o.amount, 0) + 120000;
  const totalOrdersCount = orders.length + 138;

  const handleStockSave = (productId: string) => {
    onUpdateProductStock(productId, stockInput);
    setEditingStockId(null);
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCode.trim()) return;
    const coup: Coupon = {
      id: `coup-${Date.now()}`,
      code: newCode.trim().toUpperCase(),
      discountPercent: newDiscount,
      minOrder: newMinOrder,
      expiryDate: 'Dec 31, 2025',
      usageCount: 0,
      isActive: true
    };
    onAddCoupon(coup);
    setNewCode('');
  };

  return (
    <div className="min-h-screen bg-[#f5f3ef] flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-[#321716] text-[#e4e2de] flex flex-col justify-between shrink-0 border-r border-[#4a2c2a]">
        <div>
          {/* Logo Brand */}
          <div className="p-6 border-b border-[#4a2c2a] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#fed65b]/20 border border-[#fed65b] flex items-center justify-center">
                <span className="font-headline text-xl font-bold text-[#fed65b]">பொ</span>
              </div>
              <div>
                <h2 className="font-headline text-lg font-bold text-[#ffdad7] leading-tight">
                  Pongal Paati
                </h2>
                <span className="text-[10px] text-[#fed65b] uppercase tracking-wider font-semibold">
                  Kitchen Portal
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5">
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'overview'
                  ? 'bg-[#4a2c2a] text-[#fed65b] shadow-xs'
                  : 'text-[#d4c3c1] hover:bg-[#4a2c2a]/50 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Overview</span>
            </button>

            <button
              onClick={() => setActiveTab('products')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'products'
                  ? 'bg-[#4a2c2a] text-[#fed65b] shadow-xs'
                  : 'text-[#d4c3c1] hover:bg-[#4a2c2a]/50 hover:text-white'
              }`}
            >
              <Package className="w-4 h-4" />
              <span>Products & Stock</span>
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'orders'
                  ? 'bg-[#4a2c2a] text-[#fed65b] shadow-xs'
                  : 'text-[#d4c3c1] hover:bg-[#4a2c2a]/50 hover:text-white'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <div className="flex-1 flex items-center justify-between">
                <span>Orders</span>
                <span className="bg-[#fed65b] text-[#745c00] text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                  {orders.length}
                </span>
              </div>
            </button>

            <button
              onClick={() => setActiveTab('customers')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'customers'
                  ? 'bg-[#4a2c2a] text-[#fed65b] shadow-xs'
                  : 'text-[#d4c3c1] hover:bg-[#4a2c2a]/50 hover:text-white'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Customers</span>
            </button>

            <button
              onClick={() => setActiveTab('coupons')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'coupons'
                  ? 'bg-[#4a2c2a] text-[#fed65b] shadow-xs'
                  : 'text-[#d4c3c1] hover:bg-[#4a2c2a]/50 hover:text-white'
              }`}
            >
              <Tag className="w-4 h-4" />
              <span>Coupons & Offers</span>
            </button>

            <button
              onClick={() => setActiveTab('reviews')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'reviews'
                  ? 'bg-[#4a2c2a] text-[#fed65b] shadow-xs'
                  : 'text-[#d4c3c1] hover:bg-[#4a2c2a]/50 hover:text-white'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Reviews</span>
            </button>
          </nav>
        </div>

        {/* User Card Bottom */}
        <div className="p-4 border-t border-[#4a2c2a]">
          <div className="flex items-center gap-3 p-2 bg-[#4a2c2a]/50 rounded-xl">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvcd2IRfsxN-HQEyWMMoibfnpZSZoIkf8i89gjmzpEHgeomAVPsFhlU8VoD6LxdKSaNnkLL8O7hfIzqxh1h_AMG2OgXv2e8uihAJiXenzeWHSa4wzxV0KmsrMItb7JhVcIGhD1fNcabtJ3_-LxiA2KfIEeCxQ_0TgfBtGydC8K0dKd6KfwReBBFRscCcP5FDbuc3WqPhyFnhvIr8h1QnUZcc_su44xwNzvStTowgdc2JunoCOIcLi96w"
              alt="Paati Kamalam"
              className="w-10 h-10 rounded-full object-cover border border-[#fed65b]"
            />
            <div className="min-w-0 flex-1">
              <span className="block text-xs font-bold text-[#ffdad7] truncate">Paati Kamalam</span>
              <span className="block text-[10px] text-[#fed65b]">Master Chef & Admin</span>
            </div>
          </div>

          <button
            onClick={() => onNavigateToStore('home')}
            className="w-full mt-3 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold bg-[#fed65b] text-[#745c00] hover:bg-[#ffe088] transition-colors"
          >
            <span>Exit to Storefront</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 sm:p-8 overflow-y-auto space-y-8">
        {/* Top bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-headline text-2xl sm:text-3xl font-extrabold text-[#321716]">
              {activeTab === 'overview' && 'Kitchen Performance & Insights'}
              {activeTab === 'products' && 'Product Inventory & Stock Management'}
              {activeTab === 'orders' && 'Order Dispatch & Tracking'}
              {activeTab === 'customers' && 'Loyal Patrons Directory'}
              {activeTab === 'coupons' && 'Festive Coupons & Discount Codes'}
              {activeTab === 'reviews' && 'Customer Reviews & Feedback'}
            </h1>
            <p className="text-xs text-[#827472]">Real-time operational data from Kumbakonam and dispatch hubs.</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-3.5 py-1.5 rounded-full bg-white border border-[#d4c3c1] text-xs font-medium text-[#504443]">
              Date: <strong>Oct 1 – Oct 25, 2023</strong>
            </div>
            <button className="p-2 rounded-full bg-white border border-[#d4c3c1] text-[#504443] hover:bg-[#efeeea]">
              <Bell className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* 4 Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white p-5 rounded-2xl border border-[#e4e2de] soft-shadow space-y-2">
                <span className="text-xs font-semibold text-[#827472]">Total Revenue</span>
                <div className="flex items-baseline justify-between">
                  <h3 className="font-headline text-2xl font-bold text-[#321716]">₹{totalRevenue.toLocaleString()}</h3>
                  <span className="text-[11px] font-bold text-[#153c0c] bg-[#153c0c]/10 px-2 py-0.5 rounded-full flex items-center gap-0.5">
                    <TrendingUp className="w-3 h-3" /> +14.2%
                  </span>
                </div>
                <p className="text-[10px] text-[#827472]">vs. previous festive month</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#e4e2de] soft-shadow space-y-2">
                <span className="text-xs font-semibold text-[#827472]">Total Orders</span>
                <div className="flex items-baseline justify-between">
                  <h3 className="font-headline text-2xl font-bold text-[#321716]">{totalOrdersCount}</h3>
                  <span className="text-[11px] font-bold text-[#153c0c] bg-[#153c0c]/10 px-2 py-0.5 rounded-full flex items-center gap-0.5">
                    <TrendingUp className="w-3 h-3" /> +8.1%
                  </span>
                </div>
                <p className="text-[10px] text-[#827472]">100% on-time dispatch</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#e4e2de] soft-shadow space-y-2">
                <span className="text-xs font-semibold text-[#827472]">Active Patrons</span>
                <div className="flex items-baseline justify-between">
                  <h3 className="font-headline text-2xl font-bold text-[#321716]">{customers.length + 84}</h3>
                  <span className="text-[11px] font-bold text-[#153c0c] bg-[#153c0c]/10 px-2 py-0.5 rounded-full flex items-center gap-0.5">
                    <TrendingUp className="w-3 h-3" /> +5.3%
                  </span>
                </div>
                <p className="text-[10px] text-[#827472]">Repeat order rate: 68%</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#e4e2de] soft-shadow space-y-2">
                <span className="text-xs font-semibold text-[#827472]">Avg. Basket Value</span>
                <div className="flex items-baseline justify-between">
                  <h3 className="font-headline text-2xl font-bold text-[#321716]">₹876</h3>
                  <span className="text-[11px] font-bold text-[#153c0c] bg-[#153c0c]/10 px-2 py-0.5 rounded-full flex items-center gap-0.5">
                    <TrendingUp className="w-3 h-3" /> +3.2%
                  </span>
                </div>
                <p className="text-[10px] text-[#827472]">Driven by gift brass boxes</p>
              </div>
            </div>

            {/* Inventory Alert Banner Card (Matching Image 3) */}
            <div className="bg-white rounded-2xl border border-[#e4e2de] soft-shadow overflow-hidden">
              <div className="p-5 bg-[#fed65b]/20 border-b border-[#fed65b]/40 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#fed65b] text-[#745c00] flex items-center justify-center">
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-headline text-base font-bold text-[#745c00]">
                      Inventory Alerts & Thresholds
                    </h3>
                    <p className="text-xs text-[#827472]">3 items need replenishment before harvest rush</p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveTab('products')}
                  className="px-3.5 py-1.5 rounded-lg bg-[#4a2c2a] text-white text-xs font-semibold hover:bg-[#321716] transition-colors"
                >
                  Manage Stock
                </button>
              </div>

              <div className="p-5 divide-y divide-[#f5f3ef]">
                {inventoryAlerts.map((alert) => (
                  <div key={alert.id} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-[#321716]">{alert.name}</h4>
                      <p className="text-[11px] text-[#ba1a1a] font-medium mt-0.5">{alert.message}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        alert.type === 'critical'
                          ? 'bg-[#ffdad6] text-[#93000a]'
                          : 'bg-[#fed65b]/30 text-[#745c00]'
                      }`}>
                        {alert.currentStock} units left
                      </span>
                      <button
                        onClick={() => setActiveTab('products')}
                        className="text-xs font-semibold text-[#4a2c2a] hover:underline"
                      >
                        Restock
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Orders Table (Matching Image 3) */}
            <div className="bg-white rounded-2xl border border-[#e4e2de] soft-shadow overflow-hidden space-y-4 p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-headline text-xl font-bold text-[#321716]">
                    Recent Customer Orders
                  </h3>
                  <p className="text-xs text-[#827472]">Live updates from website and festival counters</p>
                </div>
                <button
                  onClick={() => setActiveTab('orders')}
                  className="text-xs font-semibold text-[#4a2c2a] hover:underline"
                >
                  View All Orders →
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#f5f3ef] text-[#504443] font-bold uppercase tracking-wider">
                    <tr>
                      <th className="p-3 rounded-l-xl">Order ID</th>
                      <th className="p-3">Customer</th>
                      <th className="p-3">Date</th>
                      <th className="p-3">Amount</th>
                      <th className="p-3">Status</th>
                      <th className="p-3 rounded-r-xl text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f5f3ef]">
                    {orders.map((order) => (
                      <tr key={order.id} className="hover:bg-[#fbf9f5] transition-colors">
                        <td className="p-3 font-bold text-[#321716]">{order.id}</td>
                        <td className="p-3">
                          <span className="font-medium text-[#1b1c1a] block">{order.customerName}</span>
                          <span className="text-[10px] text-[#827472]">{order.city}</span>
                        </td>
                        <td className="p-3 text-[#504443]">{order.date}</td>
                        <td className="p-3 font-headline font-bold text-sm text-[#4a2c2a]">₹{order.amount}</td>
                        <td className="p-3">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            order.status === 'Delivered'
                              ? 'bg-[#153c0c]/15 text-[#153c0c]'
                              : order.status === 'Shipped'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-[#fed65b]/40 text-[#745c00]'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="p-3 text-right">
                          <button
                            onClick={() => setSelectedOrderDetails(order)}
                            className="px-3 py-1 bg-[#efeeea] hover:bg-[#eae8e4] text-[#321716] font-semibold rounded-lg text-xs"
                          >
                            Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS TAB */}
        {activeTab === 'products' && (
          <div className="bg-white rounded-2xl border border-[#e4e2de] soft-shadow p-6 space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h3 className="font-headline text-xl font-bold text-[#321716]">Current Product Inventory</h3>
                <p className="text-xs text-[#827472]">Adjust live available stock counts and pricing</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {products.map((p) => (
                <div key={p.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-[#e4e2de] bg-[#fbf9f5] gap-4">
                  <div className="flex items-center gap-3">
                    <img src={p.image} alt={p.name} className="w-12 h-12 rounded-lg object-cover border border-[#e4e2de]" />
                    <div>
                      <h4 className="font-bold text-sm text-[#321716]">{p.name}</h4>
                      <p className="text-xs text-[#827472]">{p.category.toUpperCase()} • Rating: {p.rating} ★</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span className="text-[10px] text-[#827472] block">Current Stock</span>
                      <span className={`text-xs font-bold ${p.stockCount < 10 ? 'text-[#ba1a1a]' : 'text-[#153c0c]'}`}>
                        {p.stockCount} units available
                      </span>
                    </div>

                    {editingStockId === p.id ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={stockInput}
                          onChange={(e) => setStockInput(parseInt(e.target.value) || 0)}
                          className="w-20 bg-white border border-[#4a2c2a] rounded-lg px-2 py-1 text-xs"
                        />
                        <button
                          onClick={() => handleStockSave(p.id)}
                          className="px-3 py-1 bg-[#153c0c] text-white text-xs font-semibold rounded-lg"
                        >
                          Save
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => {
                          setEditingStockId(p.id);
                          setStockInput(p.stockCount);
                        }}
                        className="px-3 py-1 bg-[#efeeea] hover:bg-[#eae8e4] text-[#321716] text-xs font-semibold rounded-lg"
                      >
                        Adjust Stock
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ORDERS TAB */}
        {activeTab === 'orders' && (
          <div className="bg-white rounded-2xl border border-[#e4e2de] soft-shadow p-6 space-y-6">
            <h3 className="font-headline text-xl font-bold text-[#321716]">Customer Orders Pipeline</h3>
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="p-4 rounded-xl border border-[#e4e2de] bg-[#fbf9f5] space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#e4e2de] pb-3">
                    <div>
                      <span className="font-bold text-sm text-[#321716]">{order.id} — {order.customerName}</span>
                      <p className="text-xs text-[#827472]">{order.phone} • {order.address}, {order.city} • {order.date}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-headline text-lg font-bold text-[#4a2c2a]">₹{order.amount}</span>
                      <select
                        value={order.status}
                        onChange={(e) => onUpdateOrderStatus(order.id, e.target.value as Order['status'])}
                        className="text-xs font-bold bg-white border border-[#d4c3c1] rounded-lg px-2.5 py-1 text-[#321716] focus:outline-none"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1 text-xs text-[#504443]">
                    {order.items.map((it, idx) => (
                      <div key={idx} className="flex justify-between">
                        <span>{it.qty}x {it.productName} ({it.weight})</span>
                        <span className="font-semibold">₹{it.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CUSTOMERS TAB */}
        {activeTab === 'customers' && (
          <div className="bg-white rounded-2xl border border-[#e4e2de] soft-shadow p-6 space-y-6">
            <h3 className="font-headline text-xl font-bold text-[#321716]">Customer Directory</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#f5f3ef] text-[#504443] font-bold uppercase tracking-wider">
                  <tr>
                    <th className="p-3">Customer Name</th>
                    <th className="p-3">Contact</th>
                    <th className="p-3">City</th>
                    <th className="p-3">Orders</th>
                    <th className="p-3">Total Spent</th>
                    <th className="p-3">Member Since</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f5f3ef]">
                  {customers.map((c) => (
                    <tr key={c.id} className="hover:bg-[#fbf9f5]">
                      <td className="p-3 font-bold text-[#321716]">{c.name}</td>
                      <td className="p-3 text-[#504443]">{c.email}<br/><span className="text-[10px] text-[#827472]">{c.phone}</span></td>
                      <td className="p-3 text-[#504443]">{c.city}</td>
                      <td className="p-3 font-semibold">{c.ordersCount} orders</td>
                      <td className="p-3 font-headline font-bold text-sm text-[#4a2c2a]">₹{c.totalSpent.toLocaleString()}</td>
                      <td className="p-3 text-[#827472]">{c.joinedDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* COUPONS TAB */}
        {activeTab === 'coupons' && (
          <div className="space-y-6">
            {/* Create Coupon Card */}
            <div className="bg-white rounded-2xl border border-[#e4e2de] soft-shadow p-6 space-y-4">
              <h3 className="font-headline text-xl font-bold text-[#321716]">Create New Festive Promo Code</h3>
              <form onSubmit={handleCreateCoupon} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <input
                  type="text"
                  placeholder="Coupon Code (e.g. DIWALI20)"
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value.toUpperCase())}
                  className="bg-[#fbf9f5] border border-[#d4c3c1] rounded-lg px-3 py-2 text-xs uppercase font-semibold"
                />
                <input
                  type="number"
                  placeholder="Discount % (e.g. 15)"
                  value={newDiscount}
                  onChange={(e) => setNewDiscount(parseInt(e.target.value) || 0)}
                  className="bg-[#fbf9f5] border border-[#d4c3c1] rounded-lg px-3 py-2 text-xs"
                />
                <input
                  type="number"
                  placeholder="Min Order (₹)"
                  value={newMinOrder}
                  onChange={(e) => setNewMinOrder(parseInt(e.target.value) || 0)}
                  className="bg-[#fbf9f5] border border-[#d4c3c1] rounded-lg px-3 py-2 text-xs"
                />
                <button
                  type="submit"
                  className="bg-[#4a2c2a] text-white rounded-lg px-4 py-2 text-xs font-bold hover:bg-[#321716]"
                >
                  Add Promo Code
                </button>
              </form>
            </div>

            {/* Coupons List */}
            <div className="bg-white rounded-2xl border border-[#e4e2de] soft-shadow p-6 space-y-4">
              <h3 className="font-headline text-xl font-bold text-[#321716]">Active Discount Codes</h3>
              <div className="divide-y divide-[#f5f3ef]">
                {coupons.map((c) => (
                  <div key={c.id} className="py-3 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-xs text-[#321716] tracking-wider uppercase bg-[#fed65b]/30 px-2 py-0.5 rounded-md">
                        {c.code}
                      </span>
                      <p className="text-xs text-[#504443] mt-1">
                        {c.discountPercent}% OFF on orders above ₹{c.minOrder} • Used {c.usageCount} times
                      </p>
                    </div>
                    <button
                      onClick={() => onToggleCoupon(c.id)}
                      className={`px-3 py-1 text-xs font-semibold rounded-lg ${
                        c.isActive ? 'bg-[#153c0c]/15 text-[#153c0c]' : 'bg-[#e4e2de] text-[#827472]'
                      }`}
                    >
                      {c.isActive ? 'Active' : 'Disabled'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* REVIEWS TAB */}
        {activeTab === 'reviews' && (
          <div className="bg-white rounded-2xl border border-[#e4e2de] soft-shadow p-6 space-y-4">
            <h3 className="font-headline text-xl font-bold text-[#321716]">Customer Feedback & Ratings</h3>
            <div className="space-y-4">
              {reviews.map((r) => (
                <div key={r.id} className="p-4 rounded-xl border border-[#e4e2de] bg-[#fbf9f5] space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-xs text-[#321716]">{r.customerName} on <em>{r.productName}</em></span>
                    <span className="text-[10px] text-[#827472]">{r.date}</span>
                  </div>
                  <p className="text-xs text-[#504443] italic">"{r.comment}"</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Selected Order Details Modal */}
        {selectedOrderDetails && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-[#e4e2de]">
              <div className="flex justify-between items-center border-b border-[#f5f3ef] pb-3">
                <h3 className="font-headline text-xl font-bold text-[#321716]">
                  Order {selectedOrderDetails.id} Details
                </h3>
                <button
                  onClick={() => setSelectedOrderDetails(null)}
                  className="text-[#827472] hover:text-[#321716] font-bold"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-[#827472] block">Customer:</span>
                  <p className="font-bold text-[#321716]">{selectedOrderDetails.customerName}</p>
                  <p className="text-[#504443]">{selectedOrderDetails.phone} • {selectedOrderDetails.email}</p>
                </div>

                <div>
                  <span className="text-[#827472] block">Address:</span>
                  <p className="text-[#504443]">{selectedOrderDetails.address}, {selectedOrderDetails.city}</p>
                </div>

                <div>
                  <span className="text-[#827472] block">Items:</span>
                  <div className="mt-1 space-y-1 bg-[#fbf9f5] p-3 rounded-lg border border-[#e4e2de]">
                    {selectedOrderDetails.items.map((it, idx) => (
                      <div key={idx} className="flex justify-between">
                        <span>{it.qty}x {it.productName} ({it.weight})</span>
                        <span className="font-semibold">₹{it.price}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between pt-2 border-t border-[#f5f3ef] font-bold text-sm text-[#321716]">
                  <span>Total Amount:</span>
                  <span className="text-[#4a2c2a] font-headline text-lg">₹{selectedOrderDetails.amount}</span>
                </div>
              </div>

              <button
                onClick={() => setSelectedOrderDetails(null)}
                className="w-full py-2.5 bg-[#4a2c2a] text-white text-xs font-bold rounded-xl"
              >
                Close Slip
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
