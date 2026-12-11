import React, {useEffect, useState} from 'react';
import {
  Banknote,
  Building2,
  MapPin,
  Minus,
  Plus,
  QrCode,
  Trash2,
  UtensilsCrossed,
  Wallet,
  X,
} from 'lucide-react';
import {motion, AnimatePresence} from 'motion/react';
import {
  DELIVERY_FEE,
  PAYMENT_METHODS,
  UI_COPY,
  calculateUnitPrice,
  formatRupiah,
  getAddonInfo,
  getAllergyLabel,
  getMenuItemById,
  getSpiceLabel,
} from '../data/simakanData';
import {CartItem, Language, OrderMode, PaymentMethodId} from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  lang: Language;
  orderMode: OrderMode;
  tableNumber: string;
  deliveryAddress: string;
  deliveryLandmark: string;
  cart: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onConfirmPayment: (paymentMethod: PaymentMethodId) => void;
}

const PAYMENT_ICON_MAP: Record<PaymentMethodId, React.ReactNode> = {
  qris: <QrCode className="w-5 h-5" />,
  ewallet: <Wallet className="w-5 h-5" />,
  va: <Building2 className="w-5 h-5" />,
  cash: <Banknote className="w-5 h-5" />,
};

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  lang,
  orderMode,
  tableNumber,
  deliveryAddress,
  deliveryLandmark,
  cart,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onConfirmPayment,
}) => {
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethodId>('qris');
  const [addressError, setAddressError] = useState(false);

  const copy = UI_COPY[lang];

  useEffect(() => {
    if (isOpen) {
      setAddressError(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const subtotal = cart.reduce((sum, cartItem) => {
    const menu = getMenuItemById(cartItem.menuItemId);
    if (!menu) return sum;
    return sum + calculateUnitPrice(menu.price, cartItem.customization.addons) * cartItem.quantity;
  }, 0);

  const deliveryFee = orderMode === 'delivery' ? DELIVERY_FEE : 0;
  const totalPayment = subtotal + deliveryFee;

  const handlePay = () => {
    if (orderMode === 'delivery' && !deliveryAddress.trim()) {
      setAddressError(true);
      return;
    }
    if (cart.length === 0) return;
    onConfirmPayment(selectedPayment);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={copy.checkoutTitle}
        >
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.18}}
            onClick={onClose}
            className="fixed inset-0 bg-[#0F172A]/45 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{y: '100%'}}
            animate={{y: 0}}
            exit={{y: '100%'}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="relative z-10 w-full max-w-[430px] max-h-[90dvh] bg-[#F8FAFC] rounded-t-3xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-white px-4 pt-3 pb-3 border-b border-[#E2E8F0] shrink-0">
              <div className="w-10 h-1.5 rounded-full bg-[#BFDBFE] mx-auto mb-2.5" />
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-[#1E3A8A]">{copy.checkoutTitle}</h2>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={copy.closeModal}
                  className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-full text-[#475569] hover:bg-[#EFF6FF] hover:text-[#1E3A8A] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              {/* 1. Order Mode Info */}
              <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-2xl p-3.5 flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#2563EB] text-white flex items-center justify-center shrink-0">
                  {orderMode === 'dine-in' ? (
                    <UtensilsCrossed className="w-5 h-5" />
                  ) : (
                    <MapPin className="w-5 h-5" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-[#2563EB]">
                    {copy.orderModeLabel} ·{' '}
                    {orderMode === 'dine-in' ? copy.modeDineIn : copy.modeDelivery}
                  </p>
                  {orderMode === 'dine-in' ? (
                    <p className="text-sm font-bold text-[#1E3A8A] mt-0.5">
                      {copy.tablePrefix} {tableNumber}
                    </p>
                  ) : (
                    <div className="mt-0.5">
                      <p className="text-sm font-bold text-[#1E3A8A] break-words">
                        {deliveryAddress.trim() || copy.deliveryAddressPlaceholder}
                      </p>
                      {deliveryLandmark.trim() && (
                        <p className="text-xs text-[#475569] mt-0.5">
                          {deliveryLandmark}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {addressError && (
                <div className="bg-[#DBEAFE] border border-[#2563EB] rounded-xl px-3.5 py-2.5 text-xs font-semibold text-[#1E3A8A]">
                  {copy.addressRequiredAlert}
                </div>
              )}

              {/* 2. Cart Items List */}
              <section className="bg-white border border-[#E2E8F0] rounded-2xl p-3.5 space-y-3">
                <h3 className="text-sm font-bold text-[#0F172A]">
                  {copy.orderItemsLabel}
                </h3>

                <div className="divide-y divide-[#E2E8F0]">
                  {cart.map((cartItem) => {
                    const menu = getMenuItemById(cartItem.menuItemId);
                    if (!menu) return null;
                    const unitPrice = calculateUnitPrice(
                      menu.price,
                      cartItem.customization.addons,
                    );
                    const lineTotal = unitPrice * cartItem.quantity;

                    return (
                      <div key={cartItem.cartItemId} className="py-3 first:pt-1 last:pb-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-[#0F172A] leading-snug">
                              {menu.name[lang]}
                            </p>
                            <p className="text-xs font-semibold text-[#2563EB] mt-0.5 tabular-nums">
                              {formatRupiah(lineTotal)}
                            </p>
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => onRemoveItem(cartItem.cartItemId)}
                              aria-label={copy.removeItem}
                              className="w-9 h-9 flex items-center justify-center rounded-lg text-[#475569] hover:bg-[#EFF6FF] hover:text-[#1E3A8A] transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                            <div className="flex items-center bg-[#EFF6FF] border border-[#BFDBFE] rounded-lg">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(cartItem.cartItemId, -1)}
                                aria-label="Decrease quantity"
                                className="w-9 h-9 flex items-center justify-center text-[#1E3A8A] hover:bg-[#DBEAFE] rounded-l-lg transition-colors"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-7 text-center text-xs font-bold text-[#0F172A] tabular-nums">
                                {cartItem.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(cartItem.cartItemId, 1)}
                                aria-label="Increase quantity"
                                className="w-9 h-9 flex items-center justify-center text-[#1E3A8A] hover:bg-[#DBEAFE] rounded-r-lg transition-colors"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Customization Tags (#DBEAFE) */}
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#DBEAFE] text-[#1E3A8A] text-[11px] font-medium">
                            {getSpiceLabel(cartItem.customization.spiceLevel, lang)}
                          </span>
                          {cartItem.customization.allergyNotes.map((allergyId) => (
                            <span
                              key={allergyId}
                              className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#DBEAFE] text-[#1E3A8A] text-[11px] font-medium"
                            >
                              {getAllergyLabel(allergyId, lang)}
                            </span>
                          ))}
                          {cartItem.customization.addons.map((addonId) => {
                            const info = getAddonInfo(addonId);
                            if (!info) return null;
                            return (
                              <span
                                key={addonId}
                                className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#DBEAFE] text-[#1E3A8A] text-[11px] font-medium"
                              >
                                +{info.label[lang]}
                              </span>
                            );
                          })}
                          {cartItem.customization.note && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#DBEAFE] text-[#1E3A8A] text-[11px] font-medium">
                              “{cartItem.customization.note}”
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* 3. Cost Summary */}
              <section className="bg-white border border-[#E2E8F0] rounded-2xl p-3.5 space-y-2">
                <h3 className="text-sm font-bold text-[#0F172A] mb-1">
                  {copy.costSummaryLabel}
                </h3>
                <div className="flex items-center justify-between text-sm text-[#475569]">
                  <span>{copy.subtotalLabel}</span>
                  <span className="font-medium text-[#0F172A] tabular-nums">
                    {formatRupiah(subtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm text-[#475569]">
                  <span>{copy.deliveryFeeLabel}</span>
                  <span className="font-medium text-[#0F172A] tabular-nums">
                    {formatRupiah(deliveryFee)}
                  </span>
                </div>
                <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-between">
                  <span className="text-sm font-bold text-[#1E3A8A]">
                    {copy.totalPaymentLabel}
                  </span>
                  <span className="text-base font-bold text-[#1E3A8A] tabular-nums">
                    {formatRupiah(totalPayment)}
                  </span>
                </div>
              </section>

              {/* 4. Multi-Payment Radio Cards */}
              <section className="bg-white border border-[#E2E8F0] rounded-2xl p-3.5 space-y-2.5">
                <h3 className="text-sm font-bold text-[#0F172A]">
                  {copy.paymentMethodLabel}
                </h3>
                <div className="space-y-2" role="radiogroup" aria-label={copy.paymentMethodLabel}>
                  {PAYMENT_METHODS.map((method) => {
                    const active = selectedPayment === method.id;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setSelectedPayment(method.id)}
                        className={`w-full min-h-[56px] px-3.5 py-2.5 rounded-xl border transition-all flex items-center gap-3 text-left ${
                          active
                            ? 'bg-[#EFF6FF] border-[#2563EB]'
                            : 'bg-white border-[#E2E8F0] hover:border-[#BFDBFE]'
                        }`}
                      >
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            active
                              ? 'bg-[#2563EB] text-white'
                              : 'bg-[#EFF6FF] text-[#1E3A8A]'
                          }`}
                        >
                          {PAYMENT_ICON_MAP[method.id]}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p
                            className={`text-sm font-semibold ${
                              active ? 'text-[#1E3A8A]' : 'text-[#0F172A]'
                            }`}
                          >
                            {method.title[lang]}
                          </p>
                          <p className="text-xs text-[#475569]">{method.subtitle[lang]}</p>
                        </div>
                        <span
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            active ? 'border-[#2563EB]' : 'border-[#BFDBFE]'
                          }`}
                        >
                          {active && <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            </div>

            {/* Pinned Primary Pay Button */}
            <div className="p-4 bg-white border-t border-[#E2E8F0] shrink-0">
              <button
                type="button"
                onClick={handlePay}
                disabled={cart.length === 0}
                className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1E3A8A] active:scale-[0.99] disabled:opacity-50 text-white text-sm font-bold transition-all shadow-sm flex items-center justify-center gap-2 tabular-nums"
              >
                <span>{copy.confirmPayBtn}</span>
                <span>·</span>
                <span>{formatRupiah(totalPayment)}</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
