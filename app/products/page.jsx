"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, ShoppingCart, Check, Sparkles } from "lucide-react";
import { useCart } from "@/lib/CartContext";
import { getProducts, getLocalProducts, fallbackProducts } from "@/lib/dataSync";

const initialCategories = [
  "All",
  "Pomade",
  "Hair Care",
  "Beard Care",
  "Tools",
];

export default function ProductsPage() {
  const [products, setProducts] = useState(fallbackProducts);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [addedIds, setAddedIds] = useState({});

  const { addToCart } = useCart();

  useEffect(() => {
    // 1. Instant local load on mount
    const local = getLocalProducts();
    setProducts(local);
    setLoading(false);

    // 2. Background check
    async function fetchProducts() {
      try {
        const { products: data } = await getProducts();
        if (data && data.length > 0) {
          setProducts(data);
        }
      } catch (err) {
        console.warn("Could not fetch products:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    addToCart(product);
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  // Derive categories dynamically
  const categories = [
    "All",
    ...Array.from(new Set(products.map((p) => p.category))).filter(Boolean),
  ];

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="bg-background text-primary">
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary py-32">
        <div className="absolute left-0 top-0 h-[300px] w-[300px] rounded-full bg-accent/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-accent/10 blur-[120px]" />

        <div className="container relative z-10 mx-auto px-4 text-center">
          <span className="mb-6 inline-block border border-accent/30 bg-accent/10 px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-accent">
            Premium Barber Essentials
          </span>

          <h1 className="mx-auto mb-6 max-w-[900px] text-5xl font-black uppercase leading-[1.1] text-white md:text-6xl">
            Grooming & Styling
            <span className="block text-accent">Products Collection</span>
          </h1>

          <p className="mx-auto max-w-[750px] leading-8 text-gray-400 md:text-lg">
            Discover our curated lineup of professional styling pomades, beard
            care treatments, and high-performance grooming tools.
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          {/* Filter Bar */}
          <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            {/* Search */}
            <div className="relative w-full max-w-[450px]">
              <Search
                size={18}
                className="absolute left-5 top-1/2 -translate-y-1/2 text-secondary"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products by name..."
                className="w-full rounded-xl border border-border bg-surface py-4 pl-14 pr-5 text-primary placeholder:text-secondary shadow-custom focus:border-accent focus:outline-none"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-3">
              {categories.map((category, index) => (
                <button
                  key={index}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-md px-5 py-3 text-xs font-semibold uppercase tracking-[1.5px] transition-all duration-300 ${
                    activeCategory === category
                      ? "bg-primary text-white"
                      : "border border-border bg-surface text-secondary hover:border-accent hover:text-accent"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-border bg-surface p-16 text-center">
              <p className="text-lg font-medium text-secondary">
                No products found matching your filter.
              </p>
              <button
                onClick={() => {
                  setActiveCategory("All");
                  setSearch("");
                }}
                className="mt-4 text-sm font-semibold uppercase tracking-[1px] text-accent hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="group overflow-hidden rounded-3xl border border-border bg-surface shadow-custom transition-all duration-300 hover:-translate-y-2 hover:border-accent/40"
                >
                  {/* Product Image */}
                  <div className="relative h-[340px] overflow-hidden bg-gray-100">
                    <Image
                      src={product.image_url || product.image || "/assets/img/products/product1.jpg"}
                      alt={product.name}
                      fill
                      unoptimized={Boolean(product.image_url?.startsWith("data:"))}
                      className="object-cover transition-all duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />

                    {/* Featured Badge */}
                    {product.featured && (
                      <div className="absolute left-5 top-5 flex items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 text-xs font-bold uppercase tracking-[2px] text-primary">
                        <Sparkles size={13} />
                        Featured
                      </div>
                    )}
                  </div>

                  {/* Product Content */}
                  <div className="p-8">
                    <span className="text-xs font-semibold uppercase tracking-[2px] text-accent">
                      {product.category}
                    </span>

                    <h3 className="mt-2 text-2xl font-bold text-primary line-clamp-1">
                      {product.name}
                    </h3>

                    {product.description && (
                      <p className="mt-2 text-sm text-secondary line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                    )}

                    <div className="mt-6 flex items-center justify-between pt-4 border-t border-border/50">
                      <div>
                        <span className="text-xs uppercase tracking-[1px] text-secondary block">
                          Price
                        </span>
                        <h4 className="text-3xl font-black text-primary">
                          ${Number(product.price).toFixed(2)}
                        </h4>
                      </div>

                      <button
                        onClick={() => handleAddToCart(product)}
                        className={`inline-flex items-center gap-2 rounded-md px-5 py-3 text-xs font-bold uppercase tracking-[1.5px] transition-all duration-300 ${
                          addedIds[product.id]
                            ? "bg-green-600 text-white"
                            : "bg-primary text-white hover:bg-accent hover:text-primary hover:shadow-lg"
                        }`}
                      >
                        {addedIds[product.id] ? (
                          <>
                            <Check size={16} />
                            Added
                          </>
                        ) : (
                          <>
                            <ShoppingCart size={16} />
                            Add To Cart
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Bottom CTA */}
          <div className="mt-24 rounded-3xl bg-primary px-8 py-16 text-center">
            <span className="mb-5 inline-block text-xs font-semibold uppercase tracking-[3px] text-accent">
              Premium Grooming Experience
            </span>

            <h2 className="mx-auto mb-6 max-w-[800px] text-4xl font-black uppercase leading-[1.2] text-white md:text-5xl">
              Complete Your Style
              <span className="block text-accent">With Premium Products</span>
            </h2>

            <p className="mx-auto mb-10 max-w-[700px] leading-8 text-gray-400">
              Pair your haircut with professional grooming essentials trusted by
              experienced barbers and modern gentlemen worldwide.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-5">
              <Link
                href="/appointment"
                className="inline-flex items-center justify-center rounded-md bg-accent px-8 py-4 text-xs font-bold uppercase tracking-[2px] text-primary transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_35px_rgba(193,154,107,0.35)]"
              >
                Book Appointment
              </Link>

              <Link
                href="/cart"
                className="inline-flex items-center justify-center rounded-md border border-white/10 bg-white/[0.03] px-8 py-4 text-xs font-semibold uppercase tracking-[2px] text-white transition-all duration-300 hover:border-accent hover:bg-accent hover:text-primary"
              >
                View Cart
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}