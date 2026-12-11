import React from 'react';
import {
  Bike,
  Check,
  ChefHat,
  ClipboardCheck,
  FastForward,
  ReceiptText,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import {
  UI_COPY,
  calculateUnitPrice,
  formatRupiah,
  getAddonInfo,
  getAllergyLabel,
  getMenuItemById,
  getPaymentMethodInfo,
  getSpiceLabel,
} from '../data/simakanData';
import {Language, OrderRecord} from '../types';

interface OrderTrackingViewProps {
  lang: Language;
  activeOrder: OrderRecord | null;
  onAdvanceStage: () => void;
  onStartNewOrder: () => void;
  onBrowseMenu: () => void;
}

export const OrderTrackingView: React.FC<OrderTrackingViewProps> = ({
  lang,
  activeOrder,
  onAdvanceStage,
  onStartNewOrder,
  onBrowseMenu,
}) => {
  const copy = UI_COPY[lang];

  if (!activeOrder) {
    return (
      <div className="px-4 pt-6 pb-28">
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center mx-auto">
            <ReceiptText className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h2 className="text-base font-bold text-[#0F172A]">{copy.noOrdersTitle}</h2>
            <p className="text-sm text-[#475569]">{copy.noOrdersDesc}</p>
          </div>
          <button
            type="button"
            onClick={onBrowseMenu}
            className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1E3A8A] text-white text-sm font-bold transition-colors"
          >
            {copy.browseMenuBtn}
          </button>
        </div>
      </div>
    );
  }

  const paymentInfo = getPaymentMethodInfo(activeOrder.paymentMethod);

  const stages = [
    {
      step: 1 as const,
      title: copy.stage1Title,
      desc: copy.stage1Desc,
      icon: <ClipboardCheck className="w-4 h-4" />,
    },
    {
      step: 2 as const,
      title: copy.stage2Title,
      desc: copy.stage2Desc,
      icon: <ChefHat className="w-4 h-4" />,
    },
    {
      step: 3 as const,
      title:
        activeOrder.mode === 'dine-in'
          ? copy.stage3TitleDineIn
          : copy.stage3TitleDelivery,
      desc:
        activeOrder.mode === 'dine-in'
          ? copy.stage3DescDineIn
          : copy.stage3DescDelivery,
      icon:
        activeOrder.mode === 'dine-in' ? (
          <UtensilsCrossed className="w-4 h-4" />
        ) : (
          <Bike className="w-4 h-4" />
        ),
    },
    {
      step: 4 as const,
      title: copy.stage4Title,
      desc: copy.stage4Desc,
      icon: <Sparkles className="w-4 h-4" />,
    },
  ];

  return (
    <div className="px-4 pt-3 pb-28 space-y-4">
      {/* Order ID & Summary Header Card */}
      <div className="bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] rounded-2xl p-4 text-white shadow-sm space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-[#DBEAFE]">{copy.orderIdLabel}</p>
            <h2 className="text-xl font-bold tracking-tight tabular-nums font-[var(--font-display)]">
              {activeOrder.id}
            </h2>
          </div>
          <div className="text-right">
            <p className="text-xs font-medium text-[#DBEAFE]">
              {activeOrder.mode === 'dine-in' ? copy.modeDineIn : copy.modeDelivery}
            </p>
            <p className="text-sm font-bold mt-0.5">
              {activeOrder.mode === 'dine-in'
                ? `${copy.tablePrefix} ${activeOrder.tableNumber}`
                : activeOrder.deliveryAddress}
            </p>
          </div>
        </div>

        <div className="pt-2.5 border-t border-white/15 flex items-center justify-between text-xs">
          <span className="text-[#DBEAFE]">
            {copy.paidViaLabel}:{' '}
            <strong className="text-white font-semibold">
              {paymentInfo?.title[lang]}
            </strong>
          </span>
          <span className="text-sm font-bold tabular-nums">
            {formatRupiah(activeOrder.total)}
          </span>
        </div>
      </div>

      {/* Vertical 4-Stage Progress Stepper */}
      <section className="bg-white border border-[#E2E8F0] rounded-2xl p-4">
        <h3 className="text-sm font-bold text-[#0F172A] mb-4">{copy.trackingTitle}</h3>

        <div className="space-y-0">
          {stages.map((item, idx) => {
            const isLast = idx === stages.length - 1;
            const isCompleted =
              activeOrder.stage > item.step || activeOrder.stage === 4;
            const isActive =
              activeOrder.stage === item.step && activeOrder.stage < 4;

            return (
              <div key={item.step} className="relative flex gap-3.5 pb-5 last:pb-0">
                {/* Connecting Vertical Line */}
                {!isLast && (
                  <div
                    aria-hidden="true"
                    className={`absolute left-[15px] top-8 bottom-0 w-0.5 transition-colors ${
                      activeOrder.stage > item.step ? 'bg-[#1E3A8A]' : 'bg-[#BFDBFE]'
                    }`}
                  />
                )}

                {/* Stage Indicator Circle */}
                <div className="relative z-10 shrink-0">
                  {isCompleted ? (
                    <div className="w-8 h-8 rounded-full bg-[#1E3A8A] text-white flex items-center justify-center shadow-xs">
                      <Check className="w-4 h-4 stroke-[3]" />
                    </div>
                  ) : isActive ? (
                    <div className="w-8 h-8 rounded-full bg-[#2563EB] text-white flex items-center justify-center ring-4 ring-[#DBEAFE]">
                      {item.icon}
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-[#93C5FD]/40 text-[#1E3A8A] flex items-center justify-center border border-[#93C5FD]">
                      <span className="text-xs font-bold tabular-nums">{item.step}</span>
                    </div>
                  )}
                </div>

                {/* Stage Content */}
                <div
                  className={`flex-1 min-w-0 rounded-xl transition-colors ${
                    isActive
                      ? 'bg-[#EFF6FF] border border-[#BFDBFE] p-3 -mt-1'
                      : 'pt-0.5'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4
                      className={`text-sm font-bold leading-snug ${
                        isCompleted
                          ? 'text-[#1E3A8A]'
                          : isActive
                            ? 'text-[#2563EB]'
                            : 'text-[#475569]'
                      }`}
                    >
                      {item.title}
                    </h4>
                    <span
                      className={`text-[11px] font-semibold shrink-0 ${
                        isCompleted
                          ? 'text-[#1E3A8A]'
                          : isActive
                            ? 'text-[#2563EB]'
                            : 'text-[#475569]/75'
                      }`}
                    >
                      {isCompleted
                        ? copy.stageDoneBadge
                        : isActive
                          ? copy.stageActiveBadge
                          : copy.stageQueuedBadge}
                    </span>
                  </div>
                  <p className="text-xs text-[#475569] mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Ordered Items + Customization Summary */}
      <section className="bg-white border border-[#E2E8F0] rounded-2xl p-4 space-y-3">
        <h3 className="text-sm font-bold text-[#0F172A]">{copy.orderItemsLabel}</h3>
        <div className="divide-y divide-[#E2E8F0]">
          {activeOrder.items.map((cartItem) => {
            const menu = getMenuItemById(cartItem.menuItemId);
            if (!menu) return null;
            const unitPrice = calculateUnitPrice(
              menu.price,
              cartItem.customization.addons,
            );

            return (
              <div key={cartItem.cartItemId} className="py-2.5 first:pt-0 last:pb-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-[#0F172A]">
                    <span className="text-[#2563EB] tabular-nums mr-1.5">
                      {cartItem.quantity}x
                    </span>
                    {menu.name[lang]}
                  </p>
                  <span className="text-xs font-bold text-[#0F172A] tabular-nums shrink-0">
                    {formatRupiah(unitPrice * cartItem.quantity)}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-1.5">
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
                    const addon = getAddonInfo(addonId);
                    if (!addon) return null;
                    return (
                      <span
                        key={addonId}
                        className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#DBEAFE] text-[#1E3A8A] text-[11px] font-medium"
                      >
                        +{addon.label[lang]}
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

      {/* Demo Mode Stage Advance / New Order */}
      <div className="pt-1">
        {activeOrder.stage < 4 ? (
          <button
            type="button"
            onClick={onAdvanceStage}
            className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1E3A8A] border border-[#BFDBFE] text-xs font-bold transition-colors flex items-center justify-center gap-2"
          >
            <FastForward className="w-4 h-4 text-[#2563EB]" />
            <span>{copy.demoAdvanceBtn}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onStartNewOrder}
            className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1E3A8A] text-white text-sm font-bold transition-colors shadow-sm"
          >
            {copy.orderAgainBtn}
          </button>
        )}
      </div>
    </div>
  );
};
