import { Clock, CreditCard, MapPin, Phone, Truck } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../context/StoreContext';
import { PHONE_LINES, STORE_LOCATIONS } from '../data/perfumeCatalog';

export function ShowroomsAndFooter() {
  const { toastMessage, setIsAdminOpen, orders } = useStore();

  return (
    <>
      <section
        id="showrooms"
        className="mx-auto max-w-[1360px] px-4 pt-8 pb-16 sm:px-5 sm:pt-10 sm:pb-20 md:px-10 md:pt-14 md:pb-24"
      >
        <div className="rounded-3xl border border-[#E6E0D6] bg-[#F3EFE8] p-5 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left: Delivery & Payment */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#9A6B3B] uppercase">
                  Условия сервиса
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#181615]">
                  Доставка и оплата
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5A544E]">
                  Доставляем оригинальные ароматы собственной курьерской службой по Минску и отправляем заказы по всей Беларуси.
                </p>

                <div className="mt-6 space-y-4">
                  <div className="flex items-start gap-3.5 rounded-2xl border border-[#E6E0D6] bg-white p-4">
                    <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#9A6B3B]" />
                    <div>
                      <p className="text-sm font-semibold text-[#181615]">
                        По Минску — бесплатно от 120 BYN
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#5A544E]">
                        При сумме до 120 BYN стоимость доставки — 8 BYN. Курьеры работают Пн–Пт 9:00–22:00, Сб–Вс 10:00–20:00.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 rounded-2xl border border-[#E6E0D6] bg-white p-4">
                    <CreditCard className="mt-0.5 h-5 w-5 shrink-0 text-[#9A6B3B]" />
                    <div>
                      <p className="text-sm font-semibold text-[#181615]">
                        По всей Беларуси за 1–3 дня
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#5A544E]">
                        От 120 BYN доставка в областные центры бесплатная. Оплата наличными, банковской картой, через ЕРИП или наложенным платежом.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Real Minsk Showrooms & Operator Phones */}
            <div id="contacts" className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#9A6B3B] uppercase">
                  Шоурумы в Минске и контакты
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#181615]">
                  Приходите послушать аромат лично
                </h2>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {STORE_LOCATIONS.map((loc) => (
                    <div
                      key={loc.id}
                      className="flex flex-col justify-between rounded-2xl border border-[#E6E0D6] bg-white p-5"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#9A6B3B]">
                          <MapPin className="h-4 w-4 shrink-0" />
                          <span>{loc.title}</span>
                        </div>
                        <p className="mt-2 text-base font-semibold text-[#181615]">
                          {loc.address}
                        </p>
                        <p className="mt-1 text-xs text-[#5A544E]">{loc.landmark}</p>
                      </div>

                      <div className="mt-4 flex items-center gap-2 border-t border-[#EFEAE0] pt-3 text-xs text-[#4A443E]">
                        <Clock className="h-3.5 w-3.5 shrink-0 text-[#7A7167]" />
                        <span>{loc.hours}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Operator Phones */}
              <div className="rounded-2xl border border-[#E6E0D6] bg-white p-5">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#181615]">
                    <Phone className="h-4 w-4 text-[#9A6B3B]" />
                    <span>Телефоны для консультации и заказа</span>
                  </span>
                  <span className="text-xs text-[#6B645C]">
                    Операторы: Пн–Пт 9:00–18:00 · Сб–Вс 10:00–18:00
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {PHONE_LINES.map((line) => (
                    <a
                      key={line.number}
                      href={line.href}
                      className="flex items-center justify-between gap-2 rounded-xl border border-[#EAE4D9] bg-[#FAF8F5] px-3.5 py-2.5 text-xs transition-colors hover:border-[#181615]"
                    >
                      <span className="font-medium text-[#6B645C]">{line.operator}</span>
                      <span className="font-semibold text-[#181615] tabular-nums">
                        {line.number}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E6E0D6] bg-[#FAF8F5] px-5 py-7 md:px-10">
        <div className="mx-auto flex max-w-[1360px] flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-xs text-[#6B645C]">
            © {new Date().getFullYear()} Parfumeria.by · Оригинальная парфюмерия в Беларуси
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <p className="text-xs text-[#6B645C]">
              г. Минск, пер. Тучинский, 2А · ТЦ «Дана Молл»
            </p>
            <button
              type="button"
              onClick={() => setIsAdminOpen(true)}
              className="rounded-lg border border-[#DFD8CB] bg-white px-3 py-1.5 text-xs font-medium text-[#4A443E] transition-colors hover:border-[#181615] hover:text-[#181615] cursor-pointer"
            >
              Кабинет магазина (демо){orders.length > 0 ? ` · ${orders.length}` : ''}
            </button>
          </div>
        </div>
      </footer>

      {/* Toast confirmation */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            transition={{ duration: 0.18 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-50 rounded-xl border border-[#322E2A] bg-[#181615] px-4 py-2.5 text-xs font-medium text-[#FAF8F5] shadow-[0_12px_30px_rgba(24,22,21,0.25)]"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
