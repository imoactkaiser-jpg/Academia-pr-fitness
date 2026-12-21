import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  GalleryCategory,
  buildWhatsAppUrl,
} from '../data/gymData';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('todas');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredPhotos =
    activeCategory === 'todas'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === activeCategory);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((current) => {
      if (current === null) return null;
      return (current - 1 + filteredPhotos.length) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((current) => {
      if (current === null) return null;
      return (current + 1) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const selectedPhoto =
    selectedIndex !== null ? filteredPhotos[selectedIndex] : null;

  const handleCategoryChange = (category: GalleryCategory) => {
    setActiveCategory(category);
    setSelectedIndex(null);
  };

  return (
    <section
      id="galeria"
      className="bg-slate-50 py-20 sm:py-28 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-emerald-700">
              Galeria de fotos
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              Conheça cada ambiente da Academia Pró Fitness
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Clique em qualquer foto para ampliar e ver os detalhes da nossa
              estrutura.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar galeria de fotos"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category.id)}
                  className={`rounded-md px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPhotos.map((photo, index) => {
            const shouldSpanWide =
              activeCategory === 'todas' && photo.span === 'wide';

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                className={`group relative overflow-hidden rounded-xl border border-slate-200 bg-slate-900 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${
                  shouldSpanWide ? 'lg:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              >
                <SafeImage
                  src={photo.src}
                  alt={photo.alt}
                  fallbackLabel={photo.title}
                  className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent opacity-90 transition-opacity duration-200 group-hover:opacity-100"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <div>
                    <p className="text-xs font-medium text-emerald-300">
                      {photo.categoryLabel}
                    </p>
                    <p className="mt-0.5 font-display text-base sm:text-lg font-bold text-white">
                      {photo.title}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-950/60 text-white border border-white/15 transition-colors group-hover:bg-emerald-500 group-hover:text-slate-950 group-hover:border-emerald-500"
                  >
                    <Expand className="w-4 h-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {selectedPhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/92 p-4 sm:p-6 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-xl border border-slate-800 bg-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-slate-950">
              <SafeImage
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                loading="eager"
                fallbackLabel={selectedPhoto.title}
                className="w-full h-full object-contain"
              />

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Fechar visualização"
                className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-950/80 text-white border border-white/15 hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-emerald-400"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Foto anterior"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-slate-950/80 text-white border border-white/15 hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-emerald-400"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Próxima foto"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-slate-950/80 text-white border border-white/15 hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-emerald-400"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-800 p-5 sm:p-6">
              <div>
                <p className="text-xs text-slate-400 tabular-nums">
                  {selectedPhoto.categoryLabel} <span aria-hidden="true">·</span>{' '}
                  Foto {selectedIndex + 1} de {filteredPhotos.length}
                </p>
                <h3
                  id="lightbox-title"
                  className="mt-1 font-display text-lg font-bold text-white"
                >
                  {selectedPhoto.title}
                </h3>
                <p className="mt-1 text-sm text-slate-300 max-w-2xl">
                  {selectedPhoto.caption}
                </p>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Olá! Vi a foto "${selectedPhoto.title}" na galeria do site e gostaria de agendar uma visita à Academia Pró Fitness.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                Visitar academia
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
