"use client";

import Link from "next/link";
import { Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/lib/cart";

export default function CartPage() {
  const { items, subtotal, ready, updateQty, removeItem } = useCart();
  const total = subtotal;

  // Avoid flashing the empty state before the persisted cart has loaded.
  if (ready && items.length === 0) {
    return (
      <>
        <Navbar />
        <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6 px-6 text-center" style={{ background: "var(--bg)" }}>
          <ShoppingBag size={56} style={{ color: "var(--text-light)" }} />
          <p className="font-serif text-3xl" style={{ fontFamily: "'Playfair Display', serif", color: "var(--text)" }}>
            Your cart is empty
          </p>
          <Link href="/shop">
            <button
              className="px-8 py-4 text-xs tracking-widest uppercase font-medium cursor-pointer"
              style={{ background: "var(--text)", color: "var(--surface)" }}
            >
              Continue Shopping
            </button>
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="pt-8 pb-24 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="py-8 border-b mb-10" style={{ borderColor: "var(--border)" }}>
          <p className="text-xs tracking-[0.3em] uppercase mb-2" style={{ color: "var(--text-muted)" }}>Review</p>
          <h1 className="font-serif text-4xl lg:text-5xl" style={{ fontFamily: "'Playfair Display', serif", color: "var(--text)" }}>
            Your Cart
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart items */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {items.map((item) => (
              <div key={item.id + (item.shade ?? "")} className="flex gap-5 pb-6 border-b" style={{ borderColor: "var(--border)" }}>
                <Link href={`/product/${item.id}`}>
                  <div
                    className="w-24 h-28 flex-shrink-0 overflow-hidden cursor-pointer"
                    style={{
                      backgroundColor: "var(--surface-2)",
                      backgroundImage: item.imgPath ? `url(${item.imgPath})` : item.color,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                </Link>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] tracking-widest uppercase mb-1" style={{ color: "var(--text-muted)" }}>{item.brand}</p>
                    <Link href={`/product/${item.id}`}>
                      <p className="text-sm font-medium cursor-pointer hover:opacity-70 transition-opacity" style={{ color: "var(--text)" }}>
                        {item.name}
                      </p>
                    </Link>
                    {item.shade && <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>Shade: {item.shade}</p>}
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border" style={{ borderColor: "var(--border)" }}>
                      <button onClick={() => updateQty(item.id, item.shade, -1)} className="w-9 h-9 flex items-center justify-center cursor-pointer transition-colors duration-150" style={{ color: "var(--text-muted)" }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                        onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}>−</button>
                      <span className="w-9 text-center text-sm border-x" style={{ color: "var(--text)", borderColor: "var(--border)" }}>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.shade, 1)} className="w-9 h-9 flex items-center justify-center cursor-pointer transition-colors duration-150" style={{ color: "var(--text-muted)" }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                        onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}>+</button>
                    </div>
                    <div className="flex items-center gap-5">
                      <span className="text-sm font-semibold" style={{ color: "var(--text)" }}>${(item.price * item.qty).toFixed(2)}</span>
                      <button onClick={() => removeItem(item.id, item.shade)} className="cursor-pointer transition-colors duration-200"
                        style={{ color: "var(--text-muted)" }}
                        aria-label={`Remove ${item.name}`}
                        onMouseEnter={(e) => (e.currentTarget.style.color = "#DC2626")}
                        onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order summary */}
          <div>
            <div className="p-8 sticky top-28" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
              <h2 className="text-sm tracking-widest uppercase mb-6" style={{ color: "var(--text)" }}>Order Summary</h2>

              <div className="flex flex-col gap-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span style={{ color: "var(--text-muted)" }}>Subtotal</span>
                  <span style={{ color: "var(--text)" }}>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span style={{ color: "var(--text-muted)" }}>Payment</span>
                  <span style={{ color: "var(--text)" }}>Cash at collection</span>
                </div>
                <div className="border-t pt-4 mt-1" style={{ borderColor: "var(--border)" }}>
                  <div className="flex justify-between text-base font-semibold">
                    <span style={{ color: "var(--text)" }}>Total</span>
                    <span style={{ color: "var(--text)" }}>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <Link href="/checkout">
                <button
                  className="w-full flex items-center justify-center gap-3 py-4 font-medium text-xs tracking-widest uppercase cursor-pointer transition-opacity duration-300"
                  style={{ background: "var(--text)", color: "var(--surface)" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = "0.85")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = "1")}
                >
                  Checkout <ArrowRight size={15} />
                </button>
              </Link>

              <Link href="/shop">
                <button className="w-full mt-3 py-4 text-xs tracking-widest uppercase cursor-pointer transition-colors duration-200 border"
                  style={{ color: "var(--text-muted)", borderColor: "var(--border)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}>
                  Continue Shopping
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
