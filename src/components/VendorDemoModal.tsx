import { ChangeEvent, useEffect, useState } from 'react';
import { Camera, Check, Copy, QrCode, RotateCcw, X } from 'lucide-react';
import { Category, Product, StoreConfig } from '../data/catalog';
import { buildPersonalizedShareUrl } from '../utils/whatsapp';

interface VendorDemoModalProps {
  isOpen: boolean;
  storeConfig: StoreConfig;
  customProduct: Product | null;
  onUpdateConfig: (next: StoreConfig) => void;
  onAddCustomProduct: (product: Product) => void;
  onRemoveCustomProduct: () => void;
  onResetAll: () => void;
  onOpenQr: () => void;
  onClose: () => void;
}

const CITY_PRESETS = ['Huancayo', 'Lima (VES)', 'Ica'];

export function VendorDemoModal({
  isOpen,
  storeConfig,
  customProduct,
  onUpdateConfig,
  onAddCustomProduct,
  onRemoveCustomProduct,
  onResetAll,
  onOpenQr,
  onClose,
}: VendorDemoModalProps) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string>('');
  const [pieceName, setPieceName] = useState('');
  const [piecePrice, setPiecePrice] = useState('1650');
  const [pieceCategory, setPieceCategory] =
    useState<Exclude<Category, 'Todos'>>('Salas');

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

  if (!isOpen) return null;

  const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCreateCustomPiece = () => {
    if (!photoPreview) return;
    const numericPrice = Math.max(1, Number(piecePrice.replace(/\D/g, '')) || 1490);
    const title = pieceName.trim() || 'Modelo en Tienda';

    onAddCustomProduct({
      id: `custom-${Date.now()}`,
      name: title,
      category: pieceCategory,
      dimensions: 'A medida',
      leadTime: 'Disponible en tienda',
      price: numericPrice,
      material: `Pieza exhibida actualmente en ${storeConfig.storeName}.`,
      image: photoPreview,
      alt: title,
      variants: ['Estándar', 'A medida'],
      swatches: [
        { id: 'exhibido', name: 'Color exhibido', hex: '#C7C2BA' },
        { id: 'arena', name: 'Arena', hex: '#DCD4C6' },
        { id: 'grafito', name: 'Grafito', hex: '#4B4B48' },
      ],
      isCustom: true,
    });

    setPhotoPreview('');
    setPieceName('');
    onClose();
  };

  const handleCopyShareUrl = async () => {
    try {
      const shareUrl = buildPersonalizedShareUrl(storeConfig);
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/45 backdrop-blur-xs print:hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vendor-demo-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-[#F8F7F5] rounded-xl shadow-xl border border-[#E5E2DC] max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#E5E2DC] flex items-center justify-between">
          <div>
            <h2
              id="vendor-demo-title"
              className="font-serif text-2xl font-normal text-[#181816]"
            >
              Personalizar catálogo
            </h2>
            <p className="text-xs text-[#6C6A64] mt-0.5">
              Adapta la tienda y el WhatsApp en segundos para mostrar al cliente
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel"
            className="w-10 h-10 flex items-center justify-center rounded-full text-[#6C6A64] hover:text-[#181816] hover:bg-[#EFEDE9] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="space-y-4">
            <div>
              <label
                htmlFor="demo-store-name"
                className="block text-xs font-medium text-[#181816] mb-1.5"
              >
                Nombre de la mueblería o taller
              </label>
              <input
                id="demo-store-name"
                type="text"
                value={storeConfig.storeName}
                onChange={(e) =>
                  onUpdateConfig({ ...storeConfig, storeName: e.target.value })
                }
                placeholder="Ej. Mueblería Los Andes"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E2DC] rounded-md text-[#181816] focus:outline-none focus:border-[#2C3830]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="demo-whatsapp"
                  className="block text-xs font-medium text-[#181816] mb-1.5"
                >
                  WhatsApp del dueño (Perú)
                </label>
                <input
                  id="demo-whatsapp"
                  type="tel"
                  value={storeConfig.whatsappNumber}
                  onChange={(e) =>
                    onUpdateConfig({
                      ...storeConfig,
                      whatsappNumber: e.target.value,
                    })
                  }
                  placeholder="964 820 110"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E2DC] rounded-md text-[#181816] tabular-nums focus:outline-none focus:border-[#2C3830]"
                />
              </div>

              <div>
                <label
                  htmlFor="demo-city"
                  className="block text-xs font-medium text-[#181816] mb-1.5"
                >
                  Ciudad principal
                </label>
                <input
                  id="demo-city"
                  type="text"
                  value={storeConfig.city}
                  onChange={(e) =>
                    onUpdateConfig({ ...storeConfig, city: e.target.value })
                  }
                  placeholder="Huancayo"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E2DC] rounded-md text-[#181816] focus:outline-none focus:border-[#2C3830]"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {CITY_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => onUpdateConfig({ ...storeConfig, city: preset })}
                  className={`px-3 py-1.5 text-xs rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                    storeConfig.city === preset
                      ? 'bg-[#181816] text-[#F8F7F5] border-[#181816]'
                      : 'bg-white text-[#6C6A64] border-[#E5E2DC] hover:text-[#181816]'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-5 border-t border-[#E5E2DC] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#181816]">
                Probar con foto real del puesto
              </span>
              {customProduct && (
                <button
                  type="button"
                  onClick={onRemoveCustomProduct}
                  className="text-xs text-[#6C6A64] hover:text-[#181816] underline underline-offset-4 cursor-pointer"
                >
                  Quitar foto agregada
                </button>
              )}
            </div>

            <label className="flex items-center justify-center gap-2.5 px-4 py-3 border border-dashed border-[#C7C2BA] rounded-lg bg-white hover:bg-[#EFEDE9]/60 transition-colors cursor-pointer text-xs font-medium text-[#181816]">
              <Camera className="w-4 h-4 text-[#6C6A64]" strokeWidth={1.75} />
              <span>
                {photoPreview
                  ? 'Foto lista — cambiar imagen'
                  : 'Tomar o subir foto de un mueble'}
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="sr-only"
              />
            </label>

            {photoPreview && (
              <div className="p-4 bg-white rounded-lg border border-[#E5E2DC] space-y-3">
                <div className="flex items-center gap-3">
                  <img
                    src={photoPreview}
                    alt="Vista previa del mueble"
                    className="w-16 h-12 rounded object-cover bg-[#EFEDE9] shrink-0"
                  />
                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={pieceName}
                      onChange={(e) => setPieceName(e.target.value)}
                      placeholder="Nombre (ej. Sala Real)"
                      className="px-3 py-2 text-xs bg-[#F8F7F5] border border-[#E5E2DC] rounded text-[#181816] focus:outline-none"
                    />
                    <input
                      type="number"
                      value={piecePrice}
                      onChange={(e) => setPiecePrice(e.target.value)}
                      placeholder="Precio en S/"
                      className="px-3 py-2 text-xs bg-[#F8F7F5] border border-[#E5E2DC] rounded text-[#181816] tabular-nums focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(
                      [
                        'Salas',
                        'Comedor y Cocina',
                        'Dormitorios',
                        'Estudio y Entrada',
                      ] as const
                    ).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setPieceCategory(cat)}
                        className={`px-2.5 py-1 text-xs rounded border cursor-pointer whitespace-nowrap ${
                          pieceCategory === cat
                            ? 'bg-[#161614] text-white border-[#161614]'
                            : 'bg-[#F2F1EE] text-[#686660] border-[#E4E2DC]'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleCreateCustomPiece}
                    className="px-3.5 py-1.5 text-xs font-medium text-[#F8F7F5] bg-[#2C3830] rounded hover:bg-[#181816] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Mostrar en catálogo
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="pt-5 border-t border-[#E5E2DC] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyShareUrl}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs font-medium bg-white border border-[#E5E2DC] rounded-md text-[#181816] hover:bg-[#EFEDE9] transition-colors cursor-pointer whitespace-nowrap"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#2C3830]" strokeWidth={2} />
                    <span>Link copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" strokeWidth={1.75} />
                    <span>Copiar link</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenQr();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs font-medium bg-[#181816] text-[#F8F7F5] rounded-md hover:bg-[#2C3830] transition-colors cursor-pointer whitespace-nowrap"
              >
                <QrCode className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>Ver cartel QR</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onResetAll}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs text-[#6C6A64] hover:text-[#181816] transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Restablecer</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
