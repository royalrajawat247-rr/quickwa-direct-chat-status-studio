import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ContactGroup,
  generateContactsCsv,
  generateContactsVcard,
  sanitizeFileSlug,
} from './contactExport';

const sampleGroup: ContactGroup = {
  id: 'g1',
  name: 'VIP Customers, East',
  defaultMessage: 'Festival Offer 20% Off',
  createdAt: 1700000000000,
  contacts: [
    {
      id: 'c1',
      name: 'Aman Verma',
      countryCode: '+91',
      rawPhone: '0 98765-43210',
      cleanPhone: '919876543210',
      message: '',
    },
    {
      id: 'c2',
      name: 'Priya, Store',
      countryCode: '+91',
      rawPhone: '9123456789',
      cleanPhone: '919123456789',
      message: 'Custom "VIP" note',
    },
  ],
};

test('generateContactsCsv produces escaped RFC 4180 CSV with WhatsApp URLs', () => {
  const csv = generateContactsCsv(sampleGroup);
  const lines = csv.split('\r\n');
  assert.equal(lines.length, 3);
  assert.ok(lines[0].startsWith('Group,Name,CountryCode'));
  assert.ok(lines[1].includes('"VIP Customers, East",Aman Verma,+91,9876543210,+919876543210'));
  assert.ok(lines[1].includes('https://api.whatsapp.com/send?phone=919876543210'));
  assert.ok(lines[2].includes('"Priya, Store"'));
  assert.ok(lines[2].includes('"Custom ""VIP"" note"'));
});

test('generateContactsVcard produces valid vCard 3.0 entries', () => {
  const vcf = generateContactsVcard(sampleGroup);
  assert.ok(vcf.includes('BEGIN:VCARD'));
  assert.ok(vcf.includes('VERSION:3.0'));
  assert.ok(vcf.includes('FN:Aman Verma'));
  assert.ok(vcf.includes('TEL;TYPE=CELL:+919876543210'));
  assert.ok(vcf.includes('ORG:VIP Customers\\, East'));
  assert.ok(vcf.includes('NOTE:Festival Offer 20% Off'));
  assert.ok(vcf.includes('END:VCARD'));
});

test('sanitizeFileSlug cleans group titles for filenames', () => {
  assert.equal(sanitizeFileSlug('Morning Deliveries #1!'), 'morning-deliveries-1');
});

test('contact tags are exported in CSV Tag column and vCard CATEGORIES', () => {
  const taggedGroup: ContactGroup = {
    ...sampleGroup,
    contacts: [
      {
        ...sampleGroup.contacts[0],
        tag: 'Clients',
      },
      {
        ...sampleGroup.contacts[1],
        tag: 'Work',
      },
    ],
  };

  const csvLines = generateContactsCsv(taggedGroup).split('\r\n');
  assert.ok(csvLines[0].endsWith(',Tag'));
  assert.ok(csvLines[1].endsWith(',Clients'));
  assert.ok(csvLines[2].endsWith(',Work'));

  const vcf = generateContactsVcard(taggedGroup);
  assert.ok(vcf.includes('CATEGORIES:Clients'));
  assert.ok(vcf.includes('CATEGORIES:Work'));
});

