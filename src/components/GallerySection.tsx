import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { REAL_GALLERY_PHOTOS } from '../data/cafeData';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((idx) =>
      idx === null ? null : (idx - 1 + REAL_GALLERY_PHOTOS.length) % REAL_GALLERY_PHOTOS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx + 1) % REAL_GALLERY_PHOTOS.length));
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = activeIndex !== null ? REAL_GALLERY_PHOTOS[activeIndex] : null;

  return (
    <section id="gallery" className="bg-[#F4EFE6] py-20 lg:py-28 border-b border-[#E0D5C5]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A37737]">
            Inside Boring Road
          </p>
          <h2
            className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[#1D1612]"
            style={{ textWrap: 'balance' }}
          >
            Gallery &amp; Ambience
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5A4B40]">
            Real photographs of Cafe Hideout, Boring Road — from the open-air terrace and warm
            evening canopy to indoor lounge corners, shakes, and starters.
          </p>
        </div>

        {/* Curated Responsive Masonry-Inspired Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {REAL_GALLERY_PHOTOS.map((photo, index) => {
            const spanClass =
              index === 0
                ? 'lg:col-span-7 lg:row-span-1 aspect-[16/10]'
                : index === 1
                  ? 'lg:col-span-5 aspect-[16/10]'
                  : index === 2 || index === 3 || index === 4
                    ? 'lg:col-span-4 aspect-[4/3]'
                    : 'lg:col-span-6 aspect-[16/10]';

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View photo: ${photo.caption}`}
                className={`group relative overflow-hidden rounded-sm bg-[#2B211B] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1612] ${spanClass}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#14100E]/85 via-[#14100E]/15 to-transparent opacity-85 transition-opacity duration-200 group-hover:opacity-100"
                />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D6B074]">
                    {photo.category}
                  </p>
                  <p className="mt-1 font-display text-lg font-medium text-[#FBF8F3]">
                    {photo.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accessible Image Lightbox */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14100E]/92 p-4 sm:p-8 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-sm bg-[#1D1612] border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-sm text-[#E8DFD1]">
              <div>
                <span className="text-xs uppercase tracking-wider text-[#D6B074]">
                  {activePhoto.category}
                </span>
                <p className="font-medium text-[#FBF8F3]">{activePhoto.caption}</p>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-[#E8DFD1] hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#D6B074]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex items-center justify-center bg-[#0F0C0A] p-4 sm:p-6">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-auto max-w-full object-contain"
              />

              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous gallery photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#14100E]/80 text-[#FBF8F3] border border-white/15 hover:bg-[#14100E]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next gallery photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#14100E]/80 text-[#FBF8F3] border border-white/15 hover:bg-[#14100E]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
