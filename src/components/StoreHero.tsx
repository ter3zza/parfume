import { ArrowRight, Percent, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useStore } from '../context/StoreContext';

const TRUST_HIGHLIGHTS = [
  {
    title: 'Оригинал с 2008 года',
    subtitle: 'Сертификаты ЕАС на все позиции',
  },
  {
    title: 'Распив от 3 до 15 мл',
    subtitle: 'Фирменные тревел-флаконы',
  },
  {
    title: 'Парфюм, маски и уход',
    subtitle: 'Люкс, ниша, наборы и косметика',
  },
  {
    title: 'От 120 BYN бесплатно',
    subtitle: 'Доставка по Минску и всей РБ',
  },
];

export function StoreHero() {
  const { setSelectedAudience, setShowDiscountsOnly, setShowFavoritesOnly } = useStore();

  const scrollToCatalog = (category: 'all' | 'skincare', onlyDiscounts = false) => {
    setShowFavoritesOnly(false);
    setShowDiscountsOnly(onlyDiscounts);
    setSelectedAudience(category);
    const el = document.getElementById('catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToFinder = () => {
    setShowFavoritesOnly(false);
    setShowDiscountsOnly(false);
    setSelectedAudience('all');
    const el = document.getElementById('scent-finder');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="top" className="mx-auto max-w-[1360px] px-3.5 pt-4 pb-6 sm:px-5 sm:pt-8 sm:pb-12 md:px-10 md:pt-10 md:pb-14">
      <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-7 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Clear Typography & Actions */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between rounded-2xl sm:rounded-3xl border border-[#E6E0D6] bg-[#F3EFE8] p-5 sm:p-9 lg:col-span-6 lg:p-11"
        >
          <div>
            <p className="text-[11px] sm:text-xs font-medium tracking-wide text-[#6E655D]">
              Минск · пер. Тучинский, 2А · ТЦ «Дана Молл»
            </p>

            <h1 className="mt-2 sm:mt-4 font-display text-[1.75rem] sm:text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-tight text-[#181615]">
              Оригинальная парфюмерия, распив и уход с доставкой по Беларуси
            </h1>

            <p className="mt-2.5 sm:mt-4 max-w-xl text-xs sm:text-base leading-relaxed text-[#5A544E]">
              Люксовые и нишевые ароматы, распив от 3 мл, подарочные наборы, маски, кремы и косметика — удобный поиск по бренду, бюджету и нотам.
            </p>
          </div>

          <div className="mt-4 sm:mt-8 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
            <button
              type="button"
              onClick={() => scrollToCatalog('all', false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#181615] px-4 py-2.5 sm:px-6 sm:py-3.5 text-xs sm:text-sm font-semibold text-[#FAF8F5] transition-all duration-150 hover:bg-[#2E2A27] whitespace-nowrap cursor-pointer"
            >
              <span>Весь каталог</span>
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollToCatalog('all', true)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D4B999] bg-[#FDF8F2] px-4 py-2.5 sm:px-5 sm:py-3.5 text-xs sm:text-sm font-semibold text-[#8B5D33] transition-all duration-150 hover:border-[#8B5D33] whitespace-nowrap cursor-pointer"
            >
              <Percent className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>Скидки</span>
            </button>

            <button
              type="button"
              onClick={scrollToFinder}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#CFC7B9] bg-white px-4 py-2.5 sm:px-5 sm:py-3.5 text-xs sm:text-sm font-semibold text-[#181615] transition-all duration-150 hover:border-[#181615] whitespace-nowrap cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#9A6B3B]" />
              <span>По нотам</span>
            </button>

            <button
              type="button"
              onClick={() => scrollToCatalog('skincare', false)}
              className="inline-flex items-center justify-center rounded-xl border border-[#CFC7B9] bg-white px-4 py-2.5 sm:px-5 sm:py-3.5 text-xs sm:text-sm font-semibold text-[#181615] transition-all duration-150 hover:border-[#181615] whitespace-nowrap cursor-pointer"
            >
              <span>Маски и уход</span>
            </button>
          </div>
        </motion.div>

        {/* Right Column: Real Parfumeria.by Photography (compact on phones) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-44 sm:h-64 lg:h-auto lg:min-h-[320px] overflow-hidden rounded-2xl sm:rounded-3xl border border-[#E6E0D6] bg-white lg:col-span-6"
        >
          <img
            src="/products/hero_otlivant.jpg"
            alt="Оригинальные флаконы и тревел-распив Parfumeria.by"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181615]/75 via-[#181615]/10 to-transparent"
          />
          <div className="absolute bottom-3 left-4 right-4 sm:bottom-5 sm:left-6 sm:right-6 flex items-end justify-between gap-2 text-[#FAF8F5]">
            <div>
              <p className="text-[10px] sm:text-xs font-medium tracking-wider text-[#E6DFD3] uppercase">
                Оригиналы и распив Parfumeria.by
              </p>
              <p className="font-display text-base sm:text-2xl font-semibold">
                Amouage · Tom Ford · YSL · Chanel
              </p>
            </div>
            <span className="hidden sm:inline text-xs font-medium text-[#EFEAE0] whitespace-nowrap">
              Оплата ЕРИП и картой
            </span>
          </div>
        </motion.div>
      </div>

      {/* Compact 2x2 mobile / 4-col desktop Trust Strip */}
      <div className="mt-3 sm:mt-6 grid grid-cols-2 gap-2 sm:gap-4 lg:grid-cols-4">
        {TRUST_HIGHLIGHTS.map((item) => (
          <div
            key={item.title}
            className="rounded-xl sm:rounded-2xl border border-[#E6E0D6] bg-white px-3 py-2.5 sm:px-5 sm:py-4"
          >
            <p className="text-[11px] sm:text-sm font-semibold text-[#181615] leading-tight">
              {item.title}
            </p>
            <p className="mt-0.5 sm:mt-1 text-[10px] sm:text-xs text-[#6B645C] leading-snug">
              {item.subtitle}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
