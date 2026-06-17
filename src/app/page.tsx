"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { products } from "@/lib/products";

/* ─── Editorial hero: Gloss Bomb "HEAT" ─── */
const HERO = {
  imgPath: "/images/hero-heat.jpg",
  bg: "#1C1009",
};

/* ─── Hero section: editorial split ─── */
function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden" style={{ background: HERO.bg }}>
      <style>{`
        @keyframes heroZoom { from { transform: scale(1); } to { transform: scale(1.09); } }
        @keyframes heroUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes heroShimmer { to { background-position: 200% center; } }
        .hero-up { animation: heroUp 0.9s cubic-bezier(0.22,1,0.36,1) both; }
        .hero-zoom { animation: heroZoom 18s ease-in-out infinite alternate; }
        .hero-irid {
          background: linear-gradient(100deg,#A8D8C9 0%,#CBB8EC 28%,#EDB987 55%,#8FBEDD 80%,#A8D8C9 100%);
          background-size: 200% auto;
          -webkit-background-clip: text; background-clip: text;
          -webkit-text-fill-color: transparent; color: transparent;
          animation: heroShimmer 6s linear infinite;
        }
      `}</style>

      <div className="flex flex-col lg:grid lg:grid-cols-[1.04fr_1fr]" style={{ minHeight: "92vh" }}>
        {/* ── Text panel ── */}
        <div
          className="relative z-10 order-2 lg:order-1 flex flex-col justify-center"
          style={{ padding: "clamp(2.5rem, 7vh, 4.5rem) clamp(2rem, 6vw, 7rem)" }}
        >
          {/* ambient warm glow */}
          <div
            className="pointer-events-none absolute -left-32 top-1/4 w-[420px] h-[420px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(201,149,107,0.22) 0%, transparent 70%)" }}
          />

          <div className="relative max-w-xl">
            <p className="hero-up text-[11px] tracking-[0.42em] uppercase mb-7" style={{ animationDelay: "0.05s" }}>
              <span className="hero-irid font-semibold">New</span>
              <span style={{ color: "rgba(243,233,223,0.55)" }}> · Gloss Bomb Heat</span>
            </p>

            <h1
              className="hero-up mb-7"
              style={{
                animationDelay: "0.15s",
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 300,
                fontSize: "clamp(52px, 7vw, 104px)",
                lineHeight: 0.92,
                letterSpacing: "-0.01em",
                color: "#F3E9DF",
              }}
            >
              Turn up<br />
              the <em className="hero-irid" style={{ fontStyle: "italic", fontWeight: 400 }}>heat.</em>
            </h1>

            <p
              className="hero-up text-base sm:text-lg leading-relaxed mb-10 max-w-md"
              style={{ animationDelay: "0.28s", color: "rgba(243,233,223,0.72)" }}
            >
              High-shine, conditioning color in rich, wearable browns. Non-sticky, never
              drying — just an all-day glow that runs hot.
            </p>

            <div className="hero-up flex flex-wrap items-center gap-4" style={{ animationDelay: "0.4s" }}>
              <Link href="/product/fb-gloss-bomb">
                <button
                  className="group inline-flex items-center gap-2.5 text-xs tracking-[0.18em] uppercase font-semibold cursor-pointer transition-transform duration-300"
                  style={{ background: "#F3E9DF", color: "#1C1009", padding: "16px 32px" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
                >
                  Shop Gloss Bomb
                  <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </Link>
              <Link href="/shop?category=lips">
                <button
                  className="text-xs tracking-[0.18em] uppercase font-medium border cursor-pointer transition-colors duration-300"
                  style={{ borderColor: "rgba(201,149,107,0.6)", color: "#F3E9DF", background: "transparent", padding: "16px 32px" }}
                  onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.background = "rgba(201,149,107,0.14)"; el.style.borderColor = "#C9956B"; }}
                  onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.background = "transparent"; el.style.borderColor = "rgba(201,149,107,0.6)"; }}
                >
                  Explore Lips
                </button>
              </Link>
            </div>

            {/* wordmark + scroll hint */}
            <div className="hero-up flex items-center gap-4 mt-16" style={{ animationDelay: "0.55s" }}>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, letterSpacing: "0.2em", fontSize: 15, color: "rgba(243,233,223,0.5)" }}>
                GLAMOUR
              </span>
              <span className="h-px w-12" style={{ background: "rgba(243,233,223,0.25)" }} />
              <span className="text-[10px] tracking-[0.3em] uppercase" style={{ color: "rgba(243,233,223,0.4)" }}>
                Scroll to explore
              </span>
            </div>
          </div>
        </div>

        {/* ── Image ── */}
        <div
          className="relative order-1 lg:order-2 overflow-hidden h-[52vh] lg:h-auto"
          style={{ background: "linear-gradient(160deg,#3A2014,#1C1009)" }}
        >
          <img
            src={HERO.imgPath}
            alt="Gloss Bomb Heat — high-shine lip luminizer"
            draggable={false}
            className="hero-zoom absolute inset-0 w-full h-full select-none"
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
          {/* seam blend into panel (desktop) */}
          <div className="hidden lg:block absolute inset-y-0 left-0 w-40" style={{ background: "linear-gradient(to right, #1C1009 0%, transparent 100%)" }} />
          {/* bottom blend (mobile) */}
          <div className="lg:hidden absolute inset-x-0 bottom-0 h-24" style={{ background: "linear-gradient(to bottom, transparent, #1C1009)" }} />
          {/* depth vignette */}
          <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(120% 90% at 70% 30%, transparent 55%, rgba(0,0,0,0.35) 100%)" }} />
        </div>
      </div>
    </section>
  );
}

