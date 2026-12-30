import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildEventEnquiryMessage,
  buildTableReservationMessage,
  buildWhatsAppUrl,
  isValidIndianPhone,
  normalizeIndianPhone,
  validateEventEnquiry,
  validateTableBooking,
} from './booking';

test('normalizes and validates Indian mobile numbers', () => {
  assert.equal(normalizeIndianPhone('+91 96931 27381'), '9693127381');
  assert.equal(normalizeIndianPhone('09693127381'), '9693127381');
  assert.equal(isValidIndianPhone('+91 96931 27381'), true);
  assert.equal(isValidIndianPhone('9876543210'), true);
  assert.equal(isValidIndianPhone('12345'), false);
  assert.equal(isValidIndianPhone('5123456789'), false);
});

test('validates table booking required fields and past dates', () => {
  const emptyErrors = validateTableBooking(
    {
      customerName: '',
      mobileNumber: '123',
      guests: '',
      preferredDate: '',
      preferredTime: '',
      seatingPreference: 'Rooftop',
      occasion: 'Casual Dining',
      specialRequests: '',
    },
    '2026-12-30'
  );
  assert.ok(emptyErrors.customerName);
  assert.ok(emptyErrors.mobileNumber);
  assert.ok(emptyErrors.guests);
  assert.ok(emptyErrors.preferredDate);
  assert.ok(emptyErrors.preferredTime);

  const pastDateErrors = validateTableBooking(
    {
      customerName: 'Aarav Verma',
      mobileNumber: '9876543210',
      guests: '4',
      preferredDate: '2026-12-29',
      preferredTime: '7:30 PM',
      seatingPreference: 'Indoor',
      occasion: 'Birthday',
      specialRequests: 'Corner sofa',
    },
    '2026-12-30'
  );
  assert.ok(pastDateErrors.preferredDate);

  const validErrors = validateTableBooking(
    {
      customerName: 'Aarav Verma',
      mobileNumber: '+91 98765 43210',
      guests: '4',
      preferredDate: '2026-12-31',
      preferredTime: '7:30 PM',
      seatingPreference: 'Rooftop',
      occasion: 'Anniversary',
      specialRequests: 'Window table if available',
    },
    '2026-12-30'
  );
  assert.deepEqual(validErrors, {});
});

test('formats table reservation WhatsApp message and encodes URL for 919693127381', () => {
  const message = buildTableReservationMessage({
    customerName: 'Priya Singh',
    mobileNumber: '9876543210',
    guests: '6',
    preferredDate: '2026-12-31',
    preferredTime: '8:00 PM',
    seatingPreference: 'Rooftop',
    occasion: 'Birthday',
    specialRequests: 'Quiet corner',
  });

  assert.match(message, /Hello Cafe Hideout!/);
  assert.match(message, /Name: Priya Singh/);
  assert.match(message, /Seating: Rooftop/);
  assert.match(message, /Occasion: Birthday/);
  assert.match(message, /Special Requests: Quiet corner/);

  const url = buildWhatsAppUrl(message);
  assert.ok(url.startsWith('https://wa.me/919693127381?text='));
  assert.equal(decodeURIComponent(url.split('?text=')[1]), message);
});

test('validates event enquiry and builds WhatsApp enquiry message', () => {
  const errors = validateEventEnquiry(
    {
      name: 'Rohan Kumar',
      phoneNumber: '9876543210',
      eventType: 'Birthday Celebration',
      eventDate: '2027-01-05',
      expectedGuests: '18',
      additionalRequirements: 'Rooftop seating preference',
    },
    '2026-12-30'
  );
  assert.deepEqual(errors, {});

  const msg = buildEventEnquiryMessage({
    name: 'Rohan Kumar',
    phoneNumber: '9876543210',
    eventType: 'Birthday Celebration',
    eventDate: '2027-01-05',
    expectedGuests: '18',
    additionalRequirements: 'Rooftop seating preference',
  });
  assert.match(msg, /Event Type: Birthday Celebration/);
  assert.match(msg, /Expected Guests: 18/);
});
