/* Turns a phone number or email into a tappable link */
export const LINKS = {
  phone: v => 'tel:' + v.replace(/[^\d+]/g, ''),
  whatsapp: v => 'https://wa.me/' + v.replace(/\D/g, ''),
  email: v => 'mailto:' + v,
};