/* ─── Category grid ─── */
const CATEGORIES = [
  {
    label: "Eyes",
    href: "/shop?category=eyes",
    cover: "/images/products/snap-shadows.jpg",
    fallback: "linear-gradient(160deg, #C86A5A 0%, #8B3A40 100%)",
  },
  {
    label: "Lips",
    href: "/shop?category=lips",
    cover: "/images/products/gloss.jpg",
    fallback: "linear-gradient(160deg, #D4A0A0 0%, #C47878 100%)",
  },
  {
    label: "Face",
    href: "/shop?category=face",
    cover: "/images/products/foundation.jpg",
    fallback: "linear-gradient(160deg, #C8A888 0%, #A07858 100%)",
  },
  {
    label: "Fragrance",
    href: "/shop?category=fragrance",
    cover: "/images/products/chanel-no5.jpg",
    fallback: "linear-gradient(160deg, #A8A8C4 0%, #7878A0 100%)",
  },
];

/* ─── Product card ─── */
function ProductCard({
  product,
  delay = 0,
}: {
  product: (typeof products)[0];
  delay?: number;
}) {
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link href={`/product/${product.id}`}>
        {/* Image */}
        <div
          className="relative overflow-hidden mb-3"
          style={{
            aspectRatio: "1/1",
            background: product.color,
            backgroundImage: product.imgPath ? `url(${product.imgPath})` : undefined,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transform: hovered ? "scale(1.02)" : "scale(1)",
            transition: "transform 0.4s ease",
          }}
        >
          {product.badge && (
            <span
              className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase"
              style={{ background: "var(--text)", color: "var(--surface)" }}
            >
              {product.badge}
            </span>
          )}
          {/* Hover overlay */}
          <div
            className="absolute inset-0 flex items-end justify-center pb-4"
            style={{
              background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 55%)",
              opacity: hovered ? 1 : 0,
              transition: "opacity 0.3s ease",
            }}
          >
            <span className="text-xs tracking-widest uppercase font-medium text-white">
              Quick View
            </span>
          </div>
        </div>

        {/* Info */}
        <p className="text-[10px] tracking-widest uppercase mb-1" style={{ color: "var(--text-muted)" }}>
          {product.brand}
        </p>
        <h3 className="text-sm font-medium mb-1.5 line-clamp-1" style={{ color: "var(--text)" }}>
          {product.name}
        </h3>
        <div className="flex items-center gap-2 mb-1.5">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={10}
                fill={i < Math.floor(product.rating) ? "var(--text)" : "transparent"}
                stroke={i < Math.floor(product.rating) ? "var(--text)" : "var(--text-light)"}
              />
            ))}
          </div>
          <span className="text-[10px]" style={{ color: "var(--text-light)" }}>
            ({product.reviews.toLocaleString()})
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold" style={{ color: "var(--text)" }}>
            ${product.price}
          </span>
          {product.originalPrice && (
            <span className="text-xs line-through" style={{ color: "var(--text-light)" }}>
              ${product.originalPrice}
            </span>
          )}
        </div>
      </Link>
    </div>
  );
}

