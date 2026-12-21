import { ArrowUpRight } from 'lucide-react';
import { MODALITIES, buildWhatsAppUrl } from '../data/gymData';
import { SafeImage } from './SafeImage';

export function ModalitiesSection() {
  return (
    <section
      id="modalidades"
      className="bg-slate-50 py-20 sm:py-28 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-blue-600">
            Modalidades e treinos
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
            Tudo o que você precisa para treinar com consistência e método
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Ambientes planejados para diferentes objetivos — ganho de força,
            emagrecimento, condicionamento físico e saúde no dia a dia.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {MODALITIES.map((item) => {
            const isWide = item.featured;
            const accentText =
              item.accent === 'emerald' ? 'text-emerald-700' : 'text-blue-700';
            const accentHover =
              item.accent === 'emerald'
                ? 'hover:text-emerald-800'
                : 'hover:text-blue-800';

            return (
              <article
                key={item.id}
                className={`group flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-slate-300 ${
                  isWide ? 'lg:col-span-7' : 'lg:col-span-5'
                }`}
              >
                {item.image && (
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-900">
                    <SafeImage
                      src={item.image}
                      alt={item.imageAlt || item.title}
                      fallbackLabel={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="tabular-nums font-semibold text-slate-900">
                        {item.number}.
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.subtitle}</span>
                    </div>

                    <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                      {item.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5 text-sm text-slate-700">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                              item.accent === 'emerald'
                                ? 'bg-emerald-500'
                                : 'bg-blue-500'
                            }`}
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-2">
                    <a
                      href={buildWhatsAppUrl(item.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 text-sm font-semibold ${accentText} ${accentHover} transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-500 rounded-sm`}
                    >
                      Consultar planos pelo WhatsApp
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
