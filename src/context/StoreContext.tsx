import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  FREE_DELIVERY_THRESHOLD_BYN,
  PERFUME_CATALOG,
  STANDARD_MINSK_DELIVERY_BYN,
} from '../data/perfumeCatalog';
import {
  AudienceCategory,
  CartItem,
  OrderConfirmation,
  OrderRecord,
  OrderStatus,
  PerfumeProduct,
  StockStatus,
  VolumeOption,
} from '../types/perfume';

const PRODUCTS_STORAGE_KEY = 'parfumeria_by_catalog_v4';
const ORDERS_STORAGE_KEY = 'parfumeria_by_orders_v3';
const FAVORITES_STORAGE_KEY = 'parfumeria_by_favorites_v1';

interface StoreContextValue {
  products: PerfumeProduct[];
  orders: OrderRecord[];
  favorites: string[];
  toggleFavorite: (productId: string) => void;
  showFavoritesOnly: boolean;
  setShowFavoritesOnly: (val: boolean) => void;
  showDiscountsOnly: boolean;
  setShowDiscountsOnly: (val: boolean) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedAudience: AudienceCategory;
  setSelectedAudience: (cat: AudienceCategory) => void;
  cart: CartItem[];
  cartCount: number;
  subtotalByn: number;
  deliveryCostByn: number;
  remainingForFreeDeliveryByn: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isAdminOpen: boolean;
  setIsAdminOpen: (open: boolean) => void;
  selectedProduct: PerfumeProduct | null;
  setSelectedProduct: (product: PerfumeProduct | null) => void;
  addToCart: (product: PerfumeProduct, volume: VolumeOption) => void;
  updateQuantity: (productId: string, ml: number, delta: number) => void;
  removeFromCart: (productId: string, ml: number) => void;
  clearCart: () => void;
  submitOrder: (confirmation: OrderConfirmation, items: CartItem[]) => void;
  lastOrder: OrderConfirmation | null;
  setLastOrder: (order: OrderConfirmation | null) => void;
  updateProductStock: (productId: string, status: StockStatus) => void;
  updateProductBasePrice: (productId: string, volumeMl: number, priceByn: number) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  resetDemoStore: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function loadStoredProducts(): PerfumeProduct[] {
  if (typeof window === 'undefined') return PERFUME_CATALOG;
  try {
    const raw = window.localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (!raw) return PERFUME_CATALOG;
    const parsed = JSON.parse(raw) as PerfumeProduct[];
    if (Array.isArray(parsed) && parsed.length === PERFUME_CATALOG.length) {
      return parsed;
    }
    return PERFUME_CATALOG;
  } catch {
    return PERFUME_CATALOG;
  }
}

function loadStoredOrders(): OrderRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as OrderRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadStoredFavorites(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as string[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<PerfumeProduct[]>(loadStoredProducts);
  const [orders, setOrders] = useState<OrderRecord[]>(loadStoredOrders);
  const [favorites, setFavorites] = useState<string[]>(loadStoredFavorites);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [showDiscountsOnly, setShowDiscountsOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAudience, setSelectedAudience] = useState<AudienceCategory>('all');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<PerfumeProduct | null>(null);
  const [lastOrder, setLastOrder] = useState<OrderConfirmation | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    } catch {
      // Ignore quota errors
    }
  }, [products]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore quota errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore quota errors
    }
  }, [favorites]);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  const toggleFavorite = useCallback((productId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      setToastMessage(exists ? 'Удалено из избранного' : 'Добавлено в избранное');
      return next;
    });
  }, []);

  const addToCart = useCallback((product: PerfumeProduct, volume: VolumeOption) => {
    if (product.stockStatus === 'out_of_stock') return;
    setLastOrder(null);
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.volume.ml === volume.ml
      );
      if (existingIndex >= 0) {
        return prev.map((item, idx) =>
          idx === existingIndex ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, volume, quantity: 1 }];
    });
    setToastMessage(`Добавлено в корзину: ${product.brand} ${product.name} (${volume.label})`);
  }, []);

  const updateQuantity = useCallback((productId: string, ml: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.volume.ml === ml
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((productId: string, ml: number) => {
    setCart((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.volume.ml === ml))
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const submitOrder = useCallback((confirmation: OrderConfirmation, items: CartItem[]) => {
    const newRecord: OrderRecord = {
      ...confirmation,
      id: `ord-${Date.now()}`,
      createdAt: new Date().toLocaleTimeString('ru-RU', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      status: 'new',
      items: items.map((i) => ({
        name: i.product.name,
        brand: i.product.brand,
        volumeLabel: i.volume.label,
        quantity: i.quantity,
        priceByn: i.volume.priceByn,
      })),
    };
    setOrders((prev) => [newRecord, ...prev]);
    setLastOrder(confirmation);
    setCart([]);
  }, []);

  const updateProductStock = useCallback((productId: string, status: StockStatus) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, stockStatus: status } : p))
    );
  }, []);

  const updateProductBasePrice = useCallback(
    (productId: string, volumeMl: number, priceByn: number) => {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === productId
            ? {
                ...p,
                volumes: p.volumes.map((v) =>
                  v.ml === volumeMl ? { ...v, priceByn: Math.max(1, priceByn) } : v
                ),
              }
            : p
        )
      );
    },
    []
  );

  const updateOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status } : ord))
    );
  }, []);

  const resetDemoStore = useCallback(() => {
    setProducts(PERFUME_CATALOG);
    setOrders([]);
    setToastMessage('Склад и заказы сброшены к исходному состоянию');
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalByn = cart.reduce(
    (sum, item) => sum + item.volume.priceByn * item.quantity,
    0
  );
  const deliveryCostByn =
    subtotalByn === 0 || subtotalByn >= FREE_DELIVERY_THRESHOLD_BYN
      ? 0
      : STANDARD_MINSK_DELIVERY_BYN;
  const remainingForFreeDeliveryByn = Math.max(
    0,
    FREE_DELIVERY_THRESHOLD_BYN - subtotalByn
  );

  return (
    <StoreContext.Provider
      value={{
        products,
        orders,
        favorites,
        toggleFavorite,
        showFavoritesOnly,
        setShowFavoritesOnly,
        showDiscountsOnly,
        setShowDiscountsOnly,
        searchQuery,
        setSearchQuery,
        selectedAudience,
        setSelectedAudience,
        cart,
        cartCount,
        subtotalByn,
        deliveryCostByn,
        remainingForFreeDeliveryByn,
        isCartOpen,
        setIsCartOpen,
        isAdminOpen,
        setIsAdminOpen,
        selectedProduct,
        setSelectedProduct,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        submitOrder,
        lastOrder,
        setLastOrder,
        updateProductStock,
        updateProductBasePrice,
        updateOrderStatus,
        resetDemoStore,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
