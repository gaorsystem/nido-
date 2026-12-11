import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { BackToTopButton } from './components/BackToTopButton';
import { CatalogSection } from './components/CatalogSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { IntroCurtain } from './components/IntroCurtain';
import { OrderDrawer } from './components/OrderDrawer';
import { ProductModal } from './components/ProductModal';
import { QrPosterModal } from './components/QrPosterModal';
import { SpacesSection } from './components/SpacesSection';
import { VendorDemoModal } from './components/VendorDemoModal';
import {
  ALL_PRODUCTS,
  CATALOG_PRODUCTS,
  Category,
  DEFAULT_STORE_CONFIG,
  FEATURED_OBJECT,
  Product,
  StoreConfig,
  Swatch,
} from './data/catalog';
import { OrderItem, normalizeWhatsAppNumber } from './utils/whatsapp';

function readInitialConfigFromUrl(): StoreConfig {
  if (typeof window === 'undefined') return DEFAULT_STORE_CONFIG;
  const params = new URLSearchParams(window.location.search);
  const tienda = params.get('tienda')?.trim();
  const ciudad = params.get('ciudad')?.trim();
  const wa = params.get('wa')?.trim();

  return {
    storeName: tienda || DEFAULT_STORE_CONFIG.storeName,
    city: ciudad || DEFAULT_STORE_CONFIG.city,
    whatsappNumber: wa || DEFAULT_STORE_CONFIG.whatsappNumber,
  };
}

