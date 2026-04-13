import { FaWhatsapp } from 'react-icons/fa';
import { buildWhatsappLink } from '../utils/whatsapp';

export function StickyWhatsapp() {
  return (
    <a
      href={buildWhatsappLink('Hello MumFaz Ventures, I want to order from your menu.')}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-green-500 px-4 py-3 text-sm font-bold text-white shadow-soft"
    >
      <FaWhatsapp className="text-base" aria-hidden="true" />
      <span className="hidden sm:inline">Chat to Order</span>
    </a>
  );
}
