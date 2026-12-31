import { useState, type FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import {
  FREE_DELIVERY_THRESHOLD,
  STANDARD_DELIVERY_FEE,
  formatINR,
  type Product,
} from '../data/catalog';
import type { CartItem } from './CartDrawer';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  products: Product[];
  onClose: () => void;
  onOrderConfirmed: () => void;
}

const DELIVERY_SLOTS = [
  'Express (Within 90 mins)',
  'Morning Slot (7:00 AM – 10:00 AM)',
  'Evening Slot (5:00 PM – 8:00 PM)',
];

export function CheckoutModal({
  isOpen,
  items,
  products,
  onClose,
  onOrderConfirmed,
}: CheckoutModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('');
  const [slot, setSlot] = useState(DELIVERY_SLOTS[0]);
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'upi'>('cod');
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderId: string;
    customerName: string;
    slot: string;
    total: number;
    itemCount: number;
    paymentLabel: string;
  } | null>(null);

  if (!isOpen) return null;

  const summaryItems = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      const variant = product.variants.find((v) => v.id === item.variantId) ?? product.variants[0];
      return {
        key: item.key,
        name: product.name,
        variantLabel: variant.label,
        quantity: item.quantity,
        lineTotal: variant.price * item.quantity,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = summaryItems.reduce((sum, i) => sum + i.lineTotal, 0);
  const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
  const total = subtotal + deliveryFee;
  const totalQty = summaryItems.reduce((sum, i) => sum + i.quantity, 0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !address.trim() || !pincode.trim()) {
      setError('Please fill in your name, phone number, delivery address, and pincode.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    const orderNumber = Math.floor(1000 + Math.random() * 9000);
    setConfirmedOrder({
      orderId: `MS-${orderNumber}`,
      customerName: name.trim(),
      slot,
      total,
      itemCount: totalQty,
      paymentLabel: paymentMethod === 'cod' ? 'Cash on Delivery' : 'UPI on Delivery',
    });
    onOrderConfirmed();
  };

  const handleFinish = () => {
    setConfirmedOrder(null);
    setName('');
    setPhone('');
    setAddress('');
    setPincode('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
    >
      <button
        type="button"
        onClick={confirmedOrder ? handleFinish : onClose}
        className="absolute inset-0 bg-[#103B2B]/55 backdrop-blur-[2px] animate-fade-in"
        aria-label="Close checkout"
      />

      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl bg-[#F8FAF7] shadow-2xl animate-rise-up max-h-[92vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-[#103B2B]/10 px-6 py-4">
          <h2 className="font-display text-xl font-semibold text-[#103B2B]">
            {confirmedOrder ? 'Order Confirmed' : 'Local Delivery Checkout'}
          </h2>
          <button
            type="button"
            onClick={confirmedOrder ? handleFinish : onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#103B2B] hover:bg-[#EFF4ED] transition-colors"
            aria-label="Close checkout dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {confirmedOrder ? (
          <div className="p-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#16834A]/12 text-[#16834A]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <p className="text-xs font-semibold text-[#16834A]">
              Order #{confirmedOrder.orderId}
            </p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-[#103B2B]">
              Thank you, {confirmedOrder.customerName}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#103B2B]/70">
              Your preview order request has been recorded locally in your browser. MATHINA STORE prepares every basket fresh from our shelves.
            </p>

            <dl className="mx-auto mt-6 max-w-sm divide-y divide-[#103B2B]/10 rounded-xl border border-[#103B2B]/10 bg-white text-left text-sm">
              <div className="flex justify-between px-4 py-3">
                <dt className="text-[#103B2B]/65">Items</dt>
                <dd className="font-semibold text-[#103B2B] tabular-nums">{confirmedOrder.itemCount}</dd>
              </div>
              <div className="flex justify-between px-4 py-3">
                <dt className="text-[#103B2B]/65">Delivery Window</dt>
                <dd className="font-medium text-[#103B2B] text-right">{confirmedOrder.slot}</dd>
              </div>
              <div className="flex justify-between px-4 py-3">
                <dt className="text-[#103B2B]/65">Payment Mode</dt>
                <dd className="font-medium text-[#103B2B]">{confirmedOrder.paymentLabel}</dd>
              </div>
              <div className="flex justify-between px-4 py-3 font-semibold text-[#103B2B]">
                <dt>Total Payable</dt>
                <dd className="tabular-nums">{formatINR(confirmedOrder.total)}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={handleFinish}
              className="mt-7 inline-flex h-11 items-center justify-center rounded-lg bg-[#16834A] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#103B2B]"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12">
            <div className="space-y-4 p-6 md:col-span-7">
              <p className="text-xs text-[#103B2B]/60">
                Frontend preview checkout — no online payment or backend submission is made.
              </p>

              {error && (
                <div className="rounded-lg border border-[#B3261E]/25 bg-[#B3261E]/8 px-3.5 py-2.5 text-xs font-medium text-[#B3261E]">
                  {error}
                </div>
              )}

              <div>
                <label htmlFor="checkout-name" className="block text-xs font-semibold text-[#103B2B]">
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-1.5 h-10 w-full rounded-lg border border-[#103B2B]/15 bg-white px-3.5 text-sm text-[#103B2B] placeholder:text-[#103B2B]/40 focus:border-[#16834A] focus:outline-none focus:ring-2 focus:ring-[#16834A]/20"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="checkout-phone" className="block text-xs font-semibold text-[#103B2B]">
                    Mobile Number
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit number"
                    className="mt-1.5 h-10 w-full rounded-lg border border-[#103B2B]/15 bg-white px-3.5 text-sm text-[#103B2B] placeholder:text-[#103B2B]/40 focus:border-[#16834A] focus:outline-none focus:ring-2 focus:ring-[#16834A]/20"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-pincode" className="block text-xs font-semibold text-[#103B2B]">
                    Pincode
                  </label>
                  <input
                    id="checkout-pincode"
                    type="text"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="e.g. 600001"
                    className="mt-1.5 h-10 w-full rounded-lg border border-[#103B2B]/15 bg-white px-3.5 text-sm text-[#103B2B] placeholder:text-[#103B2B]/40 focus:border-[#16834A] focus:outline-none focus:ring-2 focus:ring-[#16834A]/20"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="checkout-address" className="block text-xs font-semibold text-[#103B2B]">
                  Delivery Address &amp; Landmark
                </label>
                <textarea
                  id="checkout-address"
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House number, street name, nearby landmark"
                  className="mt-1.5 w-full rounded-lg border border-[#103B2B]/15 bg-white px-3.5 py-2.5 text-sm text-[#103B2B] placeholder:text-[#103B2B]/40 focus:border-[#16834A] focus:outline-none focus:ring-2 focus:ring-[#16834A]/20"
                />
              </div>

              <div>
                <label htmlFor="checkout-slot" className="block text-xs font-semibold text-[#103B2B]">
                  Preferred Delivery Slot
                </label>
                <select
                  id="checkout-slot"
                  value={slot}
                  onChange={(e) => setSlot(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-lg border border-[#103B2B]/15 bg-white px-3 text-sm text-[#103B2B] focus:border-[#16834A] focus:outline-none focus:ring-2 focus:ring-[#16834A]/20"
                >
                  {DELIVERY_SLOTS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#103B2B]">Payment Method</p>
                <div className="mt-1.5 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`h-10 rounded-lg border text-xs font-semibold transition-colors ${
                      paymentMethod === 'cod'
                        ? 'border-[#16834A] bg-[#16834A] text-white'
                        : 'border-[#103B2B]/15 bg-white text-[#103B2B] hover:border-[#16834A]/60'
                    }`}
                  >
                    Cash on Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`h-10 rounded-lg border text-xs font-semibold transition-colors ${
                      paymentMethod === 'upi'
                        ? 'border-[#16834A] bg-[#16834A] text-white'
                        : 'border-[#103B2B]/15 bg-white text-[#103B2B] hover:border-[#16834A]/60'
                    }`}
                  >
                    UPI on Delivery
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between border-t border-[#103B2B]/10 bg-[#EFF4ED] p-6 md:col-span-5 md:border-l md:border-t-0">
              <div>
                <h3 className="text-sm font-semibold text-[#103B2B]">Order Summary</h3>
                <ul className="mt-3 max-h-48 space-y-2.5 overflow-y-auto pr-1 text-xs">
                  {summaryItems.map((entry) => (
                    <li key={entry.key} className="flex justify-between gap-2 text-[#103B2B]/80">
                      <span className="truncate">
                        {entry.quantity}× {entry.name} ({entry.variantLabel})
                      </span>
                      <span className="shrink-0 font-medium tabular-nums">
                        {formatINR(entry.lineTotal)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-[#103B2B]/12 pt-4">
                <dl className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#103B2B]/70">
                    <dt>Subtotal</dt>
                    <dd className="tabular-nums">{formatINR(subtotal)}</dd>
                  </div>
                  <div className="flex justify-between text-[#103B2B]/70">
                    <dt>Delivery</dt>
                    <dd className="tabular-nums">{deliveryFee === 0 ? 'Free' : formatINR(deliveryFee)}</dd>
                  </div>
                  <div className="flex justify-between border-t border-[#103B2B]/12 pt-2 font-semibold text-[#103B2B]">
                    <dt>Total</dt>
                    <dd className="tabular-nums">{formatINR(total)}</dd>
                  </div>
                </dl>

                <button
                  type="submit"
                  className="mt-4 flex h-11 w-full items-center justify-center rounded-lg bg-[#16834A] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#103B2B]"
                >
                  Place Order · <span className="ml-1 tabular-nums">{formatINR(total)}</span>
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
