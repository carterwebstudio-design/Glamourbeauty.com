import Link from "next/link";
import { Globe, Music2, Music } from "lucide-react";

const brands = ["Fenty Beauty", "Dior Beauty", "Chanel"];
const links = [
  { label: "About Us", href: "#" },
  { label: "Returns", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Contact", href: "#" },
];

export default function Footer() {
  return (
    <footer
      className="border-t mt-0 py-16 px-6 lg:px-10"
      style={{ borderColor: "var(--border)", background: "var(--surface)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <span
              className="block mb-4"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 30,
                fontWeight: 300,
                letterSpacing: "0.18em",
                color: "var(--text)",
              }}
            >
              GLAMOUR
            </span>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Premium beauty curated for every shade, every mood, every you.
            </p>
            <div className="flex gap-3 mt-6">
              {[Globe, Music2, Music].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social media"
                  className="w-9 h-9 rounded-full flex items-center justify-center border transition-colors duration-200 cursor-pointer"
                  style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--text)";
                    (e.currentTarget as HTMLElement).style.color = "var(--text)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                    (e.currentTarget as HTMLElement).style.color = "var(--text-muted)";
                  }}
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Brands */}
          <div>
            <h3 className="text-xs tracking-widest uppercase mb-6" style={{ color: "var(--text)" }}>
              Our Brands
            </h3>
            <ul className="flex flex-col gap-3">
              {brands.map((b) => (
                <li key={b}>
                  <Link
                    href={`/shop?brand=${encodeURIComponent(b)}`}
                    className="text-sm transition-colors duration-200"
                    style={{ color: "var(--text-muted)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
                  >
                    {b}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-xs tracking-widest uppercase mb-6" style={{ color: "var(--text)" }}>
              Information
            </h3>
            <ul className="flex flex-col gap-3">
              {links.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm transition-colors duration-200"
                    style={{ color: "var(--text-muted)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4"
          style={{ borderColor: "var(--border)" }}
        >
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            © {new Date().getFullYear()} GLAMOUR. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            Local pickup & delivery · Easy 30-day returns
          </p>
        </div>
      </div>
    </footer>
  );
}
