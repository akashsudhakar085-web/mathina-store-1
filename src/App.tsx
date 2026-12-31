import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import {
  ASSETS,
  CATEGORIES,
  FREE_DELIVERY_THRESHOLD,
  PRODUCTS,
  formatINR,
  type Product,
} from './data/catalog';
import { BrandLogo } from './components/BrandLogo';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { CategoryIcon } from './components/CategoryIcon';
import { CheckoutModal } from './components/CheckoutModal';
import { Header } from './components/Header';
import { ProductModal } from './components/ProductModal';
import { ProductVisual } from './components/ProductVisual';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

const CART_STORAGE_KEY = 'mathina_store_cart_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [heroImgError, setHeroImgError] = useState(false);
  const [storyImgError, setStoryImgError] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isCheckoutOpen) setIsCheckoutOpen(false);
        else if (activeProduct) setActiveProduct(null);
        else if (isCartOpen) setIsCartOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProduct, isCartOpen, isCheckoutOpen]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2400);
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCategory = (categoryId: string, shouldScroll = false) => {
    setSelectedCategory(categoryId);
    if (shouldScroll) {
      scrollToSection('shop');
    }
  };

  const addToCart = (productId: string, variantId: string, qty = 1) => {
    const key = `${productId}__${variantId}`;
    const product = PRODUCTS.find((p) => p.id === productId);
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [...prev, { key, productId, variantId, quantity: qty }];
    });
    if (product) {
      const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
      showToast(`Added ${product.name} (${variant.label})`);
    }
  };

  const updateCartQuantity = (itemKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === itemKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeCartItem = (itemKey: string) => {
    setCart((prev) => prev.filter((item) => item.key !== itemKey));
  };

  const clearCart = () => {
    setCart([]);
    showToast('Basket cleared');
  };

  const getProductPrimaryQty = (product: Product): number => {
    const defaultKey = `${product.id}__${product.variants[0].id}`;
    const entry = cart.find((item) => item.key === defaultKey);
    return entry?.quantity ?? 0;
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const categoryMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const cat of CATEGORIES) {
      map[cat.id] = cat.name;
    }
    return map;
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of PRODUCTS) {
      counts[p.categoryId] = (counts[p.categoryId] ?? 0) + 1;
    }
    return counts;
  }, []);

  const spotlightCategories = useMemo(
    () => CATEGORIES.filter((cat) => cat.spotlight),
    []
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const matches = PRODUCTS.filter((product) => {
      if (selectedCategory !== 'all' && product.categoryId !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const catName = (categoryMap[product.categoryId] ?? '').toLowerCase();
      return (
        product.name.toLowerCase().includes(q) ||
        product.brand.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        catName.includes(q)
      );
    });

    return [...matches].sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.variants[0].price - b.variants[0].price;
        case 'price-desc':
          return b.variants[0].price - a.variants[0].price;
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'featured':
        default: {
          const scoreA = a.featured ? 1 : 0;
          const scoreB = b.featured ? 1 : 0;
          return scoreB - scoreA;
        }
      }
    });
  }, [categoryMap, searchQuery, selectedCategory, sortBy]);

  const activeCategoryLabel =
    selectedCategory === 'all' ? 'All Essentials' : categoryMap[selectedCategory] ?? 'Essentials';

  return (
    <div className="min-h-screen bg-[#F8FAF7] text-[#103B2B] flex flex-col">
      <Header
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigate={scrollToSection}
      />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section id="home" className="scroll-mt-16 bg-[#F8FAF7]">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Left Copy Column */}
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-[13px] font-semibold tracking-[0.02em] text-[#16834A]">
                  MATHINA STORE <span aria-hidden="true" className="mx-1.5 text-[#103B2B]/30">·</span> Indian Maligai &amp; Daily Provisions
                </p>

                <h1 className="mt-4 font-display text-[clamp(2.35rem,4.4vw,3.85rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#103B2B] text-balance">
                  Everything Your Home Needs, In One Place.
                </h1>

                <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.65] text-[#103B2B]/75">
                  From everyday groceries to fresh vegetables and household essentials, shop everything you need at Mathina Store.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => scrollToSection('shop')}
                    className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#16834A] px-6 text-[14px] font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#103B2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16834A] focus-visible:ring-offset-2"
                  >
                    Start Shopping
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('categories')}
                    className="inline-flex h-12 items-center rounded-lg border border-[#103B2B]/20 bg-white px-6 text-[14px] font-semibold text-[#103B2B] whitespace-nowrap transition-colors duration-150 hover:border-[#16834A] hover:text-[#16834A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16834A] focus-visible:ring-offset-2"
                  >
                    Explore Categories
                  </button>
                </div>

                <p className="mt-8 text-[13px] text-[#103B2B]/60">
                  Fresh morning vegetables <span aria-hidden="true" className="mx-1.5">·</span> Free delivery over {formatINR(FREE_DELIVERY_THRESHOLD)} <span aria-hidden="true" className="mx-1.5">·</span> Cash &amp; UPI on delivery
                </p>
              </div>

              {/* Right Photography Column */}
              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[290px] w-full overflow-hidden rounded-2xl border border-[#103B2B]/10 bg-[#EFF3EC] aspect-[4/3] lg:aspect-auto">
                  {!heroImgError ? (
                    <img
                      src={ASSETS.heroGrocery}
                      alt="Mathina Store assortment of fresh vegetables, basmati rice, toor dal, sunflower oil, spices, and kraft shopping bags"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgError(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center text-[#103B2B]/60">
                      <ShoppingBag className="h-10 w-10 text-[#16834A]" />
                      <p className="mt-3 font-display text-lg font-semibold text-[#103B2B]">MATHINA STORE</p>
                      <p className="mt-1 text-sm">Your Everyday Essentials, All in One Place.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Full-width Store Promise Strip */}
          <div className="bg-[#103B2B] text-[#F8FAF7]">
            <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-[#F8FAF7]/10 px-4 py-5 sm:px-6 md:grid-cols-4 md:divide-x md:divide-y-0 lg:px-8">
              <div className="py-2 md:py-1 md:pr-6">
                <p className="font-display text-xl font-semibold text-[#C8F169] tabular-nums">15</p>
                <p className="mt-0.5 text-[13px] text-[#F8FAF7]/80">Grocery &amp; home categories</p>
              </div>
              <div className="py-2 pl-4 md:py-1 md:px-6">
                <p className="font-display text-xl font-semibold text-[#C8F169]">Morning Fresh</p>
                <p className="mt-0.5 text-[13px] text-[#F8FAF7]/80">Daily mandi vegetable stock</p>
              </div>
              <div className="py-2 md:py-1 md:px-6">
                <p className="font-display text-xl font-semibold text-[#C8F169]">Trusted Brands</p>
                <p className="mt-0.5 text-[13px] text-[#F8FAF7]/80">Aashirvaad, Tata, Aachi &amp; more</p>
              </div>
              <div className="py-2 pl-4 md:py-1 md:pl-6">
                <p className="font-display text-xl font-semibold text-[#C8F169] tabular-nums">
                  {formatINR(FREE_DELIVERY_THRESHOLD)}+
                </p>
                <p className="mt-0.5 text-[13px] text-[#F8FAF7]/80">Free local doorstep delivery</p>
              </div>
            </div>
          </div>
        </section>

        {/* CATEGORIES SHOWCASE */}
        <section id="categories" className="scroll-mt-16 border-b border-[#103B2B]/10 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold text-[#16834A]">Browse by Aisle</p>
                <h2 className="mt-1.5 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold leading-tight tracking-[-0.02em] text-[#103B2B]">
                  Shop all 15 pantry categories
                </h2>
              </div>
              <button
                type="button"
                onClick={() => handleSelectCategory('all', true)}
                className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#16834A] hover:text-[#103B2B] transition-colors sm:self-auto"
              >
                View all items
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* 4 Photographic Spotlight Aisles */}
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {spotlightCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id, true)}
                  className="group overflow-hidden rounded-xl border border-[#103B2B]/10 bg-[#F8FAF7] text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#16834A]/45 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16834A]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFF3EC]">
                    {cat.image && (
                      <img
                        src={cat.image}
                        alt={cat.name}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        style={{ objectPosition: cat.objectPosition ?? 'center center' }}
                        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                      />
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-[17px] font-semibold text-[#103B2B] group-hover:text-[#16834A] transition-colors">
                        {cat.name}
                      </h3>
                      <span className="shrink-0 text-xs text-[#103B2B]/55 tabular-nums">
                        {categoryCounts[cat.id] ?? 0}
                      </span>
                    </div>
                    <p className="mt-1 text-[13px] leading-snug text-[#103B2B]/65">
                      {cat.description}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {/* Full 15-Category Directory */}
            <div className="mt-10 border-t border-[#103B2B]/10 pt-8">
              <div className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                {CATEGORIES.map((cat) => {
                  const isActive = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleSelectCategory(cat.id, true)}
                      className={`group flex min-h-[44px] items-center justify-between gap-2.5 rounded-lg border px-3.5 py-2.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16834A] ${
                        isActive
                          ? 'border-[#16834A] bg-[#16834A] text-white'
                          : 'border-[#103B2B]/10 bg-[#F8FAF7] text-[#103B2B] hover:border-[#16834A]/50 hover:bg-[#EFF4ED]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <CategoryIcon
                          iconKey={cat.iconKey}
                          className={`h-4 w-4 shrink-0 ${
                            isActive ? 'text-[#C8F169]' : 'text-[#16834A]'
                          }`}
                        />
                        <span className="truncate text-[13px] font-medium">
                          {cat.name}
                        </span>
                      </span>
                      <span
                        className={`shrink-0 text-[11px] tabular-nums ${
                          isActive ? 'text-[#F8FAF7]/80' : 'text-[#103B2B]/45'
                        }`}
                      >
                        {categoryCounts[cat.id] ?? 0}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE SHOP CATALOG */}
        <section id="shop" className="scroll-mt-16 bg-[#F8FAF7]">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-xs font-semibold text-[#16834A]">Daily Provisions</p>
                <h2 className="mt-1.5 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold leading-tight tracking-[-0.02em] text-[#103B2B]">
                  {activeCategoryLabel}
                </h2>
                <p className="mt-1.5 text-sm text-[#103B2B]/65 tabular-nums">
                  Showing {filteredProducts.length} of {PRODUCTS.length} essentials
                </p>
              </div>

              {/* Search & Sort toolbar */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative flex-1 sm:w-72">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#103B2B]/45"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search rice, masala, vegetables..."
                    aria-label="Search products"
                    className="h-11 w-full rounded-lg border border-[#103B2B]/15 bg-white pl-10 pr-9 text-sm text-[#103B2B] placeholder:text-[#103B2B]/45 focus:border-[#16834A] focus:outline-none focus:ring-2 focus:ring-[#16834A]/20"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#103B2B]/45 hover:text-[#103B2B]"
                      aria-label="Clear search"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <label className="sr-only" htmlFor="sort-products">
                  Sort products
                </label>
                <select
                  id="sort-products"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="h-11 rounded-lg border border-[#103B2B]/15 bg-white px-3.5 text-sm font-medium text-[#103B2B] focus:border-[#16834A] focus:outline-none focus:ring-2 focus:ring-[#16834A]/20"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Name: A to Z</option>
                </select>
              </div>
            </div>

            {/* Horizontal scrollable category filter tabs */}
            <div className="mt-7 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar" role="tablist" aria-label="Filter products by category">
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'all'}
                onClick={() => setSelectedCategory('all')}
                className={`h-9 rounded-lg px-3.5 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  selectedCategory === 'all'
                    ? 'bg-[#103B2B] text-[#C8F169]'
                    : 'bg-[#EFF4ED] text-[#103B2B]/80 hover:bg-[#E2ECE0] hover:text-[#103B2B]'
                }`}
              >
                All Items
              </button>
              {CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`h-9 rounded-lg px-3.5 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      isSelected
                        ? 'bg-[#103B2B] text-[#C8F169]'
                        : 'bg-[#EFF4ED] text-[#103B2B]/80 hover:bg-[#E2ECE0] hover:text-[#103B2B]'
                    }`}
                  >
                    {cat.shortName}
                  </button>
                );
              })}
            </div>

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="mt-10 rounded-2xl border border-[#103B2B]/10 bg-white px-6 py-16 text-center">
                <p className="font-display text-xl font-semibold text-[#103B2B]">
                  No matching essentials found
                </p>
                <p className="mt-2 text-sm text-[#103B2B]/65">
                  Try clearing your search term or switching back to all categories.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="mt-5 inline-flex h-10 items-center rounded-lg bg-[#16834A] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#103B2B]"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product) => {
                  const defaultVariant = product.variants[0];
                  const qtyInCart = getProductPrimaryQty(product);
                  const defaultKey = `${product.id}__${defaultVariant.id}`;
                  const catName = categoryMap[product.categoryId] ?? '';

                  return (
                    <article
                      key={product.id}
                      className="group flex flex-col overflow-hidden rounded-xl border border-[#103B2B]/10 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveProduct(product)}
                        className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFF3EC] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#16834A]"
                        aria-label={`View details for ${product.name}`}
                      >
                        <ProductVisual product={product} className="h-full w-full" />
                      </button>

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <div className="flex items-center justify-between gap-2 text-[12px] text-[#103B2B]/60">
                            <span className="truncate">{product.brand} · {catName}</span>
                            {product.tag && (
                              <span className="shrink-0 font-medium text-[#16834A]">
                                {product.tag}
                              </span>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => setActiveProduct(product)}
                            className="mt-1.5 block text-left focus-visible:outline-none focus-visible:underline"
                          >
                            <h3 className="text-[16px] font-semibold leading-snug text-[#103B2B] transition-colors group-hover:text-[#16834A]">
                              {product.name}
                            </h3>
                          </button>

                          <p className="mt-1 text-[13px] text-[#103B2B]/60">
                            {defaultVariant.label}
                            {product.variants.length > 1 && (
                              <span className="text-[#103B2B]/45">
                                {' '}· {product.variants.length} pack sizes
                              </span>
                            )}
                          </p>
                        </div>

                        <div className="mt-5 flex items-center justify-between gap-3 pt-3 border-t border-[#103B2B]/8">
                          <div className="flex items-baseline gap-2">
                            <span className="text-[16px] font-bold text-[#103B2B] tabular-nums">
                              {formatINR(defaultVariant.price)}
                            </span>
                            {defaultVariant.mrp && defaultVariant.mrp > defaultVariant.price && (
                              <span className="text-[12px] text-[#103B2B]/40 line-through tabular-nums">
                                {formatINR(defaultVariant.mrp)}
                              </span>
                            )}
                          </div>

                          {qtyInCart > 0 ? (
                            <div className="inline-flex h-9 items-center rounded-lg border border-[#16834A] bg-[#16834A] text-white">
                              <button
                                type="button"
                                onClick={() => updateCartQuantity(defaultKey, -1)}
                                className="inline-flex h-full w-8 items-center justify-center rounded-l-lg hover:bg-[#103B2B] transition-colors"
                                aria-label={`Decrease quantity of ${product.name}`}
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="min-w-[26px] text-center text-[13px] font-semibold tabular-nums">
                                {qtyInCart}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateCartQuantity(defaultKey, 1)}
                                className="inline-flex h-full w-8 items-center justify-center rounded-r-lg hover:bg-[#103B2B] transition-colors"
                                aria-label={`Increase quantity of ${product.name}`}
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => addToCart(product.id, defaultVariant.id, 1)}
                              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#16834A] px-4 text-[13px] font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#103B2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16834A] focus-visible:ring-offset-2"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              Add
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* OUR STORY / NEIGHBORHOOD PROMISE */}
        <section id="story" className="scroll-mt-16 bg-[#103B2B] text-[#F8FAF7]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl bg-[#164A37] aspect-[4/3] lg:aspect-auto">
                  {!storyImgError ? (
                    <img
                      src={ASSETS.storyShelf}
                      alt="Inside Mathina Store showing wooden shelves of grains, pulses, spices, and woven baskets of fresh vegetables"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() => setStoryImgError(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center p-8 text-center text-[#F8FAF7]/70">
                      <BrandLogo variant="light" />
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-xs font-semibold tracking-[0.02em] text-[#C8F169]">
                  Why Families Shop With Us
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.65rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#F8FAF7] text-balance">
                  Your neighbourhood Maligai store, thoughtfully stocked every day.
                </h2>
                <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.7] text-[#F8FAF7]/80">
                  At MATHINA STORE, we bring together the warmth and trust of a local Indian provision shop with clean shelves, transparent pricing, and morning-fresh produce. Whether it is a monthly grain sack or a quick basket of vegetables before dinner, every order is packed with care.
                </p>

                <dl className="mt-8 grid grid-cols-1 gap-5 border-t border-[#F8FAF7]/15 pt-7 sm:grid-cols-2">
                  <div>
                    <dt className="text-sm font-semibold text-[#C8F169]">Hand-Checked Quality</dt>
                    <dd className="mt-1 text-[13px] leading-relaxed text-[#F8FAF7]/75">
                      Fresh tomatoes, onions, carrots, potatoes, and chillies sorted daily alongside sealed branded staples.
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-[#C8F169]">Honest Provision Prices</dt>
                    <dd className="mt-1 text-[13px] leading-relaxed text-[#F8FAF7]/75">
                      Everyday value across rice, dals, oils, spices, snacks, personal care, and household cleaning supplies.
                    </dd>
                  </div>
                </dl>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => scrollToSection('shop')}
                    className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#C8F169] px-6 text-[14px] font-semibold text-[#103B2B] transition-colors hover:bg-[#d6f687]"
                  >
                    Browse Daily Essentials
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#F8FAF7]/10 bg-[#0C2E21] text-[#F8FAF7]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <BrandLogo variant="light" />
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#F8FAF7]/70">
                Your Everyday Essentials, All in One Place. Trusted local Indian grocery, maligai, provision, and fresh vegetable store.
              </p>
              <div className="mt-5 flex items-center gap-2 text-xs text-[#F8FAF7]/70">
                <Clock className="h-4 w-4 text-[#C8F169] shrink-0" aria-hidden="true" />
                <span>Open Daily: 6:30 AM – 9:30 PM</span>
              </div>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold tracking-[0.04em] text-[#C8F169]">
                Popular Aisles
              </h3>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#F8FAF7]/75">
                {CATEGORIES.slice(0, 8).map((cat) => (
                  <li key={cat.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectCategory(cat.id, true)}
                      className="text-left transition-colors hover:text-[#C8F169]"
                    >
                      {cat.shortName}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold tracking-[0.04em] text-[#C8F169]">
                Quick Links
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#F8FAF7]/75">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('home')}
                    className="transition-colors hover:text-[#C8F169]"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('categories')}
                    className="transition-colors hover:text-[#C8F169]"
                  >
                    Explore Categories
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('shop')}
                    className="transition-colors hover:text-[#C8F169]"
                  >
                    Shop All Essentials
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setIsCartOpen(true)}
                    className="transition-colors hover:text-[#C8F169]"
                  >
                    View Basket ({cartCount})
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#F8FAF7]/10 pt-6 text-xs text-[#F8FAF7]/55 sm:flex-row sm:items-center">
            <p>© 2026 MATHINA STORE. All rights reserved.</p>
            <p>Your Everyday Essentials, All in One Place.</p>
          </div>
        </div>
      </footer>

      {/* OVERLAYS */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        products={PRODUCTS}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeCartItem}
        onClearCart={clearCart}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <ProductModal
        product={activeProduct}
        categoryName={activeProduct ? categoryMap[activeProduct.categoryId] ?? '' : ''}
        onClose={() => setActiveProduct(null)}
        onAddToCart={addToCart}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        items={cart}
        products={PRODUCTS}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderConfirmed={() => {
          setCart([]);
          showToast('Order placed in preview mode');
        }}
      />

      {/* Ephemeral confirmation toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-lg bg-[#103B2B] px-4 py-2.5 text-[13px] font-medium text-[#F8FAF7] shadow-lg animate-rise-up whitespace-nowrap"
        >
          <Check className="h-4 w-4 text-[#C8F169] shrink-0" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
