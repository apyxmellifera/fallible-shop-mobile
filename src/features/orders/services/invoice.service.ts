// src/features/orders/services/invoice.service.ts

import * as Print from 'expo-print'
import { getPaymentMethodLabel } from '@/features/checkout/constants'
import { formatCurrency, formatDate } from '@/utils'
import type { Order } from '../types'

// Customer-entered text goes into HTML, so it is escaped first
const escape = (value: unknown) =>
  String(value ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string
  )

const buildInvoiceHtml = (order: Order): string => {
  const a = order.shippingAddress
  const rows = order.items
    .map(
      (item) => `
        <tr>
          <td>${escape(item.name)}</td>
          <td class="num">${formatCurrency(item.price)}</td>
          <td class="num">${item.quantity}</td>
          <td class="num">${formatCurrency(item.price * item.quantity)}</td>
        </tr>`
    )
    .join('')

  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Invoice-${escape(order.id)}</title>
  <style>
    body { font-family: Helvetica, Arial, sans-serif; color: #111; padding: 24px; font-size: 12px; }
    h1 { text-align: center; font-size: 28px; margin: 0 0 16px; }
    .row { display: flex; justify-content: space-between; margin-bottom: 8px; }
    .label { font-weight: bold; }
    hr { border: 0; border-top: 1px solid #ccc; margin: 14px 0; }
    table { width: 100%; border-collapse: collapse; margin-top: 8px; }
    th { background: #f0f0f0; text-align: left; padding: 6px; }
    td { padding: 6px; border-bottom: 1px solid #eee; }
    .num { text-align: right; }
    .summary { width: 45%; margin-left: auto; margin-top: 16px; }
    .total { font-weight: bold; font-size: 14px; background: #f0f0f0; padding: 6px; }
    .footer { text-align: center; color: #666; margin-top: 32px; font-size: 11px; }
  </style>
</head>
<body>
  <h1>INVOICE</h1>
  <div class="row">
    <span>Order #${escape(order.id)}</span>
    <span>${escape(formatDate(order.createdAt))}</span>
  </div>
  <hr />

  <p class="label">SHIP TO</p>
  <p>${escape(a.fullName)}<br />
     ${escape(a.addressLine1)}<br />
     ${a.addressLine2 ? `${escape(a.addressLine2)}<br />` : ''}
     ${escape(a.city)}, ${escape(a.state)} ${escape(a.postalCode)}<br />
     ${escape(a.country)}<br />
     Phone: ${escape(a.phone ?? 'N/A')}</p>

  <p><span class="label">Payment Method:</span> ${escape(getPaymentMethodLabel(order.paymentMethod))}<br />
     <span class="label">Shipping Method:</span> ${escape(order.shippingMethod.name)} (${escape(order.shippingMethod.estimatedDays)})</p>

  <table>
    <thead>
      <tr><th>Product</th><th class="num">Price</th><th class="num">Qty</th><th class="num">Total</th></tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>

  <div class="summary">
    <div class="row"><span>Subtotal</span><span>${formatCurrency(order.subtotal)}</span></div>
    <div class="row"><span>Shipping</span><span>${order.shipping === 0 ? 'FREE' : formatCurrency(order.shipping)}</span></div>
    <div class="row"><span>Tax</span><span>${formatCurrency(order.tax)}</span></div>
    ${order.discount > 0 ? `<div class="row"><span>Discount${order.couponCode ? ` (${escape(order.couponCode)})` : ''}</span><span>-${formatCurrency(order.discount)}</span></div>` : ''}
    <div class="row total"><span>TOTAL</span><span>${formatCurrency(order.total)}</span></div>
  </div>

  <div class="footer">
    <p>Thank you for your order!</p>
    <p>For support, contact us at support@fallibleshop.com</p>
  </div>
</body>
</html>`
}

// Opens the system print dialog. Choose "Save as PDF" (or a PDF printer) to keep the invoice.
export const generateInvoice = async (order: Order): Promise<void> => {
  await Print.printAsync({ html: buildInvoiceHtml(order) })
}