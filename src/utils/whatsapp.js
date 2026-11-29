import { BUSINESS_CONFIG, SERVICES_LIST } from "../config/business";

export const WHATSAPP_NUMBER = BUSINESS_CONFIG.whatsappNumber;
const VALID_WA_NUMBER_REGEX = /^91[6-9]\d{9}$/;
const MAX_WA_URL_LENGTH = 2000;

export const FIELD_LIMITS = {
  customerName: 80,
  mobileNumber: 10,
  serviceLocation: 120,
  acBrand: 50,
  problemDescription: 400
};

/**
 * Strips control characters, collapses excessive whitespace, and enforces maxLength.
 */
export function sanitizeInput(value, maxLength = 200) {
  return String(value ?? "")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

/**
 * Validates that the destination WhatsApp number matches international Indian format.
 */
export function getSafeWhatsAppBaseUrl() {
  const digits = String(WHATSAPP_NUMBER || "").replace(/\D/g, "");
  if (!VALID_WA_NUMBER_REGEX.test(digits)) {
    throw new Error("Invalid WhatsApp destination number configuration.");
  }
  return `https://wa.me/${digits}`;
}

export function isValidIndianMobile(phone) {
  const cleaned = String(phone || "").replace(/\D/g, "");
  return /^[6-9]\d{9}$/.test(cleaned);
}

export function isAllowedService(serviceTitle) {
  return SERVICES_LIST.some((s) => s.title === serviceTitle);
}

export function isAllowedAcType(acType) {
  return BUSINESS_CONFIG.acTypes.includes(acType);
}

export function openDirectWhatsAppChat(customMessage) {
  const baseUrl = getSafeWhatsAppBaseUrl();
  const safeText = sanitizeInput(
    customMessage || BUSINESS_CONFIG.defaultWhatsAppGreeting,
    500
  );
  const whatsappURL = `${baseUrl}?text=${encodeURIComponent(safeText)}`;
  window.open(whatsappURL, "_blank", "noopener,noreferrer");
  return whatsappURL;
}

export function formatServiceDate(isoDate) {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    return "Flexible / Earliest Available";
  }
  const [year, monthStr, dayStr] = isoDate.split("-");
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const monthIdx = parseInt(monthStr, 10) - 1;
  const day = parseInt(dayStr, 10);
  if (monthIdx >= 0 && monthIdx < 12 && day >= 1 && day <= 31) {
    return `${day} ${months[monthIdx]} ${year}`;
  }
  return "Flexible / Earliest Available";
}

export function createBookingWhatsAppMessage(formData) {
  const customerName = sanitizeInput(formData.customerName, FIELD_LIMITS.customerName) || "-";
  const mobileNumber = String(formData.mobileNumber || "").replace(/\D/g, "").slice(0, 10) || "-";
  const serviceLocation = sanitizeInput(formData.serviceLocation, FIELD_LIMITS.serviceLocation) || "Chennai";
  const selectedService = isAllowedService(formData.selectedService)
    ? formData.selectedService
    : "-";
  const acBrand = sanitizeInput(formData.acBrand, FIELD_LIMITS.acBrand) || "Not specified";
  const acType = isAllowedAcType(formData.acType) ? formData.acType : "Split AC";
  const preferredDate = formatServiceDate(formData.preferredDate);
  const problemDescription =
    sanitizeInput(formData.problemDescription, FIELD_LIMITS.problemDescription) || "Not specified";

  return [
    "NEW AC SERVICE BOOKING",
    `Business: ${BUSINESS_CONFIG.businessName}`,
    `Customer Name: ${customerName}`,
    `Phone Number: ${mobileNumber}`,
    `Location: ${serviceLocation}`,
    `Service Required: ${selectedService}`,
    `AC Brand: ${acBrand}`,
    `AC Type: ${acType}`,
    `Preferred Date: ${preferredDate}`,
    `Problem Description: ${problemDescription}`
  ].join("\n");
}

export function openBookingWhatsApp(formData) {
  const baseUrl = getSafeWhatsAppBaseUrl();
  const message = createBookingWhatsAppMessage(formData);
  let whatsappURL = `${baseUrl}?text=${encodeURIComponent(message)}`;
  if (whatsappURL.length > MAX_WA_URL_LENGTH) {
    const trimmed = message.slice(0, 800);
    whatsappURL = `${baseUrl}?text=${encodeURIComponent(trimmed)}`;
  }
  window.open(whatsappURL, "_blank", "noopener,noreferrer");
  return { whatsappURL, message };
}
