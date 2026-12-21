import { useState, FormEvent } from 'react';
import { CheckCircle2, Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import {
  GYM_INFO,
  INTEREST_OPTIONS,
  TIME_OPTIONS,
  buildWhatsAppUrl,
} from '../data/gymData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FormErrors {
  name?: string;
  phone?: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState(INTEREST_OPTIONS[0]);
  const [preferredTime, setPreferredTime] = useState(TIME_OPTIONS[0]);
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [generatedMessage, setGeneratedMessage] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      nextErrors.name = 'Informe seu nome para continuarmos.';
    }

    if (phone.trim().length > 0 && digitsOnly.length < 10) {
      nextErrors.phone = 'Informe um telefone válido com DDD ou deixe em branco.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setGeneratedMessage(null);
      return;
    }

    setErrors({});
    const lines = [
      `Olá! Meu nome é ${trimmedName} e vim pelo site da Academia Pró Fitness.`,
      `Interesse: ${interest}.`,
      `Melhor horário para treinar: ${preferredTime}.`,
    ];

    if (digitsOnly.length >= 10) {
      lines.push(`Meu telefone: ${phone.trim()}.`);
    }

    if (note.trim().length > 0) {
      lines.push(`Observação: ${note.trim()}`);
    }

    setGeneratedMessage(lines.join('\n'));
  };

  const resetForm = () => {
    setGeneratedMessage(null);
  };

  return (
    <section
      id="contato"
      className="bg-slate-950 text-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-sm font-semibold text-emerald-400">
                Contato e localização
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                Comece hoje mesmo na Academia Pró Fitness
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Estamos no coração de Guaçuí prontos para receber você. Chame no
                WhatsApp ou monte sua mensagem ao lado para um atendimento ainda
                mais rápido.
              </p>

              <dl className="mt-10 space-y-6 border-t border-slate-800 pt-8">
                <div className="flex items-start gap-4">
                  <MapPin
                    className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-medium text-slate-400">
                      Endereço
                    </dt>
                    <dd className="mt-1 text-base font-medium text-white">
                      {GYM_INFO.street}
                    </dd>
                    <dd className="text-sm text-slate-300 tabular-nums">
                      {GYM_INFO.cityState}, {GYM_INFO.zipCode}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone
                    className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-medium text-slate-400">
                      Telefone e WhatsApp
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={buildWhatsAppUrl(
                          'Olá! Gostaria de falar com a recepção da Academia Pró Fitness.'
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-semibold text-emerald-400 hover:text-emerald-300 transition-colors tabular-nums"
                      >
                        {GYM_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock
                    className="w-5 h-5 text-blue-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="w-full">
                    <dt className="text-xs font-medium text-slate-400">
                      Horários de atendimento
                    </dt>
                    <dd className="mt-2 space-y-1.5 text-sm">
                      {GYM_INFO.hours.map((entry) => (
                        <div
                          key={entry.label}
                          className="flex items-center justify-between gap-4 border-b border-slate-800/80 pb-1.5 last:border-b-0 last:pb-0"
                        >
                          <span className="text-slate-300">{entry.label}</span>
                          <span className="font-medium text-white tabular-nums">
                            {entry.value}
                          </span>
                        </div>
                      ))}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <a
                href={GYM_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                Como chegar no mapa
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-full rounded-xl border border-slate-800 bg-slate-900 p-6 sm:p-8 lg:p-10">
              {generatedMessage ? (
                <div className="flex h-full flex-col justify-center">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-white">
                    Mensagem pronta para envio
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">
                    Clique no botão abaixo para abrir sua conversa no WhatsApp
                    com os dados preenchidos.
                  </p>

                  <pre className="mt-6 whitespace-pre-wrap rounded-lg border border-slate-800 bg-slate-950 p-4 font-sans text-sm leading-relaxed text-slate-200">
                    {generatedMessage}
                  </pre>

                  <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <a
                      href={buildWhatsAppUrl(generatedMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0"
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      Abrir no WhatsApp agora
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex items-center justify-center rounded-lg border border-slate-700 px-5 py-3.5 text-sm font-medium text-slate-200 hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                    >
                      Editar dados
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                      Fale rápido pelo WhatsApp
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-400">
                      Preencha os campos abaixo para agilizar seu atendimento
                      com a nossa equipe.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Seu nome <span className="text-emerald-400">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) {
                            setErrors((prev) => ({ ...prev, name: undefined }));
                          }
                        }}
                        placeholder="Ex.: Lucas Almeida"
                        className={`mt-1.5 w-full rounded-lg border bg-slate-950 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                          errors.name ? 'border-rose-500' : 'border-slate-700'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-rose-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Seu telefone (opcional)
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        placeholder="(28) 99999-9999"
                        className={`mt-1.5 w-full rounded-lg border bg-slate-950 px-4 py-3 text-sm text-white placeholder:text-slate-500 tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                          errors.phone ? 'border-rose-500' : 'border-slate-700'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-rose-400">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-interest"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Qual seu objetivo?
                      </label>
                      <select
                        id="contact-interest"
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      >
                        {INTEREST_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-time"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Melhor horário para treinar
                      </label>
                      <select
                        id="contact-time"
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      >
                        {TIME_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-note"
                      className="block text-sm font-medium text-slate-200"
                    >
                      Mensagem adicional (opcional)
                    </label>
                    <textarea
                      id="contact-note"
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Conte se já treinou antes ou se quer tirar alguma dúvida específica."
                      className="mt-1.5 w-full resize-none rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400 active:bg-emerald-600 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    Preparar conversa no WhatsApp
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
