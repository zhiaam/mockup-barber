"use client";

import { useEffect, useState } from "react";
import {
  Scissors,
  Plus,
  Pencil,
  Trash2,
  RefreshCw,
  Search,
  Clock,
  X,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import {
  getServices,
  getLocalServices,
  persistService,
  removeService,
  defaultServices,
} from "@/lib/dataSync";

export default function ServicesManagementPage() {
  const [services, setServices] = useState(defaultServices);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentServiceId, setCurrentServiceId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    duration: "45 Min",
    price: "",
    category: "Haircut",
    description: "",
  });

  const fetchServices = async () => {
    try {
      const { services: data } = await getServices();
      if (data && data.length > 0) {
        setServices(data);
      }
    } catch (err) {
      console.warn("Using local services:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // 1. Instant synchronous local load on page mount
    const local = getLocalServices();
    setServices(local);
    setLoading(false);

    // 2. Background check
    fetchServices();
  }, []);

  const openAddModal = () => {
    setIsEditing(false);
    setCurrentServiceId(null);
    setFormData({
      name: "",
      duration: "45 Min",
      price: "",
      category: "Haircut",
      description: "",
    });
    setErrorMessage("");
    setIsModalOpen(true);
  };

  const openEditModal = (service) => {
    setIsEditing(true);
    setCurrentServiceId(service.id);
    setFormData({
      name: service.name,
      duration: service.duration,
      price: service.price.toString(),
      category: service.category || "Haircut",
      description: service.description || "",
    });
    setErrorMessage("");
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.name.trim() || !formData.price) {
      setErrorMessage("Please enter a service name and price.");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        name: formData.name.trim(),
        duration: formData.duration.trim(),
        price: Number(formData.price),
        category: formData.category,
        description: formData.description.trim(),
      };

      const { finalService } = await persistService(
        payload,
        isEditing,
        currentServiceId
      );

      if (isEditing) {
        setServices((prev) =>
          prev.map((s) => (s.id === currentServiceId ? finalService : s))
        );
      } else {
        setServices((prev) => [...prev, finalService]);
      }

      setIsModalOpen(false);
    } catch (err) {
      console.error("Service submission error:", err);
      setErrorMessage("Failed to save service.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (service) => {
    if (!confirm(`Are you sure you want to delete "${service.name}"?`)) return;

    try {
      await removeService(service.id);
      setServices((prev) => prev.filter((s) => s.id !== service.id));
    } catch (err) {
      console.error("Delete service error:", err);
    }
  };

  const categories = [
    "all",
    ...Array.from(new Set(services.map((s) => s.category || "Haircut"))),
  ];

  const filtered = services.filter((s) => {
    const matchesCategory =
      categoryFilter === "all" || s.category === categoryFilter;
    const query = search.toLowerCase();
    const matchesSearch =
      (s.name || "").toLowerCase().includes(query) ||
      (s.description || "").toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200 dark:border-white/10">
        <div>
          <span className="text-xs uppercase tracking-[2px] font-bold text-accent">
            Service Menu Management
          </span>
          <h1 className="mt-1 text-3xl md:text-4xl font-black uppercase text-gray-900 dark:text-white">
            Barber Services & Cuts
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Create, update pricing, or delete grooming services available on the appointment booking page.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start">
          <button
            onClick={openAddModal}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-xs font-bold uppercase tracking-[1.5px] text-primary transition-all hover:scale-[1.02] hover:shadow-lg"
          >
            <Plus size={16} />
            Add Service
          </button>

          <button
            onClick={fetchServices}
            disabled={loading}
            className="p-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-gray-700 dark:text-gray-300 hover:border-accent"
          >
            <RefreshCw size={16} className={loading ? "animate-spin text-accent" : ""} />
          </button>
        </div>
      </div>

      {/* Filters: Search & Category */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        <div className="relative max-w-md w-full">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search service by name or description..."
            className="w-full h-11 pl-11 pr-4 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-xs text-gray-900 dark:text-white placeholder:text-gray-400 focus:border-accent focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-[1px] transition-all ${
                categoryFilter === cat
                  ? "bg-accent text-primary shadow"
                  : "bg-white dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white border border-gray-200 dark:border-transparent"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((service) => (
          <div
            key={service.id}
            className="rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#141414] p-6 shadow-sm dark:shadow-xl flex flex-col justify-between transition-all hover:border-accent/50"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-4">
                <span className="text-[11px] font-bold uppercase tracking-[2px] text-accent bg-accent/10 px-2.5 py-1 rounded-md border border-accent/20">
                  {service.category || "Haircut"}
                </span>

                <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                  <Clock size={14} />
                  <span>{service.duration}</span>
                </div>
              </div>

              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                {service.name}
              </h3>

              <p className="mt-2 text-xs text-gray-600 dark:text-gray-400 line-clamp-3 leading-relaxed">
                {service.description || "No description provided."}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 dark:border-white/5 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-gray-400 block">
                  Price
                </span>
                <span className="text-2xl font-black text-accent">
                  ${Number(service.price).toFixed(2)}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => openEditModal(service)}
                  title="Edit Service"
                  className="p-2 rounded-lg border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 hover:border-accent hover:text-accent transition-colors"
                >
                  <Pencil size={15} />
                </button>

                <button
                  onClick={() => handleDelete(service)}
                  title="Delete Service"
                  className="p-2 rounded-lg border border-red-500/20 text-red-500 hover:bg-red-500/10 transition-colors"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Service Modal */}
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
              {isEditing ? "Modify Service" : "New Service Offering"}
            </span>
            <h2 className="mt-1 text-2xl font-black uppercase text-gray-900 dark:text-white mb-6">
              {isEditing ? "Edit Service" : "Add Service"}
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
                  Service Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Deluxe Beard Sculpt"
                  className="w-full rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 p-3 text-xs text-gray-900 dark:text-white focus:border-accent focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-[1px] text-gray-500 dark:text-gray-400 mb-1.5 font-bold">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#1a1a1a] p-3 text-xs text-gray-900 dark:text-white focus:border-accent focus:outline-none"
                  >
                    <option value="Haircut">Haircut</option>
                    <option value="Beard">Beard</option>
                    <option value="Shave">Shave</option>
                    <option value="Package">Package</option>
                    <option value="Styling">Styling</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[1px] text-gray-500 dark:text-gray-400 mb-1.5 font-bold">
                    Price ($ USD) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="25.00"
                    className="w-full rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 p-3 text-xs text-gray-900 dark:text-white focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[1px] text-gray-500 dark:text-gray-400 mb-1.5 font-bold">
                  Duration (e.g. 45 Min, 60 Min)
                </label>
                <input
                  type="text"
                  required
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  placeholder="45 Min"
                  className="w-full rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 p-3 text-xs text-gray-900 dark:text-white focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[1px] text-gray-500 dark:text-gray-400 mb-1.5 font-bold">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Details of what this grooming service entails..."
                  className="w-full rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 p-3 text-xs text-gray-900 dark:text-white focus:border-accent focus:outline-none"
                />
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
                  {isSubmitting ? "Saving..." : isEditing ? "Update Service" : "Create Service"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
