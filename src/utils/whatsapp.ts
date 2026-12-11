import { StoreConfig } from '../data/catalog';

export type DeliveryMethod = 'Delivery' | 'Recojo' | 'Provincia';
export type SizingMode = 'estandar' | 'medida';
export type SizingAdjustment = 'reducir' | 'ampliar' | 'orientacion' | 'exacta';

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  variantName: string;
  swatchId: string;
  swatchName: string;
  swatchHex: string;
  image: string;
  quantity: number;
}

export interface CartQuoteOptions {
  quoteCode: string;
  deliveryMethod: DeliveryMethod;
  locationNote: string;
  sizingMode: SizingMode;
  sizingAdjustments: SizingAdjustment[];
  customMeasureNote: string;
  customerName: string;
  estimatedMin: number;
  estimatedMax: number;
}

export const ADJUSTMENT_LABELS: Record<SizingAdjustment, string> = {
  reducir: 'Reducir medidas para espacio compacto',
  ampliar: 'Ampliar medidas',
  orientacion: 'Cambiar orientación (Izquierda / Derecha)',
  exacta: 'Medidas exactas personalizadas',
};

export function generateQuoteCode(): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const rand = String(Math.floor(1000 + Math.random() * 9000));
  return `COT-${yy}${mm}${dd}-${rand}`;
}

export function formatSoles(amount: number): string {
  return `S/ ${amount.toLocaleString('es-PE')}`;
}

export function normalizeWhatsAppNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '51964820110';
  if (digits.length === 9 && digits.startsWith('9')) {
    return `51${digits}`;
  }
  return digits;
}

export function buildSingleProductWhatsAppUrl(
  config: StoreConfig,
  name: string,
  variant: string,
  color: string,
  price: number
): string {
  const wa = normalizeWhatsAppNumber(config.whatsappNumber);
  const message = [
    `Hola *${config.storeName}*, me interesa pedir:`,
    `• ${name}`,
    `  Opción: ${variant} · Color: ${color}`,
    `  Precio: ${formatSoles(price)}`,
    '',
    `¿Me confirman disponibilidad y entrega en ${config.city} o envío?`,
  ].join('\n');
  return `https://wa.me/${wa}?text=${encodeURIComponent(message)}`;
}

export function buildCartWhatsAppMessage(
  config: StoreConfig,
  items: OrderItem[],
  options: CartQuoteOptions
): string {
  const lines = items.map(
    (item) =>
      `• ${item.quantity}x ${item.name} (${item.variantName} · ${item.swatchName}) — ${formatSoles(
        item.price * item.quantity
      )}`
  );

  let deliveryLine = `Delivery en ${config.city}`;
  if (options.deliveryMethod === 'Recojo') {
    deliveryLine = `Recojo en tienda / taller (${config.city})`;
  } else if (options.deliveryMethod === 'Provincia') {
    deliveryLine = `Envío a provincia por agencia${
      options.locationNote.trim()
        ? `: ${options.locationNote.trim()}`
        : ' (Shalom / Marvisur)'
    }`;
  } else if (options.locationNote.trim()) {
    deliveryLine = `Delivery en ${config.city} — Ref: ${options.locationNote.trim()}`;
  }

  const greeting = options.customerName.trim()
    ? `Hola *${config.storeName}*, soy *${options.customerName.trim()}* y solicito cotizar este pedido:`
    : `Hola *${config.storeName}*, solicito cotizar este pedido:`;

  const sizingLines: string[] = [];
  if (options.sizingMode === 'medida') {
    const selectedLabels = options.sizingAdjustments.map(
      (adj) => ADJUSTMENT_LABELS[adj]
    );
    sizingLines.push(
      `Medidas: A medida${selectedLabels.length > 0 ? ` (${selectedLabels.join(', ')})` : ''}`
    );
    if (options.customMeasureNote.trim()) {
      sizingLines.push(`Detalle de medidas: ${options.customMeasureNote.trim()}`);
    }
  } else {
    sizingLines.push('Medidas: Estándar de catálogo');
  }

  const totalLine =
    options.sizingMode === 'medida' && options.estimatedMax > options.estimatedMin
      ? `Estimado referencial: ${formatSoles(options.estimatedMin)} – ${formatSoles(options.estimatedMax)}`
      : `Total referencial: ${formatSoles(options.estimatedMin)}`;

  return [
    greeting,
    `Cotización N° *${options.quoteCode}*`,
    '',
    ...lines,
    '',
    ...sizingLines,
    totalLine,
    deliveryLine,
    'Descargué mi cotización en PDF y quedo atento a su confirmación.',
  ].join('\n');
}

export function buildCartWhatsAppUrl(
  whatsappNumber: string,
  message: string
): string {
  const wa = normalizeWhatsAppNumber(whatsappNumber);
  return `https://wa.me/${wa}?text=${encodeURIComponent(message)}`;
}

export function buildPersonalizedShareUrl(config: StoreConfig): string {
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';
  url.searchParams.set('tienda', config.storeName);
  url.searchParams.set('wa', normalizeWhatsAppNumber(config.whatsappNumber));
  url.searchParams.set('ciudad', config.city);
  return url.toString();
}
