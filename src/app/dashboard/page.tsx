"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  ShoppingBag, Package, Settings, LogOut, Plus, Trash2, Edit3, Check, X, ChevronDown,
} from "lucide-react";
import {
  getOrders, getCustomProducts, getSiteContent, saveCustomProduct, deleteCustomProduct,
  saveSiteContent, updateOrderStatus, type Order, type CustomProduct, type SiteContent,
} from "@/lib/store";

type Tab = "orders" | "products" | "content";

const STATUS_COLORS: Record<Order["status"], string> = {
  pending: "#F59E0B",
  confirmed: "#3B82F6",
  ready: "#8B5CF6",
  completed: "#10B981",
};

export default function DashboardPage() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("orders");
  const [orders, setOrders] = useState<Order[]>([]);
  const [customProducts, setCustomProducts] = useState<CustomProduct[]>([]);
  const [content, setContent] = useState<SiteContent | null>(null);
  const [editingContent, setEditingContent] = useState(false);
  const [contentDraft, setContentDraft] = useState<SiteContent | null>(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<CustomProduct | null>(null);
  const [productForm, setProductForm] = useState({ name: "", brand: "", category: "face", price: "", description: "", imgPath: "", badge: "" });

  useEffect(() => {
    setOrders(getOrders());
    setCustomProducts(getCustomProducts());
    const c = getSiteContent();
    setContent(c);
    setContentDraft(c);
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("host_auth");
    router.push("/");
  };

  const refreshOrders = () => setOrders(getOrders());

  const handleStatusChange = (id: string, status: Order["status"]) => {
    updateOrderStatus(id, status);
    refreshOrders();
  };

  const handleSaveContent = () => {
    if (!contentDraft) return;
    saveSiteContent(contentDraft);
    setContent(contentDraft);
    setEditingContent(false);
  };

  const openProductForm = (p?: CustomProduct) => {
    if (p) {
      setEditingProduct(p);
      setProductForm({ name: p.name, brand: p.brand, category: p.category, price: String(p.price), description: p.description, imgPath: p.imgPath ?? "", badge: p.badge ?? "" });
    } else {
      setEditingProduct(null);
      setProductForm({ name: "", brand: "Fenty Beauty", category: "face", price: "", description: "", imgPath: "", badge: "" });
    }
    setShowProductForm(true);
  };

  const handleSaveProduct = () => {
    const p: CustomProduct = {
      id: editingProduct?.id ?? "custom-" + Date.now(),
      name: productForm.name,
      brand: productForm.brand,
      category: productForm.category,
      price: parseFloat(productForm.price) || 0,
      description: productForm.description,
      imgPath: productForm.imgPath || undefined,
      badge: productForm.badge || undefined,
      rating: editingProduct?.rating ?? 4.5,
      reviews: editingProduct?.reviews ?? 0,
      color: "linear-gradient(145deg, #C4908A 0%, #A07068 100%)",
    };
    saveCustomProduct(p);
    setCustomProducts(getCustomProducts());
    setShowProductForm(false);
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm("Delete this product?")) {
      deleteCustomProduct(id);
      setCustomProducts(getCustomProducts());
    }
  };

  const inputCls = "w-full px-3 py-2.5 text-sm border";
  const inputSty = { border: "1px solid var(--border)", background: "var(--surface-2)", color: "var(--text)", outline: "none" };

  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>
      {/* Header */}
      <div
        className="sticky top-0 z-40 flex items-center justify-between px-8 py-4 border-b"
        style={{ background: "var(--surface)", borderColor: "var(--border)" }}
      >
        <div>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 300, letterSpacing: "0.18em", color: "var(--text)" }}>
            GLAMOUR
          </span>
          <span className="ml-4 text-xs tracking-widest uppercase" style={{ color: "var(--text-muted)" }}>
            Host Dashboard
          </span>
        </div>
        <div className="flex items-center gap-4">
          <a href="/" className="text-xs tracking-wider uppercase cursor-pointer" style={{ color: "var(--text-muted)" }}>
            View Store
          </a>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-xs tracking-wider uppercase cursor-pointer"
            style={{ color: "var(--text-muted)" }}
          >
            <LogOut size={13} /> Logout
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-10">
        {/* Tabs */}
        <div className="flex gap-1 mb-8 border-b" style={{ borderColor: "var(--border)" }}>
          {([
            { key: "orders", label: "Orders", icon: ShoppingBag },
            { key: "products", label: "Products", icon: Package },
            { key: "content", label: "Content", icon: Settings },
          ] as { key: Tab; label: string; icon: React.ElementType }[]).map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className="flex items-center gap-2 px-5 py-3 text-xs tracking-widest uppercase cursor-pointer transition-colors duration-150 border-b-2 -mb-px"
              style={{
                borderColor: tab === key ? "var(--text)" : "transparent",
                color: tab === key ? "var(--text)" : "var(--text-muted)",
              }}
            >
              <Icon size={13} /> {label}
            </button>
          ))}
        </div>

        {/* ── ORDERS ── */}
        {tab === "orders" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl" style={{ fontFamily: "'Playfair Display', serif", color: "var(--text)" }}>
                All Orders <span className="text-base font-normal" style={{ color: "var(--text-muted)" }}>({orders.length})</span>
              </h2>
            </div>

            {orders.length === 0 ? (
              <div className="text-center py-24" style={{ color: "var(--text-muted)" }}>
                <ShoppingBag size={40} className="mx-auto mb-4 opacity-30" />
                <p className="text-sm">No orders yet. They&apos;ll appear here when customers check out.</p>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="p-6 border"
                    style={{ background: "var(--surface)", borderColor: "var(--border)" }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <span className="text-sm font-semibold" style={{ color: "var(--text)" }}>{order.id}</span>
                          <span
                            className="px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase rounded-full text-white"
                            style={{ background: STATUS_COLORS[order.status] }}
                          >
                            {order.status}
                          </span>
                          <span className="px-2 py-0.5 text-[10px] tracking-wider uppercase border" style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}>
                            {order.fulfillment}
                          </span>
                        </div>
                        <p className="text-xs" style={{ color: "var(--text-muted)" }}>{new Date(order.createdAt).toLocaleString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-semibold" style={{ color: "var(--text)" }}>${order.total.toFixed(2)}</p>
                        <p className="text-xs" style={{ color: "var(--text-muted)" }}>Cash on {order.fulfillment}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mb-4">
                      <div>
                        <p className="text-xs tracking-widest uppercase mb-1" style={{ color: "var(--text-muted)" }}>Customer</p>
                        <p style={{ color: "var(--text)" }}>{order.customer.name}</p>
                        <p style={{ color: "var(--text-muted)" }}>{order.customer.email}</p>
                        <p style={{ color: "var(--text-muted)" }}>{order.customer.phone}</p>
                      </div>
                      {order.address && (
                        <div>
                          <p className="text-xs tracking-widest uppercase mb-1" style={{ color: "var(--text-muted)" }}>Delivery Address</p>
                          <p style={{ color: "var(--text)" }}>{order.address}</p>
                        </div>
                      )}
                    </div>

                    <div className="mb-4">
                      <p className="text-xs tracking-widest uppercase mb-2" style={{ color: "var(--text-muted)" }}>Items</p>
                      {order.items.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm py-1 border-b last:border-0" style={{ borderColor: "var(--border)" }}>
                          <span style={{ color: "var(--text)" }}>{item.name} × {item.qty}</span>
                          <span style={{ color: "var(--text)" }}>${(item.price * item.qty).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-xs tracking-widest uppercase" style={{ color: "var(--text-muted)" }}>Update status:</p>
                      {(["pending", "confirmed", "ready", "completed"] as Order["status"][]).map((s) => (
                        <button
                          key={s}
                          onClick={() => handleStatusChange(order.id, s)}
                          className="px-3 py-1 text-xs tracking-wider uppercase cursor-pointer border transition-all duration-150"
                          style={{
                            background: order.status === s ? "var(--text)" : "transparent",
                            color: order.status === s ? "var(--surface)" : "var(--text-muted)",
                            borderColor: order.status === s ? "var(--text)" : "var(--border)",
                          }}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── PRODUCTS ── */}
        {tab === "products" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl" style={{ fontFamily: "'Playfair Display', serif", color: "var(--text)" }}>
                Custom Products
              </h2>
              <button
                onClick={() => openProductForm()}
                className="flex items-center gap-2 px-5 py-2.5 text-xs tracking-widest uppercase cursor-pointer"
                style={{ background: "var(--text)", color: "var(--surface)" }}
              >
                <Plus size={13} /> Add Product
              </button>
            </div>

            {customProducts.length === 0 ? (
              <div className="text-center py-24" style={{ color: "var(--text-muted)" }}>
                <Package size={40} className="mx-auto mb-4 opacity-30" />
                <p className="text-sm">No custom products yet. Add products to feature them in your store.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {customProducts.map((p) => (
                  <div key={p.id} className="p-5 border" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
                    <div
                      className="w-full mb-4"
                      style={{
                        aspectRatio: "1/1",
                        background: p.color,
                        backgroundImage: p.imgPath ? `url(${p.imgPath})` : undefined,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    />
                    <p className="text-[10px] tracking-widest uppercase mb-1" style={{ color: "var(--text-muted)" }}>{p.brand}</p>
                    <p className="text-sm font-medium mb-1" style={{ color: "var(--text)" }}>{p.name}</p>
                    <p className="text-sm font-semibold mb-3" style={{ color: "var(--text)" }}>${p.price}</p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => openProductForm(p)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs tracking-wider uppercase cursor-pointer border"
                        style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                      >
                        <Edit3 size={11} /> Edit
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(p.id)}
                        className="flex items-center justify-center gap-1.5 px-4 py-2 text-xs cursor-pointer"
                        style={{ color: "#DC2626" }}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Product form modal */}
            {showProductForm && (
              <div className="fixed inset-0 z-50 flex items-center justify-center px-6" style={{ background: "rgba(0,0,0,0.5)" }}>
                <div className="w-full max-w-md p-8 max-h-[90vh] overflow-y-auto" style={{ background: "var(--surface)" }}>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg" style={{ fontFamily: "'Playfair Display', serif", color: "var(--text)" }}>
                      {editingProduct ? "Edit Product" : "Add Product"}
                    </h3>
                    <button onClick={() => setShowProductForm(false)} style={{ color: "var(--text-muted)" }}><X size={18} /></button>
                  </div>
                  <div className="flex flex-col gap-4">
                    {[
                      { label: "Product Name", key: "name", type: "text" },
                      { label: "Brand", key: "brand", type: "text" },
                      { label: "Price ($)", key: "price", type: "number" },
                      { label: "Image Path (e.g. /images/products/my-product.jpg)", key: "imgPath", type: "text" },
                      { label: "Badge (optional)", key: "badge", type: "text" },
                    ].map(({ label, key, type }) => (
                      <div key={key}>
                        <label className="block text-xs tracking-widest uppercase mb-1.5" style={{ color: "var(--text-muted)" }}>{label}</label>
                        <input
                          type={type}
                          value={productForm[key as keyof typeof productForm]}
                          onChange={(e) => setProductForm({ ...productForm, [key]: e.target.value })}
                          className={inputCls}
                          style={inputSty}
                          onFocus={(e) => (e.currentTarget.style.borderColor = "var(--text)")}
                          onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                        />
                      </div>
                    ))}
                    <div>
                      <label className="block text-xs tracking-widest uppercase mb-1.5" style={{ color: "var(--text-muted)" }}>Category</label>
                      <select
                        value={productForm.category}
                        onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                        className={inputCls}
                        style={{ ...inputSty, cursor: "pointer" }}
                      >
                        <option value="eyes">Eyes</option>
                        <option value="lips">Lips</option>
                        <option value="face">Face</option>
                        <option value="fragrance">Fragrance</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs tracking-widest uppercase mb-1.5" style={{ color: "var(--text-muted)" }}>Description</label>
                      <textarea
                        rows={3}
                        value={productForm.description}
                        onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                        className={inputCls}
                        style={{ ...inputSty, resize: "none" }}
                        onFocus={(e) => (e.currentTarget.style.borderColor = "var(--text)")}
                        onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                      />
                    </div>
                    <button
                      onClick={handleSaveProduct}
                      className="flex items-center justify-center gap-2 py-3.5 text-xs tracking-widest uppercase cursor-pointer mt-2"
                      style={{ background: "var(--text)", color: "var(--surface)" }}
                    >
                      <Check size={13} /> Save Product
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── CONTENT ── */}
        {tab === "content" && content && contentDraft && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl" style={{ fontFamily: "'Playfair Display', serif", color: "var(--text)" }}>
                Site Content
              </h2>
              {!editingContent ? (
                <button
                  onClick={() => setEditingContent(true)}
                  className="flex items-center gap-2 px-5 py-2.5 text-xs tracking-widest uppercase cursor-pointer border"
                  style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                >
                  <Edit3 size={13} /> Edit
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={() => { setContentDraft(content); setEditingContent(false); }}
                    className="flex items-center gap-1.5 px-4 py-2.5 text-xs tracking-wider uppercase cursor-pointer border"
                    style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                  >
                    <X size={12} /> Cancel
                  </button>
                  <button
                    onClick={handleSaveContent}
                    className="flex items-center gap-1.5 px-4 py-2.5 text-xs tracking-wider uppercase cursor-pointer"
                    style={{ background: "var(--text)", color: "var(--surface)" }}
                  >
                    <Check size={12} /> Save
                  </button>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-6 max-w-xl">
              {[
                { label: "Announcement Bar Text", key: "announcementText" },
                { label: "Hero Tagline", key: "heroTagline" },
                { label: "Banner Headline", key: "bannerHeadline" },
              ].map(({ label, key }) => (
                <div key={key}>
                  <label className="block text-xs tracking-widest uppercase mb-2" style={{ color: "var(--text-muted)" }}>{label}</label>
                  {editingContent ? (
                    <input
                      type="text"
                      value={contentDraft[key as keyof SiteContent]}
                      onChange={(e) => setContentDraft({ ...contentDraft, [key]: e.target.value })}
                      className={inputCls}
                      style={inputSty}
                      onFocus={(e) => (e.currentTarget.style.borderColor = "var(--text)")}
                      onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                    />
                  ) : (
                    <p className="px-3 py-2.5 text-sm border" style={{ borderColor: "var(--border)", color: "var(--text)", background: "var(--surface-2)" }}>
                      {content[key as keyof SiteContent]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
