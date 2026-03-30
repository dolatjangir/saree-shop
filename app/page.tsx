"use client";

import { useState, useEffect, useRef } from "react";

/* ─── Data ─────────────────────────────────────────────── */
const categories = [
  {
    id: 1,
    name: "Silk Sarees",
    desc: "Pure Kanjivaram & Banarasi Silk",
    count: "240+ styles",
    icon: "✦",
    color: "from-amber-900/40 to-yellow-900/20",
    img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&q=80",
  },
  {
    id: 2,
    name: "Wedding Sarees",
    desc: "Bridal Grandeur & Heavy Work",
    count: "180+ styles",
    icon: "❋",
    color: "from-rose-900/40 to-red-900/20",
    img: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&q=80",
  },
  {
    id: 3,
    name: "Party Wear",
    desc: "Contemporary Designer Pieces",
    count: "320+ styles",
    icon: "◈",
    color: "from-purple-900/40 to-violet-900/20",
    img: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400&q=80",
  },
  {
    id: 4,
    name: "Cotton Sarees",
    desc: "Everyday Elegance & Comfort",
    count: "190+ styles",
    icon: "❁",
    color: "from-emerald-900/40 to-teal-900/20",
    img: "https://images.unsplash.com/photo-1628191078945-07e8b3671625?w=400&q=80",
  },
];

const products = [
  {
    id: 1,
    name: "Royal Kanjivaram Silk",
    price: 8499,
    original: 12000,
    badge: "Bestseller",
    badgeColor: "bg-amber-500",
    img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500&q=80",
    rating: 4.9,
    reviews: 284,
  },
  {
    id: 2,
    name: "Bridal Banarasi Gold",
    price: 14999,
    original: 22000,
    badge: "New",
    badgeColor: "bg-rose-600",
    img: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=500&q=80",
    rating: 5.0,
    reviews: 156,
  },
  {
    id: 3,
    name: "Chikankari Georgette",
    price: 3299,
    original: 4800,
    badge: "Sale",
    badgeColor: "bg-purple-600",
    img: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=500&q=80",
    rating: 4.7,
    reviews: 412,
  },
  {
    id: 4,
    name: "Pure Chanderi Silk",
    price: 5999,
    original: 8500,
    badge: "Trending",
    badgeColor: "bg-emerald-700",
    img: "https://images.unsplash.com/photo-1628191078945-07e8b3671625?w=500&q=80",
    rating: 4.8,
    reviews: 197,
  },
  {
    id: 5,
    name: "Mysore Crepe Silk",
    price: 6799,
    original: 9200,
    badge: "Bestseller",
    badgeColor: "bg-amber-500",
    img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500&q=85&sat=-30",
    rating: 4.6,
    reviews: 339,
  },
  {
    id: 6,
    name: "Patola Silk Heritage",
    price: 18500,
    original: 28000,
    badge: "Premium",
    badgeColor: "bg-gold-600",
    img: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=500&q=85&hue=180",
    rating: 5.0,
    reviews: 89,
  },
  {
    id: 7,
    name: "Organza Pearl Work",
    price: 4299,
    original: 6000,
    badge: "New",
    badgeColor: "bg-rose-600",
    img: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=500&q=85&sat=20",
    rating: 4.5,
    reviews: 221,
  },
  {
    id: 8,
    name: "Tussar Silk Natural",
    price: 3899,
    original: 5500,
    badge: "Eco Pick",
    badgeColor: "bg-emerald-600",
    img: "https://images.unsplash.com/photo-1628191078945-07e8b3671625?w=500&q=85&sat=-10",
    rating: 4.7,
    reviews: 303,
  },
];

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Mumbai",
    review:
      "The Kanjivaram saree I ordered was absolutely breathtaking. The quality is premium and the packaging was so luxurious. Saanjh has become my go-to for all ethnic wear.",
    rating: 5,
    avatar: "PS",
    color: "from-rose-600 to-pink-800",
  },
  {
    name: "Ananya Reddy",
    location: "Hyderabad",
    review:
      "Ordered for my wedding and couldn't be happier. The bridal saree was even more gorgeous in person. The team was so helpful with all my queries!",
    rating: 5,
    avatar: "AR",
    color: "from-purple-600 to-violet-800",
  },
  {
    name: "Meena Iyer",
    location: "Chennai",
    review:
      "Wonderful collection of silk sarees. Authentic weaves at very reasonable prices. Delivery was super quick and well-packed. Highly recommend!",
    rating: 5,
    avatar: "MI",
    color: "from-amber-600 to-orange-800",
  },
  {
    name: "Kavita Joshi",
    location: "Jaipur",
    review:
      "Love the festive collection! I bought three sarees for Diwali and all of them got so many compliments. Will definitely shop again.",
    rating: 5,
    avatar: "KJ",
    color: "from-emerald-600 to-teal-800",
  },
];

