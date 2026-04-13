import { WHATSAPP_NUMBER } from '../data/products';

export const buildWhatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const productMessage = (name: string) => `Hello, I want to order ${name}`;
