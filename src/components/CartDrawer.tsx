import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import React, { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { FREE_DELIVERY_THRESHOLD_BYN } from '../data/perfumeCatalog';

const DELIVERY_OPTIONS = [
  { id: 'minsk-courier', label: 'Курьером по Минску (9:00–22:00)' },
  { id: 'belarus-courier', label: 'По Беларуси курьером или почтой (1–3 дня)' },
  { id: 'pickup-tuchinsky', label: 'Самовывоз: пер. Тучинский, 2А (м. Молодёжная)' },
  { id: 'pickup-danamall', label: 'Самовывоз: ТЦ «Дана Молл», 2-й этаж (м. Восток)' },
];

const PAYMENT_OPTIONS = [
  'Наличными или картой при получении',
  'Система «Расчёт» (ЕРИП)',
  'Наложенный платёж (почта)',
];

export function CartDrawer() {
  const {
    cart,
    subtotalByn,
    deliveryCostByn,
    remainingForFreeDeliveryByn,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    submitOrder,
    lastOrder,
    setLastOrder,
  } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState(DELIVERY_OPTIONS[0].id);
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_OPTIONS[0]);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!isCartOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsCartOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isCartOpen, setIsCartOpen]);

  const isPickup = deliveryMethod.startsWith('pickup');
  const effectiveDeliveryCost = isPickup ? 0 : deliveryCostByn;
  const finalTotal = subtotalByn + effectiveDeliveryCost;
  const progressPercent = Math.min(
    100,
    Math.round((subtotalByn / FREE_DELIVERY_THRESHOLD_BYN) * 100)
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    if (customerName.trim().length < 2) {
      setFormError('Пожалуйста, укажите ваше имя.');
      return;
    }
    if (phone.trim().length < 7) {
      setFormError('Укажите контактный телефон для подтверждения заказа.');
      return;
    }
    if (!isPickup && address.trim().length < 4) {
      setFormError('Укажите адрес доставки (улица, дом или город).');
      return;
    }

    setFormError(null);
    const deliveryLabel =
      DELIVERY_OPTIONS.find((d) => d.id === deliveryMethod)?.label ?? deliveryMethod;
    const orderNum = `PF-${Math.floor(1000 + Math.random() * 9000)}`;

    submitOrder(
      {
        orderNumber: orderNum,
        customerName: customerName.trim(),
        phone: phone.trim(),
        deliveryMethod: deliveryLabel,
        address: isPickup ? undefined : address.trim(),
        paymentMethod,
        totalByn: finalTotal,
        deliveryCostByn: effectiveDeliveryCost,
      },
      cart
    );
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label="Корзина и оформление заказа"
          onClick={() => setIsCartOpen(false)}
          className="fixed inset-0 z-50 flex justify-end bg-[#181615]/55"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-lg flex-col bg-[#FAF8F5] shadow-[-20px_0_60px_rgba(24,22,21,0.18)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E6E0D6] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#181615]" />
                <h2 className="font-display text-2xl font-semibold text-[#181615]">
                  Ваш заказ
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Закрыть корзину"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#DFD8CB] bg-white text-[#181615] hover:border-[#181615] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {lastOrder ? (
                <div className="rounded-2xl border border-[#D8E2D6] bg-white p-6">
                  <div className="flex items-center gap-3 text-[#2E6F40]">
                    <CheckCircle2 className="h-7 w-7 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider">
                        Заявка принята
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-[#181615]">
                        Заказ №{lastOrder.orderNumber}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#4A443E]">
                    Спасибо, <strong>{lastOrder.customerName}</strong>! Оператор Parfumeria.by свяжется с вами по номеру{' '}
                    <span className="font-semibold text-[#181615]">{lastOrder.phone}</span> для подтверждения.
                  </p>

                  <div className="mt-5 space-y-2 border-t border-[#EFEAE0] pt-4 text-xs text-[#5A544E]">
                    <div className="flex justify-between gap-2">
                      <span>Получение:</span>
                      <span className="text-right font-medium text-[#181615]">
                        {lastOrder.deliveryMethod}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span>Оплата:</span>
                      <span className="text-right font-medium text-[#181615]">
                        {lastOrder.paymentMethod}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2 text-sm font-bold text-[#181615] pt-2">
                      <span>К оплате:</span>
                      <span className="tabular-nums">{lastOrder.totalByn} BYN</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setLastOrder(null);
                      setIsCartOpen(false);
                    }}
                    className="mt-6 w-full rounded-xl bg-[#181615] py-3 text-sm font-semibold text-[#FAF8F5] hover:bg-[#2F2B28] cursor-pointer"
                  >
                    Вернуться в каталог
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <ShoppingBag className="h-10 w-10 text-[#B8AE9E]" />
                  <p className="mt-4 font-display text-2xl font-semibold text-[#181615]">
                    Корзина пока пуста
                  </p>
                  <p className="mt-2 max-w-xs text-sm text-[#5A544E]">
                    Выберите аромат в каталоге или закажите удобный распив от 10 мл для знакомства.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsCartOpen(false)}
                    className="mt-6 rounded-xl bg-[#181615] px-6 py-2.5 text-sm font-semibold text-[#FAF8F5] cursor-pointer"
                  >
                    Перейти к ароматам
                  </button>
                </div>
              ) : (
                <>
                  {/* Free delivery indicator */}
                  <div className="mb-5 rounded-2xl border border-[#E6E0D6] bg-white p-4">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#181615]">
                      <Truck className="h-4 w-4 text-[#9A6B3B] shrink-0" />
                      {remainingForFreeDeliveryByn === 0 ? (
                        <span>Бесплатная доставка по Минску и областным центрам активирована</span>
                      ) : (
                        <span>
                          До бесплатной доставки осталось{' '}
                          <strong className="tabular-nums">{remainingForFreeDeliveryByn} BYN</strong>
                        </span>
                      )}
                    </div>
                    <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#EFEAE0]">
                      <div
                        className="h-full rounded-full bg-[#9A6B3B] transition-all duration-300"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* Items list */}
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div
                        key={`${item.product.id}-${item.volume.ml}`}
                        className="flex items-center gap-4 rounded-2xl border border-[#E6E0D6] bg-white p-3.5"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          referrerPolicy="no-referrer"
                          className="h-16 w-16 rounded-xl border border-[#EFEAE0] bg-white p-1 object-contain shrink-0"
                        />

                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-[#181615] truncate">
                            {item.product.name}
                          </p>
                          <p className="text-xs text-[#6B645C]">{item.volume.label}</p>
                          <p className="mt-1 text-sm font-bold text-[#181615] tabular-nums">
                            {item.volume.priceByn * item.quantity} BYN
                          </p>
                        </div>

                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.product.id, item.volume.ml)}
                            aria-label={`Удалить ${item.product.name}`}
                            className="text-[#8A8177] hover:text-[#181615] cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>

                          <div className="flex items-center rounded-lg border border-[#E2DBD0] bg-[#FAF8F5]">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.product.id, item.volume.ml, -1)
                              }
                              aria-label="Уменьшить количество"
                              className="p-1.5 text-[#181615] hover:bg-[#EFEAE0] cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-2.5 text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.product.id, item.volume.ml, 1)
                              }
                              aria-label="Увеличить количество"
                              className="p-1.5 text-[#181615] hover:bg-[#EFEAE0] cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Quick Order Form */}
                  <form id="checkout-form" onSubmit={handleSubmit} className="mt-6 space-y-3.5">
                    <h3 className="font-display text-xl font-semibold text-[#181615]">
                      Оформление заказа
                    </h3>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-medium text-[#5A544E] mb-1">
                          Ваше имя
                        </label>
                        <input
                          type="text"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Елена"
                          className="w-full rounded-xl border border-[#DFD8CB] bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#181615] focus:border-[#181615] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#5A544E] mb-1">
                          Телефон
                        </label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+375 (29) 000-00-00"
                          className="w-full rounded-xl border border-[#DFD8CB] bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#181615] focus:border-[#181615] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#5A544E] mb-1">
                        Способ получения
                      </label>
                      <select
                        value={deliveryMethod}
                        onChange={(e) => setDeliveryMethod(e.target.value)}
                        className="w-full rounded-xl border border-[#DFD8CB] bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#181615] focus:border-[#181615] focus:outline-none"
                      >
                        {DELIVERY_OPTIONS.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {!isPickup && (
                      <div>
                        <label className="block text-xs font-medium text-[#5A544E] mb-1">
                          Город и адрес доставки
                        </label>
                        <input
                          type="text"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="г. Минск, ул. ..."
                          className="w-full rounded-xl border border-[#DFD8CB] bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#181615] focus:border-[#181615] focus:outline-none"
                        />
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-medium text-[#5A544E] mb-1">
                        Оплата
                      </label>
                      <select
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-full rounded-xl border border-[#DFD8CB] bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#181615] focus:border-[#181615] focus:outline-none"
                      >
                        {PAYMENT_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {formError && (
                      <p className="rounded-xl bg-[#FDF2F2] border border-[#E7B8B8] px-3.5 py-2 text-xs font-medium text-[#9B2C2C]">
                        {formError}
                      </p>
                    )}
                  </form>
                </>
              )}
            </div>

            {/* Footer Totals & Confirm */}
            {cart.length > 0 && !lastOrder && (
              <div className="border-t border-[#E6E0D6] bg-white px-6 py-4">
                <div className="space-y-1.5 text-xs text-[#5A544E]">
                  <div className="flex justify-between">
                    <span>Товары</span>
                    <span className="tabular-nums font-medium text-[#181615]">
                      {subtotalByn} BYN
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Доставка</span>
                    <span className="tabular-nums font-medium text-[#181615]">
                      {effectiveDeliveryCost === 0 ? 'Бесплатно' : `${effectiveDeliveryCost} BYN`}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#EFEAE0] pt-2 text-base font-bold text-[#181615]">
                    <span>Итого</span>
                    <span className="tabular-nums">{finalTotal} BYN</span>
                  </div>
                </div>

                <button
                  type="submit"
                  form="checkout-form"
                  className="mt-4 w-full rounded-xl bg-[#181615] py-3.5 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[#2F2B28] cursor-pointer"
                >
                  Подтвердить заказ
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
