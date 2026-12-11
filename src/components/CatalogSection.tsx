import { Check, ChevronDown, ChevronUp, Clock, Heart, PackageX, Percent, Search, ShoppingBag, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { BRAND_LIST, POPULAR_NOTES, SCENT_FAMILY_FILTERS } from '../data/perfumeCatalog';
import { AudienceCategory, PerfumeProduct, ScentFamily } from '../types/perfume';

const CATEGORY_TABS: { id: AudienceCategory; label: string }[] = [
  { id: 'all', label: 'Все товары' },
  { id: 'women', label: 'Женские' },
  { id: 'men', label: 'Мужские' },
  { id: 'unisex', label: 'Унисекс и ниша' },
  { id: 'skincare', label: 'Маски и уход' },
  { id: 'makeup', label: 'Косметика' },
  { id: 'sets', label: 'Наборы и боксы' },
  { id: 'accessories', label: 'Атомайзеры' },
];

type SortOrder = 'popular' | 'price_asc' | 'price_desc' | 'discount';
type BudgetRange = 'all' | 'under_50' | 'under_150' | 'under_350' | 'over_350';

const INITIAL_VISIBLE_COUNT = 24;
const PAGE_STEP = 24;

function getSearchableText(item: PerfumeProduct): string {
  return [
    item.name,
    item.brand,
    item.shortNotes,
    item.description,
    item.scentLabel,
    item.audienceLabel,
    ...item.pyramid.top,
    ...item.pyramid.heart,
    ...item.pyramid.base,
  ]
    .join(' ')
    .toLowerCase();
}

function getMinPrice(item: PerfumeProduct): number {
  return Math.min(...item.volumes.map((v) => v.priceByn));
}

function getMaxDiscountPct(item: PerfumeProduct): number {
  let max = 0;
  for (const v of item.volumes) {
    if (v.oldPriceByn && v.oldPriceByn > v.priceByn) {
      const pct = Math.round(((v.oldPriceByn - v.priceByn) / v.oldPriceByn) * 100);
      if (pct > max) max = pct;
    }
  }
  return max;
}

function ProductCard({ product }: { product: PerfumeProduct }) {
  const { addToCart, setSelectedProduct, favorites, toggleFavorite } = useStore();
  const [selectedVolIdx, setSelectedVolIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const safeVolIdx = selectedVolIdx < product.volumes.length ? selectedVolIdx : 0;
  const activeVolume = product.volumes[safeVolIdx] ?? product.volumes[0];

  const isOutOfStock = product.stockStatus === 'out_of_stock';
  const isOnOrder = product.stockStatus === 'on_order';
  const isFavorite = favorites.includes(product.id);
  const hasDiscount =
    typeof activeVolume.oldPriceByn === 'number' &&
    activeVolume.oldPriceByn > activeVolume.priceByn;

  const handleQuickAdd = () => {
    if (isOutOfStock) return;
    addToCart(product, activeVolume);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.03 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className={`group flex min-w-0 flex-col overflow-hidden rounded-xl sm:rounded-2xl border bg-white transition-all duration-200 ${
        isOutOfStock
          ? 'border-[#EAE4D9] opacity-85'
          : 'border-[#E6E0D6] hover:-translate-y-0.5 hover:border-[#CFC6B8] hover:shadow-[0_14px_34px_rgba(24,22,21,0.07)]'
      }`}
    >
      {/* Clean White Packshot Frame: compact square on 2-col mobile, 4/3 on tablet/desktop */}
      <div
        onClick={() => setSelectedProduct(product)}
        className="relative aspect-square sm:aspect-[4/3] w-full overflow-hidden border-b border-[#EFEAE0] bg-white p-2 sm:p-4 cursor-pointer"
      >
        <img
          src={product.image}
          alt={`${product.brand} ${product.name}`}
          loading="lazy"
          referrerPolicy="no-referrer"
          className={`h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.04] ${
            isOutOfStock ? 'grayscale-[45%]' : ''
          }`}
        />

        {product.badge && !isOutOfStock && (
          <span
            className={`absolute top-2 left-2 sm:top-3 sm:left-3 rounded-md sm:rounded-lg px-1.5 py-0.5 sm:px-2.5 sm:py-1 text-[9px] sm:text-[11px] font-semibold border max-w-[68%] truncate ${
              product.badge.includes('Скидка') || product.badge === 'Акция'
                ? 'border-[#D4B999] bg-[#FDF8F2] text-[#8B5D33]'
                : 'border-[#E6E0D6] bg-[#FAF8F5] text-[#181615]'
            }`}
          >
            {product.badge}
          </span>
        )}

        {isOutOfStock && (
          <span className="absolute top-2 left-2 sm:top-3 sm:left-3 inline-flex items-center gap-1 rounded-md sm:rounded-lg bg-[#181615]/90 px-1.5 py-0.5 sm:px-2.5 sm:py-1 text-[9px] sm:text-[11px] font-semibold text-[#FAF8F5]">
            <PackageX className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
            <span>Нет</span>
          </span>
        )}

        {/* Wishlist Heart Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(product.id);
          }}
          aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
          aria-pressed={isFavorite}
          className={`absolute top-2 right-2 sm:top-3 sm:right-3 inline-flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-lg sm:rounded-xl border transition-colors cursor-pointer ${
            isFavorite
              ? 'border-[#E8B8B8] bg-[#FDF2F2] text-[#9B2C2C]'
              : 'border-[#E6E0D6] bg-white/95 text-[#6B645C] hover:border-[#181615] hover:text-[#181615]'
          }`}
        >
          <Heart className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${isFavorite ? 'fill-[#9B2C2C]' : ''}`} />
        </button>

        {isOnOrder && (
          <span className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 inline-flex items-center gap-1 rounded-md sm:rounded-lg bg-[#FAF8F5] px-1.5 py-0.5 sm:px-2.5 sm:py-1 text-[9px] sm:text-[11px] font-semibold text-[#8B5D33] border border-[#E2D4C0]">
            <Clock className="h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0" />
            <span className="truncate">Под заказ</span>
          </span>
        )}
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col justify-between p-2.5 sm:p-5">
        <div className="min-w-0">
          <p className="text-[10px] sm:text-[11px] font-semibold tracking-wider text-[#7A7167] uppercase truncate">
            {product.brand}
          </p>

          <h3
            onClick={() => setSelectedProduct(product)}
            className="mt-0.5 sm:mt-1 font-display text-[15px] sm:text-xl md:text-2xl font-semibold text-[#181615] cursor-pointer hover:text-[#9A6B3B] transition-colors leading-tight line-clamp-2"
          >
            {product.name}
          </h3>

          {/* Notes summary shown cleanly from tablet/sm up to keep 2-col phone cards crisp */}
          <p className="hidden sm:line-clamp-2 mt-1.5 text-xs leading-relaxed text-[#5A544E]">
            {product.shortNotes}
          </p>

          {/* Compact Volume Selector */}
          <div className="mt-2 sm:mt-3.5">
            <div className="flex flex-wrap gap-1 sm:gap-1.5">
              {product.volumes.slice(0, 3).map((vol, idx) => {
                const active = idx === safeVolIdx;
                return (
                  <button
                    key={`${vol.ml}-${vol.label}`}
                    type="button"
                    onClick={() => setSelectedVolIdx(idx)}
                    className={`rounded-md sm:rounded-lg border px-1.5 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'border-[#181615] bg-[#181615] text-[#FAF8F5]'
                        : 'border-[#E2DBD0] bg-[#FAF8F5] text-[#4A443E] hover:border-[#B8AE9E]'
                    }`}
                  >
                    {vol.label}
                  </button>
                );
              })}
              {product.volumes.length > 3 && (
                <button
                  type="button"
                  onClick={() => setSelectedProduct(product)}
                  className="rounded-md sm:rounded-lg border border-[#E2DBD0] bg-white px-1.5 py-0.5 sm:px-2 sm:py-1 text-[10px] sm:text-xs font-medium text-[#9A6B3B] hover:border-[#9A6B3B] cursor-pointer"
                >
                  +{product.volumes.length - 3}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Price + Old Price Discount + Actions */}
        <div className="mt-2.5 sm:mt-4 border-t border-[#EFEAE0] pt-2 sm:pt-3.5">
          <div className="flex items-baseline justify-between gap-1.5">
            <div className="flex flex-wrap items-baseline gap-1.5">
              <span className="text-sm sm:text-lg font-bold text-[#181615] tabular-nums">
                {activeVolume.priceByn} BYN
              </span>
              {hasDiscount && (
                <span className="text-[10px] sm:text-xs text-[#8A8177] line-through tabular-nums">
                  {activeVolume.oldPriceByn} BYN
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSelectedProduct(product)}
              className="hidden sm:inline text-xs font-semibold text-[#9A6B3B] underline-offset-4 hover:underline whitespace-nowrap cursor-pointer"
            >
              Подробнее
            </button>
          </div>

          <button
            type="button"
            disabled={isOutOfStock}
            onClick={handleQuickAdd}
            className={`mt-2 sm:mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg sm:rounded-xl border px-2 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm font-semibold transition-all duration-150 ${
              isOutOfStock
                ? 'border-[#E6E0D6] bg-[#F3EFE8] text-[#8A8177] cursor-not-allowed'
                : justAdded
                ? 'border-[#2E6F40] bg-[#2E6F40] text-white cursor-pointer'
                : isOnOrder
                ? 'border-[#9A6B3B] bg-white text-[#181615] hover:bg-[#FAF8F5] cursor-pointer'
                : 'border-[#181615] bg-[#181615] text-[#FAF8F5] hover:bg-[#2F2B28] cursor-pointer'
            }`}
          >
            {isOutOfStock ? (
              <span>Нет</span>
            ) : justAdded ? (
              <>
                <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>В корзине</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>{isOnOrder ? 'Предзаказ' : 'В корзину'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function CatalogSection() {
  const {
    products,
    favorites,
    showFavoritesOnly,
    setShowFavoritesOnly,
    showDiscountsOnly,
    setShowDiscountsOnly,
    searchQuery,
    setSearchQuery,
    selectedAudience,
    setSelectedAudience,
  } = useStore();

  const [scentFamily, setScentFamily] = useState<ScentFamily>('all');
  const [selectedNotes, setSelectedNotes] = useState<string[]>([]);
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [budgetRange, setBudgetRange] = useState<BudgetRange>('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('popular');
  const [onlyInStock, setOnlyInStock] = useState<boolean>(false);
  const [onlyDecants, setOnlyDecants] = useState<boolean>(false);
  const [filtersExpandedOnMobile, setFiltersExpandedOnMobile] = useState<boolean>(false);
  const [finderOpen, setFinderOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);

  const toggleNote = (noteId: string) => {
    setSelectedNotes((prev) =>
      prev.includes(noteId) ? prev.filter((id) => id !== noteId) : [...prev, noteId]
    );
  };

  useEffect(() => {
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  }, [
    selectedAudience,
    scentFamily,
    selectedNotes,
    selectedBrand,
    budgetRange,
    sortOrder,
    onlyInStock,
    onlyDecants,
    showFavoritesOnly,
    showDiscountsOnly,
    searchQuery,
  ]);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { all: products.length };
    for (const p of products) {
      map[p.audience] = (map[p.audience] || 0) + 1;
    }
    return map;
  }, [products]);

  const discountCount = useMemo(
    () =>
      products.filter(
        (p) =>
          p.volumes.some((v) => v.oldPriceByn && v.oldPriceByn > v.priceByn) ||
          p.badge?.includes('Скидка') ||
          p.badge === 'Акция'
      ).length,
    [products]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const activeNoteKeywords = POPULAR_NOTES.filter((n) =>
      selectedNotes.includes(n.id)
    ).map((n) => n.keyword);

    const matched = products.filter((item) => {
      if (selectedAudience !== 'all' && item.audience !== selectedAudience) return false;
      if (scentFamily !== 'all' && item.scentFamily !== scentFamily) return false;
      if (selectedBrand !== 'all' && item.brand !== selectedBrand) return false;
      if (onlyInStock && item.stockStatus !== 'in_stock') return false;
      if (onlyDecants && !item.volumes.some((v) => v.isDecant)) return false;
      if (showFavoritesOnly && !favorites.includes(item.id)) return false;
      if (
        showDiscountsOnly &&
        !item.volumes.some((v) => v.oldPriceByn && v.oldPriceByn > v.priceByn) &&
        !item.badge?.includes('Скидка') &&
        item.badge !== 'Акция'
      ) {
        return false;
      }

      if (budgetRange !== 'all') {
        const minP = getMinPrice(item);
        if (budgetRange === 'under_50' && minP > 50) return false;
        if (budgetRange === 'under_150' && minP > 150) return false;
        if (budgetRange === 'under_350' && minP > 350) return false;
        if (budgetRange === 'over_350' && minP <= 350) return false;
      }

      const haystack = getSearchableText(item);

      if (activeNoteKeywords.length > 0) {
        const matchesAllSelected = activeNoteKeywords.every((kw) =>
          haystack.includes(kw)
        );
        if (!matchesAllSelected) return false;
      }

      if (q && !haystack.includes(q)) return false;

      return true;
    });

    if (sortOrder === 'price_asc') {
      return [...matched].sort((a, b) => getMinPrice(a) - getMinPrice(b));
    }
    if (sortOrder === 'price_desc') {
      return [...matched].sort((a, b) => getMinPrice(b) - getMinPrice(a));
    }
    if (sortOrder === 'discount') {
      return [...matched].sort((a, b) => getMaxDiscountPct(b) - getMaxDiscountPct(a));
    }
    return matched;
  }, [
    products,
    favorites,
    showFavoritesOnly,
    showDiscountsOnly,
    selectedAudience,
    scentFamily,
    selectedNotes,
    selectedBrand,
    budgetRange,
    sortOrder,
    onlyInStock,
    onlyDecants,
    searchQuery,
  ]);

  const noteMatchCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const note of POPULAR_NOTES) {
      counts[note.id] = products.filter((p) =>
        getSearchableText(p).includes(note.keyword)
      ).length;
    }
    return counts;
  }, [products]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredProducts.length - visibleCount);

  const hasFilters =
    selectedAudience !== 'all' ||
    scentFamily !== 'all' ||
    selectedNotes.length > 0 ||
    selectedBrand !== 'all' ||
    budgetRange !== 'all' ||
    sortOrder !== 'popular' ||
    onlyInStock ||
    onlyDecants ||
    showFavoritesOnly ||
    showDiscountsOnly ||
    searchQuery.trim() !== '';

  const resetFilters = () => {
    setSelectedAudience('all');
    setScentFamily('all');
    setSelectedNotes([]);
    setSelectedBrand('all');
    setBudgetRange('all');
    setSortOrder('popular');
    setOnlyInStock(false);
    setOnlyDecants(false);
    setShowFavoritesOnly(false);
    setShowDiscountsOnly(false);
    setSearchQuery('');
  };

  const showPerfumeNoteFinder =
    !showFavoritesOnly &&
    (selectedAudience === 'all' ||
      selectedAudience === 'women' ||
      selectedAudience === 'men' ||
      selectedAudience === 'unisex');

  return (
    <section id="catalog" className="mx-auto max-w-[1360px] px-3.5 py-6 sm:px-5 sm:py-10 md:px-10 md:py-12">
      {/* Category Tabs Header */}
      <div className="mb-4 sm:mb-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] sm:text-xs font-semibold tracking-wider text-[#9A6B3B] uppercase">
              Полный каталог Parfumeria.by
            </p>
            <h2 className="mt-0.5 font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-[#181615]">
              {showFavoritesOnly
                ? `Избранные товары (${favorites.length})`
                : 'Парфюмерия, маски, уход и наборы'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#5A544E]">
            <span>
              Показано:{' '}
              <strong className="text-[#181615] tabular-nums">{filteredProducts.length}</strong>{' '}
              из {products.length}
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="rounded-lg border border-[#D8CFC1] bg-white px-2.5 py-1 text-xs font-semibold text-[#181615] hover:border-[#181615] cursor-pointer"
              >
                Сбросить
              </button>
            )}
          </div>
        </div>

        {/* Single-row horizontal scroll tabs on mobile -> wrapped tabs on desktop */}
        <div
          role="tablist"
          aria-label="Разделы каталога"
          className="mt-3 sm:mt-4 flex flex-nowrap overflow-x-auto pb-1.5 gap-1.5 sm:flex-wrap sm:overflow-visible sm:pb-0 sm:gap-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {CATEGORY_TABS.map((tab) => {
            const active = selectedAudience === tab.id && !showFavoritesOnly && !showDiscountsOnly;
            const count = categoryCounts[tab.id] ?? 0;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setShowFavoritesOnly(false);
                  setShowDiscountsOnly(false);
                  setSelectedAudience(tab.id);
                  if (tab.id === 'skincare' || tab.id === 'makeup' || tab.id === 'accessories') {
                    setScentFamily('all');
                    setSelectedNotes([]);
                  }
                }}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'border-[#181615] bg-[#181615] text-[#FAF8F5] font-semibold'
                    : 'border-[#DFD8CB] bg-white text-[#4A443E] hover:border-[#181615] hover:text-[#181615]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[11px] tabular-nums ${
                    active ? 'text-[#D8D1C5]' : 'text-[#8A8177]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}

          {/* Discounts Filter Tab */}
          <button
            type="button"
            onClick={() => {
              setShowFavoritesOnly(false);
              setShowDiscountsOnly(!showDiscountsOnly);
            }}
            aria-pressed={showDiscountsOnly}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              showDiscountsOnly
                ? 'border-[#8B5D33] bg-[#8B5D33] text-[#FAF8F5]'
                : 'border-[#D4B999] bg-[#FDF8F2] text-[#8B5D33] hover:border-[#8B5D33]'
            }`}
          >
            <Percent className="h-3.5 w-3.5" />
            <span>Скидки</span>
            <span className="text-[11px] tabular-nums opacity-85">{discountCount}</span>
          </button>

          {/* Favorites Filter Tab */}
          <button
            type="button"
            onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
            aria-pressed={showFavoritesOnly}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              showFavoritesOnly
                ? 'border-[#9B2C2C] bg-[#9B2C2C] text-white'
                : 'border-[#E8C5C5] bg-[#FDF2F2] text-[#9B2C2C] hover:border-[#9B2C2C]'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${showFavoritesOnly ? 'fill-white' : 'fill-[#9B2C2C]'}`} />
            <span>Избранное</span>
            <span className="text-[11px] tabular-nums opacity-90">{favorites.length}</span>
          </button>
        </div>
      </div>

      {/* Compact Mobile Filter Bar + Full Controls on Tablet/Desktop */}
      <div className="mb-5 sm:mb-7 rounded-2xl border border-[#E6E0D6] bg-white p-3 sm:p-4">
        <div className="flex items-center justify-between gap-2 sm:hidden">
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as SortOrder)}
            aria-label="Сортировка"
            className="flex-1 min-w-0 rounded-xl border border-[#DFD8CB] bg-[#FAF8F5] px-3 py-2 text-xs font-medium text-[#181615] focus:border-[#181615] focus:outline-none"
          >
            <option value="popular">Сначала популярные</option>
            <option value="price_asc">Сначала дешевле</option>
            <option value="price_desc">Сначала дороже</option>
            <option value="discount">По размеру скидки</option>
          </select>

          <button
            type="button"
            onClick={() => setFiltersExpandedOnMobile((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#181615] bg-[#181615] px-3.5 py-2 text-xs font-semibold text-[#FAF8F5] whitespace-nowrap cursor-pointer"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Фильтры</span>
          </button>
        </div>

        <div
          className={`${
            filtersExpandedOnMobile ? 'mt-3 block' : 'hidden'
          } sm:block`}
        >
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-12">
            {/* Quick inline search */}
            <div className="relative sm:col-span-2 lg:col-span-4">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B645C]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Название, бренд, маска, нота..."
                aria-label="Фильтр каталога"
                className="w-full rounded-xl border border-[#DFD8CB] bg-[#FAF8F5] py-2 pr-9 pl-10 text-base sm:text-sm text-[#181615] placeholder:text-[#8A8177] focus:border-[#181615] focus:bg-white focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Очистить поиск"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#7A7167] hover:text-[#181615] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Sort Order (desktop/tablet) */}
            <div className="hidden sm:block lg:col-span-3">
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                aria-label="Сортировка"
                className="w-full rounded-xl border border-[#DFD8CB] bg-[#FAF8F5] px-3 py-2.5 text-sm font-medium text-[#181615] focus:border-[#181615] focus:outline-none cursor-pointer"
              >
                <option value="popular">Сначала популярные</option>
                <option value="price_asc">Сначала дешевле</option>
                <option value="price_desc">Сначала дороже</option>
                <option value="discount">По размеру скидки</option>
              </select>
            </div>

            {/* Budget Filter */}
            <div className="lg:col-span-2">
              <select
                value={budgetRange}
                onChange={(e) => setBudgetRange(e.target.value as BudgetRange)}
                aria-label="Фильтр бюджета"
                className="w-full rounded-xl border border-[#DFD8CB] bg-[#FAF8F5] px-3 py-2 sm:py-2.5 text-sm font-medium text-[#181615] focus:border-[#181615] focus:outline-none cursor-pointer"
              >
                <option value="all">Любой бюджет</option>
                <option value="under_50">До 50 BYN</option>
                <option value="under_150">До 150 BYN</option>
                <option value="under_350">До 350 BYN</option>
                <option value="over_350">От 350 BYN</option>
              </select>
            </div>

            {/* Brand Select */}
            <div className="sm:col-span-2 lg:col-span-3">
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                aria-label="Фильтр по бренду"
                className="w-full rounded-xl border border-[#DFD8CB] bg-[#FAF8F5] px-3 py-2 sm:py-2.5 text-sm font-medium text-[#181615] focus:border-[#181615] focus:outline-none cursor-pointer"
              >
                <option value="all">Все бренды ({BRAND_LIST.length})</option>
                {BRAND_LIST.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center gap-3 border-t border-[#F0ECE4] pt-2.5">
            <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#181615] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyInStock}
                onChange={(e) => setOnlyInStock(e.target.checked)}
                className="h-4 w-4 accent-[#181615] cursor-pointer"
              />
              <span>Только в наличии</span>
            </label>

            <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#181615] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyDecants}
                onChange={(e) => setOnlyDecants(e.target.checked)}
                className="h-4 w-4 accent-[#181615] cursor-pointer"
              />
              <span>Есть распив (3–15 мл)</span>
            </label>
          </div>
        </div>
      </div>

      {/* Interactive Scent & Note Finder (Collapsed by default on mobile so grid appears immediately!) */}
      {showPerfumeNoteFinder && (
        <div
          id="scent-finder"
          className="mb-6 sm:mb-8 rounded-2xl sm:rounded-3xl border border-[#E6E0D6] bg-[#F3EFE8] p-3.5 sm:p-6"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold tracking-wider text-[#9A6B3B] uppercase">
                <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">Подбор по характеру и нотам</span>
              </p>
              <h3 className="hidden sm:block mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#181615]">
                Какое звучание и ноты вам нравятся?
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setFinderOpen((p) => !p)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#D8CFC1] bg-white px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs font-semibold text-[#181615] hover:border-[#181615] cursor-pointer"
            >
              <span>{finderOpen ? 'Свернуть ноты' : 'Выбрать ноты'}</span>
              {finderOpen ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          {finderOpen && (
            <>
              <div className="mt-3.5 sm:mt-4 grid grid-cols-2 gap-2 sm:grid-cols-2 lg:grid-cols-3 sm:gap-2.5">
                {SCENT_FAMILY_FILTERS.map((fam) => {
                  const active = scentFamily === fam.id;
                  return (
                    <button
                      key={fam.id}
                      type="button"
                      onClick={() => setScentFamily(fam.id)}
                      aria-pressed={active}
                      className={`flex flex-col items-start rounded-xl sm:rounded-2xl border px-3 py-2.5 sm:px-4 sm:py-3 text-left transition-all duration-150 cursor-pointer ${
                        active
                          ? 'border-[#181615] bg-[#181615] text-[#FAF8F5] shadow-[0_6px_16px_rgba(24,22,21,0.12)]'
                          : 'border-[#E2DBD0] bg-white text-[#181615] hover:border-[#B6AC9D]'
                      }`}
                    >
                      <span className="text-xs sm:text-sm font-semibold">{fam.title}</span>
                      <span
                        className={`mt-0.5 text-[10px] sm:text-xs line-clamp-1 ${
                          active ? 'text-[#D8D1C5]' : 'text-[#6B645C]'
                        }`}
                      >
                        {fam.hint}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 border-t border-[#E4DDD1] pt-4">
                <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#5A544E]">
                    <Sparkles className="h-3.5 w-3.5 text-[#9A6B3B]" />
                    <span>Конкретные ноты</span>
                  </div>
                  {selectedNotes.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedNotes([])}
                      className="text-xs font-semibold text-[#9A6B3B] hover:underline self-start sm:self-auto cursor-pointer"
                    >
                      Очистить ноты ({selectedNotes.length})
                    </button>
                  )}
                </div>

                <div className="mt-2.5 grid grid-cols-2 gap-1.5 sm:grid-cols-3 sm:gap-2 md:grid-cols-4 lg:grid-cols-6">
                  {POPULAR_NOTES.map((note) => {
                    const active = selectedNotes.includes(note.id);
                    const count = noteMatchCounts[note.id] ?? 0;
                    return (
                      <button
                        key={note.id}
                        type="button"
                        onClick={() => toggleNote(note.id)}
                        aria-pressed={active}
                        className={`flex items-center justify-between gap-2 rounded-xl border px-2.5 py-2 sm:px-3 text-left text-xs sm:text-sm font-medium transition-all duration-150 cursor-pointer ${
                          active
                            ? 'border-[#181615] bg-[#181615] text-[#FAF8F5]'
                            : 'border-[#DFD8CB] bg-white text-[#181615] hover:border-[#9A6B3B]'
                        }`}
                      >
                        <span className="truncate">{note.label}</span>
                        <span
                          className={`text-[11px] tabular-nums shrink-0 ${
                            active ? 'text-[#D8D1C5]' : 'text-[#8A8177]'
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* Product Grid: 2 compact columns on phones, 2 spacious on tablet, 3 on desktop */}
      {visibleProducts.length > 0 ? (
        <>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-7">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {remainingCount > 0 && (
            <div className="mt-8 sm:mt-10 flex flex-col items-center justify-center gap-2.5 sm:flex-row sm:gap-3">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_STEP)}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[#181615] bg-[#181615] px-7 py-3 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[#2F2B28] cursor-pointer"
              >
                <span>Показать ещё ({Math.min(PAGE_STEP, remainingCount)})</span>
                <ChevronDown className="h-4 w-4" />
              </button>

              {remainingCount > PAGE_STEP && (
                <button
                  type="button"
                  onClick={() => setVisibleCount(filteredProducts.length)}
                  className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl border border-[#DFD8CB] bg-white px-6 py-3 text-sm font-semibold text-[#181615] transition-colors hover:border-[#181615] cursor-pointer"
                >
                  Показать все ({filteredProducts.length})
                </button>
              )}
            </div>
          )}
        </>
      ) : (
        <div className="rounded-3xl border border-[#E6E0D6] bg-white p-8 sm:p-12 text-center">
          <p className="font-display text-2xl font-semibold text-[#181615]">
            {showFavoritesOnly
              ? 'В «Избранном» пока ничего нет'
              : 'По вашему запросу товаров не найдено'}
          </p>
          <p className="mt-2 text-sm text-[#5A544E]">
            {showFavoritesOnly
              ? 'Нажмите на сердечко на любой карточке аромата или маски, чтобы сохранить её для сравнения.'
              : 'Попробуйте изменить бюджет, запрос, выбрать другой раздел или сбросить фильтры.'}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 rounded-xl bg-[#181615] px-6 py-2.5 text-sm font-semibold text-[#FAF8F5] hover:bg-[#2F2B28] cursor-pointer"
          >
            Показать весь каталог ({products.length})
          </button>
        </div>
      )}
    </section>
  );
}
