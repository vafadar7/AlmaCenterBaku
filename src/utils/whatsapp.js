import siteData from "../data.js/siteData";
import { formatCondition, formatPrice } from "./format";

/**
 * Nömrəni normalize edib yalnız rəqəmlərdən ibarət
 * international formata çevirir: 994XXXXXXXXX
 * Qəbul olunan formatlar:
 *   0503201156
 *   050 320 11 56
 *   +994503201156
 *   994503201156
 */
export function normalizeWhatsAppNumber(raw) {
  if (!raw) return "";

  // Yalnız rəqəmləri saxla
  const digits = String(raw).replace(/\D/g, "");

  // Artıq 994 ilə başlayırsa olduğu kimi qaytar
  if (digits.startsWith("994") && digits.length === 12) {
    return digits;
  }

  // 0 ilə başlayan Azərbaycan nömrəsi: 0XXXXXXXXX (10 rəqəm)
  if (digits.startsWith("0") && digits.length === 10) {
    return "994" + digits.slice(1);
  }

  // Ölkə kodu olmadan 9 rəqəmli nömrə: XXXXXXXXX
  if (digits.length === 9) {
    return "994" + digits;
  }

  // Digər hallarda olduğu kimi qaytar (validate zamanı xəta verəcək)
  return digits;
}

/**
 * Normalize olunmuş nömrənin valid olub-olmadığını yoxlayır
 */
export function hasValidWhatsAppNumber() {
  const normalized = normalizeWhatsAppNumber(siteData.whatsappNumber);
  return /^\d{10,15}$/.test(normalized);
}

/**
 * Normalize olunmuş nömrə ilə wa.me URL-i yaradır
 */
export function generateWhatsAppUrl(message) {
  const normalized = normalizeWhatsAppNumber(siteData.whatsappNumber);
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

/**
 * Məhsul haqqında sorğu mesajı
 */
export function buildProductInquiryMessage(product) {
  return [
    `Salam, ${siteData.businessName}!`,
    "",
    "Bu məhsul haqqında məlumat istəyirəm:",
    "",
    `Məhsul: ${product.name}`,
    `Qiymət: ${formatPrice(product.price)}`,
    `Vəziyyət: ${formatCondition(product.condition)}`,
    `Brand: ${product.brand}`,
    `Kateqoriya: ${product.category}`,
    "",
    "Təşəkkür edirəm!",
  ].join("\n");
}

/**
 * Sifariş mesajı
 */
export function buildWhatsAppMessage(cartItems, customerData) {
  const total = cartItems.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0),
    0
  );

  const itemLines = cartItems.map((item, index) => {
    const lineTotal = Number(item.price || 0) * Number(item.quantity || 0);
    return [
      `${index + 1}. ${item.name}`,
      `   Say: ${item.quantity}`,
      `   Vahid qiymət: ${formatPrice(item.price)}`,
      `   Cəmi: ${formatPrice(lineTotal)}`,
    ].join("\n");
  });

  return [
    `Salam, ${siteData.businessName}!`,
    "",
    "Yeni sifariş:",
    "",
    `Ad Soyad: ${customerData.fullName || "-"}`,
    `Telefon: ${customerData.phone || "-"}`,
    `Ünvan: ${customerData.address || "-"}`,
    customerData.city ? `Şəhər: ${customerData.city}` : null,
    "",
    "Məhsullar:",
    ...itemLines,
    "",
    `Ümumi məbləğ: ${formatPrice(total)}`,
    customerData.note ? `Qeyd: ${customerData.note}` : null,
    "",
    "Təşəkkür edirəm!",
  ]
    .filter((line) => line !== null)
    .join("\n");
}
