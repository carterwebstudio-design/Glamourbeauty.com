"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, Check, MapPin, Store, Banknote } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { saveOrder, generateOrderId } from "@/lib/store";
import { useCart } from "@/lib/cart";

type Step = 1 | 2 | 3;
type Fulfillment = "pickup" | "delivery";

export default function CheckoutPage() {
  const { items, subtotal, ready, clear } = useCart();
  const [step, setStep] = useState<Step>(1);
  const [fulfillment, setFulfillment] = useState<Fulfillment>("pickup");
  const [placing, setPlacing] = useState(false);
  const [done, setDone] = useState(false);
  const [orderId, setOrderId] = useState("");

  const [info, setInfo] = useState({ name: "", email: "", phone: "" });
  const [address, setAddress] = useState({ street: "", city: "", state: "", zip: "" });

  const inputSty: React.CSSProperties = {
    background: "var(--surface-2)",
    border: "1px solid var(--border)",
    color: "var(--text)",
    outline: "none",
    width: "100%",
    padding: "12px 14px",
    fontSize: 14,
    transition: "border-color 0.2s",
  };

  const handlePlaceOrder = async () => {
    setPlacing(true);
    await new Promise((r) => setTimeout(r, 900));
    const id = generateOrderId();
    saveOrder({
      id,
      createdAt: new Date().toISOString(),
      customer: info,
      fulfillment,
      address: fulfillment === "delivery" ? `${address.street}, ${address.city}, ${address.state} ${address.zip}` : undefined,
      items: items.map((i) => ({ id: i.id, name: i.name, brand: i.brand, price: i.price, qty: i.qty })),
      total: subtotal,
      status: "pending",
    });
    setOrderId(id);
    setDone(true);
    setPlacing(false);
    clear();
  };

  // Empty-cart guard (don't flash before the persisted cart loads).
  if (ready && items.length === 0 && !done) {
    return (
      <>
        <Navbar />
        <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6 px-6 text-center" style={{ background: "var(--bg)" }}>
          <h1 className="font-serif text-3xl" style={{ fontFamily: "'Playfair Display', serif", color: "var(--text)" }}>
            Your cart is empty
          </h1>
          <p className="text-sm max-w-sm" style={{ color: "var(--text-muted)" }}>
            Add a few favourites before checking out.
          </p>
          <Link href="/shop">
            <button className="px-8 py-4 text-xs tracking-widest uppercase font-medium cursor-pointer" style={{ background: "var(--text)", color: "var(--surface)" }}>
              Continue Shopping
            </button>
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  if (done) {
    return (
      <>
        <Navbar />
        <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 py-24 text-center">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mb-8"
            style={{ background: "var(--text)" }}
          >
            <Check size={28} color="white" />
          </div>
          <h1
            className="text-3xl lg:text-4xl mb-4"
            style={{ fontFamily: "'Playfair Display', serif", color: "var(--text)" }}
          >
            Order Placed!
          </h1>
          <p className="text-sm mb-2" style={{ color: "var(--text-muted)" }}>Order ID: <strong style={{ color: "var(--text)" }}>{orderId}</strong></p>
          <p className="text-sm max-w-sm mb-2" style={{ color: "var(--text-muted)" }}>
            {fulfillment === "pickup"
              ? "Your order is confirmed for pickup. We'll contact you when it's ready."
              : "Your order is confirmed for delivery. We'll contact you with delivery details."}
          </p>
          <p className="text-sm mb-10 font-medium" style={{ color: "var(--text)" }}>
            Payment: Cash on {fulfillment === "pickup" ? "Pickup" : "Delivery"}
          </p>
          <div className="flex gap-4">
            <Link href="/">
              <button
                className="px-8 py-3.5 text-xs tracking-widest uppercase font-medium cursor-pointer"
                style={{ background: "var(--text)", color: "var(--surface)" }}
              >
                Back to Home
              </button>
            </Link>
            <Link href="/shop">
              <button
                className="px-8 py-3.5 text-xs tracking-widest uppercase font-medium cursor-pointer border"
                style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
              >
                Continue Shopping
              </button>
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="pt-8 pb-24 max-w-6xl mx-auto px-6 lg:px-10">
        <div className="py-8 border-b mb-10" style={{ borderColor: "var(--border)" }}>
          <h1
            className="text-3xl lg:text-4xl"
            style={{ fontFamily: "'Playfair Display', serif", color: "var(--text)" }}
          >
            Checkout
          </h1>

          {/* Step progress */}
          <div className="flex items-center gap-2 mt-6">
            {(["Contact Info", "Fulfillment", "Review"] as const).map((label, i) => {
              const s = (i + 1) as Step;
              return (
                <div key={label} className="flex items-center gap-2">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-semibold"
                      style={{
                        background: step >= s ? "var(--text)" : "var(--border)",
                        color: step >= s ? "var(--surface)" : "var(--text-muted)",
                      }}
                    >
                      {step > s ? <Check size={10} /> : s}
                    </div>
                    <span className="text-xs tracking-wider uppercase hidden sm:block" style={{ color: step >= s ? "var(--text)" : "var(--text-muted)" }}>
                      {label}
                    </span>
                  </div>
                  {i < 2 && <ChevronRight size={14} style={{ color: "var(--border)" }} />}
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12">
          {/* Left column */}
          <div>
            {/* Step 1: Contact */}
            {step === 1 && (
              <div>
                <h2 className="text-xl mb-8" style={{ fontFamily: "'Playfair Display', serif", color: "var(--text)" }}>
                  Contact Information
                </h2>
                <form
                  onSubmit={(e) => { e.preventDefault(); setStep(2); }}
                  className="flex flex-col gap-5"
                >
                  {[
                    { label: "Full Name", key: "name", type: "text", placeholder: "Jane Doe" },
                    { label: "Email Address", key: "email", type: "email", placeholder: "jane@email.com" },
                    { label: "Phone Number", key: "phone", type: "tel", placeholder: "+1 (555) 000-0000" },
                  ].map(({ label, key, type, placeholder }) => (
                    <div key={key}>
                      <label className="block text-xs tracking-widest uppercase mb-2" style={{ color: "var(--text-muted)" }}>{label}</label>
                      <input
                        required
                        type={type}
                        placeholder={placeholder}
                        value={info[key as keyof typeof info]}
                        onChange={(e) => setInfo({ ...info, [key]: e.target.value })}
                        style={inputSty}
                        onFocus={(e) => (e.currentTarget.style.borderColor = "var(--text)")}
                        onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                      />
                    </div>
                  ))}
                  <button
                    type="submit"
                    className="flex items-center justify-center gap-2 w-full py-4 mt-2 text-xs tracking-widest uppercase font-medium cursor-pointer"
                    style={{ background: "var(--text)", color: "var(--surface)" }}
                  >
                    Continue <ChevronRight size={14} />
                  </button>
                </form>
              </div>
            )}

            {/* Step 2: Fulfillment */}
            {step === 2 && (
              <div>
                <h2 className="text-xl mb-8" style={{ fontFamily: "'Playfair Display', serif", color: "var(--text)" }}>
                  How would you like to receive your order?
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {([
                    { key: "pickup", label: "Store Pickup", sub: "Pick up at our location", icon: Store },
                    { key: "delivery", label: "Delivery", sub: "Delivered to your door", icon: MapPin },
                  ] as { key: Fulfillment; label: string; sub: string; icon: React.ElementType }[]).map(({ key, label, sub, icon: Icon }) => (
                    <button
                      key={key}
                      onClick={() => setFulfillment(key)}
                      className="flex items-start gap-4 p-5 border text-left cursor-pointer transition-all duration-200"
                      style={{
                        borderColor: fulfillment === key ? "var(--text)" : "var(--border)",
                        background: fulfillment === key ? "var(--surface-2)" : "var(--surface)",
                      }}
                    >
                      <Icon size={20} style={{ color: fulfillment === key ? "var(--text)" : "var(--text-muted)", marginTop: 2 }} />
                      <div>
                        <p className="text-sm font-semibold mb-1" style={{ color: "var(--text)" }}>{label}</p>
                        <p className="text-xs" style={{ color: "var(--text-muted)" }}>{sub}</p>
                      </div>
                      {fulfillment === key && (
                        <div className="ml-auto w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "var(--text)" }}>
                          <Check size={10} color="white" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>

                {/* Delivery address form */}
                {fulfillment === "delivery" && (
                  <div className="flex flex-col gap-5 mb-8">
                    <div>
                      <label className="block text-xs tracking-widest uppercase mb-2" style={{ color: "var(--text-muted)" }}>Street Address</label>
                      <input
                        type="text"
                        placeholder="123 Main St"
                        value={address.street}
                        onChange={(e) => setAddress({ ...address, street: e.target.value })}
                        style={inputSty}
                        onFocus={(e) => (e.currentTarget.style.borderColor = "var(--text)")}
                        onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        { label: "City", key: "city", placeholder: "Los Angeles" },
                        { label: "State", key: "state", placeholder: "CA" },
                        { label: "ZIP", key: "zip", placeholder: "90001" },
                      ].map(({ label, key, placeholder }) => (
                        <div key={key}>
                          <label className="block text-xs tracking-widest uppercase mb-2" style={{ color: "var(--text-muted)" }}>{label}</label>
                          <input
                            type="text"
                            placeholder={placeholder}
                            value={address[key as keyof typeof address]}
                            onChange={(e) => setAddress({ ...address, [key]: e.target.value })}
                            style={inputSty}
                            onFocus={(e) => (e.currentTarget.style.borderColor = "var(--text)")}
                            onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Cash notice */}
                <div
                  className="flex items-start gap-3 p-4 mb-8"
                  style={{ background: "var(--surface-2)", border: "1px solid var(--border)" }}
                >
                  <Banknote size={18} style={{ color: "var(--text-muted)", marginTop: 1, flexShrink: 0 }} />
                  <div>
                    <p className="text-sm font-medium mb-0.5" style={{ color: "var(--text)" }}>Cash Only</p>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                      Payment is collected in cash at the time of {fulfillment === "pickup" ? "pickup" : "delivery"}. Please have the exact amount ready.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(1)}
                    className="px-6 py-4 text-xs tracking-widest uppercase cursor-pointer border"
                    style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="flex-1 flex items-center justify-center gap-2 py-4 text-xs tracking-widest uppercase font-medium cursor-pointer"
                    style={{ background: "var(--text)", color: "var(--surface)" }}
                  >
                    Review Order <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Review */}
            {step === 3 && (
              <div>
                <h2 className="text-xl mb-8" style={{ fontFamily: "'Playfair Display', serif", color: "var(--text)" }}>
                  Review Your Order
                </h2>

                {/* Summary cards */}
                <div className="flex flex-col gap-4 mb-8">
                  <div className="p-5 border" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
                    <p className="text-xs tracking-widest uppercase mb-3" style={{ color: "var(--text-muted)" }}>Contact</p>
                    <p className="text-sm" style={{ color: "var(--text)" }}>{info.name}</p>
                    <p className="text-sm" style={{ color: "var(--text-muted)" }}>{info.email} · {info.phone}</p>
                  </div>
                  <div className="p-5 border" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
                    <p className="text-xs tracking-widest uppercase mb-3" style={{ color: "var(--text-muted)" }}>Fulfillment</p>
                    <p className="text-sm font-medium" style={{ color: "var(--text)" }}>
                      {fulfillment === "pickup" ? "Store Pickup" : "Delivery"}
                    </p>
                    {fulfillment === "delivery" && address.street && (
                      <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                        {address.street}, {address.city}, {address.state} {address.zip}
                      </p>
                    )}
                  </div>
                  <div className="p-5 border" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
                    <p className="text-xs tracking-widest uppercase mb-3" style={{ color: "var(--text-muted)" }}>Payment</p>
                    <p className="text-sm font-medium" style={{ color: "var(--text)" }}>Cash on {fulfillment === "pickup" ? "Pickup" : "Delivery"}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(2)}
                    className="px-6 py-4 text-xs tracking-widest uppercase cursor-pointer border"
                    style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                  >
                    Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={placing}
                    className="flex-1 flex items-center justify-center gap-2 py-4 text-xs tracking-widest uppercase font-semibold cursor-pointer"
                    style={{ background: placing ? "#444" : "var(--text)", color: "var(--surface)", opacity: placing ? 0.8 : 1 }}
                  >
                    {placing ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin inline-block" />
                        Placing Order…
                      </span>
                    ) : (
                      <>Place Order — ${subtotal.toFixed(2)} Cash</>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right: Order summary */}
          <div>
            <div
              className="p-6 sticky top-32"
              style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
            >
              <h3 className="text-sm tracking-widest uppercase mb-5" style={{ color: "var(--text)" }}>Order Summary</h3>

              <div className="flex flex-col gap-4 mb-6">
                {items.map((item) => (
                  <div key={item.id + (item.shade ?? "")} className="flex gap-3">
                    <div
                      className="w-16 h-16 flex-shrink-0"
                      style={{
                        backgroundColor: "var(--surface-2)",
                        backgroundImage: item.imgPath ? `url(${item.imgPath})` : item.color,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] tracking-widest uppercase mb-0.5" style={{ color: "var(--text-muted)" }}>{item.brand}</p>
                      <p className="text-xs font-medium line-clamp-2 mb-1" style={{ color: "var(--text)" }}>{item.name}</p>
                      <p className="text-xs" style={{ color: "var(--text-muted)" }}>{item.shade ? `${item.shade} · ` : ""}Qty {item.qty}</p>
                    </div>
                    <p className="text-sm font-semibold flex-shrink-0" style={{ color: "var(--text)" }}>${(item.price * item.qty).toFixed(2)}</p>
                  </div>
                ))}
              </div>

              <div className="border-t pt-5 flex flex-col gap-2" style={{ borderColor: "var(--border)" }}>
                <div className="flex justify-between text-sm">
                  <span style={{ color: "var(--text-muted)" }}>Subtotal</span>
                  <span style={{ color: "var(--text)" }}>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span style={{ color: "var(--text-muted)" }}>Payment</span>
                  <span style={{ color: "var(--text)" }}>Cash</span>
                </div>
                <div
                  className="flex justify-between text-base font-semibold mt-3 pt-3 border-t"
                  style={{ borderColor: "var(--border)", color: "var(--text)" }}
                >
                  <span>Total Due</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
