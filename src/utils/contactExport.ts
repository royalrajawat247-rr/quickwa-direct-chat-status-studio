import { buildWhatsAppUrl, cleanPhoneNumber } from './whatsapp';

export type ContactTag = 'Clients' | 'Family' | 'Work';

export const CONTACT_TAGS: ContactTag[] = ['Clients', 'Family', 'Work'];

export interface ContactGroupItem {
  id: string;
  name: string;
  countryCode: string;
  rawPhone: string;
  cleanPhone: string;
  message: string;
  tag?: ContactTag;
}

export interface ContactGroup {
  id: string;
  name: string;
  defaultMessage: string;
  contacts: ContactGroupItem[];
  createdAt: number;
}

function escapeCsvCell(value: string): string {
  const normalized = value.replace(/\r?\n/g, ' ');
  if (/[",]/.test(normalized)) {
    return `"${normalized.replace(/"/g, '""')}"`;
  }
  return normalized;
}

/**
 * Generates an RFC 4180 compliant CSV string for a Contact Group.
 */
export function generateContactsCsv(group: ContactGroup): string {
  const header = ['Group', 'Name', 'CountryCode', 'Phone', 'FullInternational', 'Message', 'WhatsAppLink', 'Tag'];
  const rows = group.contacts.map((contact) => {
    const cleaned = cleanPhoneNumber(contact.rawPhone, contact.countryCode);
    const full = cleaned.fullPhone || contact.cleanPhone;
    const msg = contact.message || group.defaultMessage || '';
    const link = full ? buildWhatsAppUrl(full, msg) : '';
    return [
      escapeCsvCell(group.name),
      escapeCsvCell(contact.name || 'Contact'),
      escapeCsvCell(contact.countryCode),
      escapeCsvCell(cleaned.localDigits || contact.rawPhone),
      escapeCsvCell(full ? `+${full}` : ''),
      escapeCsvCell(msg),
      escapeCsvCell(link),
      escapeCsvCell(contact.tag || ''),
    ].join(',');
  });

  return [header.join(','), ...rows].join('\r\n');
}

function escapeVcardValue(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

/**
 * Generates a standard vCard 3.0 (.vcf) payload for seamless phone/CRM contact importing.
 */
export function generateContactsVcard(group: ContactGroup): string {
  return group.contacts
    .map((contact) => {
      const cleaned = cleanPhoneNumber(contact.rawPhone, contact.countryCode);
      const full = cleaned.fullPhone || contact.cleanPhone;
      const displayName = contact.name.trim() || `Contact ${cleaned.localDigits || contact.rawPhone}`;
      const noteMsg = (contact.message || group.defaultMessage || '').trim();
      const lines = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `FN:${escapeVcardValue(displayName)}`,
        `N:;${escapeVcardValue(displayName)};;;`,
        `ORG:${escapeVcardValue(group.name)}`,
        `TEL;TYPE=CELL:+${full}`,
      ];
      if (contact.tag) {
        lines.push(`CATEGORIES:${escapeVcardValue(contact.tag)}`);
      }
      if (noteMsg) {
        lines.push(`NOTE:${escapeVcardValue(noteMsg)}`);
      }
      lines.push('END:VCARD');
      return lines.join('\r\n');
    })
    .join('\r\n');
}

export function sanitizeFileSlug(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'contacts'
  );
}
