import { BUSINESS_INFO } from '../data/cafeData';

export function AboutSection() {
  return (
    <section id="story" className="bg-[#FBF8F3] py-20 lg:py-28 border-b border-[#E8DFD1]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Editorial Story Column */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A37737]">
              Boring Road, Patna
            </p>
            <h2
              className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.14] tracking-tight text-[#1D1612]"
              style={{ textWrap: 'balance' }}
            >
              Indoor Comfort, Open-Air Rooftop Evenings &amp; Multi-Cuisine Dining.
            </h2>

            <div className="mt-7 space-y-5 text-base leading-relaxed text-[#4A3D34]">
              <p>
                Tucked above the lively stretch of Boring Road opposite PC Jeweller, Cafe Hideout
                offers a warm, unhurried setting in the heart of Patna. Whether you step in for a
                midday filter coffee, a thick chocolate shake with friends, or a relaxed family
                dinner, the space is designed around unhurried comfort.
              </p>
              <p>
                Guests can choose between cushioned indoor lounge seating or our open-air rooftop
                terrace lit by warm pendant lights and greenery. From North Indian curries and
                char-grilled tikkas to Indo-Chinese wok classics, Continental plates, and desserts,
                our kitchen brings every table together.
              </p>
            </div>

            <dl className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[#E0D5C5] pt-7">
              <div>
                <dt className="text-xs font-medium text-[#756559]">Dining Spaces</dt>
                <dd className="mt-1 font-display text-lg font-semibold text-[#1D1612]">
                  Indoor &amp; Rooftop
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#756559]">Approx. Cost for Two</dt>
                <dd className="mt-1 font-display text-lg font-semibold text-[#1D1612] tabular-nums">
                  {BUSINESS_INFO.costForTwo}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#756559]">Open Daily</dt>
                <dd className="mt-1 font-display text-lg font-semibold text-[#1D1612] tabular-nums">
                  11 AM – 11 PM
                </dd>
              </div>
            </dl>
          </div>

          {/* Editorial Photography Spread (Genuine Cafe Hideout Photos) */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-stretch">
            <figure className="col-span-7 overflow-hidden rounded-sm bg-[#EAE2D4]">
              <img
                src="/images/real/hideout-terrace-lights.jpg"
                alt="Evening lighting and seating on the terrace at Cafe Hideout Boring Road"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full min-h-[280px] sm:min-h-[380px] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </figure>
            <div className="col-span-5 flex flex-col gap-4">
              <figure className="flex-1 overflow-hidden rounded-sm bg-[#EAE2D4]">
                <img
                  src="/images/real/hideout-shakes-chilli.jpg"
                  alt="Signature chocolate shakes and crispy chilli dish served indoors at Cafe Hideout"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full min-h-[160px] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </figure>
              <div className="rounded-sm bg-[#1D1612] p-5 text-[#FBF8F3]">
                <p className="font-display text-lg font-medium leading-snug text-[#FBF8F3]">
                  &ldquo;North Indian, Chinese, Continental, Cafe &amp; Beverages.&rdquo;
                </p>
                <p className="mt-2 text-xs text-[#D6B074]">
                  1st &amp; 2nd Floor · Boring Road
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
