import { RefObject, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDownRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  RotateCcw,
} from 'lucide-react';
import { CATALOG_PRODUCTS, HERO_SLIDES, Product } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  sectionRef?: RefObject<HTMLElement | null>;
  storeName: string;
  city: string;
  onOpenProduct?: (product: Product) => void;
  onReplayIntro?: () => void;
}

const SLIDE_PRODUCT_MAP: Record<string, string> = {
  'slide-seccional': 'seccional-villa',
  'slide-comedor': 'comedor-tornillo',
  'slide-dormitorio': 'dormitorio-capitone',
};

export function Hero({
  sectionRef,
  storeName,
  city,
  onOpenProduct,
  onReplayIntro,
}: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const currentSlide = HERO_SLIDES[activeIndex];
  const linkedProductId = SLIDE_PRODUCT_MAP[currentSlide.id];
  const linkedProduct = linkedProductId
    ? CATALOG_PRODUCTS.find((p) => p.id === linkedProductId)
    : undefined;

  return (
    <motion.section
      ref={sectionRef}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-[1360px] mx-auto px-6 md:px-10 pt-5 pb-10 md:pt-7 md:pb-14 print:hidden"
    >
      <div
        className="relative w-full h-[400px] sm:h-[520px] lg:h-[630px] overflow-hidden rounded-2xl bg-[#161A17] shadow-[0_14px_42px_rgba(22,22,20,0.12)] group"
        role="region"
        aria-roledescription="carrusel"
        aria-label="Galería destacada"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
      >
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, scale: 1.07 }}
            animate={{ opacity: 1, scale: 1.0 }}
            exit={{ opacity: 0, scale: 0.99 }}
            transition={{
              opacity: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
              scale: { duration: 5.4, ease: 'easeOut' },
            }}
            className="absolute inset-0"
          >
            <ResilientImage
              src={currentSlide.src}
              alt={currentSlide.alt}
              fallbackTitle={storeName}
              priority
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-28 bg-gradient-to-b from-black/40 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-56 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />

        <div
          className="absolute top-4 inset-x-5 sm:inset-x-8 z-30 flex items-center gap-2"
          role="tablist"
          aria-label="Seleccionar diapositiva"
        >
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Ir a ${slide.caption}`}
                onClick={() => setActiveIndex(index)}
                className="py-2 flex-1 cursor-pointer group/bar focus-visible:outline-none"
              >
                <span className="block h-[3px] w-full rounded-full bg-white/30 overflow-hidden">
                  {isActive ? (
                    <motion.span
                      key={`bar-${activeIndex}-${isPaused ? 'p' : 'r'}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: isPaused ? 0.5 : 1 }}
                      transition={{
                        duration: isPaused ? 0.2 : 5.2,
                        ease: 'linear',
                      }}
                      className="block h-full w-full origin-left bg-white rounded-full"
                    />
                  ) : (
                    <span
                      className={`block h-full w-full rounded-full ${
                        index < activeIndex
                          ? 'bg-white/80'
                          : 'bg-transparent group-hover/bar:bg-white/40'
                      }`}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>

        <div className="absolute inset-x-0 bottom-0 z-30 p-5 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={`caption-${currentSlide.id}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="min-w-0 text-white space-y-2.5 max-w-xl"
            >
              <p className="font-serif text-3xl sm:text-5xl leading-[1.05] tracking-[-0.02em]">
                {currentSlide.caption}
              </p>
              <p className="text-xs sm:text-sm text-white/90 tabular-nums">
                {currentSlide.subcaption}
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                {linkedProduct && onOpenProduct ? (
                  <button
                    type="button"
                    onClick={() => onOpenProduct(linkedProduct)}
                    className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-medium text-[#161614] bg-white hover:bg-[#F2F1EE] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Eye className="w-3.5 h-3.5" strokeWidth={1.75} />
                    <span>Ver colores y medidas</span>
                  </button>
                ) : (
                  <a
                    href="#cat"
                    className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-medium text-[#161614] bg-white hover:bg-[#F2F1EE] rounded-md transition-colors whitespace-nowrap"
                  >
                    <span>Explorar colección</span>
                    <ArrowDownRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </a>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between lg:justify-end gap-4 shrink-0">
            <div className="hidden sm:flex items-center gap-2">
              {HERO_SLIDES.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={`thumb-${slide.id}`}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Ver ${slide.caption}`}
                    className={`relative w-14 h-10 rounded-md overflow-hidden transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'ring-2 ring-white scale-105 opacity-100'
                        : 'opacity-55 hover:opacity-90 border border-white/25'
                    }`}
                  >
                    <ResilientImage
                      src={slide.src}
                      alt={slide.caption}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Diapositiva anterior"
                className="w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#161614] flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Siguiente diapositiva"
                className="w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#161614] flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-5 md:pt-6 flex flex-wrap items-center justify-between gap-4">
        <h1
          className="font-serif font-normal text-2xl sm:text-[28px] text-[#161614] tracking-[-0.02em] whitespace-nowrap shrink-0"
          style={{ textWrap: 'balance' }}
        >
          Menos cosas. Mejor hogar.
        </h1>

        <div className="flex items-center gap-2.5 shrink-0">
          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-medium text-[#686660] hover:text-[#161614] bg-white border border-[#E4E2DC] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Ver intro</span>
            </button>
          )}

          <a
            href="#cat"
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-medium text-white bg-[#1B3B2B] hover:bg-[#161614] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B2B]"
          >
            <span>Ver catálogo</span>
            <ArrowDownRight className="w-3.5 h-3.5" strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </motion.section>
  );
}
