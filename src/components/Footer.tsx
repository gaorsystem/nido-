import { QrCode, ShoppingBag, SlidersHorizontal } from 'lucide-react';
import { StoreConfig } from '../data/catalog';

interface FooterProps {
  storeConfig: StoreConfig;
  onOpenCart: () => void;
  onOpenVendorDemo: () => void;
  onOpenQr: () => void;
}

export function Footer({
  storeConfig,
  onOpenCart,
  onOpenVendorDemo,
  onOpenQr,
}: FooterProps) {
  return (
    <footer
      id="envios"
      className="bg-[#EAE8E3] border-t border-[#DCD9D0] print:hidden"
    >
      <div className="max-w-[1360px] mx-auto px-6 md:px-10 py-10 md:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <span className="font-serif text-2xl tracking-[-0.02em] text-[#161614] block">
            {storeConfig.storeName}
          </span>
          <p className="text-xs text-[#686660]">
            {storeConfig.city} y envíos a provincias · © 2026
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#1B3B2B] text-white font-medium rounded-lg hover:bg-[#161614] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>Ver carrito</span>
          </button>

          <button
            type="button"
            onClick={onOpenQr}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white text-[#161614] border border-[#DCD9D0] rounded-lg hover:border-[#686660] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <QrCode className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>Cartel QR</span>
          </button>

          <button
            type="button"
            onClick={onOpenVendorDemo}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white text-[#161614] border border-[#DCD9D0] rounded-lg hover:border-[#686660] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>Personalizar demo</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
