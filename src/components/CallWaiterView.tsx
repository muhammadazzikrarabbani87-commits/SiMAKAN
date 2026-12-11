import React from 'react';
import {
  BellRing,
  Check,
  Droplets,
  HandHelping,
  Sparkles,
  Utensils,
  UtensilsCrossed,
} from 'lucide-react';
import {motion, AnimatePresence} from 'motion/react';
import {UI_COPY, WAITER_REQUESTS, getWaiterRequestLabel} from '../data/simakanData';
import {Language, OrderMode, WaiterRequestId} from '../types';

interface CallWaiterViewProps {
  lang: Language;
  orderMode: OrderMode;
  tableNumber: string;
  selectedRequests: WaiterRequestId[];
  waiterCalled: boolean;
  onToggleRequest: (id: WaiterRequestId) => void;
  onCallWaiter: () => void;
  onCancelWaiter: () => void;
  onSwitchToDineIn: () => void;
}

const REQUEST_ICON_MAP: Record<WaiterRequestId, React.ReactNode> = {
  cutlery: <Utensils className="w-5 h-5" />,
  clean: <Sparkles className="w-5 h-5" />,
  water: <Droplets className="w-5 h-5" />,
  assistance: <HandHelping className="w-5 h-5" />,
};

export const CallWaiterView: React.FC<CallWaiterViewProps> = ({
  lang,
  orderMode,
  tableNumber,
  selectedRequests,
  waiterCalled,
  onToggleRequest,
  onCallWaiter,
  onCancelWaiter,
  onSwitchToDineIn,
}) => {
  const copy = UI_COPY[lang];
  const isDelivery = orderMode === 'delivery';

  return (
    <div className="px-4 pt-3 pb-28 space-y-4">
      {/* Prominent Active Table Status Card */}
      <div
        className={`rounded-2xl p-5 text-white shadow-sm transition-colors ${
          isDelivery
            ? 'bg-[#1E3A8A]/85'
            : 'bg-gradient-to-br from-[#1E3A8A] to-[#2563EB]'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#DBEAFE]">
              {isDelivery ? copy.modeDelivery : copy.yourTableLabel}
            </p>
            <h2 className="text-2xl font-bold tracking-tight mt-0.5 tabular-nums font-[var(--font-display)]">
              {isDelivery
                ? copy.waiterDeliveryOnlyTitle
                : `${copy.tableCapsPrefix} ${tableNumber}`}
            </h2>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
            <UtensilsCrossed className="w-6 h-6 text-white" />
          </div>
        </div>
        {isDelivery && (
          <p className="text-xs text-[#DBEAFE] mt-2">{copy.waiterDeliveryOnlyDesc}</p>
        )}
      </div>

      {isDelivery ? (
        <div className="bg-white border border-[#BFDBFE] rounded-2xl p-5 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center mx-auto">
            <BellRing className="w-7 h-7 opacity-60" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-[#0F172A]">
              {copy.waiterDeliveryOnlyTitle}
            </h3>
            <p className="text-sm text-[#475569]">{copy.waiterDeliveryOnlyDesc}</p>
          </div>

          <button
            type="button"
            disabled
            className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#E2E8F0] text-[#475569] text-sm font-semibold cursor-not-allowed"
          >
            {copy.callWaiterBtn}
          </button>

          <button
            type="button"
            onClick={onSwitchToDineIn}
            className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1E3A8A] border border-[#BFDBFE] text-sm font-semibold transition-colors"
          >
            {copy.switchToDineInBtn}
          </button>
        </div>
      ) : (
        <AnimatePresence mode="wait">
          {waiterCalled ? (
            <motion.div
              key="waiter-confirmed"
              initial={{opacity: 0, scale: 0.97}}
              animate={{opacity: 1, scale: 1}}
              exit={{opacity: 0, scale: 0.97}}
              transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
              className="bg-[#EFF6FF] border border-[#2563EB] rounded-2xl p-6 text-center space-y-5 shadow-sm"
            >
              <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
                <motion.span
                  animate={{scale: [1, 1.28, 1], opacity: [0.5, 0, 0.5]}}
                  transition={{duration: 2, repeat: Infinity, ease: 'easeInOut'}}
                  className="absolute inset-0 rounded-full bg-[#93C5FD]"
                />
                <div className="relative w-16 h-16 rounded-full bg-[#2563EB] text-white flex items-center justify-center shadow-md">
                  <BellRing className="w-8 h-8" />
                </div>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-[#1E3A8A] leading-snug">
                  {copy.waiterSentPrefix} {copy.tablePrefix} {tableNumber}
                </h3>
                {selectedRequests.length > 0 && (
                  <p className="text-xs text-[#475569]">
                    <span className="font-semibold text-[#1E3A8A]">
                      {copy.waiterRequestedItems}{' '}
                    </span>
                    {selectedRequests
                      .map((id) => getWaiterRequestLabel(id, lang))
                      .join(' · ')}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={onCancelWaiter}
                className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-white hover:bg-[#DBEAFE] text-[#1E3A8A] border border-[#BFDBFE] text-sm font-bold transition-colors"
              >
                {copy.cancelWaiterBtn}
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="waiter-form"
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              exit={{opacity: 0}}
              transition={{duration: 0.16}}
              className="space-y-4"
            >
              <section className="bg-white border border-[#E2E8F0] rounded-2xl p-4 space-y-3">
                <div>
                  <h3 className="text-sm font-bold text-[#0F172A]">
                    {copy.quickRequestTitle}
                  </h3>
                  <p className="text-xs text-[#475569] mt-0.5">
                    {copy.quickRequestHint}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  {WAITER_REQUESTS.map((req) => {
                    const selected = selectedRequests.includes(req.id);
                    return (
                      <button
                        key={req.id}
                        type="button"
                        onClick={() => onToggleRequest(req.id)}
                        className={`w-full min-h-[56px] px-3.5 py-3 rounded-xl border transition-all flex items-center gap-3 text-left ${
                          selected
                            ? 'bg-[#EFF6FF] border-[#2563EB]'
                            : 'bg-white border-[#E2E8F0] hover:border-[#BFDBFE] hover:bg-[#F8FAFC]'
                        }`}
                      >
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            selected
                              ? 'bg-[#2563EB] text-white'
                              : 'bg-[#EFF6FF] text-[#1E3A8A]'
                          }`}
                        >
                          {REQUEST_ICON_MAP[req.id]}
                        </div>
                        <span
                          className={`flex-1 text-sm font-semibold ${
                            selected ? 'text-[#1E3A8A]' : 'text-[#0F172A]'
                          }`}
                        >
                          {req.label[lang]}
                        </span>
                        <span
                          className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                            selected
                              ? 'bg-[#2563EB] border-[#2563EB] text-white'
                              : 'bg-white border-[#BFDBFE]'
                          }`}
                        >
                          {selected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              <button
                type="button"
                onClick={onCallWaiter}
                className="w-full min-h-[52px] px-4 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1E3A8A] active:scale-[0.99] text-white text-sm font-bold transition-all shadow-sm flex items-center justify-center gap-2"
              >
                <BellRing className="w-5 h-5" />
                <span>{copy.callWaiterBtn}</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
};
