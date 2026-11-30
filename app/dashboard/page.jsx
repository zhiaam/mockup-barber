"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  ShoppingBag,
  DollarSign,
  Clock,
  ArrowUpRight,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Scissors,
  Users,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import {
  getBookings,
  getOrders,
  getLocalBookings,
  getLocalOrders,
  defaultAppointments,
  defaultOrders,
} from "@/lib/dataSync";

export default function DashboardOverviewPage() {
  const [appointments, setAppointments] = useState(defaultAppointments);
  const [orders, setOrders] = useState(defaultOrders);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [aptRes, ordRes] = await Promise.all([
        getBookings(),
        getOrders(),
      ]);

      if (aptRes.bookings) setAppointments(aptRes.bookings.slice(0, 10));
      if (ordRes.orders) setOrders(ordRes.orders.slice(0, 10));
    } catch (e) {
      console.error("Dashboard overview fetch error:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // 1. Instant local load
    setAppointments(getLocalBookings().slice(0, 10));
    setOrders(getLocalOrders().slice(0, 10));
    setLoading(false);

    // 2. Background check
    fetchData();
  }, []);

  const totalAppointments = appointments.length;
  const pendingAppointments = appointments.filter((a) => a.status === "pending").length;
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce(
    (sum, o) => sum + (Number(o.total_amount) || 0),
    0
  );

  return (
    <div className="space-y-10">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200 dark:border-white/10">
        <div>
          <span className="text-xs uppercase tracking-[2px] font-bold text-accent">
            Internal Management
          </span>
          <h1 className="mt-1 text-3xl md:text-4xl font-black uppercase text-gray-900 dark:text-white">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Real-time view of your appointments, customer orders, and shop revenue.
          </p>
        </div>

        <button
          onClick={fetchData}
          disabled={loading}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 px-4 py-2.5 text-xs font-semibold uppercase tracking-[1px] text-gray-700 dark:text-gray-300 hover:border-accent transition-all"
        >
          <RefreshCw size={14} className={loading ? "animate-spin text-accent" : ""} />
          Refresh Data
        </button>
      </div>

      {/* Metrics Grid */}
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {/* Total Bookings */}
        <div className="rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#141414] p-6 shadow-sm dark:shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs uppercase tracking-[2px] font-bold text-gray-500 dark:text-gray-400">
              Total Appointments
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <CalendarDays size={20} />
            </div>
          </div>
          <div className="text-4xl font-black text-gray-900 dark:text-white">{totalAppointments}</div>
          <p className="mt-2 text-xs text-gray-400">Recorded bookings</p>
        </div>

        {/* Pending Cuts */}
        <div className="rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#141414] p-6 shadow-sm dark:shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs uppercase tracking-[2px] font-bold text-gray-500 dark:text-gray-400">
              Pending Cuts
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
              <Clock size={20} />
            </div>
          </div>
          <div className="text-4xl font-black text-amber-500">{pendingAppointments}</div>
          <p className="mt-2 text-xs text-gray-400">Awaiting confirmation</p>
        </div>

        {/* Total Orders */}
        <div className="rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#141414] p-6 shadow-sm dark:shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs uppercase tracking-[2px] font-bold text-gray-500 dark:text-gray-400">
              Shop Orders
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
              <ShoppingBag size={20} />
            </div>
          </div>
          <div className="text-4xl font-black text-gray-900 dark:text-white">{totalOrders}</div>
          <p className="mt-2 text-xs text-gray-400">Product store sales</p>
        </div>

        {/* Total Revenue */}
        <div className="rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#141414] p-6 shadow-sm dark:shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs uppercase tracking-[2px] font-bold text-gray-500 dark:text-gray-400">
              Order Revenue
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/20 text-accent">
              <DollarSign size={20} />
            </div>
          </div>
          <div className="text-4xl font-black text-accent">${totalRevenue.toFixed(2)}</div>
          <p className="mt-2 text-xs text-gray-400">From online product orders</p>
        </div>
      </div>

      {/* Two Columns: Recent Appointments & Recent Orders */}
      <div className="grid gap-10 xl:grid-cols-2">
        {/* Recent Appointments */}
        <div className="rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#141414] p-6 md:p-8 shadow-sm dark:shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold uppercase text-gray-900 dark:text-white">Recent Appointments</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">Latest scheduled barber visits</p>
            </div>
            <Link
              href="/dashboard/bookings"
              className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[1px] text-accent hover:underline"
            >
              View All <ArrowUpRight size={14} />
            </Link>
          </div>

          {appointments.length === 0 ? (
            <div className="py-12 text-center text-sm text-gray-500">
              No appointments booked yet. They will appear here when customers schedule cuts.
            </div>
          ) : (
            <div className="divide-y divide-gray-100 dark:divide-white/5 overflow-x-auto">
              {appointments.slice(0, 5).map((apt) => (
                <div key={apt.id} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-sm text-gray-900 dark:text-white">{apt.customer_name}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {apt.service_name} • With <strong className="text-accent">{apt.barber_name}</strong>
                    </p>
                    <p className="text-[11px] font-mono text-gray-400 mt-0.5">
                      {apt.appointment_date} at {apt.appointment_time}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        apt.status === "confirmed"
                          ? "bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20"
                          : apt.status === "completed"
                          ? "bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20"
                          : apt.status === "cancelled"
                          ? "bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20"
                          : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20"
                      }`}
                    >
                      {apt.status || "pending"}
                    </span>
                    <span className="block text-xs font-bold text-gray-700 dark:text-gray-300 mt-1">
                      ${apt.service_price}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Orders */}
        <div className="rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#141414] p-6 md:p-8 shadow-sm dark:shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold uppercase text-gray-900 dark:text-white">Recent Shop Orders</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">Latest online store transactions</p>
            </div>
            <Link
              href="/dashboard/orders"
              className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[1px] text-accent hover:underline"
            >
              View All <ArrowUpRight size={14} />
            </Link>
          </div>

          {orders.length === 0 ? (
            <div className="py-12 text-center text-sm text-gray-500">
              No orders placed yet. They will appear here when customers checkout products.
            </div>
          ) : (
            <div className="divide-y divide-gray-100 dark:divide-white/5 overflow-x-auto">
              {orders.slice(0, 5).map((order) => (
                <div key={order.id} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-sm text-gray-900 dark:text-white">{order.customer_name}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-[220px]">
                      {order.shipping_address}
                    </p>
                    <p className="text-[11px] font-mono text-gray-400 mt-0.5">
                      {order.items?.length || 1} item(s) • {order.payment_method}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        order.status === "completed"
                          ? "bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20"
                          : order.status === "processing"
                          ? "bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20"
                          : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20"
                      }`}
                    >
                      {order.status || "pending"}
                    </span>
                    <span className="block text-sm font-black text-accent mt-1">
                      ${Number(order.total_amount).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
