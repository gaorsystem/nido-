import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  FileDown,
  MessageCircle,
  Minus,
  Plus,
  Ruler,
  Trash2,
  X,
} from 'lucide-react';
import { StoreConfig } from '../data/catalog';
import { downloadQuotePdf } from '../utils/quotePdf';
import {
  CartQuoteOptions,
  DeliveryMethod,
  OrderItem,
  SizingAdjustment,
  SizingMode,
  buildCartWhatsAppMessage,
  buildCartWhatsAppUrl,
  formatSoles,
  generateQuoteCode,
} from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface OrderDrawerProps {
  storeConfig: StoreConfig;
  isOpen: boolean;
  items: OrderItem[];
  onClose: () => void;
  onUpdateQty: (
    productId: string,
    swatchId: string,
    variantName: string,
    delta: number
  ) => void;
  onRemoveItem: (
    productId: string,
    swatchId: string,
    variantName: string
  ) => void;
}

const SIZING_CHIPS: { id: SizingAdjustment; label: string }[] = [
  { id: 'reducir', label: 'Más compacto (-10%)' },
  { id: 'ampliar', label: 'Más amplio (+15%)' },
  { id: 'orientacion', label: 'Cambiar lado (Izq/Der)' },
  { id: 'exacta', label: 'Medida exacta' },
];

