import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORY_CARDS, Category, Product, Swatch } from '../data/catalog';
import { ProductCard } from './ProductCard';
import { ResilientImage } from './ResilientImage';

interface CatalogSectionProps {
  products: Product[];
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
  selectedSwatches: Record<string, string>;
  selectedVariants: Record<string, string>;
  onSelectSwatch: (productId: string, swatch: Swatch) => void;
  onOpenDetail: (product: Product) => void;
  onAddToOrder: (product: Product, swatch: Swatch, variant: string) => void;
  onOpenCart: () => void;
}

export function CatalogSection({
  products,
  activeCategory,
  onCategoryChange,
  selectedSwatches,
  selectedVariants,
  onSelectSwatch,
  onOpenDetail,
  onAddToOrder,
  onOpenCart,
}: CatalogSectionProps) {
  const filteredProducts =
    activeCategory === 'Todos'
      ? products
      : products.filter((item) => item.category === activeCategory);

  const getCountForCategory = (category: Category) => {
    if (category === 'Todos') return products.length;
    return products.filter((item) => item.category === category).length;
  };

  return (
    <section
      id="cat"
      className="max-w-[1360px] mx-auto px-6 md:px-10 py-10 md:py-14 border-t border-[#E4E2DC] print:hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-baseline justify-between gap-4 mb-6 md:mb-8"
      >
        <h2 className="font-serif text-3xl sm:text-4xl leading-none font-normal tracking-[-0.02em] text-[#161614]">
          Catálogo
        </h2>

        {activeCategory !== 'Todos' && (
          <button
            type="button"
            onClick={() => onCategoryChange('Todos')}
            className="text-xs font-medium text-[#1B3B2B] hover:text-[#161614] underline underline-offset-4 cursor-pointer whitespace-nowrap"
          >
            Ver todo
          </button>
        )}
      </motion.div>

      {/* Visual Photographic Category Selector */}
      <div
        role="tablist"
        aria-label="Categorías por ambiente"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 md:gap-4 mb-9 md:mb-11"
      >
        {CATEGORY_CARDS.map((cat, idx) => {
          const isActive = cat.id === activeCategory;
          const count = getCountForCategory(cat.id);

          return (
            <motion.button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onCategoryChange(cat.id)}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.985 }}
              className={`group relative rounded-2xl overflow-hidden text-left transition-all duration-250 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B2B] ${
                idx === 0 ? 'col-span-2 sm:col-span-1' : ''
              } ${
                isActive
                  ? 'ring-2 ring-[#1B3B2B] ring-offset-2 ring-offset-[#F2F1EE] shadow-[0_14px_28px_rgba(27,59,43,0.16)]'
                  : 'border border-[#E4E2DC] shadow-[0_2px_10px_rgba(22,22,20,0.04)] hover:shadow-[0_12px_24px_rgba(22,22,20,0.10)]'
              }`}
            >
              <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full bg-[#161A17] overflow-hidden">
                <ResilientImage
                  src={cat.image}
                  alt={cat.alt}
                  fallbackTitle={cat.title}
                  className={`w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive ? 'scale-[1.04]' : 'group-hover:scale-[1.07]'
                  }`}
                />

                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    isActive
                      ? 'bg-gradient-to-t from-[#11241A]/85 via-[#11241A]/25 to-transparent'
                      : 'bg-gradient-to-t from-black/75 via-black/15 to-transparent group-hover:from-black/85'
                  }`}
                />

                <div className="absolute top-2.5 right-2.5 z-10 w-7 h-7 rounded-full flex items-center justify-center bg-white/15 backdrop-blur-sm border border-white/20 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </div>

                <div className="absolute inset-x-0 bottom-0 z-10 p-3.5 sm:p-4 text-white flex items-baseline justify-between gap-2">
                  <span className="font-serif text-lg sm:text-xl leading-tight font-normal tracking-[-0.01em] truncate">
                    {cat.title}
                  </span>
                  <span className="text-xs text-white/80 tabular-nums shrink-0">
                    {count}
                  </span>
                </div>
              </div>

              {isActive && (
                <motion.div
                  layoutId="active-category-indicator"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="h-1 w-full bg-[#1B3B2B]"
                />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Product Gallery Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-9"
      >
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              index={index}
              product={product}
              selectedSwatchId={
                selectedSwatches[product.id] || product.swatches[0].id
              }
              selectedVariant={
                selectedVariants[product.id] || product.variants[0]
              }
              onSelectSwatch={onSelectSwatch}
              onOpenDetail={onOpenDetail}
              onAddToOrder={onAddToOrder}
              onOpenCart={onOpenCart}
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
