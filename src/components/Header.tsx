import { ShoppingBag } from 'lucide-react';

interface HeaderProps {
  storeName: string;
  orderCount: number;
  onOpenDrawer: () => void;
}

export function Header({ storeName, orderCount, onOpenDrawer }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#F2F1EE]/90 backdrop-blur-md border-b border-[#E4E2DC] print:hidden">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        <a
          href="#"
          className="font-serif text-[26px] md:text-[28px] leading-none tracking-[-0.02em] text-[#161614] whitespace-nowrap shrink-0 truncate max-w-[220px] sm:max-w-[300px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3B2B]"
        >
          {storeName}
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-8 text-sm font-normal text-[#686660]"
        >
          <a
            href="#cat"
            className="hover:text-[#161614] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
          >
            Catálogo
          </a>
          <a
            href="#espacios"
            className="hover:text-[#161614] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
          >
            Espacios
          </a>
          <a
            href="#objeto"
            className="hover:text-[#161614] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
          >
            Iluminación
          </a>
          <a
            href="#envios"
            className="hover:text-[#161614] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
          >
            Envíos
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenDrawer}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-medium tracking-wide text-white bg-[#1B3B2B] hover:bg-[#161614] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B2B]"
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={1.75} />
            <span className="tabular-nums">
              {orderCount > 0 ? `Carrito (${orderCount})` : 'Carrito'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
