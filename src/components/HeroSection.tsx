import { ArrowDown, ArrowRight, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/cafeData';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-[88vh] items-end lg:items-center overflow-hidden bg-[#14100E] pt-24 pb-16 lg:py-28"
    >
      {/* Background genuine Cafe Hideout Boring Road rooftop terrace photo */}
      <div className="absolute inset-0 lg:left-[30%]">
        <img
          src="/images/real/hideout-rooftop.jpg"
          alt="Rooftop terrace dining at Cafe Hideout Boring Road, Patna with warm lights and greenery"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-[28%_center] opacity-75 lg:opacity-85"
        />
        {/* Measured multi-directional espresso scrim for guaranteed WCAG AA contrast & soft edge vignette */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#14100E] via-[#14100E]/75 to-[#14100E]/50 lg:bg-gradient-to-r lg:from-[#14100E] lg:via-[#14100E]/82 lg:to-[#14100E]/45"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-y-0 right-0 w-44 bg-gradient-to-l from-[#14100E]/85 to-transparent"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="animate-hero-enter text-xs sm:text-sm font-medium tracking-wide text-[#D6B074] mb-5">
            <span>{BUSINESS_INFO.branch}</span>
            <span aria-hidden="true" className="mx-2.5 text-white/40">
              ·
            </span>
            <span>{BUSINESS_INFO.hours}</span>
          </p>

          <h1
            className="animate-hero-enter font-display font-semibold tracking-tight text-[#FBF8F3] leading-[1.08]"
            style={{ fontSize: 'clamp(2.5rem, 4.6vw, 4.25rem)', textWrap: 'balance' }}
          >
            Your Little Escape in the Heart of Patna.
          </h1>

          <p className="animate-hero-enter-delay-1 mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#E8DFD1]/90">
            Good food, great coffee, beautiful moments. Welcome to Cafe Hideout.
          </p>

          <div className="animate-hero-enter-delay-2 mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#reserve"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#C29553] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#14100E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#D6B074] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B074]"
            >
              <span>Reserve Your Table</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#menu"
              className="inline-flex items-center justify-center rounded-sm border border-[#E8DFD1]/35 bg-[#14100E]/55 px-7 py-3.5 text-sm sm:text-base font-medium text-[#FBF8F3] whitespace-nowrap shrink-0 backdrop-blur-sm transition-colors duration-150 hover:border-[#D6B074] hover:text-[#D6B074] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C29553]"
            >
              Explore Our Menu
            </a>
          </div>

          <div className="animate-hero-enter-delay-2 mt-12 border-t border-white/15 pt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#E8DFD1]/90 tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#FBF8F3] w-full sm:w-auto">
              <Star className="h-4 w-4 fill-[#D6B074] text-[#D6B074]" aria-hidden="true" />
              <span>{BUSINESS_INFO.googleRating} / 5 Google Rating</span>
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-white/30">
              ·
            </span>
            <span>{BUSINESS_INFO.googleReviewsCount} Google Reviews</span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span>{BUSINESS_INFO.branch}</span>
          </div>
        </div>
      </div>

      {/* Subtle scroll indicator */}
      <a
        href="#story"
        aria-label="Scroll to Cafe Hideout story"
        className="hidden md:inline-flex items-center gap-2 absolute bottom-7 right-10 z-10 text-xs font-medium tracking-wider text-[#E8DFD1]/70 transition-colors hover:text-[#D6B074]"
      >
        <span>Scroll to explore</span>
        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </section>
  );
}
