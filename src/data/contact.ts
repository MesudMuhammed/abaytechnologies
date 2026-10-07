// Single source of truth for Abay Technologies contact details.
// Update numbers here — Navbar, Footer, ThankYou, PrivacyPolicy,
// IndustryPage and LocationPage all read from this file.

export const EMAIL = "mesud.muhammed.dev@gmail.com";

export interface PhoneContact {
  /** International format used for the tel: link */
  telHref: string;
  /** Formatted string shown to visitors */
  display: string;
}

export const PHONES: PhoneContact[] = [
  { telHref: "tel:+251998900160", display: "+251 99 890 0160" },
  { telHref: "tel:+251920302280", display: "+251 92 030 2280" },
];

export const PRIMARY_PHONE = PHONES[0];
export const SECONDARY_PHONE = PHONES[1];

export const WHATSAPP_URL = "https://wa.me/251998900160";

/** International numbers for structured data (JSON-LD), e.g. ["+251998900160", "+251920302280"] */
export const TEL_E164 = PHONES.map((p) => p.telHref.replace("tel:", ""));
