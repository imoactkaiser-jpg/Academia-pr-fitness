import {
  GYM_INFO,
  WHATSAPP_DEFAULT_MESSAGE,
  buildWhatsAppUrl,
} from '../data/gymData';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <a
              href="#inicio"
              className="font-display text-lg font-bold tracking-tight text-white"
            >
              {GYM_INFO.name}
            </a>
            <p className="mt-2 text-sm text-slate-400 max-w-md">
              {GYM_INFO.address}
            </p>
          </div>

          <nav
            aria-label="Navegação do rodapé"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm"
          >
            <a
              href="#modalidades"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Modalidades
            </a>
            <a
              href="#estrutura"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Estrutura
            </a>
            <a
              href="#galeria"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Galeria
            </a>
            <a
              href="#faq"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              FAQ
            </a>
            <a
              href="#contato"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Contato
            </a>
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {year} {GYM_INFO.name}. Todos os direitos reservados.
          </p>
          <a
            href={buildWhatsAppUrl(WHATSAPP_DEFAULT_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-medium transition-colors tabular-nums"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
            WhatsApp: {GYM_INFO.phoneDisplay}
          </a>
        </div>
      </div>
    </footer>
  );
}
