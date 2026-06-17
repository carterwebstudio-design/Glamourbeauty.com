"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, ShoppingBag, User, Menu, X } from "lucide-react";
import { useCart } from "@/lib/cart";

const navLinks = [
  { label: "Eyes", href: "/shop?category=eyes" },
  { label: "Lips", href: "/shop?category=lips" },
  { label: "Face", href: "/shop?category=face" },
  { label: "Fragrance", href: "/shop?category=fragrance" },
  { label: "Brands", href: "/shop" },
];

export default function Navbar({ cartCount }: { cartCount?: number }) {
  const { count } = useCart();
  const badgeCount = cartCount ?? count;
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const pathname = usePathname();
  const router = useRouter();

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) {
      setSearchOpen(true);
      return;
    }
    router.push(`/shop?search=${encodeURIComponent(q)}`);
    setSearchOpen(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Announcement bar */}
      <div
        className="w-full text-center py-2.5 text-xs tracking-widest uppercase"
        style={{ background: "var(--announcement-bg)", color: "#FFFFFF" }}
      >
        Local Pickup &amp; Delivery &nbsp;·&nbsp; Pay with Cash at Collection
      </div>

      {/* Nav */}
      <nav
        className="sticky top-0 z-50 w-full transition-all duration-300"
        style={{
          background: "var(--surface)",
          borderBottom: scrolled ? "1px solid var(--border)" : "1px solid var(--border)",
          boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.06)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          {/* Top row: util left | logo center | icons right */}
          <div className="flex items-center justify-between h-16">
            {/* Left util */}
            <div className="hidden md:flex items-center gap-6 flex-1">
              <form onSubmit={submitSearch} className="flex items-center gap-2">
                <button
                  type="submit"
                  aria-label="Search"
                  className="flex items-center gap-1.5 text-xs tracking-wider uppercase cursor-pointer transition-colors duration-200"
                  style={{ color: "var(--text-muted)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
                >
                  <Search size={15} /> {!searchOpen && "Search"}
                </button>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onFocus={() => setSearchOpen(true)}
                  onBlur={() => { if (!query) setSearchOpen(false); }}
                  placeholder="Search products…"
                  className="text-xs bg-transparent outline-none transition-all duration-300 border-b"
                  style={{
                    width: searchOpen ? 180 : 0,
                    opacity: searchOpen ? 1 : 0,
                    paddingBottom: 2,
                    borderColor: "var(--border)",
                    color: "var(--text)",
                  }}
                />
              </form>
            </div>

            {/* Logo */}
            <div className="flex-1 flex justify-center md:justify-center">
              <Link href="/">
                <span
                  className="select-none cursor-pointer block text-center"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "clamp(20px, 2.2vw, 28px)",
                    fontWeight: 300,
                    letterSpacing: "0.18em",
                    color: "var(--text)",
                    lineHeight: 1,
                  }}
                >
                  GLAMOUR
                </span>
              </Link>
            </div>

            {/* Right icons */}
            <div className="flex items-center gap-4 flex-1 justify-end">
              <Link href="/login" aria-label="Account">
                <button
                  className="hidden md:flex w-9 h-9 items-center justify-center cursor-pointer transition-colors duration-200"
                  style={{ color: "var(--text-muted)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
                >
                  <User size={18} />
                </button>
              </Link>

              <Link href="/cart" aria-label={`Cart, ${badgeCount} items`}>
                <button
                  className="relative w-9 h-9 flex items-center justify-center cursor-pointer transition-colors duration-200"
                  style={{ color: "var(--text)" }}
                >
                  <ShoppingBag size={18} />
                  {badgeCount > 0 && (
                    <span
                      className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-semibold"
                      style={{ background: "var(--text)", color: "var(--surface)" }}
                    >
                      {badgeCount}
                    </span>
                  )}
                </button>
              </Link>

              {/* Mobile hamburger */}
              <button
                className="md:hidden w-9 h-9 flex items-center justify-center cursor-pointer"
                style={{ color: "var(--text)" }}
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Category nav row */}
          <div className="hidden md:flex items-center justify-center gap-10 h-11 border-t" style={{ borderColor: "var(--border)" }}>
            {navLinks.map((link) => (
              <Link key={link.label} href={link.href}>
                <span
                  className="text-xs tracking-widest uppercase font-medium cursor-pointer transition-colors duration-200 pb-2 border-b-2"
                  style={{
                    color: pathname.startsWith(link.href.split("?")[0]) && link.href !== "#"
                      ? "var(--text)"
                      : "var(--text-muted)",
                    borderColor: pathname.startsWith(link.href.split("?")[0]) && link.href !== "#"
                      ? "var(--text)"
                      : "transparent",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "var(--text)";
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--text)";
                  }}
                  onMouseLeave={(e) => {
                    const active = pathname.startsWith(link.href.split("?")[0]) && link.href !== "#";
                    (e.currentTarget as HTMLElement).style.color = active ? "var(--text)" : "var(--text-muted)";
                    (e.currentTarget as HTMLElement).style.borderColor = active ? "var(--text)" : "transparent";
                  }}
                >
                  {link.label}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            className="md:hidden border-t py-6 px-6 flex flex-col gap-5"
            style={{ background: "var(--surface)", borderColor: "var(--border)" }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm tracking-widest uppercase"
                style={{ color: "var(--text-muted)" }}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/login" onClick={() => setMenuOpen(false)} className="text-sm tracking-widest uppercase" style={{ color: "var(--text-muted)" }}>
              Account
            </Link>
          </div>
        )}
      </nav>
    </>
  );
}
