import { ArrowRight } from 'lucide-react';
import {
  GYM_INFO,
  WHATSAPP_DEFAULT_MESSAGE,
  buildWhatsAppUrl,
} from '../data/gymData';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Hero() {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_DEFAULT_MESSAGE);

  return (
    <section id="inicio" className="bg-slate-950 text-white">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src="/src/assets/images/hero_gym_main_1797855316331.jpg"
            alt="Salão principal da Academia Pró Fitness em Guaçuí"
            loading="eager"
            fallbackLabel="Academia Pró Fitness — Guaçuí, ES"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-slate-950/92 via-slate-950/75 to-slate-950/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40"
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-24 sm:pt-28 sm:pb-32 lg:pt-36 lg:pb-36">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-emerald-400 tracking-wide">
              Centro, Guaçuí - ES
            </p>

            <h1 className="mt-4 font-display font-bold tracking-tight text-white text-balance text-[clamp(2.25rem,4.5vw,3.9rem)] leading-[1.08]">
              Treino sério, estrutura completa e resultados reais em Guaçuí.
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-200 max-w-xl">
              Na Academia Pró Fitness você encontra equipamentos modernos,
              ambiente amplo e professores presentes no salão para conduzir cada
              etapa da sua evolução com segurança.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-emerald-500 px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-950 hover:bg-emerald-400 active:bg-emerald-600 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                Agendar aula experimental
              </a>

              <a
                href="#galeria"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-slate-900/40 px-6 py-3.5 text-sm sm:text-base font-medium text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                Conhecer a estrutura
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-800/90">
            <div className="py-6 sm:pr-6">
              <p className="text-xs font-medium text-slate-400">
                Horário de semana
              </p>
              <p className="mt-1.5 font-display text-lg font-semibold text-white tabular-nums">
                05h30 às 22h00
              </p>
              <p className="mt-0.5 text-sm text-slate-400">
                Sábado das 07h00 às 11h00 · Domingo fechado
              </p>
            </div>

            <div className="py-6 sm:pl-6 lg:px-6">
              <p className="text-xs font-medium text-slate-400">Endereço</p>
              <p className="mt-1.5 font-display text-lg font-semibold text-white">
                Av. Agenor Luiz Thomé
              </p>
              <p className="mt-0.5 text-sm text-slate-400">
                Centro, Guaçuí - ES
              </p>
            </div>

            <div className="py-6 sm:pr-6 lg:px-6 sm:border-t lg:border-t-0 border-slate-800/90">
              <p className="text-xs font-medium text-slate-400">
                Atendimento direto
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 block font-display text-lg font-semibold text-emerald-400 hover:text-emerald-300 transition-colors tabular-nums"
              >
                {GYM_INFO.phoneDisplay}
              </a>
              <p className="mt-0.5 text-sm text-slate-400">
                Resposta rápida no WhatsApp
              </p>
            </div>

            <div className="py-6 sm:pl-6 sm:border-t lg:border-t-0 border-slate-800/90">
              <p className="text-xs font-medium text-slate-400">Reconhecimento</p>
              <p className="mt-1.5 font-display text-lg font-semibold text-white">
                Academia renomada
              </p>
              <p className="mt-0.5 text-sm text-slate-400">
                Estrutura referência na região
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
