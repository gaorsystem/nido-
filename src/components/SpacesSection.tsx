import { motion } from 'motion/react';
import { FEATURED_OBJECT, LOOKBOOK_IMAGE, Product, Swatch } from '../data/catalog';
import { ProductCard } from './ProductCard';
import { ResilientImage } from './ResilientImage';

interface SpacesSectionProps {
  selectedSwatchId: string;
  selectedVariant: string;
  onSelectSwatch: (productId: string, swatch: Swatch) => void;
  onOpenDetail: (product: Product) => void;
  onAddToOrder: (product: Product, swatch: Swatch, variant: string) => void;
  onOpenCart: () => void;
}

export function SpacesSection({
  selectedSwatchId,
  selectedVariant,
  onSelectSwatch,
  onOpenDetail,
  onAddToOrder,
  onOpenCart,
}: SpacesSectionProps) {
  return (
    <section
      id="espacios"
      className="max-w-[1360px] mx-auto px-6 md:px-10 py-14 md:py-20 border-t border-[#E4E2DC] print:hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="mb-8 md:mb-10"
      >
        <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-[#161614]">
          Espacios y luz
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 bg-white rounded-2xl overflow-hidden border border-[#E4E2DC] shadow-[0_2px_12px_rgba(22,22,20,0.03)] flex flex-col group"
        >
          <div className="relative flex-1 min-h-[280px] sm:min-h-[360px] w-full overflow-hidden bg-[#E9E7E2]">
            <ResilientImage
              src={LOOKBOOK_IMAGE.src}
              alt={LOOKBOOK_IMAGE.alt}
              fallbackTitle="Espacio"
              className="w-full h-full lg:absolute lg:inset-0 object-cover group-hover:scale-[1.03]"
            />
          </div>
          <div className="p-5 sm:p-6 flex items-center justify-between gap-4 text-xs text-[#686660] border-t border-[#F0EEE9]">
            <span>Comedor y lectura · Madera y lino natural</span>
            <a
              href="#cat"
              className="text-[#1B3B2B] font-medium hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Explorar piezas
            </a>
          </div>
        </motion.div>

        <div id="objeto" className="lg:col-span-5">
          <ProductCard
            index={1}
            product={FEATURED_OBJECT}
            selectedSwatchId={selectedSwatchId}
            selectedVariant={selectedVariant}
            onSelectSwatch={onSelectSwatch}
            onOpenDetail={onOpenDetail}
            onAddToOrder={onAddToOrder}
            onOpenCart={onOpenCart}
          />
        </div>
      </div>
    </section>
  );
}
