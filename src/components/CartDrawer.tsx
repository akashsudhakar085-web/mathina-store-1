import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  FREE_DELIVERY_THRESHOLD,
  STANDARD_DELIVERY_FEE,
  formatINR,
  type Product,
} from '../data/catalog';
import { ProductVisual } from './ProductVisual';

export interface CartItem {
  key: string;
  productId: string;
  variantId: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  products: Product[];
  onClose: () => void;
  onUpdateQuantity: (itemKey: string, delta: number) => void;
  onRemoveItem: (itemKey: string) => void;
  onClearCart: () => void;
  onCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  products,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onCheckout,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const resolvedItems = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      const variant = product.variants.find((v) => v.id === item.variantId) ?? product.variants[0];
      return {
        ...item,
        product,
        variant,
        lineTotal: variant.price * item.quantity,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = resolvedItems.reduce((sum, entry) => sum + entry.lineTotal, 0);
  const qualifiesFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryFee = resolvedItems.length === 0 ? 0 : qualifiesFreeDelivery ? 0 : STANDARD_DELIVERY_FEE;
  const grandTotal = subtotal + deliveryFee;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping cart">
      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        className="absolute inset-0 bg-[#103B2B]/45 backdrop-blur-[2px] animate-fade-in"
        aria-label="Close shopping cart"
      />

      {/* Drawer panel */}
      <div className="relative flex h-full w-full max-w-md flex-col bg-[#F8FAF7] shadow-2xl animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#103B2B]/10 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <h2 className="font-display text-xl font-semibold text-[#103B2B]">Your Basket</h2>
            <span className="text-xs font-medium text-[#103B2B]/60 tabular-nums">
              {resolvedItems.reduce((sum, i) => sum + i.quantity, 0)} items
            </span>
          </div>
          <div className="flex items-center gap-2">
            {resolvedItems.length > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                className="text-xs font-medium text-[#103B2B]/60 hover:text-[#B3261E] transition-colors px-2 py-1"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#103B2B] hover:bg-[#EFF4ED] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16834A]"
              aria-label="Close basket"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Free delivery meter */}
        {resolvedItems.length > 0 && (
          <div className="border-b border-[#103B2B]/10 bg-[#EFF4ED] px-6 py-3">
            <p className="text-[13px] font-medium text-[#103B2B]">
              {qualifiesFreeDelivery ? (
                <>You have unlocked free local delivery from MATHINA STORE.</>
              ) : (
                <>
                  Add <span className="font-semibold tabular-nums">{formatINR(remainingForFree)}</span> more for free local delivery.
                </>
              )}
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#103B2B]/12">
              <div
                className="h-full rounded-full bg-[#16834A] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Item list */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {resolvedItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EFF4ED] text-[#16834A]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-semibold text-[#103B2B]">Your basket is empty</h3>
              <p className="mt-1.5 max-w-[260px] text-sm text-[#103B2B]/65">
                Explore rice, dals, fresh vegetables, spices, and everyday household essentials.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-lg bg-[#16834A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#103B2B]"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#103B2B]/10">
              {resolvedItems.map((entry) => (
                <li key={entry.key} className="flex gap-4 py-4 first:pt-0">
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg border border-[#103B2B]/10">
                    <ProductVisual product={entry.product} className="h-full w-full" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate text-[14px] font-semibold text-[#103B2B]">
                          {entry.product.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#103B2B]/60">
                          {entry.variant.label} · {formatINR(entry.variant.price)} each
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(entry.key)}
                        className="shrink-0 p-1 text-[#103B2B]/40 transition-colors hover:text-[#B3261E]"
                        aria-label={`Remove ${entry.product.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-lg border border-[#103B2B]/15 bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(entry.key, -1)}
                          className="inline-flex h-8 w-8 items-center justify-center text-[#103B2B] hover:bg-[#EFF4ED] rounded-l-lg transition-colors"
                          aria-label={`Decrease quantity of ${entry.product.name}`}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[28px] text-center text-[13px] font-semibold text-[#103B2B] tabular-nums">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(entry.key, 1)}
                          className="inline-flex h-8 w-8 items-center justify-center text-[#103B2B] hover:bg-[#EFF4ED] rounded-r-lg transition-colors"
                          aria-label={`Increase quantity of ${entry.product.name}`}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-[14px] font-semibold text-[#103B2B] tabular-nums">
                        {formatINR(entry.lineTotal)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Summary footer */}
        {resolvedItems.length > 0 && (
          <div className="border-t border-[#103B2B]/10 bg-white px-6 py-5">
            <dl className="space-y-2 text-sm">
              <div className="flex items-center justify-between text-[#103B2B]/75">
                <dt>Subtotal</dt>
                <dd className="font-medium tabular-nums">{formatINR(subtotal)}</dd>
              </div>
              <div className="flex items-center justify-between text-[#103B2B]/75">
                <dt>Local Delivery</dt>
                <dd className="font-medium tabular-nums">
                  {deliveryFee === 0 ? (
                    <span className="text-[#16834A] font-semibold">Free</span>
                  ) : (
                    formatINR(deliveryFee)
                  )}
                </dd>
              </div>
              <div className="flex items-center justify-between border-t border-[#103B2B]/10 pt-2.5 text-base font-semibold text-[#103B2B]">
                <dt>Total Payable</dt>
                <dd className="tabular-nums">{formatINR(grandTotal)}</dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={onCheckout}
              className="mt-4 flex h-12 w-full items-center justify-center rounded-lg bg-[#16834A] px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#103B2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16834A] focus-visible:ring-offset-2"
            >
              Proceed to Checkout
            </button>
            <p className="mt-2.5 text-center text-[11px] text-[#103B2B]/55">
              Cash on Delivery and UPI on Delivery accepted at your doorstep.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
