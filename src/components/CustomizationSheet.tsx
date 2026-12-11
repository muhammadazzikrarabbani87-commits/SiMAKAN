import React, {useEffect, useState} from 'react';
import {Check, Minus, Plus, X} from 'lucide-react';
import {motion, AnimatePresence} from 'motion/react';
import {
  ADDON_OPTIONS,
  ALLERGY_NOTES,
  SPICE_LEVELS,
  UI_COPY,
  calculateUnitPrice,
  formatRupiah,
} from '../data/simakanData';
import {
  AddonId,
  AllergyNoteId,
  CustomizationSelection,
  Language,
  MenuItem,
  SpiceLevelId,
} from '../types';
import {MenuThumbnail} from './MenuIllustration';

interface CustomizationSheetProps {
  item: MenuItem | null;
  lang: Language;
  onClose: () => void;
  onAddToCart: (
    item: MenuItem,
    quantity: number,
    customization: CustomizationSelection,
  ) => void;
}

export const CustomizationSheet: React.FC<CustomizationSheetProps> = ({
  item,
  lang,
  onClose,
  onAddToCart,
}) => {
  const [spiceLevel, setSpiceLevel] = useState<SpiceLevelId>('non-spicy');
  const [allergyNotes, setAllergyNotes] = useState<AllergyNoteId[]>([]);
  const [addons, setAddons] = useState<AddonId[]>([]);
  const [note, setNote] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (item) {
      setSpiceLevel('non-spicy');
      setAllergyNotes([]);
      setAddons([]);
      setNote('');
      setQuantity(1);
    }
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  const copy = UI_COPY[lang];

  const toggleAllergy = (id: AllergyNoteId) => {
    setAllergyNotes((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id],
    );
  };

  const toggleAddon = (id: AddonId) => {
    setAddons((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id],
    );
  };

  const unitPrice = item ? calculateUnitPrice(item.price, addons) : 0;
  const totalPrice = unitPrice * quantity;

  const handleConfirm = () => {
    if (!item) return;
    onAddToCart(item, quantity, {
      spiceLevel,
      allergyNotes,
      addons,
      note: note.trim(),
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {item && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={item.name[lang]}
        >
          {/* Backdrop */}
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.18}}
            onClick={onClose}
            className="fixed inset-0 bg-[#0F172A]/45 backdrop-blur-[2px]"
          />

          {/* Sheet Container */}
          <motion.div
            initial={{y: '100%'}}
            animate={{y: 0}}
            exit={{y: '100%'}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="relative z-10 w-full max-w-[430px] max-h-[88dvh] bg-white rounded-t-3xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Drag Handle */}
            <div className="pt-3 pb-1 flex justify-center shrink-0">
              <div className="w-10 h-1.5 rounded-full bg-[#BFDBFE]" />
            </div>

            {/* Item Summary Header */}
            <div className="px-4 pb-3 pt-1 border-b border-[#E2E8F0] flex items-start gap-3 shrink-0">
              <MenuThumbnail
                imageUrl={item.imageUrl}
                svgType={item.svgType}
                alt={item.name[lang]}
                className="w-20 h-20 rounded-xl shrink-0 border border-[#E2E8F0]"
              />
              <div className="flex-1 min-w-0">
                <h2 className="text-base font-bold text-[#0F172A] leading-snug">
                  {item.name[lang]}
                </h2>
                <p className="text-xs text-[#475569] mt-0.5 line-clamp-2">
                  {item.description[lang]}
                </p>
                <p className="text-sm font-bold text-[#2563EB] mt-1.5 tabular-nums">
                  {formatRupiah(item.price)}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={copy.closeModal}
                className="min-w-[44px] min-h-[44px] -mr-2 -mt-1 flex items-center justify-center rounded-full text-[#475569] hover:bg-[#EFF6FF] hover:text-[#1E3A8A] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Customization Sections */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5">
              {/* 1. Spice Level (Single-select) */}
              <section>
                <h3 className="text-sm font-bold text-[#0F172A] mb-2.5">
                  {copy.spiceLevelTitle}
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {SPICE_LEVELS.map((option) => {
                    const selected = spiceLevel === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setSpiceLevel(option.id)}
                        className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold border transition-all flex items-center justify-center text-center ${
                          selected
                            ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-sm'
                            : 'bg-[#EFF6FF] text-[#1E3A8A] border-[#BFDBFE] hover:bg-[#DBEAFE]'
                        }`}
                      >
                        {option.label[lang]}
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* 2. Allergy & Dietary Notes (Multi-select with check icon) */}
              <section>
                <h3 className="text-sm font-bold text-[#0F172A] mb-2.5">
                  {copy.allergyTitle}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {ALLERGY_NOTES.map((option) => {
                    const selected = allergyNotes.includes(option.id);
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => toggleAllergy(option.id)}
                        className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all inline-flex items-center gap-1.5 ${
                          selected
                            ? 'bg-[#DBEAFE] text-[#1E3A8A] border-[#2563EB]'
                            : 'bg-white text-[#475569] border-[#E2E8F0] hover:border-[#BFDBFE] hover:bg-[#EFF6FF]'
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-md flex items-center justify-center border transition-colors ${
                            selected
                              ? 'bg-[#2563EB] border-[#2563EB] text-white'
                              : 'bg-[#F8FAFC] border-[#BFDBFE]'
                          }`}
                        >
                          {selected && <Check className="w-3 h-3 stroke-[3]" />}
                        </span>
                        <span>{option.label[lang]}</span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* 3. Toppings / Add-ons (Multi-select checkbox rows) */}
              <section>
                <h3 className="text-sm font-bold text-[#0F172A] mb-2.5">
                  {copy.addonsTitle}
                </h3>
                <div className="space-y-2">
                  {ADDON_OPTIONS.map((addon) => {
                    const checked = addons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={`w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border transition-all flex items-center justify-between text-left ${
                          checked
                            ? 'bg-[#EFF6FF] border-[#2563EB]'
                            : 'bg-white border-[#E2E8F0] hover:border-[#BFDBFE]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors shrink-0 ${
                              checked
                                ? 'bg-[#2563EB] border-[#2563EB] text-white'
                                : 'bg-white border-[#BFDBFE]'
                            }`}
                          >
                            {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </span>
                          <span
                            className={`text-sm font-medium ${
                              checked ? 'text-[#1E3A8A] font-semibold' : 'text-[#0F172A]'
                            }`}
                          >
                            {addon.label[lang]}
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-[#2563EB] tabular-nums shrink-0 ml-2">
                          +{formatRupiah(addon.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* 4. Optional Note (1-line input) */}
              <section>
                <label
                  htmlFor="custom-optional-note"
                  className="block text-sm font-bold text-[#0F172A] mb-2"
                >
                  {copy.optionalNoteTitle}
                </label>
                <input
                  id="custom-optional-note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  maxLength={80}
                  placeholder={copy.optionalNotePlaceholder}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm text-[#0F172A] placeholder:text-[#475569]/70 focus:outline-none focus:border-[#2563EB] focus:bg-white transition-colors"
                />
              </section>
            </div>

            {/* Pinned Footer: Quantity & Add to Cart CTA */}
            <div className="p-4 border-t border-[#E2E8F0] bg-white flex items-center gap-3 shrink-0">
              <div className="flex items-center bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl p-0.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                  className="w-10 h-10 flex items-center justify-center rounded-lg text-[#1E3A8A] hover:bg-[#DBEAFE] disabled:opacity-40 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center text-sm font-bold text-[#0F172A] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-10 h-10 flex items-center justify-center rounded-lg text-[#1E3A8A] hover:bg-[#DBEAFE] transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleConfirm}
                className="flex-1 min-h-[48px] px-4 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1E3A8A] active:scale-[0.99] text-white text-sm font-bold transition-all shadow-sm flex items-center justify-center text-center tabular-nums"
              >
                {copy.addToCartBtn} - {formatRupiah(totalPrice)}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
