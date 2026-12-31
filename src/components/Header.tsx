import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'categories', label: 'Categories' },
  { id: 'shop', label: 'Shop' },
  { id: 'story', label: 'Our Story' },
];

export function Header({ cartCount, onOpenCart, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#103B2B]/10 bg-[#F8FAF7]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16834A] focus-visible:ring-offset-2 rounded-md shrink-0"
          aria-label="MATHINA STORE home"
        >
          <BrandLogo variant="dark" />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.id);
              }}
              className="whitespace-nowrap shrink-0 text-[14px] font-medium text-[#103B2B]/80 transition-colors duration-150 hover:text-[#16834A] relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#16834A] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16834A] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Cart action (+ mobile menu toggle on small screens) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#16834A] px-4 text-[13px] font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#103B2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16834A] focus-visible:ring-offset-2"
            aria-label={`Open shopping cart with ${cartCount} items`}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>Cart</span>
            <span className="inline-flex min-w-[20px] items-center justify-center rounded-md bg-[#C8F169] px-1.5 py-0.5 text-[11px] font-bold leading-none text-[#103B2B] tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#103B2B]/15 text-[#103B2B] md:hidden hover:bg-[#EFF4ED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16834A]"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          className="border-t border-[#103B2B]/10 bg-[#F8FAF7] px-4 pb-4 pt-2 md:hidden animate-fade-in"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col divide-y divide-[#103B2B]/8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className="flex min-h-[44px] items-center text-[15px] font-medium text-[#103B2B] hover:text-[#16834A]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
