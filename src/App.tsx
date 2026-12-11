import React, {useEffect, useMemo, useState} from 'react';
import {
  Bell,
  ChevronDown,
  ChevronRight,
  MapPin,
  ReceiptText,
  Search,
  ShoppingBag,
  Utensils,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import {
  CATEGORY_OPTIONS,
  MENU_ITEMS,
  TABLE_NUMBERS,
  UI_COPY,
  calculateUnitPrice,
  formatRupiah,
} from './data/simakanData';
import {
  CartItem,
  CustomizationSelection,
  Language,
  MenuCategory,
  MenuItem,
  OrderMode,
  OrderRecord,
  PaymentMethodId,
  TabId,
  WaiterRequestId,
} from './types';
import {MenuThumbnail} from './components/MenuIllustration';
import {CustomizationSheet} from './components/CustomizationSheet';
import {CheckoutModal} from './components/CheckoutModal';
import {CallWaiterView} from './components/CallWaiterView';
import {OrderTrackingView} from './components/OrderTrackingView';

const STORAGE_KEYS = {
  lang: 'simakan_lang',
  mode: 'simakan_mode',
  table: 'simakan_table',
  address: 'simakan_address',
  landmark: 'simakan_landmark',
  cart: 'simakan_cart',
  order: 'simakan_active_order',
};

function loadInitial<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(() =>
    loadInitial<Language>(STORAGE_KEYS.lang, 'id'),
  );
  const [orderMode, setOrderMode] = useState<OrderMode>(() =>
    loadInitial<OrderMode>(STORAGE_KEYS.mode, 'dine-in'),
  );
  const [tableNumber, setTableNumber] = useState<string>(() =>
    loadInitial<string>(STORAGE_KEYS.table, '05'),
  );
  const [deliveryAddress, setDeliveryAddress] = useState<string>(() =>
    loadInitial<string>(STORAGE_KEYS.address, 'Jl. Melati No. 12, Bintaro'),
  );
  const [deliveryLandmark, setDeliveryLandmark] = useState<string>(() =>
    loadInitial<string>(STORAGE_KEYS.landmark, ''),
  );

  const [activeTab, setActiveTab] = useState<TabId>('menu');
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [cart, setCart] = useState<CartItem[]>(() =>
    loadInitial<CartItem[]>(STORAGE_KEYS.cart, []),
  );
  const [activeOrder, setActiveOrder] = useState<OrderRecord | null>(() =>
    loadInitial<OrderRecord | null>(STORAGE_KEYS.order, null),
  );

  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const [waiterRequests, setWaiterRequests] = useState<WaiterRequestId[]>([]);
  const [waiterCalled, setWaiterCalled] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(lang));
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.mode, JSON.stringify(orderMode));
  }, [orderMode]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.table, JSON.stringify(tableNumber));
  }, [tableNumber]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.address, JSON.stringify(deliveryAddress));
  }, [deliveryAddress]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.landmark, JSON.stringify(deliveryLandmark));
  }, [deliveryLandmark]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.order, JSON.stringify(activeOrder));
  }, [activeOrder]);

  const copy = UI_COPY[lang];

  const filteredMenu = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCat =
        selectedCategory === 'all' || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      return (
        item.name[lang].toLowerCase().includes(query) ||
        item.description[lang].toLowerCase().includes(query)
      );
    });
  }, [selectedCategory, searchQuery, lang]);

  const cartItemCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const cartSubtotal = useMemo(
    () =>
      cart.reduce((sum, cartItem) => {
        const menu = MENU_ITEMS.find((m) => m.id === cartItem.menuItemId);
        if (!menu) return sum;
        return (
          sum +
          calculateUnitPrice(menu.price, cartItem.customization.addons) *
            cartItem.quantity
        );
      }, 0),
    [cart],
  );

  const activeOrderBadgeCount = activeOrder && activeOrder.stage < 4 ? 1 : 0;

  const handleAddToCart = (
    menuItem: MenuItem,
    quantity: number,
    customization: CustomizationSelection,
  ) => {
    const signature = JSON.stringify({
      id: menuItem.id,
      spice: customization.spiceLevel,
      allergies: [...customization.allergyNotes].sort(),
      addons: [...customization.addons].sort(),
      note: customization.note,
    });

    setCart((prev) => {
      const existingIndex = prev.findIndex((entry) => {
        const entrySig = JSON.stringify({
          id: entry.menuItemId,
          spice: entry.customization.spiceLevel,
          allergies: [...entry.customization.allergyNotes].sort(),
          addons: [...entry.customization.addons].sort(),
          note: entry.customization.note,
        });
        return entrySig === signature;
      });

      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }

      return [
        ...prev,
        {
          cartItemId: `${menuItem.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          menuItemId: menuItem.id,
          quantity,
          customization,
        },
      ];
    });
  };

  const handleUpdateCartQuantity = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? {...item, quantity: item.quantity + delta}
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const handleConfirmPayment = (paymentMethod: PaymentMethodId) => {
    const deliveryFee = orderMode === 'delivery' ? 10000 : 0;
    const orderNumber = Math.floor(104 + Math.random() * 890);

    const newOrder: OrderRecord = {
      id: `#SMK-${orderNumber}`,
      createdAt: new Date().toISOString(),
      mode: orderMode,
      tableNumber,
      deliveryAddress: deliveryAddress.trim(),
      deliveryLandmark: deliveryLandmark.trim(),
      items: cart,
      subtotal: cartSubtotal,
      deliveryFee,
      total: cartSubtotal + deliveryFee,
      paymentMethod,
      stage: 1,
    };

    setActiveOrder(newOrder);
    setCart([]);
    setIsCheckoutOpen(false);
    setActiveTab('orders');
  };

  const handleAdvanceOrderStage = () => {
    setActiveOrder((prev) => {
      if (!prev || prev.stage >= 4) return prev;
      return {...prev, stage: (prev.stage + 1) as 1 | 2 | 3 | 4};
    });
  };

  const handleStartNewOrder = () => {
    setActiveOrder(null);
    setActiveTab('menu');
  };

  const handleToggleWaiterRequest = (id: WaiterRequestId) => {
    setWaiterRequests((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleModeChange = (mode: OrderMode) => {
    setOrderMode(mode);
    if (mode === 'delivery') {
      setWaiterCalled(false);
    }
  };

  return (
    <div className="min-h-dvh w-full bg-[#E5ECF6] flex justify-center">
      {/* Smartphone Frame (max-width 430px centered on desktop) */}
      <div className="relative w-full max-w-[430px] min-h-dvh bg-[#F8FAFC] md:my-5 md:min-h-[calc(100dvh-2.5rem)] md:rounded-[28px] md:border md:border-[#BFDBFE] md:shadow-xl flex flex-col overflow-x-clip">
        {/* Sticky Top Brand Bar */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] px-4 py-2.5 md:rounded-t-[28px]">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h1 className="text-xl font-extrabold tracking-tight text-[#1E3A8A] leading-none font-[var(--font-display)]">
                SiMAKAN
              </h1>
              <p className="text-[11px] font-medium text-[#475569] mt-1 truncate">
                {copy.brandSubtitle}
              </p>
            </div>

            {/* Bilingual Language Switcher [ ID | EN ] */}
            <div
              className="inline-flex items-center p-0.5 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] shrink-0"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => setLang('id')}
                className={`min-w-[40px] min-h-[34px] px-3 rounded-full text-xs font-bold transition-all ${
                  lang === 'id'
                    ? 'bg-[#2563EB] text-white shadow-xs'
                    : 'text-[#1E3A8A] hover:bg-[#DBEAFE]'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`min-w-[40px] min-h-[34px] px-3 rounded-full text-xs font-bold transition-all ${
                  lang === 'en'
                    ? 'bg-[#2563EB] text-white shadow-xs'
                    : 'text-[#1E3A8A] hover:bg-[#DBEAFE]'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </header>

        {/* Service Mode Switcher + Table / Address Controls */}
        <section className="bg-white border-b border-[#E2E8F0] px-4 py-3 space-y-3">
          {/* Segmented Toggle: Dine-In vs Delivery */}
          <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE]">
            <button
              type="button"
              onClick={() => handleModeChange('dine-in')}
              className={`min-h-[40px] px-3 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${
                orderMode === 'dine-in'
                  ? 'bg-[#2563EB] text-white shadow-xs'
                  : 'text-[#1E3A8A] hover:bg-[#DBEAFE]'
              }`}
            >
              <UtensilsCrossed className="w-3.5 h-3.5 shrink-0" />
              <span>{copy.modeDineIn}</span>
            </button>
            <button
              type="button"
              onClick={() => handleModeChange('delivery')}
              className={`min-h-[40px] px-3 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${
                orderMode === 'delivery'
                  ? 'bg-[#2563EB] text-white shadow-xs'
                  : 'text-[#1E3A8A] hover:bg-[#DBEAFE]'
              }`}
            >
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>{copy.modeDelivery}</span>
            </button>
          </div>

          {orderMode === 'dine-in' ? (
            <div className="flex items-center justify-between gap-3 bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl px-3.5 py-2">
              <label
                htmlFor="table-select"
                className="text-xs font-bold text-[#1E3A8A] shrink-0"
              >
                {copy.tableLabel}
              </label>
              <div className="relative flex-1 max-w-[160px]">
                <select
                  id="table-select"
                  value={tableNumber}
                  onChange={(e) => setTableNumber(e.target.value)}
                  className="w-full min-h-[38px] appearance-none bg-white border border-[#BFDBFE] rounded-lg pl-3 pr-8 text-xs font-bold text-[#1E3A8A] focus:outline-none focus:border-[#2563EB] tabular-nums"
                >
                  {TABLE_NUMBERS.map((num) => (
                    <option key={num} value={num}>
                      {copy.tablePrefix} {num}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-[#2563EB] pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          ) : (
            <div className="space-y-2 bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl p-3">
              <div>
                <label
                  htmlFor="delivery-address"
                  className="block text-[11px] font-bold text-[#1E3A8A] mb-1"
                >
                  {copy.deliveryAddressLabel}
                </label>
                <input
                  id="delivery-address"
                  type="text"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder={copy.deliveryAddressPlaceholder}
                  className="w-full min-h-[40px] px-3 py-1.5 rounded-lg bg-white border border-[#BFDBFE] text-xs font-medium text-[#0F172A] placeholder:text-[#475569]/70 focus:outline-none focus:border-[#2563EB]"
                />
              </div>
              <div>
                <label
                  htmlFor="delivery-landmark"
                  className="block text-[11px] font-bold text-[#1E3A8A] mb-1"
                >
                  {copy.deliveryLandmarkLabel}
                </label>
                <input
                  id="delivery-landmark"
                  type="text"
                  value={deliveryLandmark}
                  onChange={(e) => setDeliveryLandmark(e.target.value)}
                  placeholder={copy.deliveryLandmarkPlaceholder}
                  className="w-full min-h-[40px] px-3 py-1.5 rounded-lg bg-white border border-[#BFDBFE] text-xs font-medium text-[#0F172A] placeholder:text-[#475569]/70 focus:outline-none focus:border-[#2563EB]"
                />
              </div>
              <p className="text-[11px] font-medium text-[#475569] pt-0.5">
                {copy.dineInOnlyNotice}
              </p>
            </div>
          )}
        </section>

        {/* Main Scrollable Viewport */}
        <main className="flex-1">
          {activeTab === 'menu' && (
            <div className={cartItemCount > 0 ? 'pb-36' : 'pb-24'}>
              {/* Search Bar & Category Filter Pills */}
              <div className="px-4 pt-3 pb-2 space-y-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#2563EB] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={copy.searchPlaceholder}
                    className="w-full min-h-[44px] pl-10 pr-10 py-2 rounded-xl bg-white border border-[#E2E8F0] text-sm text-[#0F172A] placeholder:text-[#475569] focus:outline-none focus:border-[#2563EB] shadow-2xs"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label={copy.clearSearch}
                      className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-[#475569] hover:text-[#1E3A8A] absolute right-1.5 top-1/2 -translate-y-1/2"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Horizontal Category Filter */}
                <div
                  className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
                  role="tablist"
                  aria-label="Menu categories"
                >
                  {CATEGORY_OPTIONS.map((cat) => {
                    const active = selectedCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap shrink-0 border ${
                          active
                            ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-xs'
                            : 'bg-white text-[#1E3A8A] border-[#BFDBFE] hover:bg-[#EFF6FF]'
                        }`}
                      >
                        {cat.label[lang]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Menu Catalog List */}
              {filteredMenu.length === 0 ? (
                <div className="px-4 pt-4">
                  <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 text-center space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center mx-auto">
                      <Search className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <h2 className="text-sm font-bold text-[#0F172A]">
                        {copy.emptySearchTitle}
                      </h2>
                      <p className="text-xs text-[#475569]">
                        {copy.emptySearchSubtitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedCategory('all');
                      }}
                      className="min-h-[44px] px-5 py-2 rounded-xl bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1E3A8A] border border-[#BFDBFE] text-xs font-bold transition-colors"
                    >
                      {copy.resetFilterBtn}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="px-4 pt-1 space-y-3">
                  {filteredMenu.map((item) => (
                    <article
                      key={item.id}
                      onClick={() => setCustomizingItem(item)}
                      className="bg-white border border-[#E2E8F0] hover:border-[#BFDBFE] rounded-2xl p-3 shadow-2xs transition-all cursor-pointer flex items-center gap-3 active:scale-[0.99]"
                    >
                      <MenuThumbnail
                        imageUrl={item.imageUrl}
                        svgType={item.svgType}
                        alt={item.name[lang]}
                        className="w-24 h-24 rounded-xl shrink-0 border border-[#E2E8F0]"
                      />

                      <div className="flex-1 min-w-0 flex flex-col justify-between min-h-[96px]">
                        <div>
                          <h2 className="text-sm font-bold text-[#0F172A] leading-snug line-clamp-2">
                            {item.name[lang]}
                          </h2>
                          <p className="text-xs text-[#475569] mt-1 truncate">
                            {item.description[lang]}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-2 mt-2 pt-1">
                          <span className="text-sm font-bold text-[#1E3A8A] tabular-nums">
                            {formatRupiah(item.price)}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setCustomizingItem(item);
                            }}
                            className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#2563EB] hover:bg-[#1E3A8A] text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
                          >
                            {copy.addBtn}
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'orders' && (
            <OrderTrackingView
              lang={lang}
              activeOrder={activeOrder}
              onAdvanceStage={handleAdvanceOrderStage}
              onStartNewOrder={handleStartNewOrder}
              onBrowseMenu={() => setActiveTab('menu')}
            />
          )}

          {activeTab === 'waiter' && (
            <CallWaiterView
              lang={lang}
              orderMode={orderMode}
              tableNumber={tableNumber}
              selectedRequests={waiterRequests}
              waiterCalled={waiterCalled}
              onToggleRequest={handleToggleWaiterRequest}
              onCallWaiter={() => setWaiterCalled(true)}
              onCancelWaiter={() => setWaiterCalled(false)}
              onSwitchToDineIn={() => handleModeChange('dine-in')}
            />
          )}
        </main>

        {/* Floating Cart Bar (#1E3A8A) above Bottom Navigation Bar */}
        {activeTab === 'menu' && cartItemCount > 0 && (
          <div className="fixed bottom-[72px] left-1/2 -translate-x-1/2 w-full max-w-[430px] px-4 z-30 pointer-events-none">
            <button
              type="button"
              onClick={() => setIsCheckoutOpen(true)}
              className="pointer-events-auto w-full min-h-[52px] px-4 py-3 rounded-2xl bg-[#1E3A8A] hover:bg-[#172554] active:scale-[0.99] text-white shadow-lg flex items-center justify-between gap-3 transition-all"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-xl bg-[#2563EB] flex items-center justify-center shrink-0">
                  <ShoppingBag className="w-4 h-4 text-white" />
                </span>
                <div className="text-left min-w-0">
                  <p className="text-xs text-[#DBEAFE] font-medium tabular-nums">
                    {cartItemCount} {copy.itemsCountLabel}
                  </p>
                  <p className="text-sm font-bold text-white tabular-nums leading-tight">
                    {formatRupiah(cartSubtotal)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 text-xs font-bold text-white shrink-0">
                <span>{copy.viewCart}</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </button>
          </div>
        )}

        {/* Fixed 3-Item Bottom Navigation Bar */}
        <nav
          className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 bg-white/95 backdrop-blur-md border-t border-[#E2E8F0] md:rounded-b-[28px]"
          aria-label="Main navigation"
        >
          <div className="grid grid-cols-3 h-16">
            {/* 1. Menu */}
            <button
              type="button"
              onClick={() => setActiveTab('menu')}
              className={`flex flex-col items-center justify-center gap-1 transition-colors ${
                activeTab === 'menu'
                  ? 'text-[#2563EB]'
                  : 'text-[#475569] hover:text-[#1E3A8A]'
              }`}
            >
              <Utensils className="w-5 h-5" />
              <span className="text-[11px] font-bold leading-none whitespace-nowrap">
                {copy.navMenu}
              </span>
            </button>

            {/* 2. Orders / Pesanan */}
            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className={`relative flex flex-col items-center justify-center gap-1 transition-colors ${
                activeTab === 'orders'
                  ? 'text-[#2563EB]'
                  : 'text-[#475569] hover:text-[#1E3A8A]'
              }`}
            >
              <div className="relative">
                <ReceiptText className="w-5 h-5" />
                {activeOrderBadgeCount > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#2563EB] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {activeOrderBadgeCount}
                  </span>
                )}
              </div>
              <span className="text-[11px] font-bold leading-none whitespace-nowrap">
                {copy.navOrders}
              </span>
            </button>

            {/* 3. Call Waiter / Panggil Waiter */}
            <button
              type="button"
              onClick={() => setActiveTab('waiter')}
              className={`flex flex-col items-center justify-center gap-1 transition-colors ${
                orderMode === 'delivery'
                  ? 'text-[#475569]/55'
                  : activeTab === 'waiter'
                    ? 'text-[#2563EB]'
                    : 'text-[#475569] hover:text-[#1E3A8A]'
              }`}
            >
              <Bell className="w-5 h-5" />
              <span className="text-[11px] font-bold leading-none whitespace-nowrap">
                {copy.navWaiter}
              </span>
            </button>
          </div>
        </nav>

        {/* Bottom-Sheet Customization Modal */}
        <CustomizationSheet
          item={customizingItem}
          lang={lang}
          onClose={() => setCustomizingItem(null)}
          onAddToCart={handleAddToCart}
        />

        {/* Checkout Multi-Payment Modal */}
        <CheckoutModal
          isOpen={isCheckoutOpen}
          lang={lang}
          orderMode={orderMode}
          tableNumber={tableNumber}
          deliveryAddress={deliveryAddress}
          deliveryLandmark={deliveryLandmark}
          cart={cart}
          onClose={() => setIsCheckoutOpen(false)}
          onUpdateQuantity={handleUpdateCartQuantity}
          onRemoveItem={handleRemoveCartItem}
          onConfirmPayment={handleConfirmPayment}
        />
      </div>
    </div>
  );
}
