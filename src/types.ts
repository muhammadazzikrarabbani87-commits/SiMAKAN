export type Language = 'id' | 'en';

export type OrderMode = 'dine-in' | 'delivery';

export type TabId = 'menu' | 'orders' | 'waiter';

export type MenuCategory = 'all' | 'main' | 'beverage' | 'snack';

export type SpiceLevelId = 'non-spicy' | 'medium' | 'spicy' | 'extra-spicy';

export type AllergyNoteId = 'nut-free' | 'seafood-free' | 'dairy-free' | 'no-msg';

export type AddonId = 'extra-egg' | 'extra-cheese' | 'extra-chicken' | 'extra-rice';

export type PaymentMethodId = 'qris' | 'ewallet' | 'va' | 'cash';

export type WaiterRequestId = 'cutlery' | 'clean' | 'water' | 'assistance';

export type SvgIllustrationType = 'lemon-tea' | 'avocado-choco' | 'french-fries' | 'generic-dish';

export interface BilingualText {
  id: string;
  en: string;
}

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategory, 'all'>;
  name: BilingualText;
  description: BilingualText;
  price: number;
  imageUrl?: string;
  svgType: SvgIllustrationType;
}

export interface CustomizationSelection {
  spiceLevel: SpiceLevelId;
  allergyNotes: AllergyNoteId[];
  addons: AddonId[];
  note: string;
}

export interface CartItem {
  cartItemId: string;
  menuItemId: string;
  quantity: number;
  customization: CustomizationSelection;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  mode: OrderMode;
  tableNumber: string;
  deliveryAddress: string;
  deliveryLandmark: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  paymentMethod: PaymentMethodId;
  stage: 1 | 2 | 3 | 4;
}