function shouldShowInitialIntro(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  if (params.get('skipIntro') === '1') return false;
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const INITIAL_SWATCHES: Record<string, string> = Object.fromEntries(
  ALL_PRODUCTS.map((p) => [p.id, p.swatches[0].id])
);

const INITIAL_VARIANTS: Record<string, string> = Object.fromEntries(
  ALL_PRODUCTS.map((p) => [p.id, p.variants[0]])
);

export default function App() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [showIntro, setShowIntro] = useState<boolean>(shouldShowInitialIntro);
  const [storeConfig, setStoreConfig] = useState<StoreConfig>(
    readInitialConfigFromUrl
  );
  const [customProduct, setCustomProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState<Category>('Todos');
  const [selectedSwatches, setSelectedSwatches] =
    useState<Record<string, string>>(INITIAL_SWATCHES);
  const [selectedVariants, setSelectedVariants] =
    useState<Record<string, string>>(INITIAL_VARIANTS);
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isVendorModalOpen, setIsVendorModalOpen] = useState(false);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);

  const products = useMemo(
    () => (customProduct ? [customProduct, ...CATALOG_PRODUCTS] : CATALOG_PRODUCTS),
    [customProduct]
  );

  useEffect(() => {
    document.title = `${storeConfig.storeName} — Menos cosas. Mejor hogar.`;
  }, [storeConfig.storeName]);

  const syncUrlParams = (config: StoreConfig) => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.set('tienda', config.storeName);
    url.searchParams.set('wa', normalizeWhatsAppNumber(config.whatsappNumber));
    url.searchParams.set('ciudad', config.city);
    window.history.replaceState({}, '', url.toString());
  };

  const handleUpdateConfig = (next: StoreConfig) => {
    setStoreConfig(next);
    syncUrlParams(next);
  };

  const handleResetAll = () => {
    setStoreConfig(DEFAULT_STORE_CONFIG);
    setCustomProduct(null);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.search = '';
      window.history.replaceState({}, '', url.toString());
    }
  };

  const handleAddCustomProduct = (product: Product) => {
    setCustomProduct(product);
    setSelectedSwatches((prev) => ({
      ...prev,
      [product.id]: product.swatches[0].id,
    }));
    setSelectedVariants((prev) => ({
      ...prev,
      [product.id]: product.variants[0],
    }));
    setActiveCategory('Todos');
  };

  const handleSelectSwatch = (productId: string, swatch: Swatch) => {
    setSelectedSwatches((prev) => ({
      ...prev,
      [productId]: swatch.id,
    }));
  };

  const handleSelectVariant = (productId: string, variant: string) => {
    setSelectedVariants((prev) => ({
      ...prev,
      [productId]: variant,
    }));
  };

  const handleAddToOrder = (
    product: Product,
    swatch: Swatch,
    variant: string
  ) => {
    setOrderItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.productId === product.id &&
          item.swatchId === swatch.id &&
          item.variantName === variant
      );

      if (existingIndex !== -1) {
        return prev.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          price: product.price,
          variantName: variant,
          swatchId: swatch.id,
          swatchName: swatch.name,
          swatchHex: swatch.hex,
          image: product.image,
          quantity: 1,
        },
      ];
    });
  };

  const handleUpdateQty = (
    productId: string,
    swatchId: string,
    variantName: string,
    delta: number
  ) => {
    setOrderItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId &&
          item.swatchId === swatchId &&
          item.variantName === variantName
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (
    productId: string,
    swatchId: string,
    variantName: string
  ) => {
    setOrderItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.productId === productId &&
            item.swatchId === swatchId &&
            item.variantName === variantName
          )
      )
    );
  };

  const totalCount = orderItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F2F1EE] text-[#161614] flex flex-col">
        <AnimatePresence>
          {showIntro && (
            <IntroCurtain
              key="intro-curtain"
              storeName={storeConfig.storeName}
              city={storeConfig.city}
              onFinish={() => setShowIntro(false)}
            />
          )}
        </AnimatePresence>

        <Header
          storeName={storeConfig.storeName}
          orderCount={totalCount}
          onOpenDrawer={() => setIsDrawerOpen(true)}
        />

        <main className="flex-1">
          <Hero
            sectionRef={heroRef}
            storeName={storeConfig.storeName}
            city={storeConfig.city}
            onOpenProduct={setDetailProduct}
            onReplayIntro={() => setShowIntro(true)}
          />

          <CatalogSection
            products={products}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            selectedSwatches={selectedSwatches}
            selectedVariants={selectedVariants}
            onSelectSwatch={handleSelectSwatch}
            onOpenDetail={setDetailProduct}
            onAddToOrder={handleAddToOrder}
            onOpenCart={() => setIsDrawerOpen(true)}
          />

          <SpacesSection
            selectedSwatchId={
              selectedSwatches[FEATURED_OBJECT.id] || FEATURED_OBJECT.swatches[0].id
            }
            selectedVariant={
              selectedVariants[FEATURED_OBJECT.id] || FEATURED_OBJECT.variants[0]
            }
            onSelectSwatch={handleSelectSwatch}
            onOpenDetail={setDetailProduct}
            onAddToOrder={handleAddToOrder}
            onOpenCart={() => setIsDrawerOpen(true)}
          />
        </main>

        <Footer
          storeConfig={storeConfig}
          onOpenCart={() => setIsDrawerOpen(true)}
          onOpenVendorDemo={() => setIsVendorModalOpen(true)}
          onOpenQr={() => setIsQrModalOpen(true)}
        />

        <AnimatePresence>
          {detailProduct && (
            <ProductModal
              key={detailProduct.id}
              product={detailProduct}
              selectedSwatchId={
                selectedSwatches[detailProduct.id] || detailProduct.swatches[0].id
              }
              selectedVariant={
                selectedVariants[detailProduct.id] || detailProduct.variants[0]
              }
              orderCount={totalCount}
              onSelectSwatch={handleSelectSwatch}
              onSelectVariant={handleSelectVariant}
              onAddToOrder={handleAddToOrder}
              onOpenCart={() => setIsDrawerOpen(true)}
              onClose={() => setDetailProduct(null)}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isDrawerOpen && (
            <OrderDrawer
              key="order-drawer"
              storeConfig={storeConfig}
              isOpen={isDrawerOpen}
              items={orderItems}
              onClose={() => setIsDrawerOpen(false)}
              onUpdateQty={handleUpdateQty}
              onRemoveItem={handleRemoveItem}
            />
          )}
        </AnimatePresence>

        <VendorDemoModal
          isOpen={isVendorModalOpen}
          storeConfig={storeConfig}
          customProduct={customProduct}
          onUpdateConfig={handleUpdateConfig}
          onAddCustomProduct={handleAddCustomProduct}
          onRemoveCustomProduct={() => setCustomProduct(null)}
          onResetAll={handleResetAll}
          onOpenQr={() => setIsQrModalOpen(true)}
          onClose={() => setIsVendorModalOpen(false)}
        />

        <QrPosterModal
          isOpen={isQrModalOpen}
          storeConfig={storeConfig}
          onClose={() => setIsQrModalOpen(false)}
        />

        <BackToTopButton heroRef={heroRef} />
      </div>
    </MotionConfig>
  );
}
