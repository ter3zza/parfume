import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import React, { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { AudienceCategory } from '../types/perfume';

export function StoreHeader() {
  const {
    cartCount,
    setIsCartOpen,
    favorites,
    showFavoritesOnly,
    setShowFavoritesOnly,
    setShowDiscountsOnly,
    searchQuery,
    setSearchQuery,
    setSelectedAudience,
    products,
  } = useStore();
  const [bannerVisible, setBannerVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToCatalog = (category?: AudienceCategory, onlyDiscounts = false) => {
    setMobileOpen(false);
    setShowFavoritesOnly(false);
    setShowDiscountsOnly(onlyDiscounts);
    if (category) {
      setSelectedAudience(category);
    }
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleFavoritesClick = () => {
    setMobileOpen(false);
    const nextVal = !showFavoritesOnly;
    setShowFavoritesOnly(nextVal);
    if (nextVal) {
      setSelectedAudience('all');
      const el = document.getElementById('catalog');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToContacts = () => {
    setMobileOpen(false);
    const el = document.getElementById('contacts');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="sticky top-0 z-40">
      {/* Slim dismissible top info strip */}
      <AnimatePresence>
        {bannerVisible && (
          <motion.div
            initial={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden bg-[#181615] text-[#FAF8F5]"
          >
            <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-3 px-4 py-2 text-[11px] sm:px-5 sm:text-xs md:px-10">
              <span className="truncate font-medium">
                Бесплатная доставка от 120 BYN по Минску и РБ · {products.length} товаров с реальными ценами
              </span>
              <button
                type="button"
                onClick={() => setBannerVisible(false)}
                aria-label="Скрыть уведомление о доставке"
                className="shrink-0 rounded p-0.5 text-[#D8D1C5] hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Header */}
      <header
        className={`transition-colors duration-200 ${
          scrolled
            ? 'bg-[#FAF8F5] border-b border-[#DFD8CB] shadow-[0_4px_20px_rgba(24,22,21,0.06)]'
            : 'bg-[#FAF8F5] border-b border-[#E6E0D6]'
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-2.5 px-4 py-2.5 sm:gap-4 sm:px-5 sm:py-3 md:px-10">
          {/* Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-xl sm:text-2xl md:text-[1.7rem] font-semibold tracking-tight text-[#181615] whitespace-nowrap shrink-0"
          >
            Parfumeria.by
          </a>

          {/* Prominent Center Search Bar (Tablet & Desktop) */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex flex-1 max-w-lg xl:max-w-xl items-center overflow-hidden rounded-xl border-2 border-[#181615] bg-white shadow-[0_2px_10px_rgba(24,22,21,0.05)]"
          >
            <Search className="ml-3.5 h-4 w-4 shrink-0 text-[#6B645C]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Поиск: духи, маска, бренд или нота..."
              aria-label="Поиск по всему каталогу Parfumeria.by"
              className="w-full min-w-0 bg-transparent px-3 py-2 text-sm text-[#181615] placeholder:text-[#8A8177] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Очистить поиск"
                className="px-2 text-[#7A7167] hover:text-[#181615] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
            <button
              type="submit"
              className="bg-[#181615] px-4 lg:px-5 py-2.5 text-sm font-semibold text-[#FAF8F5] hover:bg-[#2F2B28] transition-colors whitespace-nowrap cursor-pointer"
            >
              Найти
            </button>
          </form>

          {/* Compact Quick Links + Favorites + Cart */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <nav
              aria-label="Основные разделы"
              className="hidden xl:flex items-center gap-5 mr-2 text-sm font-medium text-[#5A544E]"
            >
              <button
                type="button"
                onClick={() => scrollToCatalog('all', true)}
                className="text-[#8B5D33] font-semibold hover:text-[#181615] whitespace-nowrap cursor-pointer"
              >
                Скидки
              </button>
              <button
                type="button"
                onClick={() => scrollToCatalog('skincare')}
                className="hover:text-[#181615] whitespace-nowrap cursor-pointer"
              >
                Маски и уход
              </button>
              <button
                type="button"
                onClick={() => scrollToCatalog('sets')}
                className="hover:text-[#181615] whitespace-nowrap cursor-pointer"
              >
                Наборы
              </button>
              <button
                type="button"
                onClick={scrollToContacts}
                className="hover:text-[#181615] whitespace-nowrap cursor-pointer"
              >
                Магазины
              </button>
            </nav>

            {/* Favorites Button */}
            <button
              type="button"
              onClick={handleFavoritesClick}
              aria-pressed={showFavoritesOnly}
              aria-label="Избранные товары"
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                showFavoritesOnly
                  ? 'border-[#9B2C2C] bg-[#FDF2F2] text-[#9B2C2C]'
                  : 'border-[#DFD8CB] bg-white text-[#181615] hover:border-[#181615]'
              }`}
            >
              <Heart
                className={`h-4 w-4 ${
                  showFavoritesOnly || favorites.length > 0
                    ? 'fill-[#9B2C2C] text-[#9B2C2C]'
                    : 'text-[#5A544E]'
                }`}
              />
              <span className="hidden sm:inline">Избранное</span>
              {favorites.length > 0 && (
                <span className="text-[11px] font-bold tabular-nums">
                  {favorites.length}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#181615] bg-[#181615] px-3 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm font-semibold text-[#FAF8F5] transition-all duration-150 hover:bg-[#2C2825] whitespace-nowrap cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Корзина</span>
              {cartCount > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-md bg-[#FAF8F5] px-1.5 text-[11px] font-bold text-[#181615] tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
              aria-expanded={mobileOpen}
              className="inline-flex xl:hidden items-center justify-center rounded-xl border border-[#DDD6CA] bg-white p-2 sm:p-2.5 text-[#181615] cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Always-Visible Mobile Search Bar (text-base prevents iOS auto-zoom) */}
        <div className="md:hidden border-t border-[#ECE7DD] bg-[#FAF8F5] px-4 py-2">
          <form
            onSubmit={handleSearchSubmit}
            className="flex items-center overflow-hidden rounded-xl border-2 border-[#181615] bg-white"
          >
            <Search className="ml-3 h-4 w-4 shrink-0 text-[#6B645C]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Поиск: духи, маска, бренд..."
              aria-label="Поиск по каталогу"
              className="w-full min-w-0 bg-transparent px-2.5 py-2 text-base text-[#181615] placeholder:text-[#8A8177] focus:outline-none"
            />
            <button
              type="submit"
              className="bg-[#181615] px-4 py-2.5 text-xs font-semibold text-[#FAF8F5] whitespace-nowrap cursor-pointer"
            >
              Найти
            </button>
          </form>
        </div>

        {/* Mobile/Tablet Nav Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="xl:hidden border-t border-[#E6E0D6] bg-[#FAF8F5] px-5 pb-5 pt-3"
            >
              <nav className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => scrollToCatalog('all', true)}
                  className="py-2.5 text-left text-base font-semibold text-[#8B5D33]"
                >
                  Скидки и акции
                </button>
                <button
                  type="button"
                  onClick={() => scrollToCatalog('all')}
                  className="py-2.5 text-left text-base font-medium text-[#181615]"
                >
                  Весь каталог парфюмерии
                </button>
                <button
                  type="button"
                  onClick={() => scrollToCatalog('skincare')}
                  className="py-2.5 text-left text-base font-medium text-[#181615]"
                >
                  Маски и уход за кожей
                </button>
                <button
                  type="button"
                  onClick={() => scrollToCatalog('makeup')}
                  className="py-2.5 text-left text-base font-medium text-[#181615]"
                >
                  Декоративная косметика
                </button>
                <button
                  type="button"
                  onClick={() => scrollToCatalog('sets')}
                  className="py-2.5 text-left text-base font-medium text-[#181615]"
                >
                  Подарочные наборы и боксы
                </button>
                <button
                  type="button"
                  onClick={scrollToContacts}
                  className="py-2.5 text-left text-base font-medium text-[#181615]"
                >
                  Шоурумы в Минске и контакты
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}
