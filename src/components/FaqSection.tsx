import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, buildWhatsAppUrl } from '../data/gymData';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="bg-white py-20 sm:py-28 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold text-blue-600">
              Perguntas frequentes
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              Tire suas dúvidas antes de começar
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Reunimos as respostas para as perguntas mais comuns sobre planos,
              horários, matrícula e acompanhamento.
            </p>

            <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="font-display text-base font-bold text-slate-900">
                Ainda tem alguma dúvida?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Nossa recepção atende diretamente pelo WhatsApp e responde
                rapidinho.
              </p>
              <a
                href={buildWhatsAppUrl(
                  'Olá! Tenho uma dúvida sobre a Academia Pró Fitness que não encontrei no site.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                Perguntar no WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                const buttonId = `${item.id}-button`;
                const panelId = `${item.id}-panel`;

                return (
                  <div key={item.id}>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
                    >
                      <span className="font-display text-base sm:text-lg font-semibold text-slate-900">
                        {item.question}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-emerald-600' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="pb-6 pr-8 text-sm sm:text-base leading-relaxed text-slate-600"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
