import { Box, ClipboardList, Code2, RotateCcw, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { OrderStatus, StockStatus } from '../types/perfume';

type AdminTab = 'orders' | 'inventory' | 'api';

const STOCK_LABELS: Record<StockStatus, string> = {
  in_stock: 'В наличии',
  on_order: 'Под заказ',
  out_of_stock: 'Нет в наличии',
};

const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  new: 'Новый',
  confirmed: 'Подтверждён',
  completed: 'Выполнен',
};

export function OwnerAdminModal() {
  const {
    isAdminOpen,
    setIsAdminOpen,
    products,
    orders,
    updateProductStock,
    updateProductBasePrice,
    updateOrderStatus,
    resetDemoStore,
  } = useStore();

  const [activeTab, setActiveTab] = useState<AdminTab>('orders');
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!isAdminOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsAdminOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isAdminOpen, setIsAdminOpen]);

  const filteredInventory = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q)
    );
  }, [products, search]);

  const sampleOrderJson = useMemo(() => {
    const target = orders[0] ?? {
      orderNumber: 'PF-4821',
      customerName: 'Ольга',
      phone: '+375 (29) 612-34-56',
      deliveryMethod: 'Курьером по Минску (9:00–22:00)',
      address: 'г. Минск, пр-т Независимости, 58',
      paymentMethod: 'Наличными или картой при получении',
      totalByn: 146,
      deliveryCostByn: 0,
      items: [
        {
          brand: 'Chanel',
          name: 'Chance Eau Tendre',
          volumeLabel: '15 мл (travel)',
          quantity: 1,
          priceByn: 146,
        },
      ],
    };
    return JSON.stringify(target, null, 2);
  }, [orders]);

  return (
    <AnimatePresence>
      {isAdminOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-label="Кабинет управления магазином"
          onClick={() => setIsAdminOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#181615]/60 p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#E6E0D6] bg-[#FAF8F5] shadow-[0_24px_70px_rgba(24,22,21,0.24)]"
          >
            {/* Header */}
            <div className="flex flex-col gap-3 border-b border-[#E6E0D6] bg-white px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9A6B3B]">
                  Демо-панель для владельцев Parfumeria.by
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#181615]">
                  Управление складом и заказами
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={resetDemoStore}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD8CB] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#4A443E] hover:border-[#181615] hover:text-[#181615] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Сбросить демо</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsAdminOpen(false)}
                  aria-label="Закрыть кабинет"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#DFD8CB] bg-white text-[#181615] hover:border-[#181615] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-[#E6E0D6] bg-[#F3EFE8] px-6 py-3">
              <button
                type="button"
                onClick={() => setActiveTab('orders')}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === 'orders'
                    ? 'bg-[#181615] text-[#FAF8F5]'
                    : 'bg-white text-[#4A443E] border border-[#E2DBD0] hover:border-[#181615]'
                }`}
              >
                <ClipboardList className="h-4 w-4" />
                <span>Входящие заказы ({orders.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('inventory')}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === 'inventory'
                    ? 'bg-[#181615] text-[#FAF8F5]'
                    : 'bg-white text-[#4A443E] border border-[#E2DBD0] hover:border-[#181615]'
                }`}
              >
                <Box className="h-4 w-4" />
                <span>Наличие и цены ({products.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('api')}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === 'api'
                    ? 'bg-[#181615] text-[#FAF8F5]'
                    : 'bg-white text-[#4A443E] border border-[#E2DBD0] hover:border-[#181615]'
                }`}
              >
                <Code2 className="h-4 w-4" />
                <span>Синхронизация с 1С / CRM</span>
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {activeTab === 'orders' && (
                <div>
                  {orders.length === 0 ? (
                    <div className="rounded-2xl border border-[#E6E0D6] bg-white p-8 text-center">
                      <p className="font-display text-2xl font-semibold text-[#181615]">
                        Заказов пока нет
                      </p>
                      <p className="mt-2 mx-auto max-w-md text-sm text-[#5A544E]">
                        Добавьте любой аромат в корзину и оформите тестовый заказ — он мгновенно появится здесь, как в админке магазина или Telegram-боте менеджера.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {orders.map((ord) => (
                        <div
                          key={ord.id}
                          className="rounded-2xl border border-[#E6E0D6] bg-white p-5"
                        >
                          <div className="flex flex-col gap-3 border-b border-[#EFEAE0] pb-4 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                              <div className="flex items-center gap-2.5">
                                <span className="text-base font-bold text-[#181615]">
                                  Заказ №{ord.orderNumber}
                                </span>
                                <span className="text-xs text-[#7A7167]">
                                  в {ord.createdAt}
                                </span>
                              </div>
                              <p className="mt-1 text-sm text-[#181615]">
                                <strong>{ord.customerName}</strong> ·{' '}
                                <span className="tabular-nums">{ord.phone}</span>
                              </p>
                              <p className="mt-0.5 text-xs text-[#5A544E]">
                                {ord.deliveryMethod}
                                {ord.address ? ` · ${ord.address}` : ''} · {ord.paymentMethod}
                              </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                              {(['new', 'confirmed', 'completed'] as OrderStatus[]).map(
                                (st) => {
                                  const active = ord.status === st;
                                  return (
                                    <button
                                      key={st}
                                      type="button"
                                      onClick={() => updateOrderStatus(ord.id, st)}
                                      className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                                        active
                                          ? 'border-[#181615] bg-[#181615] text-[#FAF8F5]'
                                          : 'border-[#DFD8CB] bg-[#FAF8F5] text-[#5A544E] hover:border-[#181615]'
                                      }`}
                                    >
                                      {ORDER_STATUS_LABELS[st]}
                                    </button>
                                  );
                                }
                              )}
                            </div>
                          </div>

                          <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                            <ul className="space-y-1 text-xs text-[#4A443E]">
                              {ord.items.map((item, idx) => (
                                <li key={`${ord.id}-${idx}`}>
                                  {item.brand} {item.name} ({item.volumeLabel}) × {item.quantity} —{' '}
                                  <strong className="text-[#181615] tabular-nums">
                                    {item.priceByn * item.quantity} BYN
                                  </strong>
                                </li>
                              ))}
                            </ul>

                            <div className="text-right">
                              <span className="text-xs text-[#7A7167]">Итого к оплате: </span>
                              <span className="text-base font-bold text-[#181615] tabular-nums">
                                {ord.totalByn} BYN
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'inventory' && (
                <div>
                  <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-[#5A544E]">
                      Любое изменение статуса или цены сразу обновляется на витрине магазина.
                    </p>
                    <div className="relative w-full sm:w-72">
                      <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#7A7167]" />
                      <input
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Найти аромат или бренд..."
                        className="w-full rounded-xl border border-[#DFD8CB] bg-white py-2 pr-3 pl-9 text-xs text-[#181615] focus:border-[#181615] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {filteredInventory.map((item) => {
                      const firstVol = item.volumes[0];
                      return (
                        <div
                          key={item.id}
                          className="flex flex-col gap-3 rounded-2xl border border-[#E6E0D6] bg-white p-4 lg:flex-row lg:items-center lg:justify-between"
                        >
                          <div className="min-w-0">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7A7167]">
                              {item.brand}
                            </p>
                            <p className="text-sm font-semibold text-[#181615] truncate">
                              {item.name}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-3">
                            {firstVol && (
                              <label className="inline-flex items-center gap-2 text-xs text-[#5A544E]">
                                <span>{firstVol.label}:</span>
                                <input
                                  type="number"
                                  min={1}
                                  value={firstVol.priceByn}
                                  onChange={(e) =>
                                    updateProductBasePrice(
                                      item.id,
                                      firstVol.ml,
                                      Number(e.target.value) || 1
                                    )
                                  }
                                  className="w-20 rounded-lg border border-[#DFD8CB] bg-[#FAF8F5] px-2.5 py-1 text-xs font-semibold text-[#181615] tabular-nums focus:border-[#181615] focus:outline-none"
                                />
                                <span>BYN</span>
                              </label>
                            )}

                            <div className="flex items-center gap-1 rounded-xl border border-[#E6E0D6] bg-[#FAF8F5] p-1">
                              {(['in_stock', 'on_order', 'out_of_stock'] as StockStatus[]).map(
                                (st) => {
                                  const active = item.stockStatus === st;
                                  return (
                                    <button
                                      key={st}
                                      type="button"
                                      onClick={() => updateProductStock(item.id, st)}
                                      className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                                        active
                                          ? 'bg-[#181615] text-[#FAF8F5]'
                                          : 'text-[#5A544E] hover:text-[#181615]'
                                      }`}
                                    >
                                      {STOCK_LABELS[st]}
                                    </button>
                                  );
                                }
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === 'api' && (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-[#E6E0D6] bg-white p-5">
                    <h3 className="text-base font-semibold text-[#181615]">
                      Как витрина подключается к текущей базе Parfumeria.by
                    </h3>
                    <div className="mt-3 space-y-2 text-xs sm:text-sm leading-relaxed text-[#4A443E]">
                      <p>
                        <strong>1. Каталог и остатки (<code className="text-[#181615]">GET /api/products</code>):</strong>{' '}
                        выгружаются из вашей текущей CMS (1С-Битрикс / OpenCart / МойСклад) в JSON раз в 5–15 минут. Наличие и цены в BYN обновляются автоматически.
                      </p>
                      <p>
                        <strong>2. Приём заказов (<code className="text-[#181615]">POST /api/orders</code>):</strong>{' '}
                        оформленная корзина отправляет заявку сразу в вашу админку, CRM/1С и дублирует уведомление менеджерам в Telegram-бот.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#E6E0D6] bg-[#181615] p-5 text-[#FAF8F5]">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#D8C3A5]">
                      Пример передаваемого заказа (JSON)
                    </p>
                    <pre className="mt-3 overflow-x-auto text-xs leading-relaxed text-[#EAE4D9]">
                      <code>{sampleOrderJson}</code>
                    </pre>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
