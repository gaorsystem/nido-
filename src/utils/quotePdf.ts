import { jsPDF } from 'jspdf';
import { StoreConfig } from '../data/catalog';
import {
  ADJUSTMENT_LABELS,
  CartQuoteOptions,
  OrderItem,
  formatSoles,
  normalizeWhatsAppNumber,
} from './whatsapp';

function sanitizeFileSlug(text: string): string {
  return (
    text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'tienda'
  );
}

export function downloadQuotePdf(
  config: StoreConfig,
  items: OrderItem[],
  options: CartQuoteOptions
): string {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;
  let y = 18;

  const today = new Date().toLocaleDateString('es-PE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  // Top Header Band
  doc.setFillColor(27, 59, 43); // #1B3B2B
  doc.rect(0, 0, pageWidth, 6, 'F');

  doc.setTextColor(22, 22, 20);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text(config.storeName, margin, y + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(104, 102, 96);
  doc.text(
    `${config.city} · WhatsApp +${normalizeWhatsAppNumber(config.whatsappNumber)}`,
    margin,
    y + 12.5
  );

  // Right Quote Metadata
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(27, 59, 43);
  doc.text('COTIZACIÓN', pageWidth - margin, y + 3, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(22, 22, 20);
  doc.text(`N° ${options.quoteCode}`, pageWidth - margin, y + 8.5, {
    align: 'right',
  });
  doc.setTextColor(104, 102, 96);
  doc.text(`Fecha: ${today}`, pageWidth - margin, y + 13.5, {
    align: 'right',
  });

  y += 22;
  doc.setDrawColor(228, 226, 220);
  doc.setLineWidth(0.4);
  doc.line(margin, y, pageWidth - margin, y);
  y += 8;

  // Client & Delivery Box
  let deliverySummary = `Delivery en ${config.city}`;
  if (options.deliveryMethod === 'Recojo') {
    deliverySummary = `Recojo en tienda / taller (${config.city})`;
  } else if (options.deliveryMethod === 'Provincia') {
    deliverySummary = `Envío a provincia${
      options.locationNote.trim()
        ? ` (${options.locationNote.trim()})`
        : ' (Agencia)'
    }`;
  } else if (options.locationNote.trim()) {
    deliverySummary = `Delivery en ${config.city} — ${options.locationNote.trim()}`;
  }

  const sizingSummary =
    options.sizingMode === 'medida'
      ? `A medida${
          options.sizingAdjustments.length > 0
            ? `: ${options.sizingAdjustments
                .map((adj) => ADJUSTMENT_LABELS[adj])
                .join(', ')}`
            : ''
        }${
          options.customMeasureNote.trim()
            ? ` · ${options.customMeasureNote.trim()}`
            : ''
        }`
      : 'Estándar de catálogo';

  doc.setFillColor(242, 241, 238);
  const sizingLines = doc.splitTextToSize(
    `Medidas: ${sizingSummary}`,
    contentWidth - 8
  );
  const deliveryLines = doc.splitTextToSize(
    `Entrega: ${deliverySummary}`,
    contentWidth - 8
  );
  const infoBoxHeight = 14 + deliveryLines.length * 4.5 + sizingLines.length * 4.5;

  doc.roundedRect(margin, y, contentWidth, infoBoxHeight, 2, 2, 'F');

  let boxY = y + 6.5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(22, 22, 20);
  doc.text(
    `Cliente: ${options.customerName.trim() || 'Por confirmar vía WhatsApp'}`,
    margin + 4,
    boxY
  );
  boxY += 5.5;

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(68, 66, 62);
  doc.text(deliveryLines, margin + 4, boxY);
  boxY += deliveryLines.length * 4.5 + 1;

  doc.text(sizingLines, margin + 4, boxY);

  y += infoBoxHeight + 10;

  // Table Header
  doc.setFillColor(27, 59, 43);
  doc.rect(margin, y, contentWidth, 8.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(255, 255, 255);
  doc.text('MUEBLE / DETALLE', margin + 3, y + 5.7);
  doc.text('CANT.', margin + 114, y + 5.7, { align: 'center' });
  doc.text('P. UNIT.', margin + 143, y + 5.7, { align: 'right' });
  doc.text('SUBTOTAL', pageWidth - margin - 3, y + 5.7, { align: 'right' });

  y += 12;

  // Table Rows
  items.forEach((item, index) => {
    const titleLines = doc.splitTextToSize(item.name, 96);
    const metaText = `${item.variantName} · Color ${item.swatchName}`;
    const metaLines = doc.splitTextToSize(metaText, 96);
    const rowHeight = Math.max(
      12,
      titleLines.length * 4.6 + metaLines.length * 4 + 4
    );

    if (y + rowHeight > 265) {
      doc.addPage();
      y = 20;
    }

    if (index % 2 === 1) {
      doc.setFillColor(250, 249, 247);
      doc.rect(margin, y - 3.5, contentWidth, rowHeight, 'F');
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(22, 22, 20);
    doc.text(titleLines, margin + 3, y + 1);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(104, 102, 96);
    doc.text(metaLines, margin + 3, y + 1 + titleLines.length * 4.6);

    doc.setFontSize(9.5);
    doc.setTextColor(22, 22, 20);
    doc.text(String(item.quantity), margin + 114, y + 2, { align: 'center' });
    doc.text(formatSoles(item.price), margin + 143, y + 2, { align: 'right' });

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(27, 59, 43);
    doc.text(
      formatSoles(item.price * item.quantity),
      pageWidth - margin - 3,
      y + 2,
      { align: 'right' }
    );

    y += rowHeight;
    doc.setDrawColor(232, 230, 225);
    doc.setLineWidth(0.25);
    doc.line(margin, y - 2, pageWidth - margin, y - 2);
  });

  y += 6;
  if (y > 245) {
    doc.addPage();
    y = 20;
  }

  // Total Summary Card
  const totalBoxWidth = 86;
  const totalBoxX = pageWidth - margin - totalBoxWidth;
  doc.setFillColor(242, 241, 238);
  doc.roundedRect(totalBoxX, y, totalBoxWidth, 22, 2, 2, 'F');

  const isRange =
    options.sizingMode === 'medida' &&
    options.estimatedMax > options.estimatedMin;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(104, 102, 96);
  doc.text(
    isRange ? 'Cotización estimada (Soles)' : 'Total referencial (Soles)',
    totalBoxX + 5,
    y + 7.5
  );

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(27, 59, 43);
  doc.text(
    isRange
      ? `${formatSoles(options.estimatedMin)} – ${formatSoles(options.estimatedMax)}`
      : formatSoles(options.estimatedMin),
    totalBoxX + 5,
    y + 15.5
  );

  // Footer Note
  const footerY = Math.max(y + 34, 272);
  doc.setDrawColor(228, 226, 220);
  doc.line(margin, footerY - 6, pageWidth - margin, footerY - 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(104, 102, 96);
  doc.text(
    `Cotización generada desde el catálogo de ${config.storeName}. Sujeta a confirmación de disponibilidad y costo de envío vía WhatsApp.`,
    margin,
    footerY,
    { maxWidth: contentWidth }
  );

  const fileName = `Cotizacion-${sanitizeFileSlug(config.storeName)}-${options.quoteCode}.pdf`;
  doc.save(fileName);
  return fileName;
}
