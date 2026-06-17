"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Star, SlidersHorizontal, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { products, brands, categories, type Brand, type Category } from "@/lib/products";

function ProductGrid() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const searchQuery = (searchParams.get("search") ?? "").trim().toLowerCase();

  // Filters are driven by the URL so nav links, pills, and the sidebar
  // all stay in sync (and the page is shareable / back-button friendly).
  const selectedBrand = (searchParams.get("brand") as Brand | null) ?? "all";
  const selectedCategory = (searchParams.get("category") as Category | null) ?? "all";
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "rating">("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const setParam = (key: "brand" | "category", value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (!value || value === "all") params.delete(key);
    else params.set(key, value);
    const qs = params.toString();
    router.push(qs ? `/shop?${qs}` : "/shop", { scroll: false });
    setFiltersOpen(false);
  };

  const clearFilters = () => router.push("/shop", { scroll: false });

  const filtered = useMemo(() => {
    let list = [...products];
    if (selectedBrand !== "all") list = list.filter((p) => p.brand === selectedBrand);
    if (selectedCategory !== "all") list = list.filter((p) => p.category === selectedCategory);
    if (searchQuery) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery) ||
          p.brand.toLowerCase().includes(searchQuery) ||
          p.category.toLowerCase().includes(searchQuery)
      );
    }
    if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sortBy === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [selectedBrand, selectedCategory, searchQuery, sortBy]);

  return (
    <>
      <Navbar />

      <div className="pt-8 pb-24 max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="py-12 border-b mb-8" style={{ borderColor: "var(--border)" }}>
          <p className="text-xs tracking-[0.3em] uppercase mb-2" style={{ color: "var(--text-muted)" }}>
            {searchQuery ? "Search Results" : "All Products"}
          </p>
          <h1
            className="font-serif text-4xl lg:text-5xl"
            style={{ fontFamily: "'Playfair Display', serif", color: "var(--text)" }}
          >
            {searchQuery ? `“${searchParams.get("search")}”` : "Shop"}
          </h1>
        </div>

        {/* Filter bar */}
        <div className="flex flex-wrap items-center gap-4 mb-8">
          {/* Mobile filter toggle */}
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="md:hidden flex items-center gap-2 px-4 py-2 border text-xs tracking-wider uppercase cursor-pointer"
            style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
          >
            <SlidersHorizontal size={13} /> Filters
          </button>

          {/* Category pills */}
          <div className="hidden md:flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c.value}
                onClick={() => setParam("category", c.value)}
                className="px-5 py-2 text-xs tracking-widest uppercase border cursor-pointer transition-all duration-200"
                style={{
                  borderColor: selectedCategory === c.value ? "var(--text)" : "var(--border)",
                  background: selectedCategory === c.value ? "var(--text)" : "transparent",
                  color: selectedCategory === c.value ? "var(--surface)" : "var(--text-muted)",
                }}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="flex-1" />

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="px-4 py-2 text-xs tracking-wider uppercase border cursor-pointer"
            style={{
              borderColor: "var(--border)",
              background: "var(--surface)",
              color: "var(--text-muted)",
              outline: "none",
            }}
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {/* Mobile filter panel */}
        {filtersOpen && (
          <div className="md:hidden fixed inset-0 z-50 flex" style={{ background: "rgba(0,0,0,0.4)" }} onClick={() => setFiltersOpen(false)}>
            <div
              className="ml-auto w-72 h-full p-8 overflow-y-auto"
              style={{ background: "var(--surface)" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-serif text-xl" style={{ fontFamily: "'Playfair Display', serif", color: "var(--text)" }}>Filters</h3>
                <button onClick={() => setFiltersOpen(false)} className="cursor-pointer" style={{ color: "var(--text-muted)" }}>
                  <X size={20} />
                </button>
              </div>
              <div className="mb-8">
                <p className="text-xs tracking-widest uppercase mb-4" style={{ color: "var(--text)" }}>Category</p>
                {categories.map((c) => (
                  <button key={c.value} onClick={() => setParam("category", c.value)}
                    className="block w-full text-left py-3 text-sm border-b cursor-pointer"
                    style={{ borderColor: "var(--border)", color: selectedCategory === c.value ? "var(--text)" : "var(--text-muted)" }}>
                    {c.label}
                  </button>
                ))}
              </div>
              <div>
                <p className="text-xs tracking-widest uppercase mb-4" style={{ color: "var(--text)" }}>Brand</p>
                <button onClick={() => setParam("brand", "all")}
                  className="block w-full text-left py-3 text-sm border-b cursor-pointer"
                  style={{ borderColor: "var(--border)", color: selectedBrand === "all" ? "var(--text)" : "var(--text-muted)" }}>
                  All Brands
                </button>
                {brands.map((b) => (
                  <button key={b} onClick={() => setParam("brand", b)}
                    className="block w-full text-left py-3 text-sm border-b cursor-pointer"
                    style={{ borderColor: "var(--border)", color: selectedBrand === b ? "var(--text)" : "var(--text-muted)" }}>
                    {b}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="flex gap-12">
          {/* Sidebar */}
          <aside className="hidden md:block w-44 flex-shrink-0">
            <div className="sticky top-32">
              <div>
                <p className="text-xs tracking-widest uppercase mb-4" style={{ color: "var(--text)" }}>Brand</p>
                <button onClick={() => setParam("brand", "all")}
                  className="block w-full text-left py-2 text-sm cursor-pointer transition-colors duration-150"
                  style={{ color: selectedBrand === "all" ? "var(--text)" : "var(--text-muted)" }}>
                  All Brands
                </button>
                {brands.map((b) => (
                  <button key={b} onClick={() => setParam("brand", b)}
                    className="block w-full text-left py-2 text-sm cursor-pointer transition-colors duration-150"
                    style={{ color: selectedBrand === b ? "var(--text)" : "var(--text-muted)" }}>
                    {b}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Grid */}
          <div className="flex-1">
            <p className="text-xs mb-6" style={{ color: "var(--text-muted)" }}>
              {filtered.length} product{filtered.length !== 1 ? "s" : ""}
            </p>
            {filtered.length === 0 ? (
              <div className="text-center py-24">
                <p className="font-serif text-2xl mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "var(--text)" }}>No products found</p>
                <button onClick={clearFilters}
                  className="text-sm cursor-pointer underline" style={{ color: "var(--text-muted)" }}>
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
                {filtered.map((product) => (
                  <Link key={product.id} href={`/product/${product.id}`}>
                    <div className="group cursor-pointer">
                      <div
                        className="relative overflow-hidden mb-3"
                        style={{
                          aspectRatio: "1/1",
                          background: product.color,
                          backgroundImage: product.imgPath ? `url(${product.imgPath})` : undefined,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                        }}
                      >
                        {product.badge && (
                          <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase"
                            style={{ background: "var(--text)", color: "var(--surface)" }}>
                            {product.badge}
                          </span>
                        )}
                        <div className="absolute inset-0 flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 55%)" }}>
                          <span className="text-xs tracking-widest uppercase font-medium text-white">View Product</span>
                        </div>
                      </div>
                      <p className="text-[10px] tracking-widest uppercase mb-1" style={{ color: "var(--text-muted)" }}>{product.brand}</p>
                      <h3 className="text-sm font-medium mb-1.5 line-clamp-1" style={{ color: "var(--text)" }}>{product.name}</h3>
                      <div className="flex items-center gap-1.5 mb-1.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={10}
                            fill={i < Math.floor(product.rating) ? "var(--text)" : "transparent"}
                            stroke={i < Math.floor(product.rating) ? "var(--text)" : "var(--text-light)"} />
                        ))}
                        <span className="text-[10px]" style={{ color: "var(--text-light)" }}>({product.reviews.toLocaleString()})</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold" style={{ color: "var(--text)" }}>${product.price}</span>
                        {product.originalPrice && (
                          <span className="text-xs line-through" style={{ color: "var(--text-light)" }}>${product.originalPrice}</span>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div style={{ background: "var(--bg)", minHeight: "100vh" }} />}>
      <ProductGrid />
    </Suspense>
  );
}
