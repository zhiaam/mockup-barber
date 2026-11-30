"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Package,
  Plus,
  Pencil,
  Trash2,
  RefreshCw,
  Sparkles,
  Search,
  X,
  AlertCircle,
  Scissors,
  ArrowRight,
  UploadCloud,
  ImageIcon,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import {
  getProducts,
  getLocalProducts,
  persistProduct,
  removeProduct,
  fallbackProducts,
} from "@/lib/dataSync";

export default function ProductsManagementPage() {
  const [products, setProducts] = useState(fallbackProducts);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentProductId, setCurrentProductId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    category: "Pomade",
    price: "",
    image_url: "/assets/img/products/product1.jpg",
    featured: false,
    stock: 50,
    description: "",
  });

  const fetchProducts = async () => {
    try {
      const { products: data } = await getProducts();
      if (data && data.length > 0) {
        setProducts(data);
      }
    } catch (err) {
      console.warn("Using local products:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // 1. Instant synchronous local load on page mount
    const local = getLocalProducts();
    setProducts(local);
    setLoading(false);

    // 2. Background check
    fetchProducts();
  }, []);

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setErrorMessage("Image file should be less than 10MB.");
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new window.Image();
        img.onload = () => {
          const maxDim = 480;
          let width = img.width;
          let height = img.height;
          if (width > height) {
            if (width > maxDim) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            }
          } else {
            if (height > maxDim) {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, width, height);
          const compressed = canvas.toDataURL("image/jpeg", 0.8);
          setFormData((prev) => ({ ...prev, image_url: compressed }));
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    }
  };

  const openAddModal = () => {
    setIsEditing(false);
    setCurrentProductId(null);
    setFormData({
      name: "",
      category: "Pomade",
      price: "",
      image_url: "/assets/img/products/product1.jpg",
      featured: false,
      stock: 50,
      description: "",
    });
    setErrorMessage("");
    setIsModalOpen(true);
  };

  const openEditModal = (product) => {
    setIsEditing(true);
    setCurrentProductId(product.id);
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price.toString(),
      image_url: product.image_url || "/assets/img/products/product1.jpg",
      featured: !!product.featured,
      stock: product.stock || 50,
      description: product.description || "",
    });
    setErrorMessage("");
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.name.trim() || !formData.price) {
      setErrorMessage("Please enter product name and price.");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        name: formData.name.trim(),
        category: formData.category,
        price: Number(formData.price),
        image_url: formData.image_url.trim() || "/assets/img/products/product1.jpg",
        featured: formData.featured,
        stock: Number(formData.stock) || 0,
        description: formData.description.trim(),
      };

      const { finalProduct } = await persistProduct(
        payload,
        isEditing,
        currentProductId
      );

      if (isEditing) {
        setProducts((prev) =>
          prev.map((p) => (p.id === currentProductId ? finalProduct : p))
        );
      } else {
        setProducts((prev) => [finalProduct, ...prev]);
      }

      setIsModalOpen(false);
    } catch (err) {
      console.error("Product submission error:", err);
      setErrorMessage("Failed to save product.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (product) => {
    if (!confirm(`Are you sure you want to delete "${product.name}"?`)) return;

    try {
      await removeProduct(product.id);
      setProducts((prev) => prev.filter((p) => p.id !== product.id));
    } catch (err) {
      console.error("Delete product error:", err);
    }
  };

  const handleToggleFeatured = async (product) => {
    const nextFeatured = !product.featured;
    try {
      const updated = { ...product, featured: nextFeatured };
      await persistProduct(updated, true, product.id);
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? updated : p))
      );
    } catch (err) {
      console.error("Toggle featured error:", err);
    }
  };

  const categories = [
    "all",
    ...Array.from(new Set(products.map((p) => p.category))).filter(Boolean),
  ];

  const filtered = products.filter((p) => {
    const matchesCategory =
      categoryFilter === "all" || p.category === categoryFilter;
    const query = search.toLowerCase();
    const matchesSearch =
      (p.name || "").toLowerCase().includes(query) ||
      (p.description || "").toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200 dark:border-white/10">
        <div>
          <span className="text-xs uppercase tracking-[2px] font-bold text-accent">
            Inventory & Store Stock
          </span>
          <h1 className="mt-1 text-3xl md:text-4xl font-black uppercase text-gray-900 dark:text-white">
            Products Catalog & Stock
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Add new retail items, adjust stock counts, edit descriptions, or remove products.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start">
          <Link
            href="/dashboard/services"
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 px-4 py-2.5 text-xs font-bold uppercase tracking-[1px] text-gray-700 dark:text-gray-300 hover:border-accent hover:text-accent transition-all"
          >
            <Scissors size={15} />
            Manage Services
            <ArrowRight size={13} />
          </Link>

          <button
            onClick={openAddModal}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-xs font-bold uppercase tracking-[1.5px] text-primary transition-all hover:scale-[1.02] hover:shadow-lg"
          >
            <Plus size={16} />
            Add Product
          </button>

          <button
            onClick={fetchProducts}
            disabled={loading}
            className="p-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-gray-700 dark:text-gray-300 hover:border-accent"
          >
            <RefreshCw size={16} className={loading ? "animate-spin text-accent" : ""} />
          </button>
        </div>
      </div>

      {/* Controls: Search & Category Filter */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        <div className="relative max-w-md w-full">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products by name or description..."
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

      {/* Products Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <div
            key={product.id}
            className="rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#141414] overflow-hidden shadow-sm dark:shadow-xl flex flex-col justify-between transition-all hover:border-accent/50"
          >
            <div>
              {/* Product Image */}
              <div className="relative h-48 bg-gray-100 dark:bg-white/5 overflow-hidden">
                <Image
                  src={product.image_url || "/assets/img/products/product1.jpg"}
                  alt={product.name}
                  fill
                  unoptimized={Boolean(product.image_url?.startsWith("data:"))}
                  className="object-cover"
                />
                {product.featured && (
                  <div className="absolute top-3 left-3 bg-accent text-primary px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider flex items-center gap-1 shadow">
                    <Sparkles size={11} />
                    Featured
                  </div>
                )}
                <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-sm text-white px-2.5 py-1 rounded-md text-[10px] font-mono font-bold">
                  Stock: {product.stock ?? 50}
                </div>
              </div>

              {/* Product Body */}
              <div className="p-6">
                <span className="text-[11px] font-bold uppercase tracking-[2px] text-accent">
                  {product.category}
                </span>

                <h3 className="mt-1 font-bold text-lg text-gray-900 dark:text-white line-clamp-1">
                  {product.name}
                </h3>

                <p className="mt-2 text-xs text-gray-600 dark:text-gray-400 line-clamp-2 leading-relaxed">
                  {product.description || "No description provided."}
                </p>

                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-gray-400 block">
                      Price
                    </span>
                    <span className="text-2xl font-black text-accent">
                      ${Number(product.price).toFixed(2)}
                    </span>
                  </div>

                  <button
                    onClick={() => handleToggleFeatured(product)}
                    className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg border transition-all ${
                      product.featured
                        ? "border-accent/40 text-accent bg-accent/10"
                        : "border-gray-200 dark:border-white/10 text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white"
                    }`}
                  >
                    {product.featured ? "Featured ★" : "Make Featured"}
                  </button>
                </div>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="p-6 pt-0 border-t border-gray-100 dark:border-white/5 flex items-center justify-end gap-2 mt-4">
              <button
                onClick={() => openEditModal(product)}
                title="Edit Product"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 hover:border-accent hover:text-accent text-xs font-semibold"
              >
                <Pencil size={14} />
                Edit
              </button>

              <button
                onClick={() => handleDelete(product)}
                title="Delete Product"
                className="p-2 rounded-lg border border-red-500/20 text-red-500 hover:bg-red-500/10 transition-colors"
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#141414] p-8 shadow-2xl text-gray-900 dark:text-white relative animate-in zoom-in-95 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 dark:hover:text-white"
            >
              <X size={20} />
            </button>

            <span className="text-xs uppercase tracking-[2px] font-bold text-accent">
              {isEditing ? "Update Product" : "New Inventory Item"}
            </span>
            <h2 className="mt-1 text-2xl font-black uppercase text-gray-900 dark:text-white mb-6">
              {isEditing ? "Edit Product" : "Add New Product"}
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
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Matte Clay Pomade"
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
                    <option value="Pomade">Pomade</option>
                    <option value="Hair Care">Hair Care</option>
                    <option value="Beard Care">Beard Care</option>
                    <option value="Tools">Tools</option>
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
                    placeholder="24.00"
                    className="w-full rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 p-3 text-xs text-gray-900 dark:text-white focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-[1px] text-gray-500 dark:text-gray-400 mb-1.5 font-bold">
                    Stock Quantity
                  </label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    placeholder="50"
                    className="w-full rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 p-3 text-xs text-gray-900 dark:text-white focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[1px] text-gray-500 dark:text-gray-400 mb-1.5 font-bold">
                    Product Image (Upload or URL)
                  </label>
                  
                  {/* Upload button & preview */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <label className="cursor-pointer inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-accent/10 border border-accent/30 text-accent hover:bg-accent hover:text-primary transition-all text-xs font-bold uppercase tracking-wider">
                        <UploadCloud size={15} />
                        Choose File
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                      </label>

                      {formData.image_url && (
                        <div className="relative h-10 w-10 rounded-lg overflow-hidden border border-gray-200 dark:border-white/10 shrink-0 bg-gray-100">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={formData.image_url}
                            alt="Preview"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      )}
                    </div>

                    <input
                      type="text"
                      value={formData.image_url}
                      onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                      placeholder="/assets/img/products/product1.jpg or data:image..."
                      className="w-full rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 p-2.5 text-[11px] text-gray-900 dark:text-white focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[1px] text-gray-500 dark:text-gray-400 mb-1.5 font-bold">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Details of formulation, hold, scent, and style benefits..."
                  className="w-full rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 p-3 text-xs text-gray-900 dark:text-white focus:border-accent focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="featuredToggle"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  className="h-4 w-4 rounded accent-accent"
                />
                <label htmlFor="featuredToggle" className="text-xs text-gray-700 dark:text-gray-300 font-semibold cursor-pointer">
                  Feature this product on homepage/store highlights
                </label>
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
                  {isSubmitting ? "Saving..." : isEditing ? "Update Product" : "Save Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
