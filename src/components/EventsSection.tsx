import { FormEvent, useMemo, useState } from 'react';
import { ExternalLink, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/cafeData';
import {
  EventEnquiryInput,
  EventType,
  ValidationErrors,
  buildEventEnquiryMessage,
  buildWhatsAppUrl,
  validateEventEnquiry,
} from '../utils/booking';

const EVENT_TYPES: EventType[] = [
  'Birthday Celebration',
  'Anniversary Dinner',
  'Family Gathering',
  'Group Dining',
  'Small Celebration',
];

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function EventsSection() {
  const todayIso = useMemo(() => getTodayIso(), []);
  const [form, setForm] = useState<EventEnquiryInput>({
    name: '',
    phoneNumber: '',
    eventType: 'Birthday Celebration',
    eventDate: todayIso,
    expectedGuests: '12',
    additionalRequirements: '',
  });
  const [errors, setErrors] = useState<ValidationErrors<EventEnquiryInput>>({});
  const [prepared, setPrepared] = useState<{ message: string; whatsappUrl: string } | null>(null);

  function updateField<K extends keyof EventEnquiryInput>(key: K, value: EventEnquiryInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validation = validateEventEnquiry(form, todayIso);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    const message = buildEventEnquiryMessage(form);
    setPrepared({
      message,
      whatsappUrl: buildWhatsAppUrl(message),
    });
  }

  return (
    <section id="events" className="bg-[#FBF8F3] py-20 lg:py-28 border-b border-[#E0D5C5]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Left: Story + Genuine Birthday Lounge Photo */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A37737]">
              Celebrations &amp; Group Gatherings
            </p>
            <h2
              className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.12] tracking-tight text-[#1D1612]"
              style={{ textWrap: 'balance' }}
            >
              Make Your Special Moments Memorable.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A3D34]">
              Plan intimate get-togethers, milestone dinners, and group dining at our Boring Road
              indoor lounge or rooftop terrace. Share your preferred date and guest count below to
              check seating availability and discuss arrangements directly with our team on
              WhatsApp.
            </p>

            {/* Celebration Occasions List */}
            <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2.5 border-y border-[#E0D5C5] py-5 text-sm font-medium text-[#2B211B]">
              {EVENT_TYPES.map((occ) => (
                <button
                  key={occ}
                  type="button"
                  onClick={() => {
                    updateField('eventType', occ);
                    setPrepared(null);
                  }}
                  className={`text-left transition-colors hover:text-[#A37737] ${
                    form.eventType === occ ? 'text-[#A37737] font-semibold' : ''
                  }`}
                >
                  {occ}
                </button>
              ))}
            </div>

            <figure className="mt-7 overflow-hidden rounded-sm bg-[#EAE2D4]">
              <img
                src="/images/real/hideout-birthday-lounge.jpg"
                alt="Indoor sofa lounge setup during a birthday celebration at Cafe Hideout Boring Road"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-72 sm:h-80 w-full object-cover object-center"
              />
              <figcaption className="bg-[#F4EFE6] px-4 py-2.5 text-xs text-[#5A4B40]">
                Indoor lounge seating during a birthday gathering at Cafe Hideout, Boring Road.
              </figcaption>
            </figure>
          </div>

          {/* Right: Dedicated Event Enquiry Form */}
          <div className="lg:col-span-6">
            <div className="rounded-sm border border-[#DDD1BF] bg-[#F4EFE6] p-6 sm:p-9">
              {!prepared ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-[#DDD1BF] pb-4">
                    <h3 className="font-display text-2xl font-semibold text-[#1D1612]">
                      Event &amp; Group Enquiry
                    </h3>
                    <p className="mt-1 text-xs text-[#6B5B4E]">
                      Direct WhatsApp enquiry to {BUSINESS_INFO.phoneDisplay} · Confirmation &amp;
                      arrangements discussed directly with the cafe.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="event-name"
                        className="block text-xs font-semibold text-[#3D2F27]"
                      >
                        Your Name *
                      </label>
                      <input
                        id="event-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        placeholder="e.g., Siddharth Raj"
                        aria-invalid={Boolean(errors.name)}
                        className="mt-1.5 w-full rounded-sm border border-[#CFC1AD] bg-white px-3.5 py-2.5 text-sm text-[#1D1612] focus:border-[#A37737] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs font-medium text-[#A62828]" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="event-phone"
                        className="block text-xs font-semibold text-[#3D2F27]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="event-phone"
                        type="tel"
                        inputMode="tel"
                        required
                        value={form.phoneNumber}
                        onChange={(e) => updateField('phoneNumber', e.target.value)}
                        placeholder="e.g., 98765 43210"
                        aria-invalid={Boolean(errors.phoneNumber)}
                        className="mt-1.5 w-full rounded-sm border border-[#CFC1AD] bg-white px-3.5 py-2.5 text-sm text-[#1D1612] tabular-nums focus:border-[#A37737] focus:outline-none"
                      />
                      {errors.phoneNumber && (
                        <p className="mt-1 text-xs font-medium text-[#A62828]" role="alert">
                          {errors.phoneNumber}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="event-type"
                      className="block text-xs font-semibold text-[#3D2F27]"
                    >
                      Event Type
                    </label>
                    <select
                      id="event-type"
                      value={form.eventType}
                      onChange={(e) => updateField('eventType', e.target.value as EventType)}
                      className="mt-1.5 w-full rounded-sm border border-[#CFC1AD] bg-white px-3.5 py-2.5 text-sm text-[#1D1612] focus:border-[#A37737] focus:outline-none"
                    >
                      {EVENT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="event-date"
                        className="block text-xs font-semibold text-[#3D2F27]"
                      >
                        Event Date *
                      </label>
                      <input
                        id="event-date"
                        type="date"
                        min={todayIso}
                        required
                        value={form.eventDate}
                        onChange={(e) => updateField('eventDate', e.target.value)}
                        aria-invalid={Boolean(errors.eventDate)}
                        className="mt-1.5 w-full rounded-sm border border-[#CFC1AD] bg-white px-3.5 py-2.5 text-sm text-[#1D1612] tabular-nums focus:border-[#A37737] focus:outline-none"
                      />
                      {errors.eventDate && (
                        <p className="mt-1 text-xs font-medium text-[#A62828]" role="alert">
                          {errors.eventDate}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="event-guests"
                        className="block text-xs font-semibold text-[#3D2F27]"
                      >
                        Expected Guests *
                      </label>
                      <input
                        id="event-guests"
                        type="number"
                        min={2}
                        max={150}
                        required
                        value={form.expectedGuests}
                        onChange={(e) => updateField('expectedGuests', e.target.value)}
                        aria-invalid={Boolean(errors.expectedGuests)}
                        className="mt-1.5 w-full rounded-sm border border-[#CFC1AD] bg-white px-3.5 py-2.5 text-sm text-[#1D1612] tabular-nums focus:border-[#A37737] focus:outline-none"
                      />
                      {errors.expectedGuests && (
                        <p className="mt-1 text-xs font-medium text-[#A62828]" role="alert">
                          {errors.expectedGuests}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="event-requirements"
                      className="block text-xs font-semibold text-[#3D2F27]"
                    >
                      Additional Requirements (Optional)
                    </label>
                    <textarea
                      id="event-requirements"
                      rows={3}
                      value={form.additionalRequirements}
                      onChange={(e) => updateField('additionalRequirements', e.target.value)}
                      placeholder="Preferred time, indoor or rooftop seating preference, dining notes..."
                      className="mt-1.5 w-full rounded-sm border border-[#CFC1AD] bg-white px-3.5 py-2.5 text-sm text-[#1D1612] focus:border-[#A37737] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#1D1612] px-6 py-3.5 text-sm sm:text-base font-semibold text-[#FBF8F3] transition-colors hover:bg-[#3D2F27]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D6B074]" aria-hidden="true" />
                    <span>Enquire on WhatsApp</span>
                  </button>
                </form>
              ) : (
                <div className="space-y-5" data-testid="event-whatsapp-preview">
                  <div className="border-b border-[#DDD1BF] pb-4">
                    <h3 className="font-display text-2xl font-semibold text-[#1D1612]">
                      Event Enquiry Prepared
                    </h3>
                    <p className="mt-1.5 text-sm text-[#4A3D34]">
                      Tap below to send your event enquiry on WhatsApp. Our Boring Road team will
                      confirm availability and details with you directly.
                    </p>
                  </div>

                  <pre className="whitespace-pre-wrap rounded-sm border border-[#DDD1BF] bg-white p-4 font-sans text-sm leading-relaxed text-[#1D1612]">
                    {prepared.message}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={prepared.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#1D1612] px-5 py-3.5 text-sm font-semibold text-[#FBF8F3] hover:bg-[#3D2F27]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#D6B074]" aria-hidden="true" />
                      <span>Open WhatsApp Enquiry</span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setPrepared(null)}
                      className="rounded-sm border border-[#CFC1AD] bg-white px-4 py-3.5 text-sm font-medium text-[#3D2F27] hover:border-[#1D1612]"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
