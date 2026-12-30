import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/cafeData';
import { buildWhatsAppUrl } from '../utils/booking';

export function LocationFooter() {
  const directWhatsAppUrl = buildWhatsAppUrl(
    'Hello Cafe Hideout (Boring Road)! I would like to connect with the restaurant.'
  );

  return (
    <footer id="visit" className="bg-[#14100E] text-[#E8DFD1]">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-center">
          {/* Location & Contact Details */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D6B074]">
              Visit Us in Patna
            </p>
            <h2
              className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#FBF8F3]"
              style={{ textWrap: 'balance' }}
            >
              Cafe Hideout – Boring Road
            </h2>

            <dl className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 border-t border-white/15 pt-8 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-[#D6B074]">
                  Address
                </dt>
                <dd className="mt-2 leading-relaxed text-[#E8DFD1]">{BUSINESS_INFO.address}</dd>
              </div>

              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-[#D6B074]">
                  Hours &amp; Dining
                </dt>
                <dd className="mt-2 leading-relaxed text-[#E8DFD1] tabular-nums">
                  <p>{BUSINESS_INFO.shortHours}</p>
                  <p className="mt-1 text-[#E8DFD1]/75">
                    Approx. {BUSINESS_INFO.costForTwo} for two
                  </p>
                </dd>
              </div>

              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-[#D6B074]">
                  Phone &amp; WhatsApp
                </dt>
                <dd className="mt-2 tabular-nums">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="text-base font-semibold text-[#FBF8F3] hover:text-[#D6B074]"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-[#D6B074]">
                  Cuisine
                </dt>
                <dd className="mt-2 leading-relaxed text-[#E8DFD1]/85">
                  {BUSINESS_INFO.cuisine}
                </dd>
              </div>
            </dl>

            {/* Primary Visit & Action Links */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-[#C29553] px-5 py-3 text-sm font-semibold text-[#14100E] whitespace-nowrap transition-colors hover:bg-[#D6B074]"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Google Maps Directions</span>
              </a>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-sm border border-white/25 px-5 py-3 text-sm font-medium text-[#FBF8F3] whitespace-nowrap transition-colors hover:border-[#D6B074] hover:text-[#D6B074]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-white/25 px-5 py-3 text-sm font-medium text-[#FBF8F3] whitespace-nowrap transition-colors hover:border-[#D6B074] hover:text-[#D6B074]"
              >
                <MessageCircle className="h-4 w-4 text-[#D6B074]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <a
                href={BUSINESS_INFO.orderOnlineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-white/25 px-5 py-3 text-sm font-medium text-[#FBF8F3] whitespace-nowrap transition-colors hover:border-[#D6B074] hover:text-[#D6B074]"
              >
                <span>Order Online</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Genuine Boring Road Exterior Photo */}
          <div className="lg:col-span-5">
            <figure className="overflow-hidden rounded-sm border border-white/15 bg-[#1D1612]">
              <img
                src="/images/real/hideout-exterior.jpg"
                alt="Cafe Hideout Lounge & Restaurant building on Boring Road opposite PC Jeweller, Patna"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-80 sm:h-96 w-full object-cover object-center"
              />
              <figcaption className="px-5 py-3.5 text-xs text-[#E8DFD1]/80 flex items-center justify-between gap-4">
                <span>Opposite PC Jeweller · Boring Road</span>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#D6B074] hover:underline whitespace-nowrap"
                >
                  Open Map
                </a>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Quiet Footer Bottom Bar */}
        <div className="mt-16 border-t border-white/10 pt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-[#E8DFD1]/65">
          <p>
            &copy; {new Date().getFullYear()} Cafe Hideout · Boring Road, Patna. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#menu" className="hover:text-[#FBF8F3]">
              Menu
            </a>
            <a href="#reserve" className="hover:text-[#FBF8F3]">
              Reserve Table
            </a>
            <a href="#events" className="hover:text-[#FBF8F3]">
              Celebrations
            </a>
            <a
              href={BUSINESS_INFO.officialWebsiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FBF8F3]"
            >
              cafehideout.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
