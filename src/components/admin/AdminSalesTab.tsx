import React, { useState } from 'react';
import { Download, Calendar, Filter, MessageCircle, CheckCircle, Clock, Truck, ChevronDown } from 'lucide-react';
import { Order } from '../../types/supabase';
import { DateFilterType, filterOrdersByDate, exportOrdersToCSV, updateOrderStatus } from '../../services/orderService';
import { formatINR } from '../../utils/sareeUtils';
import { HeroPrice } from '../PriceDisplay';

interface AdminSalesTabProps {
  orders: Order[];
  onRefresh: () => void;
}

export const AdminSalesTab: React.FC<AdminSalesTabProps> = ({ orders, onRefresh }) => {
  const [filterType, setFilterType] = useState<DateFilterType>('all');
  const [customFrom, setCustomFrom] = useState('');
  const [customTo, setCustomTo] = useState('');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const filteredOrders = filterOrdersByDate(orders, filterType, customFrom, customTo);

  // Summary Metrics for selected range
  const totalSales = filteredOrders.reduce((sum, o) => sum + o.total, 0);
  const totalCount = filteredOrders.length;
  const avgOrderValue = totalCount > 0 ? Math.round(totalSales / totalCount) : 0;
  const paidCount = filteredOrders.filter((o) => o.status === 'paid' || o.status === 'delivered').length;
  const pendingCount = filteredOrders.filter((o) => o.status === 'pending').length;

  const handleStatusChange = async (orderId: string, newStatus: 'pending' | 'paid' | 'delivered') => {
    setUpdatingId(orderId);
    try {
      await updateOrderStatus(orderId, newStatus);
      onRefresh();
    } catch (err: any) {
      alert(`Failed to update status: ${err.message}`);
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'paid':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'pending':
      default:
        return 'bg-amber-100 text-amber-800 border-amber-300';
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Summary Strip (Prompt: Summary strip above the table: number of orders and total sales for the selected range) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-[#dce6e4] shadow-xs">
          <span className="text-xs font-sans uppercase tracking-[0.08em] font-semibold text-[#587274] block">
            Total Orders
          </span>
          <span className="num text-xl sm:text-2xl lg:text-3xl font-bold text-[#0f2022] mt-1 block">
            {totalCount}
          </span>
          <span className="text-xs text-[#0f3a3d] mt-1 block font-medium truncate">
            {filterType.toUpperCase()} RANGE
          </span>
        </div>

        <div className="bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-[#dce6e4] shadow-xs">
          <span className="text-xs font-sans uppercase tracking-[0.08em] font-semibold text-[#587274] block">
            Total Sales Revenue
          </span>
          <HeroPrice
            amount={totalSales}
            className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#0f3a3d] mt-1"
          />
          <span className="num text-xs text-emerald-700 mt-1 block font-medium truncate">
            Avg: {formatINR(avgOrderValue)}
          </span>
        </div>

        <div className="bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-[#dce6e4] shadow-xs">
          <span className="text-xs font-sans uppercase tracking-[0.08em] font-semibold text-[#587274] block">
            Completed / Paid
          </span>
          <span className="num text-xl sm:text-2xl lg:text-3xl font-bold text-emerald-800 mt-1 block">
            {paidCount}
          </span>
          <span className="text-xs text-[#4f6769] mt-1 block truncate">
            Dispatched or settled
          </span>
        </div>

        <div className="bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-[#dce6e4] shadow-xs">
          <span className="text-xs font-sans uppercase tracking-[0.08em] font-semibold text-[#587274] block">
            Pending Orders
          </span>
          <span className="num text-xl sm:text-2xl lg:text-3xl font-bold text-amber-800 mt-1 block">
            {pendingCount}
          </span>
          <span className="text-xs text-amber-700 mt-1 block truncate">
            Awaiting WhatsApp payment
          </span>
        </div>
      </div>

      {/* Filter Bar & Export Actions */}
      <div className="bg-white p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-[#dce6e4] shadow-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 sm:gap-4">
        {/* Quick Range Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
          {[
            { id: '7days', label: 'Last 7 Days' },
            { id: '10days', label: 'Last 10 Days' },
            { id: '30days', label: 'Last 30 Days' },
            { id: 'all', label: 'All Orders' },
            { id: 'custom', label: 'Custom Range' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterType(tab.id as DateFilterType)}
              className={`min-h-[44px] px-3 sm:px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                filterType === tab.id
                  ? 'bg-[#0f3a3d] text-white shadow-xs'
                  : 'bg-[#f4f7f7] text-[#2d484a] border border-[#c7d8d6] hover:bg-[#ebf1f0]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Export to CSV Button */}
        <button
          onClick={() => exportOrdersToCSV(filteredOrders)}
          disabled={filteredOrders.length === 0}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-[#0f3a3d] text-[#0f3a3d] hover:bg-[#0f3a3d] hover:text-white text-xs font-semibold uppercase tracking-[0.08em] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 shrink-0 w-full md:w-auto"
        >
          <Download className="w-4 h-4" />
          <span>Export to CSV</span>
        </button>
      </div>

      {/* Calendar Date Picker */}
      {filterType === 'custom' && (
        <div className="bg-[#f4f7f7] p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-[#dce6e4] flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 animate-in fade-in">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#0f3a3d]" />
            <span className="text-xs font-semibold text-[#2d484a]">Custom Date Range:</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="flex-1 sm:flex-initial">
              <label className="block text-xs uppercase tracking-[0.08em] font-bold text-[#587274] mb-1">From</label>
              <input
                type="date"
                value={customFrom}
                onChange={(e) => setCustomFrom(e.target.value)}
                className="num w-full sm:w-auto min-h-[40px] px-3 py-1 rounded-lg border border-[#c7d8d6] text-xs bg-white text-[#0f2022]"
              />
            </div>
            <div className="flex-1 sm:flex-initial">
              <label className="block text-xs uppercase tracking-[0.08em] font-bold text-[#587274] mb-1">To</label>
              <input
                type="date"
                value={customTo}
                onChange={(e) => setCustomTo(e.target.value)}
                className="num w-full sm:w-auto min-h-[40px] px-3 py-1 rounded-lg border border-[#c7d8d6] text-xs bg-white text-[#0f2022]"
              />
            </div>
          </div>
        </div>
      )}

      {/* Orders Table (Desktop) & Cards (Mobile) */}
      <div className="bg-white rounded-xl sm:rounded-2xl border border-[#dce6e4] shadow-xs overflow-hidden">
        {filteredOrders.length === 0 ? (
          <div className="p-8 sm:p-12 text-center text-xs text-[#587274]">
            No orders found for the selected {filterType} date range.
          </div>
        ) : (
          <>
            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs text-[#0f2022]">
                <thead className="bg-[#f4f7f7] border-b border-[#e5eceb] text-xs uppercase tracking-[0.08em] text-[#4f6769] font-semibold">
                  <tr>
                    <th className="py-3 px-4">Order ID & Date</th>
                    <th className="py-3 px-4">Customer & Phone</th>
                    <th className="py-3 px-4">Products Ordered</th>
                    <th className="py-3 px-4">Delivery Address</th>
                    <th className="py-3 px-4 text-right">Total</th>
                    <th className="py-3 px-4 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e8f0ee]">
                  {filteredOrders.map((order) => {
                    const dateStr = new Date(order.created_at).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    });

                    return (
                      <tr key={order.id} className="hover:bg-[#f6f9f9] transition-colors">
                        <td className="py-4 px-4 font-mono">
                          <span className="font-bold text-[#0f3a3d] block tracking-[0.02em] whitespace-nowrap">{order.id}</span>
                          <span className="num text-xs text-[#587274] whitespace-nowrap">{dateStr}</span>
                        </td>

                        <td className="py-4 px-4">
                          <span className="font-semibold text-[#0f2022] block">
                            {order.customer_name}
                          </span>
                          <a
                            href={`https://wa.me/91${order.phone.replace(/[^0-9]/g, '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-[#128c7e] hover:underline font-mono tracking-[0.02em] whitespace-nowrap"
                          >
                            <MessageCircle className="w-3 h-3 fill-current" />
                            <span>{order.phone}</span>
                          </a>
                        </td>

                        <td className="py-4 px-4 max-w-xs">
                          <div className="space-y-1">
                            {order.items.map((it, i) => (
                              <div key={i} className="flex items-center gap-2 text-xs truncate">
                                <span className="font-mono font-bold text-[#0f3a3d] tracking-[0.02em] whitespace-nowrap">
                                  {it.product_code}
                                </span>
                                <span className="truncate text-[#2d484a]">
                                  {it.product_name}
                                </span>
                                <span className="num text-[#587274] whitespace-nowrap">
                                  (x{it.quantity})
                                </span>
                              </div>
                            ))}
                          </div>
                        </td>

                        <td className="py-4 px-4 max-w-[200px] truncate text-xs text-[#4f6769]">
                          {order.address}
                        </td>

                        <td className="num py-4 px-4 text-right font-bold text-[#0f3a3d] whitespace-nowrap">
                          {formatINR(order.total)}
                        </td>

                        {/* Inline Status Dropdown */}
                        <td className="py-4 px-4 text-center">
                          <select
                            value={order.status}
                            onChange={(e) => handleStatusChange(order.id, e.target.value as any)}
                            disabled={updatingId === order.id}
                            className={`min-h-[36px] px-3 py-1 rounded-full text-xs font-semibold border cursor-pointer ${getStatusBadge(
                              order.status
                            )}`}
                          >
                            <option value="pending">Pending</option>
                            <option value="paid">Paid</option>
                            <option value="delivered">Delivered</option>
                          </select>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Card View */}
            <div className="md:hidden divide-y divide-[#e5eceb]">
              {filteredOrders.map((order) => {
                const dateStr = new Date(order.created_at).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                });

                return (
                  <div key={order.id} className="p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-[#0f3a3d] text-xs tracking-[0.02em] whitespace-nowrap">
                          {order.id}
                        </span>
                        <span className="num text-xs text-[#587274] whitespace-nowrap">· {dateStr}</span>
                      </div>

                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value as any)}
                        className={`min-h-[40px] px-3 py-1 rounded-full text-xs font-semibold border cursor-pointer ${getStatusBadge(
                          order.status
                        )}`}
                      >
                        <option value="pending">Pending</option>
                        <option value="paid">Paid</option>
                        <option value="delivered">Delivered</option>
                      </select>
                    </div>

                    <div>
                      <h5 className="text-sm font-bold text-[#0f2022]">
                        {order.customer_name}
                      </h5>
                      <a
                        href={`https://wa.me/91${order.phone.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-[#128c7e] font-mono tracking-[0.02em] whitespace-nowrap mt-1"
                      >
                        <MessageCircle className="w-3 h-3 fill-current" />
                        <span>+{order.phone}</span>
                      </a>
                    </div>

                    <div className="bg-[#f4f7f7] p-2 rounded-lg text-xs space-y-1">
                      {order.items.map((it, idx) => (
                        <div key={idx} className="flex justify-between gap-2 text-xs">
                          <span className="truncate">
                            <strong className="font-mono text-[#0f3a3d]">{it.product_code}</strong> · {it.product_name}
                          </span>
                          <span className="num font-semibold shrink-0 whitespace-nowrap">x{it.quantity}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-baseline justify-between pt-1">
                      <span className="text-xs text-[#587274] truncate max-w-[200px]">{order.address}</span>
                      <span className="num text-base font-bold text-[#0f3a3d] shrink-0 ml-2 whitespace-nowrap">
                        {formatINR(order.total)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
