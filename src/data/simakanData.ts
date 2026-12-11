import {
  AddonId,
  AllergyNoteId,
  BilingualText,
  Language,
  MenuCategory,
  MenuItem,
  PaymentMethodId,
  SpiceLevelId,
  WaiterRequestId,
} from '../types';

export function formatRupiah(amount: number): string {
  return `Rp${amount.toLocaleString('id-ID')}`;
}

export const DELIVERY_FEE = 10000;

export const TABLE_NUMBERS = Array.from({length: 20}, (_, i) =>
  String(i + 1).padStart(2, '0'),
);

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'nasi-goreng-spesial',
    category: 'main',
    name: {
      id: 'Nasi Goreng Spesial SiMAKAN',
      en: 'Nasi Goreng Spesial SiMAKAN',
    },
    description: {
      id: 'Nasi goreng rempah khas dengan telur mata sapi dan acar segar',
      en: 'Signature spiced fried rice topped with sunny-side-up egg and fresh pickles',
    },
    price: 32000,
    imageUrl: '/src/assets/images/menu_nasi_goreng_1796973153105.jpg',
    svgType: 'generic-dish',
  },
  {
    id: 'ayam-bakar-madu',
    category: 'main',
    name: {
      id: 'Ayam Bakar Madu Sambal Terpisah',
      en: 'Ayam Bakar Madu Sambal Terpisah',
    },
    description: {
      id: 'Ayam panggang bumbu madu karamel dengan lalapan dan sambal terpisah',
      en: 'Caramelized honey-glazed grilled chicken with fresh greens and side chili paste',
    },
    price: 38000,
    imageUrl: '/src/assets/images/menu_ayam_bakar_1796973153655.jpg',
    svgType: 'generic-dish',
  },
  {
    id: 'mie-nyemek-komplit',
    category: 'main',
    name: {
      id: 'Mie Nyemek Komplit',
      en: 'Mie Nyemek Komplit',
    },
    description: {
      id: 'Mie kuah kental gurih dengan suwiran ayam, sayuran, dan bakso',
      en: 'Savory thick-broth noodles with shredded chicken, vegetables, and meatballs',
    },
    price: 28000,
    imageUrl: '/src/assets/images/menu_mie_nyemek_1796973153950.jpg',
    svgType: 'generic-dish',
  },
  {
    id: 'sate-ayam-kacang',
    category: 'main',
    name: {
      id: 'Sate Ayam Bumbu Kacang (10 Tusuk)',
      en: 'Sate Ayam Bumbu Kacang (10 Skewers)',
    },
    description: {
      id: 'Sate ayam panggang lembut dengan saus kacang gurih dan lontong',
      en: 'Tender grilled chicken skewers served with rich peanut sauce and rice cakes',
    },
    price: 35000,
    imageUrl: '/src/assets/images/menu_sate_ayam_1796973154118.jpg',
    svgType: 'generic-dish',
  },
  {
    id: 'es-teh-lemon',
    category: 'beverage',
    name: {
      id: 'Es Teh Lemon Segar',
      en: 'Es Teh Lemon Segar',
    },
    description: {
      id: 'Teh seduh dingin dengan perasan lemon segar',
      en: 'Chilled brewed tea infused with fresh-squeezed lemon',
    },
    price: 12000,
    svgType: 'lemon-tea',
  },
  {
    id: 'es-kopi-susu',
    category: 'beverage',
    name: {
      id: 'Es Kopi Susu Gula Aren',
      en: 'Es Kopi Susu Gula Aren',
    },
    description: {
      id: 'Kopi espresso lokal dengan susu segar dan gula aren asli',
      en: 'Local espresso blend with fresh milk and organic palm sugar',
    },
    price: 18000,
    imageUrl: '/src/assets/images/menu_kopi_susu_1796973156212.jpg',
    svgType: 'generic-dish',
  },
  {
    id: 'jus-alpukat-cokelat',
    category: 'beverage',
    name: {
      id: 'Jus Alpukat Cokelat',
      en: 'Jus Alpukat Cokelat',
    },
    description: {
      id: 'Jus alpukat mentega kental dengan saus cokelat klasik',
      en: 'Creamy avocado smoothie drizzled with classic chocolate syrup',
    },
    price: 20000,
    svgType: 'avocado-choco',
  },
  {
    id: 'kentang-goreng-renyah',
    category: 'snack',
    name: {
      id: 'Kentang Goreng Renyah',
      en: 'Kentang Goreng Renyah',
    },
    description: {
      id: 'Potongan kentang goreng renyah di luar lembut di dalam',
      en: 'Crispy golden french fries served warm',
    },
    price: 18000,
    svgType: 'french-fries',
  },
  {
    id: 'tahu-lada-garam',
    category: 'snack',
    name: {
      id: 'Tahu Lada Garam',
      en: 'Tahu Lada Garam',
    },
    description: {
      id: 'Tahu krispi tumis bawang putih, cabai, dan lada garam',
      en: 'Crispy tofu tossed with garlic, chili, salt, and pepper',
    },
    price: 16000,
    imageUrl: '/src/assets/images/menu_tahu_lada_garam_1796973155067.jpg',
    svgType: 'generic-dish',
  },
];

