"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Users,
  Plus,
  Pencil,
  Trash2,
  RefreshCw,
  Search,
  ShieldCheck,
  UserCheck,
  Mail,
  Phone,
  Lock,
  X,
  AlertCircle,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { getStoredUser } from "@/lib/auth";
import {
  getEmployees,
  getLocalEmployees,
  persistEmployee,
  removeEmployee,
  defaultEmployees,
} from "@/lib/dataSync";

export default function EmployeesManagementPage() {
  const router = useRouter();
  const [employees, setEmployees] = useState(defaultEmployees);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentEmpId, setCurrentEmpId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "employee",
    phone: "",
  });

  useEffect(() => {
    const user = getStoredUser();
    if (user && user.role !== "admin") {
      router.replace("/dashboard/bookings");
      return;
    }

    // 1. Instant synchronous local load on page mount
    const local = getLocalEmployees();
    setEmployees(local);
    setLoading(false);

    // 2. Background check
    fetchEmployees();
  }, [router]);

  const fetchEmployees = async () => {
    try {
      const { employees: data } = await getEmployees();
      if (data && data.length > 0) {
        setEmployees(data);
      }
    } catch (err) {
      console.warn("Fetch error, using local employee list:", err);
    } finally {
      setLoading(false);
    }
  };

  const openAddModal = () => {
    setIsEditing(false);
    setCurrentEmpId(null);
    setFormData({
      name: "",
      email: "",
      password: "",
      role: "employee",
      phone: "",
    });
    setErrorMessage("");
    setIsModalOpen(true);
  };

  const openEditModal = (emp) => {
    setIsEditing(true);
    setCurrentEmpId(emp.id);
    setFormData({
      name: emp.name,
      email: emp.email,
      password: emp.password || "",
      role: emp.role || "employee",
      phone: emp.phone || "",
    });
    setErrorMessage("");
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.name.trim() || !formData.email.trim()) {
      setErrorMessage("Please provide name and email.");
      return;
    }

    if (!isEditing && !formData.password.trim()) {
      setErrorMessage("Please provide a password for the new employee.");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        role: formData.role,
        phone: formData.phone.trim() || "-",
      };

      if (formData.password.trim()) {
        payload.password = formData.password.trim();
      }

      const { finalEmployee } = await persistEmployee(
        payload,
        isEditing,
        currentEmpId
      );

      if (isEditing) {
        setEmployees((prev) =>
          prev.map((emp) => (emp.id === currentEmpId ? finalEmployee : emp))
        );
      } else {
        setEmployees((prev) => [...prev, finalEmployee]);
      }

      setIsModalOpen(false);
    } catch (err) {
      console.error("Employee submit error:", err);
      setErrorMessage("Failed to save employee.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (emp) => {
    if (emp.email === "admin@gmail.com") {
      alert("The primary admin account cannot be deleted.");
      return;
    }

    if (!confirm(`Are you sure you want to remove ${emp.name}?`)) return;

    try {
      await removeEmployee(emp.id);
      setEmployees((prev) => prev.filter((e) => e.id !== emp.id));
    } catch (err) {
      console.error("Delete employee error:", err);
    }
  };

  const filtered = employees.filter((emp) => {
    const matchesRole = roleFilter === "all" || emp.role === roleFilter;
    const query = search.toLowerCase();
    const matchesSearch =
      (emp.name || "").toLowerCase().includes(query) ||
      (emp.email || "").toLowerCase().includes(query) ||
      (emp.phone || "").toLowerCase().includes(query);

    return matchesRole && matchesSearch;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200 dark:border-white/10">
        <div>
          <span className="text-xs uppercase tracking-[2px] font-bold text-accent">
            Access Control
          </span>
          <h1 className="mt-1 text-3xl md:text-4xl font-black uppercase text-gray-900 dark:text-white">
            Staff & Employees
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Create, edit roles, update profiles, or remove employees from the barbershop system.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start">
          <button
            onClick={openAddModal}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-xs font-bold uppercase tracking-[1.5px] text-primary transition-all hover:scale-[1.02] hover:shadow-lg"
          >
            <Plus size={16} />
            Add Employee
          </button>

          <button
            onClick={fetchEmployees}
            disabled={loading}
            className="p-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-gray-700 dark:text-gray-300 hover:border-accent"
          >
            <RefreshCw size={16} className={loading ? "animate-spin text-accent" : ""} />
          </button>
        </div>
      </div>

      {/* Role Explainer Cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-accent/30 bg-accent/5 p-5">
          <div className="flex items-center gap-2 text-accent font-bold text-sm mb-1 uppercase tracking-wide">
            <ShieldCheck size={18} />
            Admin Role Permissions
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
            Full access to Dashboard Overview, Appointments, Shop Orders, Products & Services Catalog,
            Staff Management, and Financial Reports.
          </p>
        </div>

        <div className="rounded-2xl border border-blue-500/30 bg-blue-500/5 p-5">
          <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-sm mb-1 uppercase tracking-wide">
            <UserCheck size={18} />
            Employee Role Permissions
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
            Restricted access: Can only view and manage Customer Appointments and
            Stock Catalog. Orders, employees, revenue, and reports are hidden.
          </p>
        </div>
      </div>

      {/* Controls: Search & Role Filter */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        <div className="relative max-w-md w-full">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search employee by name, email, or phone..."
            className="w-full h-11 pl-11 pr-4 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-xs text-gray-900 dark:text-white placeholder:text-gray-400 focus:border-accent focus:outline-none"
          />
        </div>

        <div className="flex gap-2">
          {["all", "admin", "employee"].map((tab) => (
            <button
              key={tab}
              onClick={() => setRoleFilter(tab)}
              className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-[1px] transition-all ${
                roleFilter === tab
                  ? "bg-accent text-primary shadow"
                  : "bg-white dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white border border-gray-200 dark:border-transparent"
              }`}
            >
              {tab === "all" ? "All Staff" : tab}
            </button>
          ))}
        </div>
      </div>

      {/* Employees Table */}
      <div className="rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#141414] shadow-sm dark:shadow-xl overflow-hidden">
        {loading ? (
          <div className="py-20 text-center text-sm text-gray-500">
            Loading employees list...
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-20 text-center text-sm text-gray-500">
            No employees found matching your search.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.02] text-[11px] font-bold uppercase tracking-[2px] text-gray-500 dark:text-gray-400">
                  <th className="py-4 px-6">Staff Member</th>
                  <th className="py-4 px-6">Assigned Role</th>
                  <th className="py-4 px-6">Contact Phone</th>
                  <th className="py-4 px-6">Access Level</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-white/5 text-sm">
                {filtered.map((emp) => (
                  <tr key={emp.id} className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02] transition-colors">
                    {/* Name & Email */}
                    <td className="py-4 px-6">
                      <div className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        {emp.name}
                        {emp.email === "admin@gmail.com" && (
                          <span className="text-[10px] font-mono text-accent bg-accent/10 px-2 py-0.5 rounded border border-accent/20">
                            Primary
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1.5 mt-1">
                        <Mail size={12} />
                        {emp.email}
                      </div>
                    </td>

                    {/* Role Badge */}
                    <td className="py-4 px-6">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          emp.role === "admin"
                            ? "bg-accent/15 text-accent border border-accent/30"
                            : "bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/30"
                        }`}
                      >
                        {emp.role === "admin" ? (
                          <>
                            <ShieldCheck size={12} />
                            Admin
                          </>
                        ) : (
                          <>
                            <UserCheck size={12} />
                            Employee
                          </>
                        )}
                      </span>
                    </td>

                    {/* Phone */}
                    <td className="py-4 px-6">
                      <div className="text-xs text-gray-600 dark:text-gray-300 flex items-center gap-1.5">
                        <Phone size={12} />
                        {emp.phone || "—"}
                      </div>
                    </td>

                    {/* Access Scope */}
                    <td className="py-4 px-6 text-xs text-gray-500 dark:text-gray-400">
                      {emp.role === "admin" ? (
                        <span className="text-accent font-semibold">
                          All Pages & Financials
                        </span>
                      ) : (
                        <span>Appointments & Stock Only</span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(emp)}
                          title="Edit Employee"
                          className="p-1.5 rounded-lg border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 hover:border-accent hover:text-accent transition-colors"
                        >
                          <Pencil size={14} />
                        </button>

                        {emp.email !== "admin@gmail.com" && (
                          <button
                            onClick={() => handleDelete(emp)}
                            title="Delete Employee"
                            className="p-1.5 rounded-lg border border-red-500/20 text-red-500 hover:bg-red-500/10 transition-colors"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Employee Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#141414] p-8 shadow-2xl text-gray-900 dark:text-white relative animate-in zoom-in-95">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 dark:hover:text-white"
            >
              <X size={20} />
            </button>

            <span className="text-xs uppercase tracking-[2px] font-bold text-accent">
              {isEditing ? "Modify Profile" : "Staff Provisioning"}
            </span>
            <h2 className="mt-1 text-2xl font-black uppercase text-gray-900 dark:text-white mb-6">
              {isEditing ? "Edit Employee" : "Add New Employee"}
            </h2>

            {errorMessage && (
              <div className="mb-4 flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-500">
                <AlertCircle size={15} />
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-[1px] text-gray-500 dark:text-gray-400 mb-1.5 font-bold">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="e.g. David Miller"
                  className="w-full rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 p-3 text-xs text-gray-900 dark:text-white focus:border-accent focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-[1px] text-gray-500 dark:text-gray-400 mb-1.5 font-bold">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    disabled={isEditing && formData.email === "admin@gmail.com"}
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="david@barber.com"
                    className="w-full rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 p-3 text-xs text-gray-900 dark:text-white focus:border-accent focus:outline-none disabled:opacity-50"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[1px] text-gray-500 dark:text-gray-400 mb-1.5 font-bold">
                    {isEditing ? "Update Password (Optional)" : "Password *"}
                  </label>
                  <input
                    type="text"
                    required={!isEditing}
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                    placeholder={isEditing ? "Leave blank to keep current" : "Min 6 characters"}
                    className="w-full rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 p-3 text-xs text-gray-900 dark:text-white focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-[1px] text-gray-500 dark:text-gray-400 mb-1.5 font-bold">
                    Role & Permissions
                  </label>
                  <select
                    disabled={isEditing && formData.email === "admin@gmail.com"}
                    value={formData.role}
                    onChange={(e) =>
                      setFormData({ ...formData, role: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#1a1a1a] p-3 text-xs text-gray-900 dark:text-white focus:border-accent focus:outline-none disabled:opacity-50"
                  >
                    <option value="employee">Employee (Bookings & Stock only)</option>
                    <option value="admin">Admin (All Access)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[1px] text-gray-500 dark:text-gray-400 mb-1.5 font-bold">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="+62 812-..."
                    className="w-full rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 p-3 text-xs text-gray-900 dark:text-white focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 rounded-xl border border-gray-200 dark:border-white/10 py-3 text-xs font-semibold uppercase tracking-[1px] text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 rounded-xl bg-accent py-3 text-xs font-bold uppercase tracking-[1px] text-primary hover:shadow-lg disabled:opacity-60"
                >
                  {isSubmitting ? "Saving..." : isEditing ? "Save Changes" : "Create Employee"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
