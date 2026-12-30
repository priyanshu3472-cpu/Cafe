import { FormEvent, useMemo, useState } from 'react';
import { Calendar, Check, Clock, Copy, ExternalLink, MessageCircle, Users } from 'lucide-react';
import { BUSINESS_INFO } from '../data/cafeData';
import {
  SeatingPreference,
  TIME_SLOTS,
  TableBookingInput,
  TableOccasion,
  ValidationErrors,
  buildTableReservationMessage,
  buildWhatsAppUrl,
  validateTableBooking,
} from '../utils/booking';

const SEATING_OPTIONS: SeatingPreference[] = ['Indoor', 'Rooftop', 'No Preference'];
const OCCASION_OPTIONS: TableOccasion[] = [
  'Casual Dining',
  'Birthday',
  'Anniversary',
  'Family Gathering',
  'Other',
];

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function ReserveTableSection() {
  const todayIso = useMemo(() => getTodayIso(), []);

  const [form, setForm] = useState<TableBookingInput>({
    customerName: '',
    mobileNumber: '',
    guests: '2',
    preferredDate: todayIso,
    preferredTime: '7:30 PM',
    seatingPreference: 'Rooftop',
    occasion: 'Casual Dining',
    specialRequests: '',
  });

  const [errors, setErrors] = useState<ValidationErrors<TableBookingInput>>({});
  const [preparedRequest, setPreparedRequest] = useState<{
    message: string;
    whatsappUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  function updateField<K extends keyof TableBookingInput>(key: K, value: TableBookingInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validation = validateTableBooking(form, todayIso);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    const message = buildTableReservationMessage(form);
    const whatsappUrl = buildWhatsAppUrl(message);
    setPreparedRequest({ message, whatsappUrl });
    setCopied(false);
  }

  async function handleCopyMessage() {
    if (!preparedRequest) return;
    try {
      await navigator.clipboard.writeText(preparedRequest.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <section id="reserve" className="bg-[#14100E] py-20 lg:py-28 text-[#FBF8F3]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D6B074]">
              WhatsApp Table Request
            </p>
            <h2
              className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.12] tracking-tight text-[#FBF8F3]"
              style={{ textWrap: 'balance' }}
            >
              Reserve Your Table at Boring Road.
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#E8DFD1]/85">
              Choose your preferred seating, date, and time. Submitting creates a pre-filled
              WhatsApp request directly to our Boring Road reception desk — no app download or
              waiting on hold.
            </p>

            <div className="mt-8 space-y-5 border-t border-white/15 pt-7 text-sm text-[#E8DFD1]/85">
              <div>
                <p className="font-semibold text-[#FBF8F3]">How confirmation works</p>
                <p className="mt-1 text-[#E8DFD1]/75 leading-relaxed">
                  Submitting this form prepares your WhatsApp message. Your table is confirmed once
                  our Cafe Hideout Boring Road team replies on WhatsApp.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/10 pt-5 tabular-nums">
                <div>
                  <p className="text-xs text-[#D6B074]">Opening Hours</p>
                  <p className="mt-1 font-medium text-[#FBF8F3]">{BUSINESS_INFO.hours}</p>
                </div>
                <div>
                  <p className="text-xs text-[#D6B074]">Direct WhatsApp / Desk</p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="mt-1 inline-block font-medium text-[#FBF8F3] hover:text-[#D6B074]"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form / WhatsApp Handoff Card */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[#E8DFD1]/15 bg-[#FBF8F3] p-6 sm:p-9 text-[#1D1612]">
              {!preparedRequest ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 border-b border-[#E0D5C5] pb-4">
                    <h3 className="font-display text-2xl font-semibold text-[#1D1612]">
                      Table Reservation Details
                    </h3>
                    <span className="text-xs font-medium text-[#756559]">
                      Sent via WhatsApp · {BUSINESS_INFO.phoneDisplay}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-semibold text-[#3D2F27]"
                      >
                        Customer Name *
                      </label>
                      <input
                        id="booking-name"
                        name="customerName"
                        type="text"
                        required
                        value={form.customerName}
                        onChange={(e) => updateField('customerName', e.target.value)}
                        placeholder="e.g., Ananya Sharma"
                        aria-invalid={Boolean(errors.customerName)}
                        className="mt-1.5 w-full rounded-sm border border-[#CFC1AD] bg-white px-3.5 py-2.5 text-sm text-[#1D1612] placeholder:text-[#9A8A7B] focus:border-[#A37737] focus:outline-none"
                      />
                      {errors.customerName && (
                        <p className="mt-1.5 text-xs font-medium text-[#A62828]" role="alert">
                          {errors.customerName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-semibold text-[#3D2F27]"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="booking-phone"
                        name="mobileNumber"
                        type="tel"
                        inputMode="tel"
                        required
                        value={form.mobileNumber}
                        onChange={(e) => updateField('mobileNumber', e.target.value)}
                        placeholder="e.g., 98765 43210"
                        aria-invalid={Boolean(errors.mobileNumber)}
                        className="mt-1.5 w-full rounded-sm border border-[#CFC1AD] bg-white px-3.5 py-2.5 text-sm text-[#1D1612] tabular-nums placeholder:text-[#9A8A7B] focus:border-[#A37737] focus:outline-none"
                      />
                      {errors.mobileNumber && (
                        <p className="mt-1.5 text-xs font-medium text-[#A62828]" role="alert">
                          {errors.mobileNumber}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="booking-guests"
                        className="block text-xs font-semibold text-[#3D2F27]"
                      >
                        Number of Guests *
                      </label>
                      <div className="relative mt-1.5">
                        <Users
                          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#756559]"
                          aria-hidden="true"
                        />
                        <input
                          id="booking-guests"
                          name="guests"
                          type="number"
                          min={1}
                          max={50}
                          required
                          value={form.guests}
                          onChange={(e) => updateField('guests', e.target.value)}
                          aria-invalid={Boolean(errors.guests)}
                          className="w-full rounded-sm border border-[#CFC1AD] bg-white py-2.5 pl-9 pr-3 text-sm text-[#1D1612] tabular-nums focus:border-[#A37737] focus:outline-none"
                        />
                      </div>
                      {errors.guests && (
                        <p className="mt-1.5 text-xs font-medium text-[#A62828]" role="alert">
                          {errors.guests}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-xs font-semibold text-[#3D2F27]"
                      >
                        Preferred Date *
                      </label>
                      <div className="relative mt-1.5">
                        <Calendar
                          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#756559]"
                          aria-hidden="true"
                        />
                        <input
                          id="booking-date"
                          name="preferredDate"
                          type="date"
                          min={todayIso}
                          required
                          value={form.preferredDate}
                          onChange={(e) => updateField('preferredDate', e.target.value)}
                          aria-invalid={Boolean(errors.preferredDate)}
                          className="w-full rounded-sm border border-[#CFC1AD] bg-white py-2.5 pl-9 pr-3 text-sm text-[#1D1612] tabular-nums focus:border-[#A37737] focus:outline-none"
                        />
                      </div>
                      {errors.preferredDate && (
                        <p className="mt-1.5 text-xs font-medium text-[#A62828]" role="alert">
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-time"
                        className="block text-xs font-semibold text-[#3D2F27]"
                      >
                        Preferred Time *
                      </label>
                      <div className="relative mt-1.5">
                        <Clock
                          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#756559]"
                          aria-hidden="true"
                        />
                        <select
                          id="booking-time"
                          name="preferredTime"
                          required
                          value={form.preferredTime}
                          onChange={(e) => updateField('preferredTime', e.target.value)}
                          aria-invalid={Boolean(errors.preferredTime)}
                          className="w-full rounded-sm border border-[#CFC1AD] bg-white py-2.5 pl-9 pr-3 text-sm text-[#1D1612] tabular-nums focus:border-[#A37737] focus:outline-none"
                        >
                          {TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>
                      {errors.preferredTime && (
                        <p className="mt-1.5 text-xs font-medium text-[#A62828]" role="alert">
                          {errors.preferredTime}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Seating Preference Segmented Selector */}
                  <div>
                    <span className="block text-xs font-semibold text-[#3D2F27]">
                      Seating Preference
                    </span>
                    <div
                      role="group"
                      aria-label="Seating Preference"
                      className="mt-2 grid grid-cols-3 gap-2"
                    >
                      {SEATING_OPTIONS.map((seat) => {
                        const selected = form.seatingPreference === seat;
                        return (
                          <button
                            key={seat}
                            type="button"
                            onClick={() => updateField('seatingPreference', seat)}
                            aria-pressed={selected}
                            className={`rounded-sm border px-3 py-2.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                              selected
                                ? 'border-[#1D1612] bg-[#1D1612] text-[#FBF8F3]'
                                : 'border-[#CFC1AD] bg-white text-[#4A3D34] hover:border-[#A37737]'
                            }`}
                          >
                            {seat}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-occasion"
                      className="block text-xs font-semibold text-[#3D2F27]"
                    >
                      Occasion
                    </label>
                    <select
                      id="booking-occasion"
                      name="occasion"
                      value={form.occasion}
                      onChange={(e) =>
                        updateField('occasion', e.target.value as TableOccasion)
                      }
                      className="mt-1.5 w-full rounded-sm border border-[#CFC1AD] bg-white px-3.5 py-2.5 text-sm text-[#1D1612] focus:border-[#A37737] focus:outline-none"
                    >
                      {OCCASION_OPTIONS.map((occ) => (
                        <option key={occ} value={occ}>
                          {occ}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-requests"
                      className="block text-xs font-semibold text-[#3D2F27]"
                    >
                      Special Requests (Optional)
                    </label>
                    <textarea
                      id="booking-requests"
                      name="specialRequests"
                      rows={3}
                      value={form.specialRequests}
                      onChange={(e) => updateField('specialRequests', e.target.value)}
                      placeholder="Corner table, high chair, celebration note..."
                      className="mt-1.5 w-full rounded-sm border border-[#CFC1AD] bg-white px-3.5 py-2.5 text-sm text-[#1D1612] placeholder:text-[#9A8A7B] focus:border-[#A37737] focus:outline-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-[#1D1612] px-6 py-4 text-sm sm:text-base font-semibold text-[#FBF8F3] transition-colors hover:bg-[#3D2F27] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1612]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#D6B074]" aria-hidden="true" />
                      <span>Prepare WhatsApp Reservation Request</span>
                    </button>
                    <p className="mt-3 text-center text-xs text-[#6B5B4E]">
                      Requests are sent via WhatsApp and confirmed directly by Cafe Hideout Boring
                      Road.
                    </p>
                  </div>
                </form>
              ) : (
                <div className="space-y-6" data-testid="table-whatsapp-preview">
                  <div className="border-b border-[#E0D5C5] pb-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#A37737]">
                      Step 2 of 2 · Awaiting Restaurant Confirmation
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#1D1612]">
                      Your WhatsApp Request is Ready
                    </h3>
                    <p className="mt-2 text-sm text-[#4A3D34]">
                      This is not an instant confirmed booking. Tap below to open WhatsApp and send
                      your details to Cafe Hideout Boring Road so our team can confirm availability.
                    </p>
                  </div>

                  <pre className="whitespace-pre-wrap rounded-sm border border-[#DDD1BF] bg-[#F4EFE6] p-4 font-sans text-sm leading-relaxed text-[#1D1612]">
                    {preparedRequest.message}
                  </pre>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={preparedRequest.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#1D1612] px-6 py-3.5 text-sm sm:text-base font-semibold text-[#FBF8F3] transition-colors hover:bg-[#3D2F27]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#D6B074]" aria-hidden="true" />
                      <span>Send Request via WhatsApp</span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#CFC1AD] bg-white px-4 py-3.5 text-sm font-medium text-[#3D2F27] hover:border-[#1D1612]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#2E7D32]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy Text</span>
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPreparedRequest(null)}
                    className="text-xs font-semibold text-[#756559] underline underline-offset-4 hover:text-[#1D1612]"
                  >
                    Edit reservation details
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
