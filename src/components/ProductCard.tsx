import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Eye, ShoppingBag } from 'lucide-react';
import { Product, Swatch } from '../data/catalog';
import { formatSoles } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  index?: number;
  selectedSwatchId: string;
  selectedVariant: string;
  onSelectSwatch: (productId: string, swatch: Swatch) => void;
  onOpenDetail: (product: Product) => void;
  onAddToOrder: (product: Product, swatch: Swatch, variant: string) => void;
  onOpenCart: () => void;
}

export function ProductCard({
  product,
  index = 0,
  selectedSwatchId,
  selectedVariant,
  onSelectSwatch,
  onOpenDetail,
  onAddToOrder,
  onOpenCart,
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);
  const [viewMode, setViewMode] = useState<'exterior' | 'interior'>('exterior');

  const activeSwatch =
    product.swatches.find((s) => s.id === selectedSwatchId) || product.swatches[0];

  const displayedImage =
    viewMode === 'interior' && product.interiorImage
      ? product.interiorImage
      : product.image;

  const discountPct =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(
          ((product.compareAtPrice - product.price) / product.compareAtPrice) * 100
        )
      : null;

  const handleAddToCart = () => {
    onAddToOrder(product, activeSwatch, selectedVariant);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 2600);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{
        duration: 0.45,
        delay: Math.min((index % 3) * 0.06, 0.18),
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -4 }}
      className="group bg-white rounded-2xl overflow-hidden border border-[#E4E2DC] shadow-[0_2px_12px_rgba(22,22,20,0.03)] hover:shadow-[0_20px_40px_rgba(22,22,20,0.09)] transition-shadow duration-300 flex flex-col"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E9E7E2]">
        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          aria-label={`Ver detalles de ${product.name}`}
          className="w-full h-full block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1B3B2B]"
        >
          <ResilientImage
            src={displayedImage}
            alt={product.alt}
            fallbackTitle={product.name}
            activeSwatch={viewMode === 'exterior' ? activeSwatch : undefined}
            className="w-full h-full object-cover group-hover:scale-[1.045]"
          />
        </button>

        {/* Subtle detail trigger revealed on hover */}
        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          className="pointer-events-none group-hover:pointer-events-auto opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-200 absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/92 backdrop-blur-sm border border-black/10 text-xs font-medium text-[#161614] shadow-xs cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" strokeWidth={1.75} />
          <span>Detalle</span>
        </button>

        {product.interiorImage && (
          <div
            role="group"
            aria-label="Cambiar vista del mueble"
            className="absolute bottom-3 right-3 z-10 inline-flex items-center p-0.5 bg-white/92 backdrop-blur-sm rounded-lg border border-black/10 shadow-xs"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setViewMode('exterior');
              }}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'exterior'
                  ? 'bg-[#161614] text-white'
                  : 'text-[#686660] hover:text-[#161614]'
              }`}
            >
              Exterior
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setViewMode('interior');
              }}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'interior'
                  ? 'bg-[#161614] text-white'
                  : 'text-[#686660] hover:text-[#161614]'
              }`}
            >
              Interior
            </button>
          </div>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => onOpenDetail(product)}
            className="block w-full text-left font-serif text-xl sm:text-[22px] leading-snug text-[#161614] hover:text-[#1B3B2B] transition-colors cursor-pointer truncate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B2B]"
          >
            {product.name}
          </button>

          <div className="flex items-center justify-between gap-2 pt-0.5">
            <div className="flex items-baseline gap-2.5">
              <span className="text-lg font-semibold text-[#1B3B2B] tabular-nums whitespace-nowrap">
                {formatSoles(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-xs text-[#8A8780] line-through tabular-nums whitespace-nowrap">
                  {formatSoles(product.compareAtPrice)}
                </span>
              )}
              {discountPct !== null && (
                <span className="text-xs font-medium text-[#1B3B2B] tabular-nums whitespace-nowrap">
                  -{discountPct}%
                </span>
              )}
            </div>
            <span className="text-xs text-[#686660] tabular-nums truncate">
              {product.dimensions}
            </span>
          </div>
        </div>

        <div className="space-y-3.5 pt-3.5 border-t border-[#F0EEE9]">
          <div className="flex items-center justify-between gap-2">
            <div
              className="flex items-center gap-2.5 shrink-0"
              role="radiogroup"
              aria-label={`Colores disponibles para ${product.name}`}
            >
              {product.swatches.map((swatch) => {
                const isSelected = swatch.id === activeSwatch.id;
                return (
                  <motion.button
                    key={swatch.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    aria-label={swatch.name}
                    title={swatch.name}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => onSelectSwatch(product.id, swatch)}
                    className={`w-6 h-6 rounded-full transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B2B] ${
                      isSelected
                        ? 'ring-2 ring-[#1B3B2B] ring-offset-2 ring-offset-white scale-110'
                        : 'border border-black/15 hover:scale-105'
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  />
                );
              })}
            </div>
            <span className="text-xs font-medium text-[#686660] truncate">
              {activeSwatch.name}
            </span>
          </div>

          {justAdded ? (
            <motion.div
              initial={{ opacity: 0.7, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2"
            >
              <button
                type="button"
                onClick={handleAddToCart}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[42px] text-xs font-medium text-[#1B3B2B] bg-[#E9E7E2] hover:bg-[#DFDDD6] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <Check className="w-4 h-4 shrink-0" strokeWidth={2} />
                <span>Agregado</span>
              </button>
              <button
                type="button"
                onClick={onOpenCart}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[42px] text-xs font-medium text-white bg-[#1B3B2B] hover:bg-[#161614] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Ver carrito</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </button>
            </motion.div>
          ) : (
            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={handleAddToCart}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] text-sm font-medium text-white bg-[#1B3B2B] hover:bg-[#161614] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B2B]"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" strokeWidth={1.75} />
              <span>Agregar al carrito</span>
            </motion.button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
