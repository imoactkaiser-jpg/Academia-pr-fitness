import { TESTIMONIALS, WHATSAPP_DEFAULT_MESSAGE, buildWhatsAppUrl } from '../data/gymData';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

const PILLARS = [
  {
    title: 'Equipamentos de padrão profissional',
    description:
      'Máquinas ergonomicamente projetadas e área completa de pesos livres com manutenção preventiva constante.',
  },
  {
    title: 'Ambiente limpo, amplo e ventilado',
    description:
      'Layout planejado para circulação fluida mesmo nos horários de pico, garantindo conforto e foco total.',
  },
  {
    title: 'Professores acessíveis e presentes',
    description:
      'Equipe atenta para orientar iniciantes, ajustar cargas e apoiar a evolução de alunos experientes.',
  },
];

export function AboutAndProofSection() {
  return (
    <section
      id="estrutura"
      className="bg-white py-20 sm:py-28 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 overflow-hidden rounded-xl bg-slate-900 min-h-[280px]">
            <SafeImage
              src="/src/assets/images/gym_lounge_1797855318029.jpg"
              alt="Recepção e espaço de alongamento da Academia Pró Fitness"
              fallbackLabel="Recepção Academia Pró Fitness"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-semibold text-emerald-700">
              Por que escolher a Pró Fitness
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              Referência em estrutura e cuidado com o aluno no Centro de Guaçuí
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Construímos nossa reputação mantendo o essencial em alto nível:
              aparelhos bem cuidados, atendimento próximo e um espaço que motiva
              você a manter o treino na rotina.
            </p>

            <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
              {PILLARS.map((pillar, index) => (
                <div key={pillar.title} className="py-5">
                  <h3 className="font-display text-base font-bold text-slate-900">
                    0{index + 1}. {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <a
                href={buildWhatsAppUrl(WHATSAPP_DEFAULT_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                Agendar uma visita guiada
              </a>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-16 border-t border-slate-200">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-xl">
              <p className="text-sm font-semibold text-blue-600">
                Quem treina recomenda
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                Relatos de alunos que transformaram a rotina na Pró Fitness
              </h2>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-7"
              >
                <blockquote className="text-sm sm:text-base leading-relaxed text-slate-700">
                  “{item.quote}”
                </blockquote>

                <figcaption className="mt-6 border-t border-slate-200 pt-4">
                  <p className="font-display text-sm font-bold text-slate-900">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {item.role} <span aria-hidden="true">·</span> {item.duration}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
