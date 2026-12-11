import { Check, Clock, Heart, PackageX, ShoppingBag, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext';

type PyramidStage = 'top' | 'heart' | 'base';

export function ProductDetailModal() {
  const {
    products,
    selectedProduct,
    setSelectedProduct,
    addToCart,
    setIsCartOpen,
    favorites,
    toggleFavorite,
  } = useStore();
  const [volIndex, setVolIndex] = useState(0);
  const [activeStage, setActiveStage] = useState<PyramidStage>('heart');

  const activeProduct =
    selectedProduct
      ? products.find((p) => p.id === selectedProduct.id) ?? selectedProduct
      : null;

  useEffect(() => {
    setVolIndex(0);
    setActiveStage('heart');
  }, [activeProduct?.id]);

  useEffect(() => {
    if (!activeProduct) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProduct(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeProduct, setSelectedProduct]);

  const safeVolIdx =
    activeProduct && volIndex < activeProduct.volumes.length ? volIndex : 0;
  const activeVolume = activeProduct?.volumes[safeVolIdx] ?? null;

  const isOutOfStock = activeProduct?.stockStatus === 'out_of_stock';
  const isOnOrder = activeProduct?.stockStatus === 'on_order';
  const isFavorite = activeProduct ? favorites.includes(activeProduct.id) : false;
  const hasDiscount =
    activeVolume &&
    typeof activeVolume.oldPriceByn === 'number' &&
    activeVolume.oldPriceByn > activeVolume.priceByn;
  const isCosmetic =
    activeProduct?.audience === 'skincare' ||
    activeProduct?.audience === 'makeup' ||
    activeProduct?.audience === 'accessories';

  const stageMeta: Record<PyramidStage, { label: string; timing: string }> = isCosmetic
    ? {
        top: { label: 'Эффект', timing: 'Основное действие' },
        heart: { label: 'Формула', timing: 'Стандарты качества' },
        base: { label: 'Гарантия', timing: 'Подлинность и сертификация' },
      }
    : {
        top: { label: 'Верхние ноты', timing: 'Первые 15–30 минут после нанесения' },
        heart: { label: 'Ноты сердца', timing: 'Основной характер аромата через час' },
        base: { label: 'Базовые ноты', timing: 'Стойкий шлейф на коже и одежде' },
      };

  return (
    <AnimatePresence>
      {activeProduct && activeVolume && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-label={activeProduct.name}
          onClick={() => setSelectedProduct(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#181615]/60 p-3 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[92dvh] w-full max-w-4xl grid-cols-1 overflow-y-auto overscroll-contain rounded-3xl border border-[#E6E0D6] bg-[#FAF8F5] shadow-[0_24px_70px_rgba(24,22,21,0.22)] md:grid-cols-12"
          >
            <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleFavorite(activeProduct.id)}
                aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                  isFavorite
                    ? 'border-[#E8B8B8] bg-[#FDF2F2] text-[#9B2C2C]'
                    : 'border-[#DDD6CA] bg-white text-[#5A544E] hover:border-[#181615]'
                }`}
              >
                <Heart className={`h-4 w-4 ${isFavorite ? 'fill-[#9B2C2C]' : ''}`} />
              </button>

              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Закрыть окно товара"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DDD6CA] bg-white text-[#181615] hover:border-[#181615] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Left Column: Clean Packshot Photo & Quick Specs */}
            <div className="flex flex-col justify-between bg-[#F3EFE8] p-5 sm:p-6 md:col-span-5">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E6E0D6] bg-white p-4 sm:p-5">
                <img
                  src={activeProduct.image}
                  alt={activeProduct.name}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-contain ${
                    isOutOfStock ? 'grayscale-[45%]' : ''
                  }`}
                />
              </div>

              <div className="mt-4 sm:mt-5 space-y-2 text-xs text-[#5A544E]">
                <div className="flex items-center gap-2">
                  {isOutOfStock ? (
                    <>
                      <PackageX className="h-4 w-4 shrink-0 text-[#8A8177]" />
                      <span className="font-medium text-[#5A544E]">
                        Временно нет в наличии
                      </span>
                    </>
                  ) : isOnOrder ? (
                    <>
                      <Clock className="h-4 w-4 shrink-0 text-[#9A6B3B]" />
                      <span className="font-medium text-[#8B5D33]">
                        Под заказ · доставка 3–14 дней
                      </span>
                    </>
                  ) : (
                    <>
                      <Check className="h-4 w-4 shrink-0 text-[#2E6F40]" />
                      <span>В наличии · самовывоз сегодня в Минске</span>
                    </>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 shrink-0 text-[#9A6B3B]" />
                  <span>{isCosmetic ? activeProduct.longevity : `Стойкость: ${activeProduct.longevity}`}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 shrink-0 text-[#9A6B3B]" />
                  <span>Назначение: {activeProduct.occasion}</span>
                </div>
              </div>
            </div>

            {/* Right Column: Info, Pyramid / Specs, Volumes & Add Button */}
            <div className="flex flex-col justify-between p-5 sm:p-8 md:col-span-7">
              <div>
                <p className="pr-20 text-xs font-semibold tracking-wider text-[#7A7167] uppercase">
                  {activeProduct.brand} · {activeProduct.audienceLabel}
                </p>
                <h2 className="mt-1.5 font-display text-2xl sm:text-4xl font-semibold text-[#181615] leading-tight">
                  {activeProduct.name}
                </h2>
                <p className="mt-1 text-xs font-medium text-[#7A7167]">
                  {activeProduct.concentration} · {activeProduct.scentLabel}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#4A443E]">
                  {activeProduct.description}
                </p>

                {/* Interactive Fragrance Pyramid / Skincare Specs */}
                <div className="mt-5 sm:mt-6 rounded-2xl border border-[#E6E0D6] bg-white p-4">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-xs font-semibold text-[#181615]">
                      {isCosmetic ? 'Свойства и состав' : 'Пирамида раскрытия аромата'}
                    </span>
                    <span className="text-[11px] text-[#7A7167]">
                      {stageMeta[activeStage].timing}
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-1.5 rounded-xl bg-[#F3EFE8] p-1">
                    {(['top', 'heart', 'base'] as const).map((stage) => {
                      const active = activeStage === stage;
                      return (
                        <button
                          key={stage}
                          type="button"
                          onClick={() => setActiveStage(stage)}
                          className={`rounded-lg px-2 py-2 text-[11px] sm:text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? 'bg-white text-[#181615] font-semibold shadow-xs'
                              : 'text-[#5A544E] hover:text-[#181615]'
                          }`}
                        >
                          {stageMeta[stage].label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeProduct.pyramid[activeStage].map((note) => (
                      <span
                        key={note}
                        className="rounded-lg border border-[#E6E0D6] bg-[#FAF8F5] px-3 py-1.5 text-xs font-medium text-[#181615]"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Volume Selection */}
                <div className="mt-5 sm:mt-6">
                  <p className="text-xs font-semibold text-[#181615]">Выберите вариант или объём</p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {activeProduct.volumes.map((vol, idx) => {
                      const active = idx === safeVolIdx;
                      return (
                        <button
                          key={`${vol.ml}-${vol.label}`}
                          type="button"
                          onClick={() => setVolIndex(idx)}
                          className={`rounded-xl border px-3 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                            active
                              ? 'border-[#181615] bg-[#181615] text-[#FAF8F5]'
                              : 'border-[#DFD8CB] bg-white text-[#181615] hover:border-[#9A6B3B]'
                          }`}
                        >
                          {vol.label} — <span className="tabular-nums font-semibold">{vol.priceByn} BYN</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Buy Action */}
              <div className="mt-6 flex flex-col gap-3 border-t border-[#E6E0D6] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="text-xs text-[#7A7167]">Итого к оплате</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-[#181615] tabular-nums">
                      {activeVolume.priceByn} BYN
                    </span>
                    {hasDiscount && (
                      <span className="text-sm text-[#8A8177] line-through tabular-nums">
                        {activeVolume.oldPriceByn} BYN
                      </span>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  disabled={isOutOfStock}
                  onClick={() => {
                    if (isOutOfStock) return;
                    addToCart(activeProduct, activeVolume);
                    setSelectedProduct(null);
                    setIsCartOpen(true);
                  }}
                  className={`inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold transition-colors ${
                    isOutOfStock
                      ? 'bg-[#EAE4D9] text-[#8A8177] cursor-not-allowed'
                      : 'bg-[#181615] text-[#FAF8F5] hover:bg-[#2F2B28] cursor-pointer'
                  }`}
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>
                    {isOutOfStock
                      ? 'Нет в наличии'
                      : isOnOrder
                      ? 'Оформить под заказ'
                      : 'Добавить в корзину'}
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
