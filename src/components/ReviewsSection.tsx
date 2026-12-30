import { ExternalLink, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/cafeData';

export function ReviewsSection() {
  return (
    <section aria-label="Google Reviews" className="bg-[#1D1612] py-16 lg:py-20 text-[#FBF8F3]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D6B074]">
              Verified Guest Rating on Google Maps
            </p>
            <div className="mt-4 flex flex-wrap items-baseline gap-x-6 gap-y-2">
              <div className="flex items-center gap-3">
                <span className="font-display text-5xl sm:text-6xl font-semibold tracking-tight text-[#FBF8F3] tabular-nums">
                  {BUSINESS_INFO.googleRating}
                </span>
                <span className="text-xl text-[#E8DFD1]/60 tabular-nums">/ 5</span>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-1" aria-label="4.6 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star
                      key={idx}
                      className={`h-5 w-5 ${
                        idx < 4
                          ? 'fill-[#D6B074] text-[#D6B074]'
                          : 'fill-[#D6B074]/60 text-[#D6B074]'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-1.5 text-sm sm:text-base text-[#E8DFD1]/90 tabular-nums">
                  {BUSINESS_INFO.googleReviewsCount} Google Reviews · Boring Road, Patna
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-2 shrink-0">
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-sm bg-[#C29553] px-6 py-3.5 text-sm sm:text-base font-semibold text-[#14100E] whitespace-nowrap transition-colors hover:bg-[#D6B074]"
            >
              <span>Read Our Google Reviews</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <span className="text-xs text-[#E8DFD1]/65">
              Opens verified Cafe Hideout listing on Google Maps
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
