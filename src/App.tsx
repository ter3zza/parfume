import { MotionConfig } from 'motion/react';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { OwnerAdminModal } from './components/OwnerAdminModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ShowroomsAndFooter } from './components/ShowroomsAndFooter';
import { StoreHeader } from './components/StoreHeader';
import { StoreHero } from './components/StoreHero';
import { StoreProvider } from './context/StoreContext';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <div className="min-h-screen bg-[#FAF8F5] text-[#181615]">
          <StoreHeader />

          <main>
            <StoreHero />
            <CatalogSection />
            <ShowroomsAndFooter />
          </main>

          <ProductDetailModal />
          <CartDrawer />
          <OwnerAdminModal />
        </div>
      </StoreProvider>
    </MotionConfig>
  );
}
