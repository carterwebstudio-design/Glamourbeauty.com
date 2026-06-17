export interface Order {
  id: string;
  createdAt: string;
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  fulfillment: "pickup" | "delivery";
  address?: string;
  items: { id: string; name: string; brand: string; price: number; qty: number }[];
  total: number;
  status: "pending" | "confirmed" | "ready" | "completed";
  notes?: string;
}

export interface CustomProduct {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  description: string;
  imgPath?: string;
  badge?: string;
  rating: number;
  reviews: number;
  color: string;
}

export interface SiteContent {
  announcementText: string;
  heroTagline: string;
  bannerHeadline: string;
}

const ORDERS_KEY = "luxe_orders";
const CUSTOM_PRODUCTS_KEY = "luxe_custom_products";
const CONTENT_KEY = "luxe_content";

export function getOrders(): Order[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(ORDERS_KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function saveOrder(order: Order): void {
  const orders = getOrders();
  orders.unshift(order);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

export function updateOrderStatus(id: string, status: Order["status"]): void {
  const orders = getOrders().map((o) => (o.id === id ? { ...o, status } : o));
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

export function getCustomProducts(): CustomProduct[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(CUSTOM_PRODUCTS_KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function saveCustomProduct(product: CustomProduct): void {
  const products = getCustomProducts().filter((p) => p.id !== product.id);
  products.unshift(product);
  localStorage.setItem(CUSTOM_PRODUCTS_KEY, JSON.stringify(products));
}

export function deleteCustomProduct(id: string): void {
  const products = getCustomProducts().filter((p) => p.id !== id);
  localStorage.setItem(CUSTOM_PRODUCTS_KEY, JSON.stringify(products));
}

export function getSiteContent(): SiteContent {
  if (typeof window === "undefined") {
    return {
      announcementText: "Local Pickup & Delivery · Pay with Cash at Collection",
      heroTagline: "Beauty for every shade of you.",
      bannerHeadline: "The new standard of luxury beauty.",
    };
  }
  try {
    return JSON.parse(localStorage.getItem(CONTENT_KEY) ?? "null") ?? {
      announcementText: "Local Pickup & Delivery · Pay with Cash at Collection",
      heroTagline: "Beauty for every shade of you.",
      bannerHeadline: "The new standard of luxury beauty.",
    };
  } catch {
    return {
      announcementText: "Local Pickup & Delivery · Pay with Cash at Collection",
      heroTagline: "Beauty for every shade of you.",
      bannerHeadline: "The new standard of luxury beauty.",
    };
  }
}

export function saveSiteContent(content: SiteContent): void {
  localStorage.setItem(CONTENT_KEY, JSON.stringify(content));
}

export function generateOrderId(): string {
  return "ORD-" + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 5).toUpperCase();
}
