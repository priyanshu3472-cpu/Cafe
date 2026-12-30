import { BUSINESS_INFO } from '../data/cafeData';

export type SeatingPreference = 'Indoor' | 'Rooftop' | 'No Preference';
export type TableOccasion =
  | 'Casual Dining'
  | 'Birthday'
  | 'Anniversary'
  | 'Family Gathering'
  | 'Other';
export type EventType =
  | 'Birthday Celebration'
  | 'Anniversary Dinner'
  | 'Family Gathering'
  | 'Group Dining'
  | 'Small Celebration';

export interface TableBookingInput {
  customerName: string;
  mobileNumber: string;
  guests: string;
  preferredDate: string;
  preferredTime: string;
  seatingPreference: SeatingPreference;
  occasion: TableOccasion;
  specialRequests: string;
}

export interface EventEnquiryInput {
  name: string;
  phoneNumber: string;
  eventType: EventType;
  eventDate: string;
  expectedGuests: string;
  additionalRequirements: string;
}

export type ValidationErrors<T> = Partial<Record<keyof T, string>>;

export const TIME_SLOTS = [
  '11:00 AM',
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
  '1:00 PM',
  '1:30 PM',
  '2:00 PM',
  '2:30 PM',
  '3:00 PM',
  '3:30 PM',
  '4:00 PM',
  '4:30 PM',
  '5:00 PM',
  '5:30 PM',
  '6:00 PM',
  '6:30 PM',
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
  '9:00 PM',
  '9:30 PM',
  '10:00 PM',
  '10:30 PM',
] as const;

export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidIndianPhone(raw: string): boolean {
  const normalized = normalizeIndianPhone(raw);
  return /^[6-9]\d{9}$/.test(normalized);
}

export function formatReadableDate(isoDate: string): string {
  if (!isoDate) return '';
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const date = new Date(year, month - 1, day);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function validateTableBooking(
  input: TableBookingInput,
  todayIso?: string
): ValidationErrors<TableBookingInput> {
  const errors: ValidationErrors<TableBookingInput> = {};
  if (!input.customerName.trim() || input.customerName.trim().length < 2) {
    errors.customerName = 'Please enter your full name (at least 2 characters).';
  }
  if (!isValidIndianPhone(input.mobileNumber)) {
    errors.mobileNumber = 'Enter a valid 10-digit Indian mobile number.';
  }
  const guestCount = Number(input.guests);
  if (!input.guests || Number.isNaN(guestCount) || guestCount < 1 || guestCount > 50) {
    errors.guests = 'Please specify between 1 and 50 guests.';
  }
  if (!input.preferredDate) {
    errors.preferredDate = 'Please choose a preferred date.';
  } else if (todayIso && input.preferredDate < todayIso) {
    errors.preferredDate = 'Please choose today or an upcoming date.';
  }
  if (!input.preferredTime) {
    errors.preferredTime = 'Please choose a time slot (11:00 AM – 10:30 PM).';
  }
  return errors;
}

export function buildTableReservationMessage(input: TableBookingInput): string {
  const requestsText = input.specialRequests.trim() || 'None';
  const dateLabel = formatReadableDate(input.preferredDate);

  return [
    'Hello Cafe Hideout!',
    'I would like to request a table reservation.',
    `Name: ${input.customerName.trim()}`,
    `Phone: ${input.mobileNumber.trim()}`,
    `Guests: ${input.guests}`,
    `Date: ${dateLabel}`,
    `Time: ${input.preferredTime}`,
    `Seating: ${input.seatingPreference}`,
    `Occasion: ${input.occasion}`,
    `Special Requests: ${requestsText}`,
    'Please confirm availability.',
    'Thank you!',
  ].join('\n');
}

export function validateEventEnquiry(
  input: EventEnquiryInput,
  todayIso?: string
): ValidationErrors<EventEnquiryInput> {
  const errors: ValidationErrors<EventEnquiryInput> = {};
  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!isValidIndianPhone(input.phoneNumber)) {
    errors.phoneNumber = 'Enter a valid 10-digit Indian mobile number.';
  }
  if (!input.eventDate) {
    errors.eventDate = 'Please select an event date.';
  } else if (todayIso && input.eventDate < todayIso) {
    errors.eventDate = 'Event date cannot be in the past.';
  }
  const guestCount = Number(input.expectedGuests);
  if (!input.expectedGuests || Number.isNaN(guestCount) || guestCount < 2 || guestCount > 150) {
    errors.expectedGuests = 'Please enter expected guests (2–150).';
  }
  return errors;
}

export function buildEventEnquiryMessage(input: EventEnquiryInput): string {
  const detailsText = input.additionalRequirements.trim() || 'None';
  const dateLabel = formatReadableDate(input.eventDate);

  return [
    'Hello Cafe Hideout (Boring Road)!',
    'I would like to enquire about hosting a celebration/event.',
    `Name: ${input.name.trim()}`,
    `Phone: ${input.phoneNumber.trim()}`,
    `Event Type: ${input.eventType}`,
    `Event Date: ${dateLabel}`,
    `Expected Guests: ${input.expectedGuests}`,
    `Additional Requirements: ${detailsText}`,
    'Please let me know availability and details.',
    'Thank you!',
  ].join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
