const configuredNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim();
const configuredPhone = process.env.NEXT_PUBLIC_PHONE_NUMBER?.trim();

export const whatsappNumber = configuredNumber && /^[1-9]\d{7,14}$/.test(configuredNumber)
  ? configuredNumber
  : '923712439616';

export const phoneDigits = configuredPhone && /^[1-9]\d{7,14}$/.test(configuredPhone)
  ? configuredPhone
  : whatsappNumber;

export const phoneHref = `tel:+${phoneDigits}`;

export const displayPhoneNumber = phoneDigits === '923712439616'
  ? '+92 371 2439616'
  : `+${phoneDigits}`;

export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || 'info@casencore.com';
export const emailHref = `mailto:${contactEmail}`;
export const facebookUrl = 'https://www.facebook.com/casencore/';
export const instagramUrl = 'https://www.instagram.com/casencore26/';

export function whatsappLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function productInquiryLink(name: string) {
  return whatsappLink(`Hi CaseNCore, could you share the price and availability for ${name}?`);
}
