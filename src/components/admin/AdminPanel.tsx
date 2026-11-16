import React, { useState } from 'react';
import { Package, FileText, BarChart3, Settings, LogOut, ArrowLeft, ExternalLink, Sparkles } from 'lucide-react';
import { Product, Order } from '../../types/supabase';
import { AdminProductsTab } from './AdminProductsTab';
import { AdminBillingTab } from './AdminBillingTab';
import { AdminSalesTab } from './AdminSalesTab';
import { AdminSettingsTab } from './AdminSettingsTab';
import { isSupabaseConnected } from '../../services/supabase';

interface AdminPanelProps {
  userEmail: string;
  products: Product[];
  orders: Order[];
  onLogout: () => void;
  onBackToStore: () => void;
  onRefreshProducts: () => void;
  onRefreshOrders: () => void;
  onSelectProductPreview: (code: string) => void;
}

export type AdminTab = 'products' | 'billing' | 'sales' | 'settings';

export const AdminPanel: React.FC<AdminPanelProps> = ({
  userEmail,
  products,
  orders,
  onLogout,
  onBackToStore,
  onRefreshProducts,
  onRefreshOrders,
  onSelectProductPreview,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('products');
  const isConnected = isSupabaseConnected();

  const tabs = [
    { id: 'products', label: 'Products', icon: Package, count: products.length },
    { id: 'billing', label: 'Billing', icon: FileText },
    { id: 'sales', label: 'Sales & Orders', icon: BarChart3, count: orders.length },
    { id: 'settings', label: 'Settings & SQL', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#f4f7f7] text-[#0f2022] pb-24 sm:pb-12">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#dce6e4] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-2">
          {/* Brand & Mode */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              onClick={onBackToStore}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 rounded-xl text-[#4f6769] hover:text-[#0f3a3d] hover:bg-[#ebf1f0] transition-colors shrink-0 cursor-pointer"
              title="Return to public storefront"
              aria-label="Return to storefront"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-display text-base sm:text-lg lg:text-xl font-bold tracking-[0.1em] text-[#0f3a3d] truncate">
                  Divesha Seelai
                </span>
                <span className="text-xs font-mono font-bold tracking-[0.04em] uppercase px-2 py-1 rounded bg-[#ebf1f0] text-[#0f3a3d] border border-[#c7d8d6] shrink-0">
                  Admin
                </span>
              </div>
              <span className="text-xs text-[#587274] hidden sm:block truncate">
                Signed in as {userEmail} {isConnected ? '· Live Supabase' : '· Local Mode'}
              </span>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onBackToStore}
              className="hidden sm:inline-flex items-center gap-2 min-h-[44px] px-3 py-2 rounded-full border border-[#c7d8d6] text-xs font-semibold text-[#2d484a] hover:bg-[#ebf1f0] transition-colors cursor-pointer"
            >
              <span>View Storefront</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={onLogout}
              className="min-h-[44px] px-3 sm:px-4 py-2 rounded-full bg-[#ebf1f0] hover:bg-[#dbe6e4] text-[#0f3a3d] text-xs font-semibold transition-colors flex items-center gap-2 cursor-pointer"
              title="Sign out of admin"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Desktop Tab Navigation Strip (Hidden on mobile to maximize viewport, handled by sticky bottom bar) */}
        <div className="hidden md:flex max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 items-center gap-2 overflow-x-auto border-t border-[#e8f0ee]">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as AdminTab)}
                className={`flex items-center gap-2 min-h-[44px] py-3 px-4 border-b-2 text-xs font-semibold uppercase tracking-[0.1em] transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'border-[#0f3a3d] text-[#0f3a3d]'
                    : 'border-transparent text-[#587274] hover:text-[#0f2022]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span
                    className={`num text-xs px-2 py-1 rounded-full font-bold ${
                      isActive ? 'bg-[#0f3a3d] text-white' : 'bg-[#e6eeed] text-[#455e60]'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Tab Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {activeTab === 'products' && (
          <AdminProductsTab
            products={products}
            onRefresh={onRefreshProducts}
            onSelectProductPreview={onSelectProductPreview}
          />
        )}

        {activeTab === 'billing' && (
          <AdminBillingTab
            products={products}
            onOrderSaved={() => {
              onRefreshOrders();
            }}
            onNavigateToSales={() => setActiveTab('sales')}
          />
        )}

        {activeTab === 'sales' && (
          <AdminSalesTab orders={orders} onRefresh={onRefreshOrders} />
        )}

        {activeTab === 'settings' && (
          <AdminSettingsTab
            onRefresh={() => {
              onRefreshProducts();
              onRefreshOrders();
            }}
          />
        )}
      </main>

      {/* Mobile Sticky Bottom Navigation Bar (Optimized for thumb reach, safe area padding) */}
      <nav
        aria-label="Admin mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#dce6e4] flex items-center justify-around pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-lg"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as AdminTab)}
              className={`flex-1 min-h-[44px] flex flex-col items-center justify-center py-1 transition-colors relative cursor-pointer ${
                isActive ? 'text-[#0f3a3d] font-bold' : 'text-[#587274]'
              }`}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {tab.count !== undefined && tab.count > 0 && (
                  <span className="num absolute -top-2 -right-3 text-xs leading-none font-bold px-1 rounded-full bg-[#0f3a3d] text-white">
                    {tab.count}
                  </span>
                )}
              </div>
              <span className="text-xs mt-1 tracking-tight">{tab.label.split(' ')[0]}</span>
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#0f3a3d] mt-1" />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
};
