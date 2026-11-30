"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  FileText,
  Printer,
  Calendar,
  DollarSign,
  TrendingUp,
  ShoppingBag,
  Scissors,
  RefreshCw,
  FileSpreadsheet,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { getStoredUser } from "@/lib/auth";
import {
  getBookings,
  getOrders,
  getLocalBookings,
  getLocalOrders,
  defaultAppointments,
  defaultOrders,
} from "@/lib/dataSync";

export default function ReportsPage() {
  const router = useRouter();
  const [timeframe, setTimeframe] = useState("month");
  const [appointments, setAppointments] = useState(defaultAppointments);
  const [orders, setOrders] = useState(defaultOrders);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = getStoredUser();
    if (user && user.role !== "admin") {
      router.replace("/dashboard/bookings");
      return;
    }

    // 1. Instant local load
    setAppointments(getLocalBookings());
    setOrders(getLocalOrders());
    setLoading(false);

    // 2. Background check
    fetchReportData();
  }, [router]);

  const fetchReportData = async () => {
    try {
      const [aptRes, ordRes] = await Promise.all([
        getBookings(),
        getOrders(),
      ]);

      if (aptRes.bookings) setAppointments(aptRes.bookings);
      if (ordRes.orders) setOrders(ordRes.orders);
    } catch (err) {
      console.error("Error fetching report data:", err);
    } finally {
      setLoading(false);
    }
  };

  const filteredData = useMemo(() => {
    const now = new Date();
    let cutoff = new Date(0);

    if (timeframe === "week") {
      cutoff = new Date();
      cutoff.setDate(now.getDate() - 7);
    } else if (timeframe === "month") {
      cutoff = new Date();
      cutoff.setDate(now.getDate() - 30);
    } else if (timeframe === "year") {
      cutoff = new Date();
      cutoff.setDate(now.getDate() - 365);
    }

    const filteredApts = appointments.filter((a) => {
      const d = a.created_at ? new Date(a.created_at) : new Date();
      return d >= cutoff;
    });

    const filteredOrds = orders.filter((o) => {
      const d = o.created_at ? new Date(o.created_at) : new Date();
      return d >= cutoff;
    });

    const combined = [
      ...filteredApts.map((a) => ({
        id: a.id ? `APT-${a.id.slice(0, 8).toUpperCase()}` : "APT-NEW",
        date: a.appointment_date || a.created_at?.slice(0, 10) || "Today",
        type: "Barber Service",
        customer: a.customer_name,
        details: `${a.service_name} (${a.barber_name})`,
        status: a.status || "confirmed",
        amount: Number(a.service_price) || 0,
      })),
      ...filteredOrds.map((o) => ({
        id: o.id ? `ORD-${o.id.slice(0, 8).toUpperCase()}` : "ORD-NEW",
        date: o.created_at ? o.created_at.slice(0, 10) : "Today",
        type: "Product Store",
        customer: o.customer_name,
        details: `${(o.items || []).length || 1} product item(s)`,
        status: o.status || "completed",
        amount: Number(o.total_amount) || 0,
      })),
    ];

    combined.sort((a, b) => new Date(b.date) - new Date(a.date));

    const totalServiceRev = filteredApts.reduce(
      (sum, a) => sum + (Number(a.service_price) || 0),
      0
    );
    const totalOrderRev = filteredOrds.reduce(
      (sum, o) => sum + (Number(o.total_amount) || 0),
      0
    );
    const grossTotal = totalServiceRev + totalOrderRev;
    const avgValue =
      combined.length > 0 ? grossTotal / combined.length : 0;

    return {
      transactions: combined,
      totalCount: combined.length,
      serviceCount: filteredApts.length,
      orderCount: filteredOrds.length,
      totalServiceRev,
      totalOrderRev,
      grossTotal,
      avgValue,
    };
  }, [timeframe, appointments, orders]);

  const handlePrintPDF = () => {
    window.print();
  };

  const handleExportCSV = () => {
    const headers = ["Transaction ID,Date,Type,Customer,Details,Status,Amount ($)"];
    const rows = filteredData.transactions.map(
      (t) =>
        `"${t.id}","${t.date}","${t.type}","${t.customer}","${t.details}","${t.status}",${t.amount.toFixed(2)}`
    );
    const csvContent =
      "data:text/csv;charset=utf-8," + [headers, ...rows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `barbershop-financial-report-${timeframe}-${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 print:p-0 print:space-y-4">
      {/* Print-only Header */}
      <div className="hidden print:block border-b-2 border-black pb-4 mb-6">
        <h1 className="text-3xl font-black uppercase text-black">
          MODERN BARBERSHOP
        </h1>
        <p className="text-xs text-gray-700">
          Official Financial & Transaction Statement • Period: {timeframe.toUpperCase()}
        </p>
        <p className="text-[10px] text-gray-500 mt-1">
          Report Generated: {new Date().toLocaleString()}
        </p>
      </div>

      {/* Screen Top Header */}
      <div className="print:hidden flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200 dark:border-white/10">
        <div>
          <span className="text-xs uppercase tracking-[2px] font-bold text-accent">
            Financial Intelligence
          </span>
          <h1 className="mt-1 text-3xl md:text-4xl font-black uppercase text-gray-900 dark:text-white">
            Transaction Reports
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Generate and export financial statements for weekly, monthly, or annual review.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start">
          <button
            onClick={handlePrintPDF}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-xs font-bold uppercase tracking-[1.5px] text-primary transition-all hover:scale-[1.02] hover:shadow-lg"
          >
            <Printer size={16} />
            Export / Print PDF
          </button>

          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 px-4 py-2.5 text-xs font-bold uppercase tracking-[1px] text-gray-700 dark:text-gray-300 hover:border-accent transition-all"
          >
            <FileSpreadsheet size={16} />
            Excel (CSV)
          </button>

          <button
            onClick={fetchReportData}
            disabled={loading}
            className="p-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-gray-700 dark:text-gray-300 hover:border-accent"
          >
            <RefreshCw size={16} className={loading ? "animate-spin text-accent" : ""} />
          </button>
        </div>
      </div>

      {/* Timeframe Selector */}
      <div className="print:hidden flex items-center justify-between">
        <div className="flex gap-2">
          {[
            { id: "week", label: "This Week" },
            { id: "month", label: "This Month" },
            { id: "year", label: "This Year" },
            { id: "all", label: "All Time" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setTimeframe(item.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-[1px] transition-all ${
                timeframe === item.id
                  ? "bg-accent text-primary shadow"
                  : "bg-white dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white border border-gray-200 dark:border-transparent"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 print:grid-cols-4 print:gap-4">
        {/* Gross Revenue */}
        <div className="rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#141414] p-6 shadow-sm dark:shadow-xl print:border-gray-300 print:bg-white print:text-black">
          <span className="text-[11px] uppercase tracking-[2px] font-bold text-gray-500 dark:text-gray-400 print:text-gray-600 block mb-2">
            Gross Total Revenue
          </span>
          <div className="text-3xl font-black text-accent print:text-black">
            ${filteredData.grossTotal.toFixed(2)}
          </div>
          <span className="text-xs text-gray-500 dark:text-gray-400 print:text-gray-500 mt-1 block">
            {filteredData.totalCount} total transactions
          </span>
        </div>

        {/* Cuts / Services */}
        <div className="rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#141414] p-6 shadow-sm dark:shadow-xl print:border-gray-300 print:bg-white print:text-black">
          <span className="text-[11px] uppercase tracking-[2px] font-bold text-gray-500 dark:text-gray-400 print:text-gray-600 block mb-2">
            Barber Cuts Revenue
          </span>
          <div className="text-3xl font-black text-gray-900 dark:text-white print:text-black">
            ${filteredData.totalServiceRev.toFixed(2)}
          </div>
          <span className="text-xs text-gray-500 dark:text-gray-400 print:text-gray-500 mt-1 block">
            {filteredData.serviceCount} service appointments
          </span>
        </div>

        {/* Product Orders */}
        <div className="rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#141414] p-6 shadow-sm dark:shadow-xl print:border-gray-300 print:bg-white print:text-black">
          <span className="text-[11px] uppercase tracking-[2px] font-bold text-gray-500 dark:text-gray-400 print:text-gray-600 block mb-2">
            Product Store Revenue
          </span>
          <div className="text-3xl font-black text-gray-900 dark:text-white print:text-black">
            ${filteredData.totalOrderRev.toFixed(2)}
          </div>
          <span className="text-xs text-gray-500 dark:text-gray-400 print:text-gray-500 mt-1 block">
            {filteredData.orderCount} retail sales
          </span>
        </div>

        {/* Average Value */}
        <div className="rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#141414] p-6 shadow-sm dark:shadow-xl print:border-gray-300 print:bg-white print:text-black">
          <span className="text-[11px] uppercase tracking-[2px] font-bold text-gray-500 dark:text-gray-400 print:text-gray-600 block mb-2">
            Avg. Ticket Value
          </span>
          <div className="text-3xl font-black text-gray-900 dark:text-white print:text-black">
            ${filteredData.avgValue.toFixed(2)}
          </div>
          <span className="text-xs text-gray-500 dark:text-gray-400 print:text-gray-500 mt-1 block">
            Per customer checkout
          </span>
        </div>
      </div>

      {/* Transaction Breakdown Table */}
      <div className="rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#141414] shadow-sm dark:shadow-xl overflow-hidden print:border-gray-300 print:bg-white">
        <div className="p-6 border-b border-gray-200 dark:border-white/10 flex items-center justify-between print:border-gray-200">
          <div>
            <h2 className="text-xl font-bold uppercase text-gray-900 dark:text-white print:text-black">
              Consolidated Transaction Ledger
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 print:text-gray-600">
              Itemized ledger of appointment cuts and online product orders
            </p>
          </div>
          <span className="text-xs font-mono font-bold text-accent print:text-gray-700">
            {filteredData.transactions.length} Records
          </span>
        </div>

        {filteredData.transactions.length === 0 ? (
          <div className="py-20 text-center text-sm text-gray-500">
            No transactions found for the selected {timeframe}.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.02] text-[11px] font-bold uppercase tracking-[2px] text-gray-500 dark:text-gray-400 print:border-gray-300 print:text-black print:bg-gray-100">
                  <th className="py-3 px-6">ID & Date</th>
                  <th className="py-3 px-6">Channel</th>
                  <th className="py-3 px-6">Customer</th>
                  <th className="py-3 px-6">Item / Service Details</th>
                  <th className="py-3 px-6">Status</th>
                  <th className="py-3 px-6 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-white/5 text-sm print:divide-gray-200">
                {filteredData.transactions.map((tx, idx) => (
                  <tr key={idx} className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02] print:text-black">
                    <td className="py-3.5 px-6 font-mono text-xs text-accent print:text-black">
                      <div>{tx.id}</div>
                      <div className="text-[11px] text-gray-400 print:text-gray-600 mt-0.5">
                        {tx.date}
                      </div>
                    </td>

                    <td className="py-3.5 px-6">
                      <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 print:text-black">
                        {tx.type}
                      </span>
                    </td>

                    <td className="py-3.5 px-6 font-bold text-gray-900 dark:text-white print:text-black">
                      {tx.customer}
                    </td>

                    <td className="py-3.5 px-6 text-xs text-gray-600 dark:text-gray-300 print:text-gray-700">
                      {tx.details}
                    </td>

                    <td className="py-3.5 px-6">
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-800 dark:text-gray-300 print:border-gray-300 print:text-black">
                        {tx.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-6 text-right font-black text-accent print:text-black">
                      ${tx.amount.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Print Signature & Footer */}
      <div className="hidden print:flex justify-between pt-12 text-xs text-gray-600">
        <div>
          <p className="border-t border-gray-400 pt-2 w-48 text-center font-bold">
            Store Manager Signature
          </p>
        </div>
        <div>
          <p className="border-t border-gray-400 pt-2 w-48 text-center font-bold">
            Accounting Approval
          </p>
        </div>
      </div>
    </div>
  );
}