/* ─── Scroll-reveal wrapper ─── */
function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ─── Featured product photos (the 3 Fenty product images) ─── */
const FEATURED_PRODUCTS = [
  {
    id: "fb-pro-filt-r",
    name: "Pro Filt'r Soft Matte Foundation",
    brand: "Fenty Beauty",
    price: 38,
    badge: "Best Seller",
    // Place image at: public/images/products/foundation.jpg
    imgPath: "/images/products/foundation.jpg",
    bg: "linear-gradient(145deg, #C87B5A 0%, #A0583A 100%)",
  },
  {
    id: "fb-gloss-bomb",
    name: "Gloss Bomb Universal Lip Luminizer",
    brand: "Fenty Beauty",
    price: 22,
    badge: "Iconic",
    // Place image at: public/images/products/gloss.jpg
    imgPath: "/images/products/gloss.jpg",
    bg: "linear-gradient(145deg, #E8C8C0 0%, #D0A0A0 100%)",
  },
  {
    id: "fb-match-stix",
    name: "Stunna Lip Paint Longwear",
    brand: "Fenty Beauty",
    price: 28,
    // Place image at: public/images/products/lipstick.jpg
    imgPath: "/images/products/lipstick.jpg",
    bg: "linear-gradient(145deg, #E0B0A8 0%, #C88080 100%)",
  },
];

