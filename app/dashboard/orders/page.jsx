"use client";

import { useEffect, useState } from "react";
import {
  ShoppingBag,
  Search,
  CheckCircle,
  Truck,
  Trash2,
  RefreshCw,
  Mail,
  Phone,
  MapPin,
  CreditCard,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import {
  getOrders,
  getLocalOrders,
  updateOrderStatus,
  removeOrder,
  defaultOrders,
} from "@/lib/dataSync";

export default function OrdersManagementPage() {
  const [orders, setOrders] = useState(defaultOrders);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchOrders = async () => {
    try {
      const { orders: data } = await getOrders();
      if (data && data.length > 0) {
        setOrders(data);
      }
    } catch (err) {
      console.error("Error fetching orders:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // 1. Instant local load
    const local = getLocalOrders();
    setOrders(local);
    setLoading(false);

    // 2. Background check
    fetchOrders();
  }, []);

  const handleUpdateStatus = async (id, newStatus) => {
    setUpdatingId(id);
    try {
      await updateOrderStatus(id, newStatus);
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
      );
    } catch (err) {
      alert("Failed to update status: " + err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this order?")) return;
    try {
      await removeOrder(id);
      setOrders((prev) => prev.filter((o) => o.id !== id));
    } catch (err) {
      alert("Failed to delete order: " + err.message);
    }
  };

  const filtered = orders.filter((item) => {
    const matchesFilter = filter === "all" || item.status === filter;
    const query = search.toLowerCase();
    const matchesSearch =
      (item.customer_name || "").toLowerCase().includes(query) ||
      (item.customer_email || "").toLowerCase().includes(query) ||
      (item.shipping_address || "").toLowerCase().includes(query) ||
      (item.id || "").toLowerCase().includes(query);

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200 dark:border-white/10">
        <div>
          <span className="text-xs uppercase tracking-[2px] font-bold text-accent">
            Shop Orders
          </span>
          <h1 className="mt-1 text-3xl md:text-4xl font-black uppercase text-gray-900 dark:text-white">
            Customer Orders
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Track, process, and fulfill customer product orders.
          </p>
        </div>

        <button
          onClick={fetchOrders}
          disabled={loading}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 px-4 py-2.5 text-xs font-semibold uppercase tracking-[1px] text-gray-700 dark:text-gray-300 hover:border-accent transition-all"
        >
          <RefreshCw size={14} className={loading ? "animate-spin text-accent" : ""} />
          Refresh
        </button>
      </div>

      {/* Controls: Search & Tabs */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        <div className="relative max-w-md w-full">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customer, address, or order ID..."
            className="w-full h-11 pl-11 pr-4 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-xs text-gray-900 dark:text-white placeholder:text-gray-400 focus:border-accent focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {["all", "pending", "processing", "completed", "cancelled"].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-[1px] transition-all ${
                filter === tab
                  ? "bg-accent text-primary shadow"
                  : "bg-white dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white border border-gray-200 dark:border-transparent"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#141414] shadow-sm dark:shadow-xl overflow-hidden">
        {loading ? (
          <div className="py-20 text-center text-sm text-gray-500">Loading orders...</div>
        ) : filtered.length === 0 ? (
          <div className="py-20 text-center text-sm text-gray-500">
            No orders found matching your filter criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.02] text-[11px] font-bold uppercase tracking-[2px] text-gray-500 dark:text-gray-400">
                  <th className="py-4 px-6">Order ID & Customer</th>
                  <th className="py-4 px-6">Items Purchased</th>
                  <th className="py-4 px-6">Delivery Address</th>
                  <th className="py-4 px-6">Total & Method</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-white/5 text-sm">
                {filtered.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02] transition-colors">
                    {/* Customer */}
                    <td className="py-4 px-6">
                      <div className="font-mono text-xs text-accent">
                        #{order.id.slice(0, 8)}
                      </div>
                      <div className="font-bold text-gray-900 dark:text-white mt-1">
                        {order.customer_name}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1.5 mt-1">
                        <Mail size={12} />
                        {order.customer_email}
                      </div>
                      {order.customer_phone && (
                        <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1.5 mt-0.5">
                          <Phone size={12} />
                          {order.customer_phone}
                        </div>
                      )}
                    </td>

                    {/* Items */}
                    <td className="py-4 px-6">
                      <div className="space-y-1">
                        {(order.items || []).map((item, idx) => (
                          <div key={idx} className="text-xs text-gray-700 dark:text-gray-300">
                            <span className="font-bold text-accent">{item.quantity}x</span>{" "}
                            {item.name} (${Number(item.price).toFixed(2)})
                          </div>
                        ))}
                        {(!order.items || order.items.length === 0) && (
                          <span className="text-xs text-gray-400">Items recorded</span>
                        )}
                      </div>
                    </td>

                    {/* Address */}
                    <td className="py-4 px-6">
                      <div className="text-xs text-gray-700 dark:text-gray-300 flex items-start gap-1.5 max-w-xs">
                        <MapPin size={14} className="shrink-0 text-accent mt-0.5" />
                        <span>{order.shipping_address}</span>
                      </div>
                      {order.notes && (
                        <p className="mt-1 text-[11px] text-gray-400 italic">
                          Note: {order.notes}
                        </p>
                      )}
                    </td>

                    {/* Total & Payment */}
                    <td className="py-4 px-6">
                      <div className="font-black text-accent text-base">
                        ${Number(order.total_amount).toFixed(2)}
                      </div>
                      <div className="text-[11px] text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-0.5 uppercase tracking-wider">
                        <CreditCard size={12} />
                        {order.payment_method || "mock_card"}
                      </div>
                    </td>

                    {/* Status */}
                    <td className="py-4 px-6">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          order.status === "completed"
                            ? "bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20"
                            : order.status === "processing"
                            ? "bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20"
                            : order.status === "cancelled"
                            ? "bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20"
                            : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20"
                        }`}
                      >
                        {order.status || "pending"}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {order.status !== "processing" && order.status !== "completed" && (
                          <button
                            onClick={() => handleUpdateStatus(order.id, "processing")}
                            disabled={updatingId === order.id}
                            title="Set to Processing"
                            className="px-2.5 py-1.5 rounded-lg border border-blue-500/30 text-blue-600 dark:text-blue-400 hover:bg-blue-500/10 text-xs font-bold uppercase tracking-wider"
                          >
                            Process
                          </button>
                        )}

                        {order.status !== "completed" && (
                          <button
                            onClick={() => handleUpdateStatus(order.id, "completed")}
                            disabled={updatingId === order.id}
                            title="Complete Order"
                            className="px-2.5 py-1.5 rounded-lg border border-green-500/30 text-green-600 dark:text-green-400 hover:bg-green-500/10 text-xs font-bold uppercase tracking-wider"
                          >
                            Complete
                          </button>
                        )}

                        <button
                          onClick={() => handleDelete(order.id)}
                          title="Delete Order"
                          className="p-1.5 rounded-lg text-red-500 hover:bg-red-500/10 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
