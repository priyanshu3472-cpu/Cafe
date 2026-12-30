import { useState } from 'react';
import { Calendar, ExternalLink, MessageCircle, PartyPopper, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/cafeData';
import { buildWhatsAppUrl } from '../utils/booking';

const QUICK_OPTIONS = [
  {
    id: 'table',
    label: 'Reserve a Table',
    description: 'Request indoor or rooftop seating',
    icon: Calendar,
    href: buildWhatsAppUrl(
      'Hello Cafe Hideout (Boring Road)! I would like to request a table reservation. Please let me know availability.'
    ),
  },
  {
    id: 'event',
    label: 'Birthday / Event Enquiry',
    description: 'Group dining, birthdays & gatherings',
    icon: PartyPopper,
    href: buildWhatsAppUrl(
      'Hello Cafe Hideout (Boring Road)! I would like to enquire about hosting a birthday or group celebration.'
    ),
  },
  {
    id: 'general',
    label: 'General Enquiry',
    description: 'Menu, timing & directions',
    icon: MessageCircle,
    href: buildWhatsAppUrl(
      'Hello Cafe Hideout (Boring Road)! I have a quick question about visiting.'
    ),
  },
];

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="WhatsApp contact options"
          className="w-80 max-w-[calc(100vw-2.5rem)] rounded-sm border border-[#E8DFD1]/20 bg-[#1D1612] text-[#FBF8F3] shadow-2xl overflow-hidden"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3.5">
            <div>
              <p className="font-display text-base font-semibold text-[#FBF8F3]">
                Cafe Hideout · Boring Road
              </p>
              <p className="text-xs text-[#D6B074] tabular-nums">{BUSINESS_INFO.phoneDisplay}</p>
            </div>
            <button
              type="button"
              aria-label="Close WhatsApp panel"
              onClick={() => setOpen(false)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-[#E8DFD1]/80 hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="p-3 space-y-2">
            {QUICK_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              return (
                <a
                  key={opt.id}
                  href={opt.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-sm border border-white/10 bg-[#2B211B]/70 px-3.5 py-3 transition-colors hover:border-[#C29553] hover:bg-[#2B211B]"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-4 w-4 text-[#D6B074] shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-[#FBF8F3]">{opt.label}</p>
                      <p className="text-xs text-[#E8DFD1]/70">{opt.description}</p>
                    </div>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 text-[#E8DFD1]/60 shrink-0" aria-hidden="true" />
                </a>
              );
            })}
          </div>

          <div className="border-t border-white/10 px-4 py-2.5 text-[11px] text-[#E8DFD1]/65 flex items-center justify-between">
            <span>{BUSINESS_INFO.shortHours}</span>
            <a
              href="#reserve"
              onClick={() => setOpen(false)}
              className="font-semibold text-[#D6B074] hover:underline"
            >
              Use Booking Form
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        aria-label={open ? 'Close WhatsApp quick contact' : 'Open WhatsApp quick contact'}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex h-12 items-center gap-2.5 rounded-full bg-[#C29553] px-4 sm:px-5 text-sm font-semibold text-[#14100E] shadow-lg transition-transform duration-150 hover:scale-[1.03] hover:bg-[#D6B074] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B074]"
      >
        {open ? (
          <X className="h-4 w-4" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
        )}
        <span className="whitespace-nowrap">WhatsApp</span>
      </button>
    </div>
  );
}
