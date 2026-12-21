import {
  WHATSAPP_DEFAULT_MESSAGE,
  buildWhatsAppUrl,
} from '../data/gymData';
import { WhatsAppIcon } from './WhatsAppIcon';

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl(WHATSAPP_DEFAULT_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Academia Pró Fitness no WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full bg-emerald-500 text-slate-950 shadow-lg shadow-slate-950/30 transition-transform duration-150 hover:scale-105 hover:bg-emerald-400 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
    >
      <WhatsAppIcon className="w-6 h-6" />
    </a>
  );
}
