import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWaMeUrl,
  buildWhatsAppUrl,
  cleanBulkMessageSpacing,
  cleanPhoneNumber,
  parseMultiNumberQueue,
  parseWhatsAppPreview,
} from './whatsapp';

test('cleanPhoneNumber strips spaces, dashes, and leading zeros', () => {
  const res = cleanPhoneNumber('0 98765-43210', '+91');
  assert.equal(res.localDigits, '9876543210');
  assert.equal(res.fullPhone, '919876543210');
  assert.equal(res.isValid, true);
});

test('cleanPhoneNumber handles pasted country code without duplicating', () => {
  const res = cleanPhoneNumber('+91 98765 43210', '+91');
  assert.equal(res.localDigits, '9876543210');
  assert.equal(res.fullPhone, '919876543210');
  assert.equal(res.isValid, true);
});

test('cleanPhoneNumber marks short inputs as invalid', () => {
  const res = cleanPhoneNumber('00123', '+1');
  assert.equal(res.localDigits, '123');
  assert.equal(res.isValid, false);
});

test('buildWhatsAppUrl formats official send endpoint with encoded text', () => {
  const url = buildWhatsAppUrl('919876543210', 'Hello & Welcome!');
  assert.equal(
    url,
    'https://api.whatsapp.com/send?phone=919876543210&text=Hello%20%26%20Welcome!'
  );
});

test('buildWaMeUrl formats wa.me link with and without message', () => {
  assert.equal(buildWaMeUrl('919876543210', ''), 'https://wa.me/919876543210');
  assert.equal(
    buildWaMeUrl('919876543210', 'Hi there'),
    'https://wa.me/919876543210?text=Hi%20there'
  );
});

test('parseMultiNumberQueue parses, cleans, and deduplicates multiple numbers', () => {
  const q = parseMultiNumberQueue('0 98765-43210\n+91 9876543210, 9123456789; 123', '+91');
  assert.equal(q.length, 2);
  assert.equal(q[0].fullPhone, '919876543210');
  assert.equal(q[1].fullPhone, '919123456789');
  assert.equal(q[0].sent, false);
});

test('cleanBulkMessageSpacing collapses excessive blank lines and trailing spaces', () => {
  const cleaned = cleanBulkMessageSpacing('Hello   \r\n\r\n\r\n*Offer*  \n  Line 2\t');
  assert.equal(cleaned, 'Hello\n\n*Offer*\n  Line 2');
});

test('parseWhatsAppPreview tokenizes bold, italic, strike, mono, and newlines', () => {
  const tokens = parseWhatsAppPreview('*Sale* _Now_ ~Old~ `CODE`\nNext');
  assert.deepEqual(tokens, [
    { type: 'bold', content: 'Sale' },
    { type: 'text', content: ' ' },
    { type: 'italic', content: 'Now' },
    { type: 'text', content: ' ' },
    { type: 'strike', content: 'Old' },
    { type: 'text', content: ' ' },
    { type: 'mono', content: 'CODE' },
    { type: 'br', content: '' },
    { type: 'text', content: 'Next' },
  ]);
});