/* ─── Main page ─── */
export default function HomePage() {
  const brandMarquee = ["Pro Filt'r", "Gloss Bomb", "Killawatt", "Cheeks Out", "Match Stix", "Eaze Drop", "Fenty Beauty"];

  return (
    <>
      <Navbar />

      {/* ── Hero ── */}
      <HeroSection />

      {/* ── Brand marquee ── */}
      <div
        className="py-5 border-y overflow-hidden"
        style={{ borderColor: "var(--border)" }}
      >
        <div
          className="flex gap-16 whitespace-nowrap"
          style={{ animation: "marquee 28s linear infinite" }}
        >
          {[...brandMarquee, ...brandMarquee].map((b, i) => (
            <span
              key={i}
              className="text-xs tracking-[0.3em] uppercase"
              style={{ color: "var(--text-muted)" }}
            >
              {b}
            </span>
          ))}
        </div>
      </div>

      {/* ── Shop by Collection ── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <Reveal>
          <div className="text-center mb-12">
            <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "var(--text-muted)" }}>
              Browse
            </p>
            <h2
              className="font-serif text-4xl lg:text-5xl"
              style={{ fontFamily: "'Playfair Display', serif", color: "var(--text)" }}
            >
              Shop by Collection
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {CATEGORIES.map((cat, i) => (
            <Reveal key={cat.label} delay={i * 80}>
              <Link href={cat.href}>
                <div
                  className="relative overflow-hidden cursor-pointer group"
                  style={{ aspectRatio: "3/4" }}
                >
                  {/* Cover image with hover zoom */}
                  <div
                    className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
                    style={{
                      background: cat.fallback,
                      backgroundImage: `url(${cat.cover})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                  {/* Overlay */}
                  <div
                    className="absolute inset-0 flex items-end p-5"
                    style={{ background: "linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 55%)" }}
                  >
                    <span
                      className="text-xl font-semibold tracking-widest uppercase text-white"
                      style={{ letterSpacing: "0.12em" }}
                    >
                      {cat.label}
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Featured: The 3 product photos ── */}
      <section
        className="py-20 px-6 lg:px-10"
        style={{ background: "var(--surface)" }}
      >
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "var(--text-muted)" }}>
                  Editor's Pick
                </p>
                <h2
                  className="font-serif text-4xl lg:text-5xl"
                  style={{ fontFamily: "'Playfair Display', serif", color: "var(--text)" }}
                >
                  Fenty Favorites
                </h2>
              </div>
              <Link href="/shop?brand=Fenty+Beauty">
                <button
                  className="hidden md:flex items-center gap-2 text-xs tracking-widest uppercase cursor-pointer transition-colors duration-200"
                  style={{ color: "var(--text-muted)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
                >
                  View All <ArrowRight size={13} />
                </button>
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURED_PRODUCTS.map((p, i) => (
              <Reveal key={p.id} delay={i * 120}>
                <Link href={`/product/${p.id}`}>
                  <div className="group cursor-pointer">
                    {/* Product photo */}
                    <div
                      className="relative overflow-hidden mb-5"
                      style={{
                        aspectRatio: "1/1",
                        background: p.bg,
                        backgroundImage: `url(${p.imgPath})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    >
                      {p.badge && (
                        <span
                          className="absolute top-4 left-4 px-3 py-1 text-[10px] font-semibold tracking-wider uppercase"
                          style={{ background: "var(--text)", color: "var(--surface)" }}
                        >
                          {p.badge}
                        </span>
                      )}
                      <div
                        className="absolute inset-0 flex items-end justify-center pb-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{ background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 55%)" }}
                      >
                        <span className="text-xs tracking-widest uppercase font-medium text-white">
                          View Product
                        </span>
                      </div>
                    </div>
                    <p className="text-[10px] tracking-widest uppercase mb-1.5" style={{ color: "var(--text-muted)" }}>
                      {p.brand}
                    </p>
                    <p className="text-sm font-medium mb-2" style={{ color: "var(--text)" }}>{p.name}</p>
                    <p className="text-sm font-semibold" style={{ color: "var(--text)" }}>${p.price}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Editorial full-width banner ── */}
      <Reveal>
        <section
          className="relative overflow-hidden py-28 px-6 lg:px-10 text-center"
          style={{ background: "#111111" }}
        >
          <div
            className="absolute inset-0 pointer-events-none opacity-10"
            style={{
              backgroundImage: "radial-gradient(ellipse at 50% 50%, #C4908A 0%, transparent 65%)",
            }}
          />
          <div className="relative max-w-3xl mx-auto">
            <p className="text-xs tracking-[0.35em] uppercase mb-6" style={{ color: "#C4908A" }}>
              Curated For You
            </p>
            <h2
              className="font-serif text-4xl lg:text-6xl mb-6 text-white"
              style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.1 }}
            >
              Beauty for every<br />
              <em>shade of you.</em>
            </h2>
            <p className="text-base mb-10" style={{ color: "#888888" }}>
              Authentic brands · Easy 30-day returns · Local pickup &amp; delivery
            </p>
            <Link href="/shop">
              <button
                className="px-10 py-4 border text-xs tracking-widest uppercase font-medium cursor-pointer transition-all duration-300 text-white"
                style={{ borderColor: "rgba(255,255,255,0.3)" }}
                onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.background = "white"; el.style.color = "#111"; el.style.borderColor = "white"; }}
                onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.background = "transparent"; el.style.color = "white"; el.style.borderColor = "rgba(255,255,255,0.3)"; }}
              >
                Shop All
              </button>
            </Link>
          </div>
        </section>
      </Reveal>

      {/* ── More products ── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <Reveal>
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs tracking-[0.25em] uppercase mb-3" style={{ color: "var(--text-muted)" }}>
                New In
              </p>
              <h2
                className="font-serif text-4xl lg:text-5xl"
                style={{ fontFamily: "'Playfair Display', serif", color: "var(--text)" }}
              >
                Just Arrived
              </h2>
            </div>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.slice(3, 7).map((p, i) => (
            <ProductCard key={p.id} product={p} delay={i * 100} />
          ))}
        </div>
      </section>

      {/* ── Split editorial ── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              label: "Complexion",
              sub: "Foundation · Skin Tint · Primer",
              href: "/shop?category=face",
              cover: "/images/complexion.webp",
              fallback: "#2A2035",
              position: "center 22%",
              textColor: "#FFFFFF",
            },
            {
              label: "Signature Scents",
              sub: "Chanel · Dior",
              href: "/shop?category=fragrance",
              cover: "/images/signature-scents.jpg",
              fallback: "#8B3030",
              position: "center",
              textColor: "#FFFFFF",
            },
          ].map((card, i) => (
            <Reveal key={card.label} delay={i * 120}>
              <Link href={card.href}>
                <div
                  className="relative overflow-hidden cursor-pointer group"
                  style={{
                    aspectRatio: "16/9",
                    backgroundColor: card.fallback,
                    backgroundImage: `url(${card.cover})`,
                    backgroundSize: "cover",
                    backgroundPosition: card.position,
                  }}
                >
                  {/* legibility scrim */}
                  <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.15) 45%, transparent 72%)" }} />
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                  <div className="absolute inset-0 flex flex-col justify-end p-8">
                    <p className="text-xs tracking-widest uppercase mb-2" style={{ color: "rgba(255,255,255,0.6)" }}>
                      {card.sub}
                    </p>
                    <div className="flex items-center justify-between">
                      <h3
                        className="font-serif text-2xl lg:text-3xl"
                        style={{ fontFamily: "'Playfair Display', serif", color: card.textColor }}
                      >
                        {card.label}
                      </h3>
                      <span className="text-xs tracking-widest uppercase" style={{ color: "rgba(255,255,255,0.7)" }}>
                        Shop →
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
