export type AudienceCategory =
  | 'all'
  | 'women'
  | 'men'
  | 'unisex'
  | 'skincare'
  | 'makeup'
  | 'sets'
  | 'accessories';

export type ScentFamily = 'all' | 'floral' | 'fresh' | 'woody' | 'oriental' | 'gourmand';

export type StockStatus = 'in_stock' | 'on_order' | 'out_of_stock';

export interface VolumeOption {
  ml: number;
  label: string;
  priceByn: number;
  oldPriceByn?: number;
  isDecant?: boolean;
}

export interface ScentPyramid {
  top: string[];
  heart: string[];
  base: string[];
}

export interface PerfumeProduct {
  id: string;
  sourceUrl?: string;
  brand: string;
  name: string;
  concentration: string;
  audience: Exclude<AudienceCategory, 'all'>;
  audienceLabel: string;
  scentFamily: Exclude<ScentFamily, 'all'>;
  scentLabel: string;
  shortNotes: string;
  description: string;
  occasion: string;
  longevity: string;
  image: string;
  badge?: string;
  isHit?: boolean;
  stockStatus: StockStatus;
  pyramid: ScentPyramid;
  volumes: VolumeOption[];
}

export interface StoreLocation {
  id: string;
  title: string;
  address: string;
  landmark: string;
  hours: string;
  phone?: string;
}

export interface PhoneLine {
  operator: string;
  number: string;
  href: string;
}

export interface CartItem {
  product: PerfumeProduct;
  volume: VolumeOption;
  quantity: number;
}

export interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  phone: string;
  deliveryMethod: string;
  address?: string;
  paymentMethod: string;
  totalByn: number;
  deliveryCostByn: number;
}

export type OrderStatus = 'new' | 'confirmed' | 'completed';

export interface OrderRecord extends OrderConfirmation {
  id: string;
  createdAt: string;
  status: OrderStatus;
  items: {
    name: string;
    brand: string;
    volumeLabel: string;
    quantity: number;
    priceByn: number;
  }[];
}
