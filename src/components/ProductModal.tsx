import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, ShoppingBag, X } from 'lucide-react';
import { Product, Swatch } from '../data/catalog';
import { formatSoles } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface ProductModalProps {
  product: Product | null;
  selectedSwatchId: string;
  selectedVariant: string;
  orderCount: number;
  onSelectSwatch: (productId: string, swatch: Swatch) => void;
  onSelectVariant: (productId: string, variant: string) => void;
  onAddToOrder: (product: Product, swatch: Swatch, variant: string) => void;
  onOpenCart: () => void;
  onClose: () => void;
}

export function ProductModal({
  product,
  selectedSwatchId,
  selectedVariant,
  orderCount,
  onSelectSwatch,
  onSelectVariant,
  onAddToOrder,
  onOpenCart,
  onClose,
}: ProductModalProps) {
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [viewMode, setViewMode] = useState<'exterior' | 'interior'>('exterior');

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  useEffect(() => {
    setAddedFeedback(false);
    setViewMode('exterior');
  }, [product?.id]);

  if (!product) return null;

  const activeSwatch =
    product.swatches.find((s) => s.id === selectedSwatchId) || product.swatches[0];
  const activeVariant = selectedVariant || product.variants[0];

  const displayedImage =
    viewMode === 'interior' && product.interiorImage
      ? product.interiorImage
      : product.image;

  const handleAdd = () => {
    onAddToOrder(product, activeSwatch, activeVariant);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/45 backdrop-blur-xs print:hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 8 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalle"
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-[#F2F1EE]/90 text-[#161614] hover:bg-[#E9E7E2] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1B3B2B]"
        >
          <X className="w-4 h-4" strokeWidth={1.75} />
        </button>

        <div className="md:col-span-7 bg-[#E9E7E2] relative">
          <div className="aspect-[4/3] md:aspect-auto md:h-full w-full">
            <ResilientImage
              src={displayedImage}
              alt={product.alt}
              fallbackTitle={product.name}
              activeSwatch={viewMode === 'exterior' ? activeSwatch : undefined}
              className="w-full h-full object-cover"
            />
          </div>

          {product.interiorImage && (
            <div
              role="group"
              aria-label="Cambiar vista del mueble"
              className="absolute bottom-4 right-4 z-10 inline-flex items-center p-0.5 bg-white/95 backdrop-blur-sm rounded-md border border-black/10 shadow-sm"
            >
              <button
                type="button"
                onClick={() => setViewMode('exterior')}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                  viewMode === 'exterior'
                    ? 'bg-[#161614] text-white'
                    : 'text-[#686660] hover:text-[#161614]'
                }`}
              >
                Exterior
              </button>
              <button
                type="button"
                onClick={() => setViewMode('interior')}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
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

        <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#686660] tabular-nums">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.dimensions}</span>
              <span aria-hidden="true">·</span>
              <span>{product.leadTime}</span>
            </div>

            <div className="space-y-2">
              <h3
                id="modal-product-title"
                className="font-serif text-3xl font-normal text-[#161614] tracking-[-0.02em]"
              >
                {product.name}
              </h3>
              <div className="flex items-baseline gap-3">
                <p className="text-2xl font-semibold text-[#1B3B2B] tabular-nums">
                  {formatSoles(product.price)}
                </p>
                {product.compareAtPrice && (
                  <p className="text-sm text-[#8A8780] line-through tabular-nums">
                    {formatSoles(product.compareAtPrice)}
                  </p>
                )}
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#686660]">
              {product.material}
            </p>

            {product.variants.length > 1 && (
              <div className="space-y-2">
                <span className="block text-xs text-[#686660]">
                  Medida o material
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {product.variants.map((variant) => {
                    const isActive = variant === activeVariant;
                    return (
                      <button
                        key={variant}
                        type="button"
                        onClick={() => onSelectVariant(product.id, variant)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                          isActive
                            ? 'bg-[#161614] text-white border-[#161614]'
                            : 'bg-[#F2F1EE] text-[#161614] border-transparent hover:border-[#E4E2DC]'
                        }`}
                      >
                        {variant}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="pt-1 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#686660]">Color seleccionado</span>
                <span className="font-medium text-[#161614]">
                  {activeSwatch.name}
                </span>
              </div>

              <div
                className="flex items-center gap-3"
                role="radiogroup"
                aria-label={`Elegir color para ${product.name}`}
              >
                {product.swatches.map((swatch) => {
                  const isSelected = swatch.id === activeSwatch.id;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      aria-label={swatch.name}
                      onClick={() => onSelectSwatch(product.id, swatch)}
                      className={`w-7 h-7 rounded-full transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B2B] ${
                        isSelected
                          ? 'ring-1 ring-[#161614] ring-offset-2 ring-offset-white scale-105'
                          : 'border border-black/15 hover:scale-105'
                      }`}
                      style={{ backgroundColor: swatch.hex }}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-[#E4E2DC]">
            <button
              type="button"
              onClick={handleAdd}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium text-white bg-[#1B3B2B] hover:bg-[#161614] rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer"
            >
              {addedFeedback ? (
                <>
                  <Check className="w-4 h-4" strokeWidth={2} />
                  <span>Agregado al carrito</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" strokeWidth={1.75} />
                  <span>Agregar al carrito</span>
                </>
              )}
            </button>

            {orderCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCart();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[42px] text-xs font-medium text-[#161614] bg-[#F2F1EE] hover:bg-[#E9E7E2] rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer tabular-nums"
              >
                <span>Ir al carrito ({orderCount})</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
