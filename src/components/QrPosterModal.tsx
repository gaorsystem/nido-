import { useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { Download, Printer, X } from 'lucide-react';
import { StoreConfig } from '../data/catalog';
import { buildPersonalizedShareUrl } from '../utils/whatsapp';

interface QrPosterModalProps {
  isOpen: boolean;
  storeConfig: StoreConfig;
  onClose: () => void;
}

export function QrPosterModal({
  isOpen,
  storeConfig,
  onClose,
}: QrPosterModalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !canvasRef.current) return;
    const targetUrl = buildPersonalizedShareUrl(storeConfig);
    QRCode.toCanvas(
      canvasRef.current,
      targetUrl,
      {
        width: 240,
        margin: 2,
        color: {
          dark: '#181816',
          light: '#FFFFFF',
        },
      },
      () => {}
    );
  }, [isOpen, storeConfig]);

  if (!isOpen) return null;

  const handleDownloadQr = () => {
    if (!canvasRef.current) return;
    const dataUrl = canvasRef.current.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataUrl;
    const safeName = storeConfig.storeName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    link.download = `qr-${safeName || 'catalogo'}.png`;
    link.click();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/45 backdrop-blur-xs print:static print:bg-white print:p-0"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-poster-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-[#F8F7F5] rounded-xl shadow-xl border border-[#E5E2DC] overflow-hidden print:shadow-none print:border-0 print:bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#E5E2DC] flex items-center justify-between print:hidden">
          <h2
            id="qr-poster-title"
            className="text-sm font-medium text-[#181816]"
          >
            Cartel para mostrador o vitrina
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar cartel QR"
            className="w-9 h-9 flex items-center justify-center rounded-full text-[#6C6A64] hover:text-[#181816] hover:bg-[#EFEDE9] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="bg-white border border-[#E5E2DC] rounded-xl p-8 text-center space-y-5">
            <div className="space-y-1.5">
              <p className="font-serif text-3xl text-[#181816] tracking-[-0.02em]">
                {storeConfig.storeName}
              </p>
              <p className="text-xs text-[#6C6A64]">
                Catálogo de muebles y hogar
              </p>
            </div>

            <div className="flex justify-center py-2">
              <canvas
                ref={canvasRef}
                aria-label={`Código QR para ${storeConfig.storeName}`}
                className="rounded-lg border border-[#E5E2DC]"
              />
            </div>

            <div className="space-y-1 pt-1">
              <p className="text-sm font-medium text-[#181816]">
                Escanea para ver precios y colores
              </p>
              <p className="text-xs text-[#6C6A64]">
                Pide directo por WhatsApp · Entrega en {storeConfig.city} y
                provincias
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 print:hidden">
            <button
              type="button"
              onClick={handleDownloadQr}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] text-xs font-medium bg-white border border-[#E5E2DC] text-[#181816] hover:bg-[#EFEDE9] rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Descargar QR</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] text-xs font-medium bg-[#181816] text-[#F8F7F5] hover:bg-[#2C3830] rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Imprimir cartel</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