const galleryImages = [
  "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1628191078945-07e8b3671625?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=500&fit=crop",
  "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&h=300&fit=crop",
];

const marqueeItems = [
  "✦ Free Shipping on Orders Above ₹2999",
  "❋ New Festive Collection Arrived",
  "◈ Upto 40% Off on Silk Sarees",
  "✦ COD Available Across India",
  "❁ Handloom Sarees – Limited Stock",
  "✦ Free Shipping on Orders Above ₹2999",
  "❋ New Festive Collection Arrived",
  "◈ Upto 40% Off on Silk Sarees",
  "✦ COD Available Across India",
  "❁ Handloom Sarees – Limited Stock",
];

/* ─── Sub-components ────────────────────────────────────── */
function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg
          key={s}
          className={`w-3.5 h-3.5 ${s <= Math.floor(rating) ? "text-amber-400" : "text-white/20"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

/* ─── Main Page ─────────────────────────────────────────── */
export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const revealRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection Observer for reveal animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );
    revealRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });
    return () => observer.disconnect();
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const addRevealRef = (el: HTMLElement | null) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el);
    }
  };

  const handleAddToCart = () => setCartCount((c) => c + 1);
  const toggleWishlist = (id: number) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  return (
    <div className="min-h-screen bg-[#0a0004] noise relative">
      {/* Background Orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="orb-1 absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, #8B0000 0%, transparent 70%)" }} />
        <div className="orb-2 absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-15"
          style={{ background: "radial-gradient(circle, #C9A84C 0%, transparent 70%)" }} />
        <div className="orb-3 absolute top-3/4 left-1/3 w-64 h-64 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #2D1B69 0%, transparent 70%)" }} />
      </div>

      {/* ── Marquee Ticker ───────────────────────── */}
      <div className="relative z-50 overflow-hidden py-2"
        style={{ background: "linear-gradient(90deg, #8B0000, #6B0000, #8B0000)" }}>
        <div className="marquee-track">
          {marqueeItems.map((item, i) => (
            <span key={i} className="inline-block px-8 text-xs font-medium tracking-widest text-amber-200 uppercase whitespace-nowrap">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ── Navbar ──────────────────────────────── */}
      <nav className={`fixed top-6 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "top-0" : "top-6"}`}>
        <div className={`mx-auto max-w-7xl px-4 transition-all duration-500 ${isScrolled ? "px-0 max-w-full" : ""}`}>
          <div className={`flex items-center justify-between px-6 md:px-10 py-4 transition-all duration-500
            ${isScrolled
              ? "glass-dark border-b border-[rgba(201,168,76,0.15)] rounded-none"
              : "glass rounded-2xl"
            }`}>
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center glow-gold"
                style={{ background: "linear-gradient(135deg, #8B0000, #C9A84C)" }}>
                <span className="text-white font-bold text-lg" style={{ fontFamily: "var(--font-cormorant)" }}>S</span>
              </div>
              <div>
                <p className="font-bold text-lg tracking-wider text-gold-gradient" style={{ fontFamily: "var(--font-cormorant)" }}>
                  Saanjh
                </p>
                <p className="text-[9px] tracking-[0.3em] text-white/40 uppercase -mt-1">Sarees</p>
              </div>
            </div>

            {/* Nav links */}
            <div className="hidden md:flex items-center gap-8">
              {["Collections", "Wedding", "Trending", "About"].map((link) => (
                <a key={link} href="#" className="nav-link text-sm text-white/70 hover:text-amber-300 transition-colors duration-300 tracking-wide">
                  {link}
                </a>
              ))}
            </div>

            {/* Right */}
            <div className="flex items-center gap-4">
              <button className="hidden md:flex items-center gap-2 text-sm text-white/60 hover:text-amber-300 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <button className="relative p-2 rounded-xl glass-gold hover:glow-gold transition-all duration-300">
                <svg className="w-5 h-5 text-amber-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center text-white"
                    style={{ background: "#8B0000" }}>
                    {cartCount}
                  </span>
                )}
              </button>
              <button className="hidden md:block px-5 py-2.5 rounded-xl text-sm font-medium tracking-wide text-white btn-primary transition-all duration-300"
                style={{ background: "linear-gradient(135deg, #8B0000, #C9A84C30)" }}>
                Sign In
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ── Hero Section ────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
        {/* Hero BG */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=1600&q=90"
            alt="Hero"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0"
            style={{ background: "linear-gradient(135deg, rgba(10,0,4,0.92) 0%, rgba(61,0,18,0.75) 40%, rgba(26,5,53,0.8) 100%)" }} />
          {/* Gold vignette */}
          <div className="absolute inset-0"
            style={{ background: "radial-gradient(ellipse at 70% 50%, rgba(201,168,76,0.08) 0%, transparent 60%)" }} />
        </div>

        {/* Decorative mandala */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 w-96 h-96 opacity-5 pointer-events-none">
          <svg viewBox="0 0 200 200" className="w-full h-full animate-spin-slow">
            <circle cx="100" cy="100" r="90" stroke="#C9A84C" strokeWidth="0.5" fill="none" />
            <circle cx="100" cy="100" r="70" stroke="#C9A84C" strokeWidth="0.5" fill="none" />
            <circle cx="100" cy="100" r="50" stroke="#C9A84C" strokeWidth="1" fill="none" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
              <line
                key={angle}
                x1="100" y1="10" x2="100" y2="190"
                stroke="#C9A84C" strokeWidth="0.3"
                transform={`rotate(${angle} 100 100)`}
              />
            ))}
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
              <circle
                key={angle}
                cx="100" cy="20" r="4"
                stroke="#C9A84C" strokeWidth="0.5" fill="none"
                transform={`rotate(${angle} 100 100)`}
              />
            ))}
          </svg>
        </div>

        {/* Hero content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-12 items-center">
          <div>
            {/* Chip */}
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full glass-gold">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-xs tracking-[0.25em] text-amber-300 uppercase font-medium">New Festive Collection 2024</span>
            </div>

            {/* Headline */}
            <h1 className="mb-6 leading-[1.05]"
              style={{ fontFamily: "var(--font-cormorant)" }}>
              <span className="block text-5xl md:text-7xl font-light text-white/90 italic">Elegance</span>
              <span className="block text-5xl md:text-7xl font-bold text-gold-gradient">in Every</span>
              <span className="block text-5xl md:text-7xl font-light text-white/80 italic">Drape.</span>
            </h1>

            <p className="text-white/55 text-lg leading-relaxed mb-10 max-w-lg font-light" style={{ fontFamily: "var(--font-dm-sans)" }}>
              Discover India's finest handwoven sarees — where centuries of artisan tradition meet timeless modern luxury. Over 1,000 curated designs awaiting you.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <button className="btn-primary px-8 py-4 rounded-2xl text-white font-semibold tracking-wide transition-all duration-300 hover:scale-105 hover:glow-gold"
                style={{ background: "linear-gradient(135deg, #8B0000, #C9A84C)" }}>
                Shop Now
              </button>
              <button className="px-8 py-4 rounded-2xl font-medium tracking-wide text-amber-300 border border-amber-500/30 glass hover:border-amber-400/60 transition-all duration-300 hover:scale-105">
                Explore Collection
              </button>
            </div>

            {/* Trust stats */}
            <div className="flex gap-8 mt-12">
              {[["1000+", "Designs"], ["50K+", "Happy Customers"], ["4.9★", "Rating"]].map(([num, label]) => (
                <div key={label}>
                  <p className="text-2xl font-bold text-gold-gradient" style={{ fontFamily: "var(--font-cormorant)" }}>{num}</p>
                  <p className="text-xs text-white/40 tracking-wider uppercase mt-0.5">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Hero glass card */}
          <div className="hidden md:block relative">
            <div className="glass rounded-3xl p-6 relative overflow-hidden animate-float"
              style={{ boxShadow: "0 30px 80px rgba(0,0,0,0.5), 0 0 40px rgba(201,168,76,0.1)" }}>
              <div className="absolute top-0 left-0 right-0 h-px"
                style={{ background: "linear-gradient(90deg, transparent, #C9A84C, transparent)" }} />
              <img
                src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=500&q=85"
                alt="Featured Saree"
                className="w-full h-72 object-cover rounded-2xl"
              />
              <div className="mt-5 flex items-end justify-between">
                <div>
                  <p className="text-xs text-amber-400/70 tracking-widest uppercase mb-1">Featured</p>
                  <p className="text-xl font-semibold text-white" style={{ fontFamily: "var(--font-cormorant)" }}>
                    Royal Banarasi Brocade
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <StarRating rating={5} />
                    <span className="text-xs text-white/40">(312 reviews)</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-gold-gradient" style={{ fontFamily: "var(--font-cormorant)" }}>
                    ₹12,499
                  </p>
                  <p className="text-sm line-through text-white/30">₹18,000</p>
                </div>
              </div>
              <button className="mt-4 w-full py-3 rounded-xl text-sm font-semibold text-white tracking-wide btn-primary transition-all hover:scale-[1.02]"
                style={{ background: "linear-gradient(135deg, #8B0000, #C9A84C)" }}>
                Add to Cart
              </button>
              {/* Corner decoration */}
              <div className="absolute bottom-0 right-0 w-24 h-24 opacity-10"
                style={{ background: "radial-gradient(circle, #C9A84C, transparent)" }} />
            </div>

            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 glass-gold rounded-2xl px-4 py-2 animate-float-delayed">
              <p className="text-xs font-bold text-amber-300">🔥 HOT SALE</p>
              <p className="text-xs text-white/60">40% OFF Today</p>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-[10px] tracking-[0.3em] text-white/30 uppercase">Scroll</span>
          <div className="w-px h-10 relative overflow-hidden">
            <div className="absolute inset-0"
              style={{ background: "linear-gradient(to bottom, transparent, #C9A84C, transparent)", animation: "float 2s ease-in-out infinite" }} />
          </div>
        </div>
      </section>

      {/* ── Featured Categories ──────────────────── */}
      <section className="relative z-10 py-24 px-6 md:px-10 max-w-7xl mx-auto">
        <div ref={addRevealRef} className="reveal text-center mb-16">
          <p className="text-xs tracking-[0.4em] text-amber-500 uppercase mb-4">Explore</p>
          <h2 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: "var(--font-cormorant)" }}>
            <span className="text-white">Shop by </span>
            <span className="text-gold-gradient">Category</span>
          </h2>
          <div className="deco-border w-32 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <div
              key={cat.id}
              ref={addRevealRef}
              className="reveal category-card cursor-pointer group rounded-3xl overflow-hidden"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="relative h-72 overflow-hidden">
                <img src={cat.img} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className={`absolute inset-0 bg-gradient-to-t ${cat.color} opacity-80`} />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(10,0,4,0.9) 0%, transparent 50%)" }} />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="text-3xl mb-2 text-amber-300">{cat.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: "var(--font-cormorant)" }}>{cat.name}</h3>
                  <p className="text-sm text-white/60 mb-3">{cat.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-amber-400/70 tracking-wide">{cat.count}</span>
                    <div className="flex items-center gap-1 text-amber-300 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
                      <span className="text-xs">Explore</span>
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Glass border effect on hover */}
                <div className="absolute inset-0 border border-transparent group-hover:border-amber-400/30 rounded-3xl transition-all duration-500" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Best Sellers ─────────────────────────── */}
      <section className="relative z-10 py-24 px-6 md:px-10 max-w-7xl mx-auto">
        <div ref={addRevealRef} className="reveal flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <p className="text-xs tracking-[0.4em] text-amber-500 uppercase mb-4">Handpicked</p>
            <h2 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: "var(--font-cormorant)" }}>
              <span className="text-white">Trending </span>
              <span className="text-gold-gradient">Sarees</span>
            </h2>
            <div className="deco-border w-32 mt-6" />
          </div>
          <button className="self-start glass-gold px-6 py-3 rounded-xl text-sm text-amber-300 hover:glow-gold transition-all duration-300">
            View All →
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((product, i) => (
            <div
              key={product.id}
              ref={addRevealRef}
              className="reveal product-card group rounded-2xl overflow-hidden"
              style={{
                transitionDelay: `${i * 80}ms`,
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(201,168,76,0.12)",
                backdropFilter: "blur(10px)",
              }}
            >
              <div className="relative overflow-hidden h-52 md:h-64">
                <img src={product.img} alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />

                {/* Badge */}
                <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[10px] font-bold text-white tracking-wide ${product.badgeColor}`}>
                  {product.badge}
                </span>

                {/* Wishlist */}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-xl glass flex items-center justify-center transition-all duration-300 hover:scale-110"
                >
                  <svg className={`w-4 h-4 transition-colors ${wishlist.includes(product.id) ? "text-rose-500 fill-rose-500" : "text-white/60"}`}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>

                {/* Overlay */}
                <div className="product-overlay absolute inset-0 flex items-end pb-4 justify-center"
                  style={{ background: "linear-gradient(to top, rgba(10,0,4,0.9) 0%, transparent 50%)" }}>
                  <button
                    onClick={handleAddToCart}
                    className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white btn-primary"
                    style={{ background: "linear-gradient(135deg, #8B0000, #C9A84C)" }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-sm font-semibold text-white/90 mb-1 truncate" style={{ fontFamily: "var(--font-cormorant)", fontSize: "1rem" }}>
                  {product.name}
                </h3>
                <div className="flex items-center gap-2 mb-3">
                  <StarRating rating={product.rating} />
                  <span className="text-[10px] text-white/35">({product.reviews})</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-gold-gradient text-lg" style={{ fontFamily: "var(--font-cormorant)" }}>
                    ₹{product.price.toLocaleString()}
                  </span>
                  <span className="text-xs line-through text-white/30">₹{product.original.toLocaleString()}</span>
                  <span className="ml-auto text-[10px] font-semibold text-emerald-400">
                    {Math.round((1 - product.price / product.original) * 100)}% off
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Why Choose Us ────────────────────────── */}
      <section className="relative z-10 py-24 px-6 md:px-10 max-w-7xl mx-auto">
        <div ref={addRevealRef} className="reveal">
          <div className="glass-dark rounded-3xl p-10 md:p-16 relative overflow-hidden">
            {/* BG decoration */}
            <div className="absolute inset-0 opacity-5"
              style={{ backgroundImage: "repeating-linear-gradient(45deg, #C9A84C 0, #C9A84C 1px, transparent 0, transparent 50%)", backgroundSize: "20px 20px" }} />
            <div className="absolute top-0 left-0 right-0 h-px"
              style={{ background: "linear-gradient(90deg, transparent, #C9A84C, transparent)" }} />

            <div className="text-center mb-14 relative">
              <p className="text-xs tracking-[0.4em] text-amber-500 uppercase mb-4">Our Promise</p>
              <h2 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: "var(--font-cormorant)" }}>
                <span className="text-white">Why </span>
                <span className="text-gold-gradient">Saanjh?</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
              {[
                {
                  icon: "◆",
                  title: "Premium Quality",
                  desc: "Every saree handpicked by our expert curators from India's finest weaving clusters.",
                  glow: "rgba(201,168,76,0.3)",
                },
                {
                  icon: "❋",
                  title: "Handpicked Designs",
                  desc: "Exclusive collections sourced directly from master artisans and heritage weavers.",
                  glow: "rgba(139,0,0,0.3)",
                },
                {
                  icon: "✈",
                  title: "Fast Delivery",
                  desc: "Pan-India delivery in 3-5 days. Express options available with real-time tracking.",
                  glow: "rgba(45,27,105,0.4)",
                },
                {
                  icon: "✦",
                  title: "Best Prices",
                  desc: "Factory-direct pricing with no middlemen. Transparent costs and easy returns.",
                  glow: "rgba(16,185,129,0.25)",
                },
              ].map((item, i) => (
                <div key={i} ref={addRevealRef} className="reveal text-center group"
                  style={{ transitionDelay: `${i * 120}ms` }}>
                  <div className="mx-auto w-16 h-16 rounded-2xl glass-gold flex items-center justify-center mb-6 text-2xl text-amber-300
                    group-hover:scale-110 transition-all duration-300 group-hover:glow-gold"
                    style={{ boxShadow: `0 8px 30px ${item.glow}` }}>
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-3" style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.25rem" }}>
                    {item.title}
                  </h3>
                  <p className="text-sm text-white/45 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Promotional Banner ───────────────────── */}
      <section className="relative z-10 py-8 px-6 md:px-10 max-w-7xl mx-auto">
        <div ref={addRevealRef} className="reveal rounded-3xl overflow-hidden relative">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1200&q=80"
              alt="Festive Sale"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0"
              style={{ background: "linear-gradient(135deg, rgba(10,0,4,0.88) 0%, rgba(139,0,0,0.7) 50%, rgba(201,168,76,0.3) 100%)" }} />
          </div>
          <div className="absolute top-0 left-0 right-0 h-px"
            style={{ background: "linear-gradient(90deg, transparent, #C9A84C, transparent)" }} />

          <div className="relative z-10 py-16 px-10 md:px-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full"
                style={{ background: "rgba(139,0,0,0.4)", border: "1px solid rgba(201,168,76,0.3)" }}>
                <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                <span className="text-xs tracking-widest text-amber-300 uppercase">Limited Time Offer</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-3" style={{ fontFamily: "var(--font-cormorant)" }}>
                Festive Sale
              </h2>
              <p className="text-6xl md:text-8xl font-black text-gold-gradient mb-4" style={{ fontFamily: "var(--font-cormorant)" }}>
                40% OFF
              </p>
              <p className="text-white/60 text-lg">On selected Silk & Wedding sarees. Limited stock!</p>
            </div>
            <div className="flex flex-col gap-4 items-center md:items-end">
              <div className="glass-dark rounded-2xl p-6 text-center">
                <p className="text-sm text-white/50 mb-2 tracking-wide">Offer Ends In</p>
                <div className="flex gap-3">
                  {[["02", "Days"], ["14", "Hours"], ["36", "Mins"]].map(([num, unit]) => (
                    <div key={unit} className="text-center">
                      <div className="w-14 h-14 rounded-xl glass-gold flex items-center justify-center mb-1 glow-gold">
                        <span className="text-xl font-bold text-amber-300" style={{ fontFamily: "var(--font-cormorant)" }}>{num}</span>
                      </div>
                      <span className="text-[9px] text-white/40 tracking-wider uppercase">{unit}</span>
                    </div>
                  ))}
                </div>
              </div>
              <button className="btn-primary px-10 py-4 rounded-2xl font-bold text-white tracking-wide transition-all hover:scale-105"
                style={{ background: "linear-gradient(135deg, #8B0000, #C9A84C)" }}>
                Grab the Offer ✦
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────── */}
      <section className="relative z-10 py-24 px-6 md:px-10 max-w-7xl mx-auto">
        <div ref={addRevealRef} className="reveal text-center mb-16">
          <p className="text-xs tracking-[0.4em] text-amber-500 uppercase mb-4">Reviews</p>
          <h2 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: "var(--font-cormorant)" }}>
            <span className="text-white">Loved by </span>
            <span className="text-gold-gradient">Thousands</span>
          </h2>
          <div className="deco-border w-32 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              ref={addRevealRef}
              className={`reveal testimonial-card rounded-2xl p-6 cursor-pointer transition-all duration-500
                ${activeTestimonial === i ? "scale-105 glow-gold" : ""}`}
              style={{
                transitionDelay: `${i * 100}ms`,
                background: activeTestimonial === i
                  ? "rgba(201,168,76,0.1)"
                  : "rgba(255,255,255,0.03)",
                border: `1px solid ${activeTestimonial === i ? "rgba(201,168,76,0.4)" : "rgba(201,168,76,0.1)"}`,
                backdropFilter: "blur(16px)",
              }}
              onClick={() => setActiveTestimonial(i)}
            >
              {/* Avatar */}
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${t.color} flex items-center justify-center flex-shrink-0`}>
                  <span className="text-white font-bold text-sm">{t.avatar}</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white" style={{ fontFamily: "var(--font-cormorant)", fontSize: "1rem" }}>{t.name}</p>
                  <p className="text-xs text-white/40">{t.location}</p>
                </div>
              </div>

              <StarRating rating={t.rating} />

              <p className="mt-4 text-sm text-white/60 leading-relaxed">{t.review}</p>

              {/* Verified badge */}
              <div className="mt-4 flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-[10px] text-emerald-400/80 tracking-wide">Verified Purchase</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Instagram Gallery ────────────────────── */}
      <section className="relative z-10 py-24 px-6 md:px-10 max-w-7xl mx-auto">
        <div ref={addRevealRef} className="reveal text-center mb-16">
          <p className="text-xs tracking-[0.4em] text-amber-500 uppercase mb-4">Gallery</p>
          <h2 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: "var(--font-cormorant)" }}>
            <span className="text-white">Style </span>
            <span className="text-gold-gradient">Inspirations</span>
          </h2>
          <p className="text-white/40 mt-4 text-sm">Follow us @saanjhsarees for daily saree inspiration</p>
          <div className="deco-border w-32 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              ref={addRevealRef}
              className="reveal gallery-item rounded-2xl overflow-hidden relative group cursor-pointer"
              style={{
                transitionDelay: `${i * 80}ms`,
                height: i === 4 ? "320px" : "220px",
              }}
            >
              <img src={img} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover" />
              <div className="gallery-overlay absolute inset-0 flex items-center justify-center"
                style={{ background: "rgba(10,0,4,0.6)", backdropFilter: "blur(2px)" }}>
                <div className="text-center">
                  <div className="w-10 h-10 mx-auto rounded-xl glass-gold flex items-center justify-center mb-2">
                    <svg className="w-5 h-5 text-amber-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <p className="text-xs text-white/70 tracking-wide">View on Instagram</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Newsletter ───────────────────────────── */}
      <section className="relative z-10 py-24 px-6 md:px-10 max-w-7xl mx-auto">
        <div ref={addRevealRef} className="reveal">
          <div className="glass-dark rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0"
              style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(201,168,76,0.08) 0%, transparent 60%)" }} />
            <div className="absolute top-0 left-0 right-0 h-px"
              style={{ background: "linear-gradient(90deg, transparent, #C9A84C, transparent)" }} />
            <div className="absolute bottom-0 left-0 right-0 h-px"
              style={{ background: "linear-gradient(90deg, transparent, #8B0000, transparent)" }} />

            <div className="relative z-10">
              <div className="inline-block text-4xl mb-6">✉</div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-cormorant)" }}>
                <span className="text-white">Get Exclusive </span>
                <span className="text-gold-gradient">Offers</span>
              </h2>
              <p className="text-white/50 mb-10 max-w-xl mx-auto leading-relaxed">
                Subscribe for early access to new collections, members-only deals, and style tips from India's finest weaving artisans.
              </p>

              {subscribed ? (
                <div className="inline-flex items-center gap-3 glass-gold px-8 py-4 rounded-2xl">
                  <svg className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-white font-medium">You're on the list! Welcome to Saanjh. 🎉</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="input-gold flex-1 px-5 py-4 rounded-2xl text-white text-sm placeholder:text-white/30 transition-all duration-300"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(201,168,76,0.2)",
                      backdropFilter: "blur(12px)",
                    }}
                  />
                  <button
                    type="submit"
                    className="btn-primary px-8 py-4 rounded-2xl font-semibold text-white tracking-wide transition-all hover:scale-105 hover:glow-gold whitespace-nowrap"
                    style={{ background: "linear-gradient(135deg, #8B0000, #C9A84C)" }}
                  >
                    Subscribe ✦
                  </button>
                </form>
              )}

              <p className="mt-4 text-xs text-white/25">No spam, ever. Unsubscribe anytime.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────── */}
      <footer className="relative z-10 mt-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center glow-gold"
                  style={{ background: "linear-gradient(135deg, #8B0000, #C9A84C)" }}>
                  <span className="text-white font-bold text-xl" style={{ fontFamily: "var(--font-cormorant)" }}>S</span>
                </div>
                <div>
                  <p className="text-xl font-bold text-gold-gradient" style={{ fontFamily: "var(--font-cormorant)" }}>Saanjh Sarees</p>
                  <p className="text-[9px] tracking-[0.3em] text-white/30 uppercase">Elegance in Every Drape</p>
                </div>
              </div>
              <p className="text-sm text-white/40 leading-relaxed mb-6">
                India's premier destination for handpicked, authentic sarees from the finest weaving traditions.
              </p>
              <div className="flex gap-3">
                {["Instagram", "Facebook", "Pinterest", "YouTube"].map((social) => (
                  <button key={social} className="w-9 h-9 rounded-xl glass-gold flex items-center justify-center text-amber-300/60 hover:text-amber-300 hover:glow-gold transition-all duration-300 text-xs font-bold">
                    {social[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Links */}
            {[
              {
                title: "Collections",
                links: ["Silk Sarees", "Wedding Sarees", "Party Wear", "Cotton Sarees", "New Arrivals"],
              },
              {
                title: "Support",
                links: ["Track Order", "Returns & Exchange", "Size Guide", "Care Instructions", "Contact Us"],
              },
              {
                title: "Contact",
                links: ["📞 +91 98765 43210", "✉ hello@saanjhsarees.com", "📍 Jaipur, Rajasthan", "⏰ Mon-Sat: 9AM – 7PM"],
              },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-sm font-semibold text-white/80 mb-5 tracking-wider uppercase" style={{ fontFamily: "var(--font-dm-sans)" }}>
                  {col.title}
                </h4>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-white/35 hover:text-amber-400 transition-colors duration-200 nav-link">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="deco-border mb-8" />
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/25 tracking-wide">
              © 2024 Saanjh Sarees. All rights reserved. Crafted with ♥ in India.
            </p>
            <div className="flex gap-6">
              {["Privacy Policy", "Terms of Service", "Sitemap"].map((link) => (
                <a key={link} href="#" className="text-xs text-white/25 hover:text-amber-400 transition-colors">{link}</a>
              ))}
            </div>
            <div className="flex items-center gap-2">
              {["visa", "mastercard", "upi", "cod"].map((pay) => (
                <div key={pay} className="px-2 py-1 rounded glass-dark text-[9px] text-white/30 uppercase tracking-wider">{pay}</div>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
