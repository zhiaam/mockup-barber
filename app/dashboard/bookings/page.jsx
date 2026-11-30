"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  Search,
  CheckCircle,
  XCircle,
  Clock,
  Trash2,
  RefreshCw,
  Phone,
  Mail,
  User,
  Scissors,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import {
  getBookings,
  getLocalBookings,
  updateBookingStatus,
  removeBooking,
  defaultAppointments,
} from "@/lib/dataSync";

export default function BookingsManagementPage() {
  const [appointments, setAppointments] = useState(defaultAppointments);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchBookings = async () => {
    try {
      const { bookings: data } = await getBookings();
      if (data && data.length > 0) {
        setAppointments(data);
      }
    } catch (err) {
      console.error("Error fetching appointments:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // 1. Instant local load
    const local = getLocalBookings();
    setAppointments(local);
    setLoading(false);

    // 2. Background check
    fetchBookings();
  }, []);

  const handleUpdateStatus = async (id, newStatus) => {
    setUpdatingId(id);
    try {
      await updateBookingStatus(id, newStatus);
      setAppointments((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status: newStatus } : a))
      );
    } catch (err) {
      alert("Failed to update status: " + err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this appointment?")) return;
    try {
      await removeBooking(id);
      setAppointments((prev) => prev.filter((a) => a.id !== id));
    } catch (err) {
      alert("Failed to delete appointment: " + err.message);
    }
  };

  const filtered = appointments.filter((item) => {
    const matchesFilter = filter === "all" || item.status === filter;
    const query = search.toLowerCase();
    const matchesSearch =
      (item.customer_name || "").toLowerCase().includes(query) ||
      (item.customer_email || "").toLowerCase().includes(query) ||
      (item.barber_name || "").toLowerCase().includes(query) ||
      (item.service_name || "").toLowerCase().includes(query);

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200 dark:border-white/10">
        <div>
          <span className="text-xs uppercase tracking-[2px] font-bold text-accent">
            Appointments
          </span>
          <h1 className="mt-1 text-3xl md:text-4xl font-black uppercase text-gray-900 dark:text-white">
            Schedule & Bookings
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Confirm, complete, or cancel customer appointments.
          </p>
        </div>

        <button
          onClick={fetchBookings}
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
            placeholder="Search customer, barber, or service..."
            className="w-full h-11 pl-11 pr-4 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-xs text-gray-900 dark:text-white placeholder:text-gray-400 focus:border-accent focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {["all", "pending", "confirmed", "completed", "cancelled"].map((tab) => (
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
          <div className="py-20 text-center text-sm text-gray-500">
            Loading appointments...
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-20 text-center text-sm text-gray-500">
            No appointments found matching your filter criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.02] text-[11px] font-bold uppercase tracking-[2px] text-gray-500 dark:text-gray-400">
                  <th className="py-4 px-6">Customer</th>
                  <th className="py-4 px-6">Service & Barber</th>
                  <th className="py-4 px-6">Date & Time</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-white/5 text-sm">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02] transition-colors">
                    {/* Customer Info */}
                    <td className="py-4 px-6">
                      <div className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <User size={14} className="text-accent" />
                        {item.customer_name}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-2 mt-1">
                        <Mail size={12} />
                        {item.customer_email}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-2 mt-0.5">
                        <Phone size={12} />
                        {item.customer_phone}
                      </div>
                      {item.special_request && (
                        <p className="mt-2 text-xs italic text-amber-700 dark:text-amber-300/80 bg-amber-500/10 p-2 rounded-lg border border-amber-500/20 max-w-xs">
                          &quot;{item.special_request}&quot;
                        </p>
                      )}
                    </td>

                    {/* Service & Barber */}
                    <td className="py-4 px-6">
                      <div className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                        <Scissors size={14} className="text-accent" />
                        {item.service_name}
                      </div>
                      <div className="text-xs text-accent mt-1">
                        Barber: <strong className="text-gray-900 dark:text-white">{item.barber_name}</strong>
                      </div>
                      <div className="text-xs font-mono font-bold text-gray-700 dark:text-gray-300 mt-1">
                        ${item.service_price}
                      </div>
                    </td>

                    {/* Date & Time */}
                    <td className="py-4 px-6">
                      <div className="font-semibold text-gray-900 dark:text-white">
                        {item.appointment_date}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 font-mono mt-1">
                        {item.appointment_time}
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="py-4 px-6">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          item.status === "confirmed"
                            ? "bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20"
                            : item.status === "completed"
                            ? "bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20"
                            : item.status === "cancelled"
                            ? "bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20"
                            : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20"
                        }`}
                      >
                        {item.status || "pending"}
                      </span>
                    </td>

                    {/* Quick Status Buttons */}
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {item.status !== "confirmed" && item.status !== "completed" && (
                          <button
                            onClick={() => handleUpdateStatus(item.id, "confirmed")}
                            disabled={updatingId === item.id}
                            title="Confirm Booking"
                            className="px-2.5 py-1.5 rounded-lg border border-green-500/30 text-green-600 dark:text-green-400 hover:bg-green-500/10 text-xs font-bold uppercase tracking-wider"
                          >
                            Confirm
                          </button>
                        )}

                        {item.status !== "completed" && (
                          <button
                            onClick={() => handleUpdateStatus(item.id, "completed")}
                            disabled={updatingId === item.id}
                            title="Mark as Completed"
                            className="px-2.5 py-1.5 rounded-lg border border-blue-500/30 text-blue-600 dark:text-blue-400 hover:bg-blue-500/10 text-xs font-bold uppercase tracking-wider"
                          >
                            Done
                          </button>
                        )}

                        {item.status !== "cancelled" && (
                          <button
                            onClick={() => handleUpdateStatus(item.id, "cancelled")}
                            disabled={updatingId === item.id}
                            title="Cancel Booking"
                            className="px-2.5 py-1.5 rounded-lg border border-amber-500/30 text-amber-600 dark:text-amber-400 hover:bg-amber-500/10 text-xs font-bold uppercase tracking-wider"
                          >
                            Cancel
                          </button>
                        )}

                        <button
                          onClick={() => handleDelete(item.id)}
                          title="Delete Booking"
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