export function OrderDrawer({
  storeConfig,
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
}: OrderDrawerProps) {
  const [step, setStep] = useState<'cart' | 'quote'>('cart');
  const [quoteCode, setQuoteCode] = useState<string>(generateQuoteCode);
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('Delivery');
  const [locationNote, setLocationNote] = useState('');
  const [sizingMode, setSizingMode] = useState<SizingMode>('estandar');
  const [sizingAdjustments, setSizingAdjustments] = useState<SizingAdjustment[]>([]);
  const [customMeasureNote, setCustomMeasureNote] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [copied, setCopied] = useState(false);
  const [pdfDownloaded, setPdfDownloaded] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (items.length === 0) {
      setStep('cart');
    }
  }, [isOpen, items.length]);

  useEffect(() => {
    if (isOpen) {
      setQuoteCode(generateQuoteCode());
      setPdfDownloaded(false);
    }
  }, [isOpen]);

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

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  let estimatedMin = subtotal;
  let estimatedMax = subtotal;

  if (sizingMode === 'medida') {
    const hasReducir = sizingAdjustments.includes('reducir');
    const hasAmpliar = sizingAdjustments.includes('ampliar');
    if (hasAmpliar && !hasReducir) {
      estimatedMin = Math.round((subtotal * 1.1) / 10) * 10;
      estimatedMax = Math.round((subtotal * 1.22) / 10) * 10;
    } else if (hasReducir && !hasAmpliar) {
      estimatedMin = Math.round((subtotal * 0.88) / 10) * 10;
      estimatedMax = subtotal;
    } else {
      estimatedMin = subtotal;
      estimatedMax = Math.round((subtotal * 1.12) / 10) * 10;
    }
  }

  const toggleAdjustment = (id: SizingAdjustment) => {
    setSizingAdjustments((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const quoteOptions: CartQuoteOptions = {
    quoteCode,
    deliveryMethod,
    locationNote,
    sizingMode,
    sizingAdjustments,
    customMeasureNote,
    customerName,
    estimatedMin,
    estimatedMax,
  };

  const whatsAppMessage = buildCartWhatsAppMessage(
    storeConfig,
    items,
    quoteOptions
  );
  const whatsAppUrl = buildCartWhatsAppUrl(
    storeConfig.whatsappNumber,
    whatsAppMessage
  );

  const handleDownloadPdf = () => {
    downloadQuotePdf(storeConfig, items, quoteOptions);
    setPdfDownloaded(true);
    window.setTimeout(() => setPdfDownloaded(false), 2600);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(whatsAppMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs print:hidden"
      role="dialog"
      aria-modal="true"
      aria-label={step === 'cart' ? 'Tu carrito' : 'Confirmar cotización'}
      onClick={onClose}
    >
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md h-full bg-[#F2F1EE] shadow-2xl flex flex-col justify-between border-l border-[#E4E2DC]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E4E2DC] bg-white flex items-center justify-between gap-3">
          <div className="min-w-0">
            {step === 'quote' && items.length > 0 ? (
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B3B2B] hover:underline underline-offset-4 mb-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>Volver al carrito</span>
              </button>
            ) : null}
            <h2 className="font-serif text-2xl font-normal text-[#161614] leading-tight">
              {step === 'cart' ? 'Tu carrito' : `Cotización ${quoteCode}`}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar carrito"
            className="w-10 h-10 flex items-center justify-center rounded-full text-[#686660] hover:text-[#161614] hover:bg-[#E9E7E2] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-3">
              <p className="font-serif text-2xl text-[#161614]">
                Tu carrito está vacío
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 px-5 py-2.5 min-h-[40px] text-xs font-medium text-white bg-[#1B3B2B] rounded-lg hover:bg-[#161614] transition-colors cursor-pointer"
              >
                Ver catálogo
              </button>
            </div>
          ) : (
            <AnimatePresence mode="wait" initial={false}>
              {step === 'cart' ? (
                <motion.div
                  key="drawer-step-cart"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <ul className="divide-y divide-[#E4E2DC]">
                    {items.map((item) => (
                      <li
                        key={`${item.productId}-${item.swatchId}-${item.variantName}`}
                        className="py-4 first:pt-0 flex gap-4"
                      >
                        <div className="w-20 h-16 rounded-lg overflow-hidden bg-[#E9E7E2] shrink-0">
                          <ResilientImage
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-[#161614] truncate">
                                {item.name}
                              </p>
                              <div className="flex items-center gap-1.5 mt-0.5 text-xs text-[#686660]">
                                <span
                                  className="inline-block w-2.5 h-2.5 rounded-full border border-black/15 shrink-0"
                                  style={{ backgroundColor: item.swatchHex }}
                                />
                                <span className="truncate">
                                  {item.variantName} · {item.swatchName}
                                </span>
                              </div>
                            </div>
                            <span className="text-sm font-semibold text-[#1B3B2B] tabular-nums whitespace-nowrap">
                              {formatSoles(item.price * item.quantity)}
                            </span>
                          </div>

                          <div className="flex items-center justify-between pt-2">
                            <div className="inline-flex items-center border border-[#E4E2DC] rounded-md bg-white">
                              <button
                                type="button"
                                aria-label="Disminuir cantidad"
                                onClick={() =>
                                  onUpdateQty(
                                    item.productId,
                                    item.swatchId,
                                    item.variantName,
                                    -1
                                  )
                                }
                                className="w-8 h-8 flex items-center justify-center text-[#686660] hover:text-[#161614] cursor-pointer"
                              >
                                <Minus className="w-3 h-3" strokeWidth={1.75} />
                              </button>
                              <span className="px-2.5 text-xs font-medium tabular-nums text-[#161614]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                aria-label="Aumentar cantidad"
                                onClick={() =>
                                  onUpdateQty(
                                    item.productId,
                                    item.swatchId,
                                    item.variantName,
                                    1
                                  )
                                }
                                className="w-8 h-8 flex items-center justify-center text-[#686660] hover:text-[#161614] cursor-pointer"
                              >
                                <Plus className="w-3 h-3" strokeWidth={1.75} />
                              </button>
                            </div>

                            <button
                              type="button"
                              aria-label={`Quitar ${item.name}`}
                              onClick={() =>
                                onRemoveItem(
                                  item.productId,
                                  item.swatchId,
                                  item.variantName
                                )
                              }
                              className="p-2 text-[#686660] hover:text-[#161614] transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ) : (
                <motion.div
                  key="drawer-step-quote"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-5"
                >
                  {/* Compact selected summary */}
                  <div className="bg-white rounded-xl border border-[#E4E2DC] p-4 space-y-2.5">
                    <div className="flex items-center justify-between text-xs text-[#686660]">
                      <span>Piezas ({items.reduce((s, i) => s + i.quantity, 0)})</span>
                      <span className="font-medium text-[#161614] tabular-nums">
                        Base {formatSoles(subtotal)}
                      </span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#161614]">
                      {items.map((item) => (
                        <li
                          key={`${item.productId}-${item.swatchId}-${item.variantName}`}
                          className="flex items-baseline justify-between gap-2"
                        >
                          <span className="truncate">
                            {item.quantity}x {item.name} ({item.swatchName})
                          </span>
                          <span className="tabular-nums text-[#686660] shrink-0">
                            {formatSoles(item.price * item.quantity)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Medidas */}
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-[#161614]">
                      <Ruler className="w-3.5 h-3.5 text-[#1B3B2B]" strokeWidth={1.75} />
                      <span>Medidas</span>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#E9E7E2] rounded-lg">
                      <button
                        type="button"
                        onClick={() => setSizingMode('estandar')}
                        className={`py-2 px-2.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                          sizingMode === 'estandar'
                            ? 'bg-white text-[#161614] shadow-xs'
                            : 'text-[#686660] hover:text-[#161614]'
                        }`}
                      >
                        Estándar
                      </button>
                      <button
                        type="button"
                        onClick={() => setSizingMode('medida')}
                        className={`py-2 px-2.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                          sizingMode === 'medida'
                            ? 'bg-white text-[#161614] shadow-xs'
                            : 'text-[#686660] hover:text-[#161614]'
                        }`}
                      >
                        A medida
                      </button>
                    </div>

                    {sizingMode === 'medida' && (
                      <div className="bg-white rounded-xl border border-[#E4E2DC] p-3.5 space-y-2.5">
                        <div className="flex flex-wrap gap-1.5">
                          {SIZING_CHIPS.map((chip) => {
                            const active = sizingAdjustments.includes(chip.id);
                            return (
                              <button
                                key={chip.id}
                                type="button"
                                onClick={() => toggleAdjustment(chip.id)}
                                className={`px-2.5 py-1.5 rounded-md border text-xs font-medium transition-colors cursor-pointer ${
                                  active
                                    ? 'bg-[#1B3B2B] text-white border-[#1B3B2B]'
                                    : 'bg-[#FAF9F7] text-[#686660] border-[#E4E2DC] hover:text-[#161614]'
                                }`}
                              >
                                {chip.label}
                              </button>
                            );
                          })}
                        </div>
                        <input
                          type="text"
                          value={customMeasureNote}
                          onChange={(e) => setCustomMeasureNote(e.target.value)}
                          placeholder="Ej. Pared 2.30 m o chaise a la derecha"
                          className="w-full px-3 py-2 text-xs bg-[#FAF9F7] border border-[#E4E2DC] rounded-md text-[#161614] placeholder:text-[#686660]/70 focus:outline-none focus:border-[#1B3B2B]"
                        />
                      </div>
                    )}
                  </div>

                  {/* Modalidad de entrega */}
                  <div className="space-y-2.5">
                    <span className="block text-xs font-medium text-[#161614]">
                      Entrega
                    </span>
                    <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#E9E7E2] rounded-lg">
                      <button
                        type="button"
                        onClick={() => setDeliveryMethod('Delivery')}
                        className={`py-2 px-2 text-xs font-medium rounded-md transition-colors cursor-pointer truncate ${
                          deliveryMethod === 'Delivery'
                            ? 'bg-white text-[#161614] shadow-xs'
                            : 'text-[#686660] hover:text-[#161614]'
                        }`}
                      >
                        {storeConfig.city}
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeliveryMethod('Recojo')}
                        className={`py-2 px-2 text-xs font-medium rounded-md transition-colors cursor-pointer truncate ${
                          deliveryMethod === 'Recojo'
                            ? 'bg-white text-[#161614] shadow-xs'
                            : 'text-[#686660] hover:text-[#161614]'
                        }`}
                      >
                        En tienda
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeliveryMethod('Provincia')}
                        className={`py-2 px-2 text-xs font-medium rounded-md transition-colors cursor-pointer truncate ${
                          deliveryMethod === 'Provincia'
                            ? 'bg-white text-[#161614] shadow-xs'
                            : 'text-[#686660] hover:text-[#161614]'
                        }`}
                      >
                        Provincia
                      </button>
                    </div>

                    {deliveryMethod !== 'Recojo' && (
                      <input
                        type="text"
                        value={locationNote}
                        onChange={(e) => setLocationNote(e.target.value)}
                        placeholder={
                          deliveryMethod === 'Provincia'
                            ? 'Ciudad y agencia (ej. Shalom, Marvisur)'
                            : `Distrito o referencia en ${storeConfig.city}`
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E2DC] rounded-md text-[#161614] placeholder:text-[#686660]/70 focus:outline-none focus:border-[#1B3B2B]"
                      />
                    )}
                  </div>

                  {/* Nombre */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="drawer-customer-name"
                      className="block text-xs text-[#686660]"
                    >
                      Tu nombre (para el PDF y WhatsApp)
                    </label>
                    <input
                      id="drawer-customer-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ej. María / Carlos"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E2DC] rounded-md text-[#161614] placeholder:text-[#686660]/70 focus:outline-none focus:border-[#1B3B2B]"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>

        {/* Sticky Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-[#E4E2DC] bg-white space-y-3.5">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-sm text-[#686660]">
                {sizingMode === 'medida' && estimatedMax > estimatedMin
                  ? 'Cotización estimada'
                  : 'Total referencial'}
              </span>
              <span className="text-xl font-semibold text-[#1B3B2B] tabular-nums whitespace-nowrap">
                {sizingMode === 'medida' && estimatedMax > estimatedMin
                  ? `${formatSoles(estimatedMin)} – ${formatSoles(estimatedMax)}`
                  : formatSoles(estimatedMin)}
              </span>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('quote')}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium text-white bg-[#1B3B2B] hover:bg-[#161614] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>Confirmar carrito y cotizar</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </button>
            ) : (
              <div className="space-y-2">
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleDownloadPdf}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium text-white bg-[#1B3B2B] hover:bg-[#161614] rounded-lg transition-colors duration-150 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                  <span>Enviar a WhatsApp y descargar PDF</span>
                </a>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[40px] text-xs font-medium text-[#161614] bg-[#F2F1EE] hover:bg-[#E9E7E2] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {pdfDownloaded ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1B3B2B]" strokeWidth={2} />
                        <span className="text-[#1B3B2B]">PDF descargado</span>
                      </>
                    ) : (
                      <>
                        <FileDown className="w-3.5 h-3.5" strokeWidth={1.75} />
                        <span>Descargar PDF</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[40px] text-xs font-medium text-[#686660] hover:text-[#161614] bg-[#FAF9F7] border border-[#E4E2DC] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1B3B2B]" strokeWidth={2} />
                        <span className="text-[#1B3B2B]">Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" strokeWidth={1.75} />
                        <span>Copiar texto</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