export const CATEGORY_OPTIONS: {id: MenuCategory; label: BilingualText}[] = [
  {id: 'all', label: {id: 'Semua', en: 'All'}},
  {id: 'main', label: {id: 'Makanan Utama', en: 'Main Course'}},
  {id: 'beverage', label: {id: 'Minuman', en: 'Beverages'}},
  {id: 'snack', label: {id: 'Camilan', en: 'Snacks'}},
];

export const SPICE_LEVELS: {id: SpiceLevelId; label: BilingualText}[] = [
  {id: 'non-spicy', label: {id: 'Tidak Pedas', en: 'Non-Spicy'}},
  {id: 'medium', label: {id: 'Sedang', en: 'Medium'}},
  {id: 'spicy', label: {id: 'Pedas', en: 'Spicy'}},
  {id: 'extra-spicy', label: {id: 'Ekstra Pedas', en: 'Extra Spicy'}},
];

export const ALLERGY_NOTES: {id: AllergyNoteId; label: BilingualText}[] = [
  {id: 'nut-free', label: {id: 'Tanpa Kacang', en: 'Nut-Free'}},
  {id: 'seafood-free', label: {id: 'Tanpa Seafood', en: 'Seafood-Free'}},
  {id: 'dairy-free', label: {id: 'Tanpa Susu', en: 'Dairy-Free'}},
  {id: 'no-msg', label: {id: 'Tanpa MSG', en: 'No MSG'}},
];

export const ADDON_OPTIONS: {
  id: AddonId;
  label: BilingualText;
  price: number;
}[] = [
  {id: 'extra-egg', label: {id: 'Ekstra Telur', en: 'Extra Egg'}, price: 5000},
  {id: 'extra-cheese', label: {id: 'Ekstra Keju', en: 'Extra Cheese'}, price: 7000},
  {id: 'extra-chicken', label: {id: 'Ekstra Ayam', en: 'Extra Chicken'}, price: 10000},
  {id: 'extra-rice', label: {id: 'Nasi Tambah', en: 'Extra Rice'}, price: 5000},
];

export const PAYMENT_METHODS: {
  id: PaymentMethodId;
  title: BilingualText;
  subtitle: BilingualText;
}[] = [
  {
    id: 'qris',
    title: {id: 'QRIS', en: 'QRIS'},
    subtitle: {id: 'Scan Instan', en: 'Instant Scan'},
  },
  {
    id: 'ewallet',
    title: {id: 'E-Wallet', en: 'E-Wallet'},
    subtitle: {id: 'GoPay / OVO / DANA', en: 'GoPay / OVO / DANA'},
  },
  {
    id: 'va',
    title: {id: 'Transfer Virtual Account', en: 'Virtual Account Transfer'},
    subtitle: {id: 'BCA / Mandiri / BNI', en: 'BCA / Mandiri / BNI'},
  },
  {
    id: 'cash',
    title: {id: 'Bayar di Kasir / Tunai', en: 'Pay at Cashier / Cash'},
    subtitle: {id: 'Bayar langsung di restoran', en: 'Settle payment directly'},
  },
];

export const WAITER_REQUESTS: {
  id: WaiterRequestId;
  label: BilingualText;
}[] = [
  {id: 'cutlery', label: {id: 'Minta Alat Makan / Tisu', en: 'Request Cutlery / Tissues'}},
  {id: 'clean', label: {id: 'Bersihkan Meja', en: 'Clean Table'}},
  {id: 'water', label: {id: 'Minta Tambahan Air / Saus', en: 'Extra Water / Sauces'}},
  {id: 'assistance', label: {id: 'Butuh Bantuan Waiter', en: 'Need Waiter Assistance'}},
];

