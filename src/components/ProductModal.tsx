import { useState, useEffect } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { formatINR, type Product } from '../data/catalog';
import { ProductVisual } from './ProductVisual';

interface ProductModalProps {
  product: Product | null;
  categoryName: string;
  onClose: () => void;
  onAddToCart: (productId: string, variantId: string, quantity: number) => void;
}

export function ProductModal({ product, categoryName, onClose, onAddToCart }: ProductModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0].id);
      setQuantity(1);
    }
  }, [product]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const savings = activeVariant.mrp ? activeVariant.mrp - activeVariant.price : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute inset-0 bg-[#103B2B]/50 backdrop-blur-[2px] animate-fade-in"
        aria-label="Close product details"
      />
      <div className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl bg-[#F8FAF7] shadow-2xl animate-rise-up max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/90 text-[#103B2B] shadow-sm transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16834A]"
          aria-label="Close dialog"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 md:items-stretch">
          {/* Left visual panel */}
          <div className="aspect-[4/3] md:aspect-auto md:min-h-[380px] bg-[#EFF3EC]">
            <ProductVisual product={product} className="h-full w-full" />
          </div>

          {/* Right contiguous purchase module */}
          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <p className="text-xs font-medium text-[#16834A]">
                {categoryName} <span aria-hidden="true" className="mx-1 text-[#103B2B]/30">·</span> {product.brand}
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-semibold leading-tight text-[#103B2B]">
                {product.name}
              </h2>

              <div className="mt-4 flex items-baseline gap-2.5">
                <span className="text-2xl font-bold text-[#103B2B] tabular-nums">
                  {formatINR(activeVariant.price)}
                </span>
                {activeVariant.mrp && activeVariant.mrp > activeVariant.price && (
                  <>
                    <span className="text-sm text-[#103B2B]/45 line-through tabular-nums">
                      {formatINR(activeVariant.mrp)}
                    </span>
                    <span className="text-xs font-semibold text-[#16834A] tabular-nums">
                      Save {formatINR(savings)}
                    </span>
                  </>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#103B2B]/75">
                {product.description}
              </p>

              {/* Pack size selector */}
              <div className="mt-6">
                <p className="text-xs font-semibold text-[#103B2B]">Select Pack Size</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.variants.map((variant) => {
                    const isSelected = variant.id === activeVariant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`rounded-lg border px-3.5 py-2 text-[13px] font-medium transition-colors whitespace-nowrap ${
                          isSelected
                            ? 'border-[#16834A] bg-[#16834A] text-white'
                            : 'border-[#103B2B]/15 bg-white text-[#103B2B] hover:border-[#16834A]/60'
                        }`}
                      >
                        {variant.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Details */}
              <dl className="mt-6 space-y-2 border-t border-[#103B2B]/10 pt-4 text-xs text-[#103B2B]/70">
                <div className="flex justify-between gap-4">
                  <dt className="font-medium text-[#103B2B]">Source</dt>
                  <dd className="text-right">{product.origin}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-medium text-[#103B2B]">Availability</dt>
                  <dd className="text-right text-[#16834A] font-semibold">
                    {product.inStock ? 'In Stock at Mathina Store' : 'Out of Stock'}
                  </dd>
                </div>
                <div className="pt-1">
                  <dt className="font-medium text-[#103B2B]">Storage Note</dt>
                  <dd className="mt-0.5 leading-relaxed">{product.storageNote}</dd>
                </div>
              </dl>
            </div>

            {/* Quantity & Add to Basket */}
            <div className="mt-6 flex items-center gap-3 pt-4 border-t border-[#103B2B]/10">
              <div className="inline-flex h-11 items-center rounded-lg border border-[#103B2B]/15 bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="inline-flex h-full w-10 items-center justify-center text-[#103B2B] hover:bg-[#EFF4ED] rounded-l-lg transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-[32px] text-center text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="inline-flex h-full w-10 items-center justify-center text-[#103B2B] hover:bg-[#EFF4ED] rounded-r-lg transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button
                type="button"
                disabled={!product.inStock}
                onClick={() => {
                  onAddToCart(product.id, activeVariant.id, quantity);
                  onClose();
                }}
                className="flex h-11 flex-1 items-center justify-center rounded-lg bg-[#16834A] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#103B2B] disabled:opacity-50"
              >
                Add · <span className="ml-1 tabular-nums">{formatINR(activeVariant.price * quantity)}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
