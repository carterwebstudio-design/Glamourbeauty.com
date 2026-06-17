export type Category = "eyes" | "lips" | "face" | "fragrance";
export type Brand = "Fenty Beauty" | "Chanel" | "Dior Beauty";

export interface Product {
  id: string;
  name: string;
  brand: Brand;
  category: Category;
  price: number;
  originalPrice?: number;
  imgPath?: string;
  description: string;
  shade?: string;
  shades?: string[];
  badge?: string;
  rating: number;
  reviews: number;
  color: string; // gradient for placeholder
}

export const products: Product[] = [
  /* ─── Fenty Beauty · Face ─── */
  {
    id: "fb-pro-filt-r",
    name: "Pro Filt'r Soft Matte Foundation",
    brand: "Fenty Beauty",
    category: "face",
    price: 38,
    description: "A weightless, long-wearing foundation that blurs pores and controls shine for up to 24 hours. Available in 50 shades for every skin tone.",
    shades: ["100N", "120N", "140W", "160N", "185W", "200N", "220N", "240W", "285W", "330N"],
    badge: "Best Seller",
    rating: 4.8,
    reviews: 12847,
    color: "linear-gradient(145deg, #C87B5A 0%, #A0583A 100%)",
    imgPath: "/images/products/foundation.jpg",
  },
  {
    id: "fb-match-stix",
    name: "Match Stix Matte Skinstick",
    brand: "Fenty Beauty",
    category: "face",
    price: 28,
    description: "A buildable, matte contour and concealer stick that blends seamlessly. Magnetic packaging snaps together for easy on-the-go touch-ups.",
    shades: ["Amber", "Mocha", "Truffle", "Espresso", "Latte", "Almond"],
    rating: 4.7,
    reviews: 6540,
    color: "linear-gradient(145deg, #E0B0A8 0%, #C88080 100%)",
    imgPath: "/images/products/lipstick.jpg",
  },
  {
    id: "fb-cream-bronzer",
    name: "Cheeks Out Freestyle Cream Bronzer",
    brand: "Fenty Beauty",
    category: "face",
    price: 30,
    description: "A creamy, blendable bronzer that gives skin a natural sun-kissed warmth. Buildable formula works on all skin tones.",
    shades: ["Bajan Babe", "Cocoa Fly", "Mocha Mami", "Expresso Yourself"],
    badge: "New",
    rating: 4.7,
    reviews: 3240,
    color: "linear-gradient(145deg, #C8905A 0%, #A06830 100%)",
    imgPath: "/images/products/cream-bronzer.jpg",
  },
  {
    id: "fb-killawatt",
    name: "Killawatt Freestyle Highlighter",
    brand: "Fenty Beauty",
    category: "face",
    price: 36,
    description: "A blinding, multi-dimensional highlighter powder that creates a glass-skin glow. Long-wearing formula with finely-milled pigment.",
    shades: ["Mean Money", "Moscow Mule", "Lightning Dust", "Hu$tla Baby"],
    badge: "Best Seller",
    rating: 4.9,
    reviews: 7810,
    color: "linear-gradient(145deg, #E8D080 0%, #C8A840 100%)",
    imgPath: "/images/products/highlighter.jpg",
  },
  {
    id: "fb-cream-blush",
    name: "Cheeks Out Freestyle Cream Blush",
    brand: "Fenty Beauty",
    category: "face",
    price: 28,
    description: "A weightless, skin-blurring cream blush that delivers a natural flush of color. Buildable and blendable with fingers or a brush.",
    shades: ["Daisy", "Strawberry Drip", "Petal Poppin", "Peach Bum"],
    rating: 4.8,
    reviews: 5190,
    color: "linear-gradient(145deg, #E8B0A8 0%, #D08888 100%)",
    imgPath: "/images/products/cream-blush.jpg",
  },
  {
    id: "fb-eaze-drop",
    name: "Eaze Drop Blurring Skin Tint",
    brand: "Fenty Beauty",
    category: "face",
    price: 32,
    description: "A lightweight skin tint that blurs and perfects with a soft, natural finish. SPF 25 protection with a breathable, comfortable wear.",
    shades: ["1N", "3W", "5N", "7C", "9W", "12N", "15C"],
    badge: "New",
    rating: 4.6,
    reviews: 4120,
    color: "linear-gradient(145deg, #D4B896 0%, #B89070 100%)",
    imgPath: "/images/products/eaze-drop.jpg",
  },
  {
    id: "fb-primer",
    name: "Pro Filt'r Instant Retouch Primer",
    brand: "Fenty Beauty",
    category: "face",
    price: 34,
    description: "A blurring, pore-minimizing primer that creates a smooth canvas for flawless foundation application. Oil-free, long-wearing formula.",
    rating: 4.7,
    reviews: 6830,
    color: "linear-gradient(145deg, #E8E0D8 0%, #C8C0B8 100%)",
    imgPath: "/images/products/primer.webp",
  },

  /* ─── Fenty Beauty · Lips ─── */
  {
    id: "fb-gloss-bomb",
    name: "Gloss Bomb Universal Lip Luminizer",
    brand: "Fenty Beauty",
    category: "lips",
    price: 22,
    description: "A universal lip gloss that gives high-wattage shine and conditioning treatment with a hint of color. Non-sticky, non-drying formula.",
    shades: ["Fenty Glow", "Hot Chocolit", "Sweet Mouth", "Glass Slipper"],
    badge: "Iconic",
    rating: 4.9,
    reviews: 9231,
    color: "linear-gradient(145deg, #E8C8C0 0%, #D0A0A0 100%)",
    imgPath: "/images/products/gloss.jpg",
  },

  /* ─── Fenty Beauty · Eyes ─── */
  {
    id: "fb-snap-shadows",
    name: "Snap Shadows Mix & Match Eyeshadow Palette",
    brand: "Fenty Beauty",
    category: "eyes",
    price: 25,
    description: "A curated 6-pan eyeshadow palette with a mix of mattes, shimmers and metallics. Designed to snap together so you can build your own custom lineup.",
    shades: ["1 Cool Neutrals", "3 Camo", "4 Rust", "5 Peach", "6 Smoky", "7 Greens"],
    badge: "New",
    rating: 4.7,
    reviews: 4310,
    color: "linear-gradient(145deg, #C86A5A 0%, #8B3A40 100%)",
    imgPath: "/images/products/snap-shadows.jpg",
  },
  {
    id: "fb-flyliner",
    name: "Flyliner Longwear Liquid Eyeliner",
    brand: "Fenty Beauty",
    category: "eyes",
    price: 24,
    description: "An intensely pigmented, longwear liquid eyeliner with a flexible brush tip for a flawless wing every time. Waterproof and smudge-resistant.",
    shades: ["Cuz I'm Black", "Motor Cisco"],
    badge: "Iconic",
    rating: 4.8,
    reviews: 8430,
    color: "linear-gradient(145deg, #E8C4B0 0%, #C89888 100%)",
    imgPath: "/images/products/flyliner.jpg",
  },

  /* ─── Chanel · Fragrance ─── */
  {
    id: "chanel-no5-red",
    name: "N°5 Eau de Parfum — Red Edition",
    brand: "Chanel",
    category: "fragrance",
    price: 150,
    description: "The legendary N°5 in a limited-edition red lacquered bottle. A timeless floral aldehyde with ylang-ylang, rose, jasmine, sandalwood and vanilla.",
    shades: ["50ml", "100ml"],
    badge: "Limited",
    rating: 4.9,
    reviews: 2140,
    color: "linear-gradient(145deg, #9B1B1B 0%, #5A0E10 100%)",
    imgPath: "/images/products/chanel-no5-red.webp",
  },
  {
    id: "chanel-no5",
    name: "N°5 Eau de Parfum",
    brand: "Chanel",
    category: "fragrance",
    price: 146,
    description: "The world's most iconic fragrance. A floral aldehyde perfume with notes of ylang-ylang, rose, jasmine, sandalwood and vanilla.",
    shades: ["35ml", "50ml", "100ml"],
    badge: "Iconic",
    rating: 4.9,
    reviews: 31500,
    color: "linear-gradient(145deg, #E8C46A 0%, #B8862E 100%)",
    imgPath: "/images/products/chanel-no5.jpg",
  },

  /* ─── Dior · Fragrance ─── */
  {
    id: "dior-jadore",
    name: "J'adore Eau de Parfum",
    brand: "Dior Beauty",
    category: "fragrance",
    price: 170,
    description: "A luminous, supremely feminine bouquet of ylang-ylang, Damascus rose and jasmine sambac. The signature golden fragrance of the House of Dior.",
    shades: ["50ml", "100ml"],
    badge: "Best Seller",
    rating: 4.8,
    reviews: 9870,
    color: "linear-gradient(145deg, #E8C878 0%, #C89A40 100%)",
    imgPath: "/images/products/dior-jadore.webp",
  },
  {
    id: "dior-miss-blooming",
    name: "Miss Dior Blooming Bouquet",
    brand: "Dior Beauty",
    category: "fragrance",
    price: 135,
    description: "A tender, fresh floral built around a peony and rose accord wrapped in white musk. Delicate, romantic and effortlessly elegant.",
    shades: ["50ml", "100ml"],
    rating: 4.7,
    reviews: 6450,
    color: "linear-gradient(145deg, #BFE0E8 0%, #8FB8C8 100%)",
    imgPath: "/images/products/miss-dior.jpg",
  },
];

export const brands: Brand[] = ["Fenty Beauty", "Chanel", "Dior Beauty"];

export const categories: { value: Category | "all"; label: string }[] = [
  { value: "all", label: "All Products" },
  { value: "eyes", label: "Eyes" },
  { value: "lips", label: "Lips" },
  { value: "face", label: "Face" },
  { value: "fragrance", label: "Fragrance" },
];