export const UI_COPY = {
  id: {
    brandSubtitle: 'Pesan Cepat & Praktis',
    modeDineIn: 'Makan di Tempat',
    modeDelivery: 'Pesan Antar',
    tableLabel: 'Nomor Meja',
    tablePrefix: 'Meja',
    tableCapsPrefix: 'MEJA',
    deliveryAddressLabel: 'Alamat Pengiriman',
    deliveryAddressPlaceholder: 'Masukkan alamat lengkap...',
    deliveryLandmarkLabel: 'Patokan Rumah',
    deliveryLandmarkPlaceholder: 'Contoh: Pagar biru, sebelah taman',
    dineInOnlyNotice: 'Panggil Waiter khusus pelanggan Dine-In',
    searchPlaceholder: 'Cari menu favorit...',
    clearSearch: 'Hapus pencarian',
    addBtn: '+ Tambah',
    emptySearchTitle: 'Menu tidak ditemukan',
    emptySearchSubtitle: 'Coba kata kunci lain atau pilih kategori Semua.',
    resetFilterBtn: 'Reset Pencarian',
    navMenu: 'Menu',
    navOrders: 'Pesanan',
    navWaiter: 'Panggil Waiter',
    // Customization Modal
    spiceLevelTitle: 'Level Pedas',
    allergyTitle: 'Preferensi Alergi',
    addonsTitle: 'Topping / Add-ons Tambahan',
    optionalNoteTitle: 'Catatan Opsional Singkat',
    optionalNotePlaceholder: 'Contoh: Es sedikit saja, saus dipisah...',
    addToCartBtn: 'Tambah ke Keranjang',
    closeModal: 'Tutup',
    // Floating Cart & Checkout
    itemsCountLabel: 'item',
    viewCart: 'Lihat Keranjang',
    checkoutTitle: 'Ringkasan Pesanan',
    orderModeLabel: 'Mode Layanan',
    orderItemsLabel: 'Daftar Pesanan',
    removeItem: 'Hapus',
    costSummaryLabel: 'Ringkasan Biaya',
    subtotalLabel: 'Subtotal',
    deliveryFeeLabel: 'Biaya Pengiriman',
    freeLabel: 'Rp0',
    totalPaymentLabel: 'Total Bayar',
    paymentMethodLabel: 'Pilih Metode Pembayaran',
    confirmPayBtn: 'Konfirmasi & Bayar Sekarang',
    addressRequiredAlert: 'Mohon isi alamat pengiriman terlebih dahulu.',
    // Call Waiter
    yourTableLabel: 'Meja Anda',
    quickRequestTitle: 'Pilih Kebutuhan Anda',
    quickRequestHint: 'Bisa pilih lebih dari satu atau langsung panggil waiter',
    callWaiterBtn: 'Panggil Waiter Sekarang',
    waiterSentPrefix: 'Panggilan terkirim! Waiter sedang menuju ke',
    waiterRequestedItems: 'Permintaan:',
    cancelWaiterBtn: 'Batalkan Panggilan',
    waiterDeliveryOnlyTitle: 'Panggil Waiter Nonaktif',
    waiterDeliveryOnlyDesc: 'Khusus pelanggan Dine-In',
    switchToDineInBtn: 'Ganti ke Makan di Tempat',
    // Order Tracking
    noOrdersTitle: 'Belum Ada Pesanan Aktif',
    noOrdersDesc: 'Pilih menu favorit Anda untuk mulai memesan dengan cepat.',
    browseMenuBtn: 'Lihat Menu',
    orderIdLabel: 'ID Pesanan',
    paidViaLabel: 'Metode Bayar',
    trackingTitle: 'Status Pesanan Real-Time',
    stage1Title: 'Pesanan Diterima',
    stage1Desc: 'Pesanan Anda telah masuk ke sistem dapur SiMAKAN.',
    stage2Title: 'Sedang Dimasak di Dapur',
    stage2Desc: 'Tim dapur sedang menyiapkan hidangan sesuai kustomisasi Anda.',
    stage3TitleDineIn: 'Siap Disajikan',
    stage3DescDineIn: 'Hidangan siap diantar ke meja Anda.',
    stage3TitleDelivery: 'Sedang Diantar Driver Restoran',
    stage3DescDelivery: 'Driver internal SiMAKAN sedang menuju alamat Anda.',
    stage4Title: 'Pesanan Selesai',
    stage4Desc: 'Terima kasih telah memesan di SiMAKAN. Selamat menikmati!',
    stageDoneBadge: 'Selesai',
    stageActiveBadge: 'Berlangsung',
    stageQueuedBadge: 'Menunggu',
    demoAdvanceBtn: '[Mode Demo] Lanjutkan ke Tahap Berikutnya',
    orderAgainBtn: 'Buat Pesanan Baru',
  },
  en: {
    brandSubtitle: 'Fast & Easy Ordering',
    modeDineIn: 'Dine-In',
    modeDelivery: 'Delivery',
    tableLabel: 'Table Number',
    tablePrefix: 'Table',
    tableCapsPrefix: 'TABLE',
    deliveryAddressLabel: 'Delivery Address',
    deliveryAddressPlaceholder: 'Enter full delivery address...',
    deliveryLandmarkLabel: 'Landmark Note',
    deliveryLandmarkPlaceholder: 'E.g. Blue gate, next to the park',
    dineInOnlyNotice: 'Call Waiter is available for Dine-In only',
    searchPlaceholder: 'Search favorite menu...',
    clearSearch: 'Clear search',
    addBtn: '+ Add',
    emptySearchTitle: 'No menu items found',
    emptySearchSubtitle: 'Try a different keyword or select the All category.',
    resetFilterBtn: 'Reset Search',
    navMenu: 'Menu',
    navOrders: 'Orders',
    navWaiter: 'Call Waiter',
    // Customization Modal
    spiceLevelTitle: 'Spice Level',
    allergyTitle: 'Allergy & Dietary Notes',
    addonsTitle: 'Toppings / Add-ons',
    optionalNoteTitle: 'Optional Note',
    optionalNotePlaceholder: 'E.g. Less ice, sauce on the side...',
    addToCartBtn: 'Add to Cart',
    closeModal: 'Close',
    // Floating Cart & Checkout
    itemsCountLabel: 'items',
    viewCart: 'View Cart',
    checkoutTitle: 'Order Summary',
    orderModeLabel: 'Service Mode',
    orderItemsLabel: 'Order Items',
    removeItem: 'Remove',
    costSummaryLabel: 'Payment Summary',
    subtotalLabel: 'Subtotal',
    deliveryFeeLabel: 'Delivery Fee',
    freeLabel: 'Rp0',
    totalPaymentLabel: 'Total Payment',
    paymentMethodLabel: 'Select Payment Method',
    confirmPayBtn: 'Confirm & Pay Now',
    addressRequiredAlert: 'Please enter a delivery address first.',
    // Call Waiter
    yourTableLabel: 'Your Table',
    quickRequestTitle: 'Quick Requests',
    quickRequestHint: 'Select one or more requests, or call a waiter directly',
    callWaiterBtn: 'Call Waiter Now',
    waiterSentPrefix: 'Request sent! A waiter is heading to',
    waiterRequestedItems: 'Requested:',
    cancelWaiterBtn: 'Cancel Request',
    waiterDeliveryOnlyTitle: 'Call Waiter Unavailable',
    waiterDeliveryOnlyDesc: 'Available for Dine-In only',
    switchToDineInBtn: 'Switch to Dine-In',
    // Order Tracking
    noOrdersTitle: 'No Active Orders Yet',
    noOrdersDesc: 'Explore our menu to place your order in just a few taps.',
    browseMenuBtn: 'Browse Menu',
    orderIdLabel: 'Order ID',
    paidViaLabel: 'Payment Method',
    trackingTitle: 'Real-Time Order Status',
    stage1Title: 'Order Received',
    stage1Desc: 'Your order has been confirmed by the SiMAKAN kitchen.',
    stage2Title: 'Preparing in Kitchen',
    stage2Desc: 'Our kitchen is freshly preparing your customized dishes.',
    stage3TitleDineIn: 'Ready to Serve',
    stage3DescDineIn: 'Your dishes are ready and being brought to your table.',
    stage3TitleDelivery: 'Out for Delivery by Restaurant Driver',
    stage3DescDelivery: 'Our in-house SiMAKAN driver is on the way to your address.',
    stage4Title: 'Order Completed',
    stage4Desc: 'Thank you for ordering with SiMAKAN. Enjoy your meal!',
    stageDoneBadge: 'Completed',
    stageActiveBadge: 'In Progress',
    stageQueuedBadge: 'Queued',
    demoAdvanceBtn: '[Demo Mode] Advance to Next Stage',
    orderAgainBtn: 'Start New Order',
  },
} as const;

export function getMenuItemById(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id);
}

export function getSpiceLabel(id: SpiceLevelId, lang: Language): string {
  return SPICE_LEVELS.find((s) => s.id === id)?.label[lang] ?? id;
}

export function getAllergyLabel(id: AllergyNoteId, lang: Language): string {
  return ALLERGY_NOTES.find((a) => a.id === id)?.label[lang] ?? id;
}

export function getAddonInfo(id: AddonId) {
  return ADDON_OPTIONS.find((a) => a.id === id);
}

export function getPaymentMethodInfo(id: PaymentMethodId) {
  return PAYMENT_METHODS.find((p) => p.id === id);
}

export function getWaiterRequestLabel(id: WaiterRequestId, lang: Language): string {
  return WAITER_REQUESTS.find((w) => w.id === id)?.label[lang] ?? id;
}

export function calculateUnitPrice(basePrice: number, addons: AddonId[]): number {
  const addonsTotal = addons.reduce((sum, addonId) => {
    const addon = getAddonInfo(addonId);
    return sum + (addon ? addon.price : 0);
  }, 0);
  return basePrice + addonsTotal;
}
