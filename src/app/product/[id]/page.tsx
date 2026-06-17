"use client";

import { useState, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Star, ShoppingBag, Heart, ArrowLeft, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { products } from "@/lib/products";
import { useCart } from "@/lib/cart";

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { addItem } = useCart();
  const product = products.find((p) => p.id === id);
  const related = products.filter((p) => p.brand === product?.brand && p.id !== id).slice(0, 4);

  const [selectedShade, setSelectedShade] = useState(product?.shades?.[0] ?? "");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center" style={{ background: "var(--bg)" }}>
        <Navbar />
        <p className="font-serif text-2xl" style={{ fontFamily: "'Playfair Display', serif", color: "var(--text)" }}>Product not found</p>
        <Link href="/shop" className="mt-4 text-sm underline" style={{ color: "var(--text-muted)" }}>Back to shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(
      {
        id: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        imgPath: product.imgPath,
        color: product.color,
        shade: product.shades ? selectedShade : undefined,
      },
      qty
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <>
      <Navbar />

      <div className="pt-8 pb-24 max-w-7xl mx-auto px-6 lg:px-10">
        {/* Back */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-xs tracking-wider uppercase mb-12 cursor-pointer transition-colors duration-200"
          style={{ color: "var(--text-muted)" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
        >
          <ArrowLeft size={14} /> Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Product image */}
          <div>
            <div
              className="relative overflow-hidden"
              style={{
                aspectRatio: "1/1",
                backgroundColor: product.color.startsWith("linear") ? "var(--surface-2)" : product.color,
                backgroundImage: product.imgPath ? `url(${product.imgPath})` : product.color,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {product.badge && (
                <span
                  className="absolute top-6 left-6 px-3 py-1 text-[10px] font-semibold tracking-wider uppercase"
                  style={{ background: "var(--text)", color: "var(--surface)" }}
                >
                  {product.badge}
                </span>
              )}
            </div>
          </div>

          {/* Product info */}
          <div className="flex flex-col justify-center">
            <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "var(--text-muted)" }}>
              {product.brand}
            </p>
            <h1
              className="font-serif text-4xl lg:text-5xl mb-4"
              style={{ fontFamily: "'Playfair Display', serif", color: "var(--text)" }}
            >
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={13}
                    fill={i < Math.floor(product.rating) ? "var(--text)" : "transparent"}
                    stroke={i < Math.floor(product.rating) ? "var(--text)" : "var(--text-light)"} />
                ))}
              </div>
              <span className="text-sm" style={{ color: "var(--text-muted)" }}>
                {product.rating} ({product.reviews.toLocaleString()} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-8">
              <span className="text-3xl font-semibold" style={{ color: "var(--text)" }}>${product.price}</span>
              {product.originalPrice && (
                <>
                  <span className="text-lg line-through" style={{ color: "var(--text-light)" }}>${product.originalPrice}</span>
                  <span className="text-xs font-semibold px-2 py-0.5" style={{ background: "var(--text)", color: "var(--surface)" }}>
                    SALE
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="text-base leading-relaxed mb-8" style={{ color: "var(--text-muted)" }}>
              {product.description}
            </p>

            {/* Shades */}
            {product.shades && (
              <div className="mb-8">
                <p className="text-xs tracking-widest uppercase mb-3" style={{ color: "var(--text-muted)" }}>
                  Shade: <span style={{ color: "var(--text)" }}>{selectedShade}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.shades.map((shade) => (
                    <button
                      key={shade}
                      onClick={() => setSelectedShade(shade)}
                      className="px-4 py-2 text-xs border cursor-pointer transition-all duration-200"
                      style={{
                        borderColor: selectedShade === shade ? "var(--text)" : "var(--border)",
                        color: selectedShade === shade ? "var(--text)" : "var(--text-muted)",
                        background: selectedShade === shade ? "var(--accent-light)" : "transparent",
                      }}
                    >
                      {shade}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Qty */}
            <div className="flex items-center gap-4 mb-8">
              <p className="text-xs tracking-widest uppercase" style={{ color: "var(--text-muted)" }}>Qty</p>
              <div className="flex items-center border" style={{ borderColor: "var(--border)" }}>
                <button onClick={() => setQty(Math.max(1, qty - 1))}
                  className="w-10 h-10 flex items-center justify-center cursor-pointer transition-colors duration-150"
                  style={{ color: "var(--text-muted)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}>
                  −
                </button>
                <span className="w-10 text-center text-sm border-x" style={{ color: "var(--text)", borderColor: "var(--border)" }}>{qty}</span>
                <button onClick={() => setQty(qty + 1)}
                  className="w-10 h-10 flex items-center justify-center cursor-pointer transition-colors duration-150"
                  style={{ color: "var(--text-muted)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}>
                  +
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center gap-3 py-4 font-medium text-xs tracking-widest uppercase cursor-pointer transition-all duration-300"
                style={{
                  background: added ? "#444" : "var(--text)",
                  color: "var(--surface)",
                }}
              >
                {added ? <><CheckCircle size={15} /> Added to Cart</> : <><ShoppingBag size={15} /> Add to Cart</>}
              </button>
              <button
                onClick={() => setWishlisted(!wishlisted)}
                className="w-14 h-14 flex items-center justify-center border cursor-pointer transition-all duration-200"
                style={{
                  borderColor: wishlisted ? "#DC2626" : "var(--border)",
                  color: wishlisted ? "#DC2626" : "var(--text-muted)",
                }}
                aria-label="Wishlist"
              >
                <Heart size={17} fill={wishlisted ? "#DC2626" : "transparent"} />
              </button>
            </div>

            {/* Trust */}
            <div className="grid grid-cols-3 gap-4 mt-10 pt-8 border-t" style={{ borderColor: "var(--border)" }}>
              {[["Pickup & Delivery", "Local options"], ["Easy Returns", "30-day policy"], ["Authentic", "100% guaranteed"]].map(([label, sub]) => (
                <div key={label} className="text-center">
                  <p className="text-xs font-medium mb-0.5" style={{ color: "var(--text)" }}>{label}</p>
                  <p className="text-[10px]" style={{ color: "var(--text-muted)" }}>{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-24">
            <div className="mb-10">
              <p className="text-xs tracking-[0.25em] uppercase mb-2" style={{ color: "var(--text-muted)" }}>More from {product.brand}</p>
              <h2 className="font-serif text-3xl lg:text-4xl" style={{ fontFamily: "'Playfair Display', serif", color: "var(--text)" }}>
                You May Also Love
              </h2>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => (
                <Link key={p.id} href={`/product/${p.id}`}>
                  <div className="group cursor-pointer">
                    <div
                      className="relative overflow-hidden mb-3 group-hover:scale-[1.02] transition-transform duration-300"
                      style={{
                        aspectRatio: "1/1",
                        background: p.color,
                        backgroundImage: p.imgPath ? `url(${p.imgPath})` : undefined,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    >
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4"
                        style={{ background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 55%)" }}>
                        <span className="text-xs tracking-widest uppercase text-white">View</span>
                      </div>
                    </div>
                    <p className="text-[10px] tracking-widest uppercase mb-1" style={{ color: "var(--text-muted)" }}>{p.brand}</p>
                    <p className="text-sm font-medium line-clamp-1 mb-1" style={{ color: "var(--text)" }}>{p.name}</p>
                    <p className="text-sm font-semibold" style={{ color: "var(--text)" }}>${p.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}
